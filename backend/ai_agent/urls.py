
from django.urls import path
from .views import AIAgentStatusView, GeminiChatView

urlpatterns = [
    path('', AIAgentStatusView.as_view(), name='ai-agent-status'),
    path('chat/', GeminiChatView.as_view(), name='ai-agent-chat'),
]
