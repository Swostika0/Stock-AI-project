# NumPy is used to validate model forecasts in SignalsView.
import numpy as np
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
    """GET /api/stocks/NABIL/prices/?limit=90"""

    def get(self, request, symbol):
        stock = get_object_or_404(Stock, symbol=symbol.upper())

        qs = stock.prices.order_by('-date')
        limit = request.query_params.get('limit')

        if limit and limit.isdigit():
            qs = qs[:int(limit)]

        rows = list(qs)[::-1]

        return Response(
            PriceHistorySerializer(rows, many=True).data
        )


class PredictView(APIView):
    """POST /api/predict/NABIL/"""

    def post(self, request, symbol):
        stock = get_object_or_404(Stock, symbol=symbol.upper())

        model_name = request.data.get('model', 'linear')

        if model_name not in MODELS:
            return Response(
                {'error': f'model must be one of {list(MODELS)}'},
                status=400
            )

        try:
            days = int(request.data.get('days', 5))
        except (TypeError, ValueError):
            return Response({'error': 'days must be a number'}, status=400)

        if not 1 <= days <= 30:
            return Response(
                {'error': 'days must be between 1 and 30'},
                status=400
            )

        rows = list(
            stock.prices.order_by('date').values_list(
                'date', 'close_price'
            )
        )

        if len(rows) < 90:
            return Response(
                {'error': 'Need at least 90 days of data'},
                status=400
            )

        dates = [r[0] for r in rows]
        closes = [float(r[1]) for r in rows]

        try:
            preds = MODELS[model_name](closes, days)

            if len(preds) != days:
                raise ValueError("Model returned an incorrect forecast length.")

            error_pct = backtest_mape(MODELS[model_name], closes)

        except Exception as exc:
            return Response(
                {'error': f'{model_name} prediction failed: {str(exc)}'},
                status=500
            )

        future_dates = next_trading_dates(dates[-1], days)

        return Response({
            'symbol': stock.symbol,
            'model': model_name,
            'last_date': str(dates[-1]),
            'last_close': closes[-1],
            'forecast': [
                {
                    'date': str(d),
                    'predicted_close': round(float(p), 2)
                }
                for d, p in zip(future_dates, preds)
            ],
            'backtest': {
                'horizon_days': 5,
                'this_model_error_pct': error_pct,
                'naive_error_pct': backtest_mape(
                    MODELS['naive'], closes
                ),
            },
            'disclaimer': 'Educational project. Not financial advice.',
        })


class CompareView(APIView):
    """GET /api/predict/NABIL/compare/?days=5"""

    def get(self, request, symbol):
        stock = get_object_or_404(Stock, symbol=symbol.upper())

        try:
            days = int(request.query_params.get('days', 5))
        except (TypeError, ValueError):
            return Response({'error': 'days must be a number'}, status=400)

        if not 1 <= days <= 30:
            return Response(
                {'error': 'days must be between 1 and 30'},
                status=400
            )

        rows = list(
            stock.prices.order_by('date').values_list(
                'date', 'close_price'
            )
        )

        if len(rows) < 90:
            return Response(
                {'error': 'Need at least 90 days of data'},
                status=400
            )

        dates = [r[0] for r in rows]
        closes = [float(r[1]) for r in rows]
        future_dates = next_trading_dates(dates[-1], days)

        results = {}

        for name, func in MODELS.items():
            try:
                preds = func(closes, days)

                error_pct = backtest_mape(func, closes)

                results[name] = {
                    'error_pct': error_pct,
                    'forecast': [
                        {
                            'date': str(d),
                            'predicted_close': round(float(p), 2)
                        }
                        for d, p in zip(future_dates, preds)
                    ],
                }

            except Exception as exc:
                results[name] = {
                    'error_pct': None,
                    'forecast': [],
                    'error': str(exc),
                }

        valid_models = {
            name: data
            for name, data in results.items()
            if data['error_pct'] is not None
        }

        best = (
            min(valid_models, key=lambda k: valid_models[k]['error_pct'])
            if valid_models else None
        )

        return Response({
            'symbol': stock.symbol,
            'last_date': str(dates[-1]),
            'last_close': closes[-1],
            'best_model_by_backtest': best,
            'models': results,
            'disclaimer': 'Educational project. Not financial advice.',
        })


class SignalsView(APIView):
    """GET /api/signals/"""

    def get(self, request):
        signals = []

        for stock in Stock.objects.all():
            rows = list(
                stock.prices.order_by('date').values_list(
                    'close_price', flat=True
                )
            )

            if len(rows) < 90:
                continue

            closes = [float(price) for price in rows]
            latest_price = closes[-1]

            if latest_price <= 0:
                continue

            model_targets = []

            for name, func in MODELS.items():
                try:
                    predictions = func(closes, 5)

                    if predictions and np.isfinite(predictions[-1]):
                        model_targets.append({
                            'model': name,
                            'target': float(predictions[-1]),
                        })

                except Exception:
                    continue

            if not model_targets:
                continue

            target = sum(
                item['target'] for item in model_targets
            ) / len(model_targets)

            expected = (
                (target - latest_price) / latest_price
            ) * 100

            if expected >= 1:
                signal = 'BUY'
            elif expected <= -1:
                signal = 'SELL'
            else:
                signal = 'HOLD'

            matching_models = 0

            for item in model_targets:
                model_change = (
                    (item['target'] - latest_price) / latest_price
                ) * 100

                if signal == 'BUY' and model_change >= 1:
                    matching_models += 1
                elif signal == 'SELL' and model_change <= -1:
                    matching_models += 1
                elif signal == 'HOLD' and -1 < model_change < 1:
                    matching_models += 1

            confidence = round(
                (matching_models / len(model_targets)) * 100
            )

            signals.append({
                'symbol': stock.symbol,
                'signal': signal,
                'confidence': confidence,
                'price': round(latest_price, 2),
                'target': round(target, 2),
                'expected': round(expected, 2),
            })

        signals.sort(
            key=lambda item: item['confidence'],
            reverse=True
        )

        return Response({
            'signals': signals,
            'disclaimer': (
                'Educational model output. Not investment advice.'
            ),
        })



