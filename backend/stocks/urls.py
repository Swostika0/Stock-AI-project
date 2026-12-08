from django.urls import path
from .views import StockListView, StockPricesView, PredictView

urlpatterns = [
    path('stocks/', StockListView.as_view()),
    path('stocks/<str:symbol>/prices/', StockPricesView.as_view()),
    path('predict/<str:symbol>/', PredictView.as_view()),
]