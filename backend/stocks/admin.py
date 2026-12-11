
from django.contrib import admin
from .models import (
    Stock,
    PriceHistory,
    NewsArticle,
    SocialPost,
    SentimentResult,
    PredictionResult,
)


@admin.register(Stock)
class StockAdmin(admin.ModelAdmin):
    list_display = ('symbol', 'name', 'sector')
    search_fields = ('symbol', 'name')


@admin.register(PriceHistory)
class PriceHistoryAdmin(admin.ModelAdmin):
    list_display = ('stock', 'date', 'close_price', 'volume')
    list_filter = ('stock',)


@admin.register(NewsArticle)
class NewsArticleAdmin(admin.ModelAdmin):
    list_display = ('title', 'stock', 'source', 'published_at')
    search_fields = ('title', 'content')


@admin.register(SocialPost)
class SocialPostAdmin(admin.ModelAdmin):
    list_display = ('platform', 'stock', 'author', 'published_at')
    list_filter = ('platform',)


@admin.register(SentimentResult)
class SentimentResultAdmin(admin.ModelAdmin):
    list_display = (
        'model_name',
        'sentiment',
        'positive_score',
        'negative_score',
        'neutral_score',
    )
    list_filter = ('model_name', 'sentiment')


@admin.register(PredictionResult)
class PredictionResultAdmin(admin.ModelAdmin):
    list_display = (
        'stock',
        'model_name',
        'target_date',
        'predicted_price',
        'actual_price',
    )
    list_filter = ('stock', 'model_name')
