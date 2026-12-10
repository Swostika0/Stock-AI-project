
from django.urls import path

from .views import (
    StockListView,
    StockPricesView,
    PredictView,
    CompareView,
    SignalsView,
)
from .auth import RegisterView, MeView

urlpatterns = [
    path('auth/register/', RegisterView.as_view()),
    path('auth/me/', MeView.as_view()),

    path('stocks/', StockListView.as_view()),
    path('stocks/<str:symbol>/prices/', StockPricesView.as_view()),

    path('predict/<str:symbol>/compare/', CompareView.as_view()),
    path('predict/<str:symbol>/', PredictView.as_view()),

    path('signals/', SignalsView.as_view()),
]
