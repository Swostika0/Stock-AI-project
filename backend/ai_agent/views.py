
import os
import re
import json
import time

from google import genai

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from stocks.models import Stock, NewsArticle
from stocks.predictor import MODELS, backtest_mape
from stocks.views import SignalsView


class AIAgentStatusView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response({
            "status": "success",
            "message": "AI Agent backend is connected!"
        })


class GeminiChatView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        message = request.data.get("message", "").strip()

        if not message:
            return Response(
                {"error": "Please enter a message."},
                status=400
            )

        if len(message) > 2000:
            return Response(
                {"error": "Message is too long."},
                status=400
            )

        api_key = os.getenv("GEMINI_API_KEY")

        if not api_key:
            return Response(
                {"error": "Gemini API key is not configured."},
                status=503
            )

        try:
            # Find stock symbol in user's question.
            symbols = list(
                Stock.objects.values_list("symbol", flat=True)
            )

            mentioned_symbol = next(
                (
                    symbol for symbol in symbols
                    if re.search(
                        rf"\b{re.escape(symbol)}\b",
                        message,
                        re.IGNORECASE
                    )
                ),
                None
            )

            stock_context = None

            if mentioned_symbol:
                stock = Stock.objects.get(
                    symbol=mentioned_symbol
                )

                rows = list(
                    stock.prices.order_by("-date").values(
                        "date",
                        "close_price",
                        "volume"
                    )[:120]
                )

                rows.reverse()

                if rows:
                    closes = [
                        float(row["close_price"])
                        for row in rows
                    ]

                    latest_price = closes[-1]
                    model_results = {}

                    if len(closes) >= 90:
                        for name, func in MODELS.items():
                            try:
                                predictions = func(closes, 5)

                                model_results[name] = {
                                    "forecast": [
                                        {
                                            "day": index + 1,
                                            "predicted_close": round(
                                                float(price), 2
                                            )
                                        }
                                        for index, price
                                        in enumerate(predictions)
                                    ],
                                    "backtest_mape": backtest_mape(
                                        func,
                                        closes
                                    )
                                }

                            except Exception as exc:
                                model_results[name] = {
                                    "error": str(exc)
                                }

                    stock_context = {
                        "symbol": stock.symbol,
                        "company_name": stock.name,
                        "sector": stock.sector,
                        "latest_date": str(rows[-1]["date"]),
                        "latest_close": latest_price,
                        "latest_volume": rows[-1]["volume"],
                        "historical_data_points": len(rows),
                        "recent_closing_prices": [
                            {
                                "date": str(row["date"]),
                                "close": float(row["close_price"])
                            }
                            for row in rows[-10:]
                        ],
                        "model_results": model_results
                    }

            # Get latest five news articles.
            news_articles = NewsArticle.objects.select_related(
                "stock"
            ).order_by("-published_at")[:5]

            news_context = [
                {
                    "title": article.title,
                    "content": article.content,
                    "source": article.source,
                    "published_at": str(article.published_at),
                    "stock": (
                        article.stock.symbol
                        if article.stock else "GENERAL NEPSE NEWS"
                    ),
                    "url": article.url
                }
                for article in news_articles
            ]

            # Get existing market signals.
            signals_response = SignalsView().get(request)
            signals_data = signals_response.data

            context = {
                "stock_analysis": stock_context,
                "market_signals": signals_data.get("signals", []),
                "latest_news": news_context
            }

            # Prepare Gemini prompt.
            prompt = (
                "You are an educational NEPSE stock analysis assistant.\n"
                "Use the supplied database information as your source "
                "for stock prices, forecasts, signals and news.\n"
                "Use news only as reported information, not verified "
                "facts beyond the supplied content.\n"
                "Clearly distinguish general NEPSE news from "
                "company-specific news.\n"
                "Do not claim that general news is specifically about "
                "a stock.\n"
                "If no relevant news exists, clearly say so.\n"
                "Never invent stock prices, forecasts or market data.\n"
                "If data is missing, clearly say so.\n"
                "Explain prediction models and their limitations.\n"
                "A lower backtest MAPE means lower historical "
                "percentage error, not guaranteed future accuracy.\n"
                "Do not guarantee future prices or returns.\n"
                "Do not present BUY/SELL/HOLD signals as certain "
                "investment instructions.\n\n"
                f"Database context:\n"
                f"{json.dumps(context, default=str)}\n\n"
                f"User question: {message}"
            )

            client = genai.Client(api_key=api_key)

            response = None

            # Retry temporary Gemini server errors.
            for attempt in range(3):
                try:
                    response = client.models.generate_content(
                        model="gemini-3.5-flash-lite",
                        contents=prompt
                    )
                    break

                except Exception as exc:
                    print(
                        f"Gemini attempt {attempt + 1} failed:",
                        repr(exc)
                    )

                    if attempt == 2:
                        raise

                    time.sleep(2 ** (attempt + 1))

            if response is None or not response.text:
                return Response(
                    {"error": "Gemini returned an empty response."},
                    status=502
                )

            return Response({
                "status": "success",
                "reply": response.text,
                "data": context
            })

        except Exception as exc:
            print("GEMINI ERROR:", repr(exc))

            return Response(
                {
                    "error": (
                        "AI analysis failed. "
                        "Check the backend terminal."
                    )
                },
                status=502
            )
