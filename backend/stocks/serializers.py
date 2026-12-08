from rest_framework import serializers
from .models import Stock, PriceHistory


class StockSerializer(serializers.ModelSerializer):
    class Meta:
        model = Stock
        fields = ['id', 'symbol', 'name', 'sector']


class PriceHistorySerializer(serializers.ModelSerializer):
    class Meta:
        model = PriceHistory
        fields = ['date', 'open_price', 'high_price', 'low_price',
                  'close_price', 'volume']