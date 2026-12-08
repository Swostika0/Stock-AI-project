from django.shortcuts import get_object_or_404
from rest_framework import generics
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Stock
from .serializers import StockSerializer, PriceHistorySerializer
from .predictor import MODELS, next_trading_dates, backtest_mape


class StockListView(generics.ListAPIView):
    queryset = Stock.objects.all()
    serializer_class = StockSerializer


class StockPricesView(APIView):
    """GET /api/stocks/NABIL/prices/?limit=90  -> last 90 days, oldest first"""

    def get(self, request, symbol):
        stock = get_object_or_404(Stock, symbol=symbol.upper())
        qs = stock.prices.order_by('-date')
        limit = request.query_params.get('limit')
        if limit and limit.isdigit():
            qs = qs[:int(limit)]
        rows = list(qs)[::-1]
        return Response(PriceHistorySerializer(rows, many=True).data)


class PredictView(APIView):
    """POST /api/predict/NABIL/  body: {"model": "linear", "days": 5}"""

    def post(self, request, symbol):
        stock = get_object_or_404(Stock, symbol=symbol.upper())

        model_name = request.data.get('model', 'linear')
        if model_name not in MODELS:
            return Response({'error': f'model must be one of {list(MODELS)}'}, status=400)

        try:
            days = int(request.data.get('days', 5))
        except (TypeError, ValueError):
            return Response({'error': 'days must be a number'}, status=400)
        if not 1 <= days <= 30:
            return Response({'error': 'days must be between 1 and 30'}, status=400)

        rows = list(stock.prices.order_by('date').values_list('date', 'close_price'))
        if len(rows) < 90:
            return Response({'error': 'Need at least 90 days of data'}, status=400)

        dates = [r[0] for r in rows]
        closes = [float(r[1]) for r in rows]

        preds = MODELS[model_name](closes, days)
        future_dates = next_trading_dates(dates[-1], days)

        return Response({
            'symbol': stock.symbol,
            'model': model_name,
            'last_date': str(dates[-1]),
            'last_close': closes[-1],
            'forecast': [
                {'date': str(d), 'predicted_close': round(p, 2)}
                for d, p in zip(future_dates, preds)
            ],
            'backtest': {
                'horizon_days': 5,
                'this_model_error_pct': backtest_mape(MODELS[model_name], closes),
                'naive_error_pct': backtest_mape(MODELS['naive'], closes),
            },
            'disclaimer': 'Educational project. Not financial advice.',
        })


class CompareView(APIView):
    """GET /api/predict/NABIL/compare/?days=5  -> all models side by side"""

    def get(self, request, symbol):
        stock = get_object_or_404(Stock, symbol=symbol.upper())

        try:
            days = int(request.query_params.get('days', 5))
        except ValueError:
            return Response({'error': 'days must be a number'}, status=400)
        if not 1 <= days <= 30:
            return Response({'error': 'days must be between 1 and 30'}, status=400)

        rows = list(stock.prices.order_by('date').values_list('date', 'close_price'))
        if len(rows) < 90:
            return Response({'error': 'Need at least 90 days of data'}, status=400)

        dates = [r[0] for r in rows]
        closes = [float(r[1]) for r in rows]
        future_dates = next_trading_dates(dates[-1], days)

        results = {}
        for name, func in MODELS.items():
            preds = func(closes, days)
            results[name] = {
                'error_pct': backtest_mape(func, closes),
                'forecast': [
                    {'date': str(d), 'predicted_close': round(p, 2)}
                    for d, p in zip(future_dates, preds)
                ],
            }

        best = min(results, key=lambda k: results[k]['error_pct'])
        return Response({
            'symbol': stock.symbol,
            'last_date': str(dates[-1]),
            'last_close': closes[-1],
            'best_model_by_backtest': best,
            'models': results,
            'disclaimer': 'Educational project. Not financial advice.',
        })