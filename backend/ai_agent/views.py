
import os

from google import genai
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated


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
            client = genai.Client(api_key=api_key)

            response = client.models.generate_content(
                model="gemini-3.5-flash-lite",
                contents=(
                    "You are an educational NEPSE stock analysis assistant. "
                    "Explain stock market concepts clearly. "
                    "Never invent live stock prices or market data. "
                    "Do not guarantee future prices or returns.\n\n"
                    f"User question: {message}"
                )
            )

            return Response({
                "status": "success",
                "reply": response.text
            })

        except Exception as e:
            print("GEMINI ERROR:", repr(e))

            return Response(
                {"error": "Gemini request failed. Check backend terminal."},
                status=502
            )
