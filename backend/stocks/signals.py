from django.db.models.signals import post_save
from django.dispatch import receiver

from .models import NewsArticle, SentimentResult
from .sentiment import analyze_sentiment


@receiver(post_save, sender=NewsArticle)
def analyze_news_sentiment(sender, instance, created, **kwargs):
    text = f"{instance.title}. {instance.content or ''}"

    result = analyze_sentiment(text)

    SentimentResult.objects.update_or_create(
        news_article=instance,
        model_name="finbert",
        defaults=result
    )