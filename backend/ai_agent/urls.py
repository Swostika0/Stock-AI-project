
from django.urls import path
from .views import AIAgentStatusView

urlpatterns = [
    path('', AIAgentStatusView.as_view(), name='ai-agent-status'),
]
