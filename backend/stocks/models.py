
from django.db import models
from django.db.models import Q


class Stock(models.Model):
    symbol = models.CharField(max_length=20, unique=True)
    name = models.CharField(max_length=200, blank=True)
    sector = models.CharField(max_length=100, blank=True)

    class Meta:
        ordering = ['symbol']

    def __str__(self):
        return self.symbol


class PriceHistory(models.Model):
    stock = models.ForeignKey(
        Stock,
        on_delete=models.CASCADE,
        related_name='prices'
    )
    date = models.DateField()
    open_price = models.DecimalField(
        max_digits=12, decimal_places=2, null=True, blank=True
    )
    high_price = models.DecimalField(
        max_digits=12, decimal_places=2, null=True, blank=True
    )
    low_price = models.DecimalField(
        max_digits=12, decimal_places=2, null=True, blank=True
    )
    close_price = models.DecimalField(max_digits=12, decimal_places=2)
    volume = models.BigIntegerField(default=0)

    class Meta:
        unique_together = ('stock', 'date')
        ordering = ['date']

    def __str__(self):
        return f"{self.stock.symbol} {self.date}"


class NewsArticle(models.Model):
    stock = models.ForeignKey(
        Stock,
        on_delete=models.CASCADE,
        related_name='news_articles',
        null=True,
        blank=True
    )
    title = models.CharField(max_length=500)
    content = models.TextField(blank=True)
    source = models.CharField(max_length=200, blank=True)
    url = models.URLField(max_length=1000, blank=True)
    published_at = models.DateTimeField(null=True, blank=True)
    collected_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-published_at']
        indexes = [
            models.Index(fields=['stock', 'published_at']),
        ]

    def __str__(self):
        return self.title


class SocialPost(models.Model):
    stock = models.ForeignKey(
        Stock,
        on_delete=models.CASCADE,
        related_name='social_posts',
        null=True,
        blank=True
    )
    platform = models.CharField(max_length=50)
    external_id = models.CharField(
        max_length=255, null=True, blank=True
    )
    author = models.CharField(max_length=200, blank=True)
    text = models.TextField()
    url = models.URLField(max_length=1000, blank=True)
    published_at = models.DateTimeField(null=True, blank=True)
    collected_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-published_at']
        constraints = [
            models.UniqueConstraint(
                fields=['platform', 'external_id'],
                condition=Q(external_id__isnull=False),
                name='unique_social_post_per_platform'
            )
        ]
        indexes = [
            models.Index(fields=['stock', 'published_at']),
        ]

    def __str__(self):
        return f"{self.platform}: {self.text[:50]}"


class SentimentResult(models.Model):
    SENTIMENT_CHOICES = [
        ('positive', 'Positive'),
        ('negative', 'Negative'),
        ('neutral', 'Neutral'),
    ]

    news_article = models.ForeignKey(
        NewsArticle,
        on_delete=models.CASCADE,
        related_name='sentiment_results',
        null=True,
        blank=True
    )
    social_post = models.ForeignKey(
        SocialPost,
        on_delete=models.CASCADE,
        related_name='sentiment_results',
        null=True,
        blank=True
    )
    model_name = models.CharField(max_length=100)
    sentiment = models.CharField(
        max_length=20,
        choices=SENTIMENT_CHOICES
    )
    positive_score = models.FloatField(default=0)
    negative_score = models.FloatField(default=0)
    neutral_score = models.FloatField(default=0)
    processed_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.CheckConstraint(
                condition=(
                    Q(news_article__isnull=False, social_post__isnull=True)
                    | Q(news_article__isnull=True, social_post__isnull=False)
                ),
                name='sentiment_has_exactly_one_source'
            ),
            models.UniqueConstraint(
                fields=['news_article', 'model_name'],
                condition=Q(news_article__isnull=False),
                name='unique_news_sentiment_per_model'
            ),
            models.UniqueConstraint(
                fields=['social_post', 'model_name'],
                condition=Q(social_post__isnull=False),
                name='unique_social_sentiment_per_model'
            ),
        ]
        ordering = ['-processed_at']

    def __str__(self):
        return f"{self.model_name} - {self.sentiment}"


class PredictionResult(models.Model):
    stock = models.ForeignKey(
        Stock,
        on_delete=models.CASCADE,
        related_name='prediction_results'
    )
    model_name = models.CharField(max_length=100)
    target_date = models.DateField()
    horizon_step = models.PositiveSmallIntegerField(default=1)
    predicted_price = models.DecimalField(
        max_digits=12, decimal_places=2
    )
    actual_price = models.DecimalField(
        max_digits=12, decimal_places=2, null=True, blank=True
    )
    model_version = models.CharField(max_length=100, blank=True)
    metrics = models.JSONField(default=dict, blank=True)
    generated_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-generated_at']
        indexes = [
            models.Index(fields=['stock', 'model_name', 'target_date']),
            models.Index(fields=['generated_at']),
        ]

    def __str__(self):
        return (
            f"{self.stock.symbol} - {self.model_name} "
            f"- {self.target_date}"
        )
