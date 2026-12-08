from django.contrib import admin
from .models import Stock, PriceHistory

admin.site.register(Stock)

@admin.register(PriceHistory)
class PriceHistoryAdmin(admin.ModelAdmin):
    list_display = ('stock', 'date', 'close_price', 'volume')
    list_filter = ('stock',)
