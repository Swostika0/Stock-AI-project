
import re


POSITIVE_WORDS = {
    "gain", "gains", "growth", "profit", "profits",
    "increase", "increased", "rise", "rises", "rising",
    "bullish", "positive", "strong", "success",
    "approval", "approved", "dividend", "recovery",
    "improve", "improved", "surge", "surges"
}

NEGATIVE_WORDS = {
    "loss", "losses", "decline", "declined", "fall",
    "falls", "falling", "bearish", "negative",
    "decrease", "decreased", "weak", "crash",
    "crisis", "risk", "risks", "debt", "warning",
    "uncertainty", "drop", "drops"
}


def analyze_sentiment(text):
    words = re.findall(r"\b[a-zA-Z]+\b", text.lower())

    positive_count = sum(
        word in POSITIVE_WORDS for word in words
    )

    negative_count = sum(
        word in NEGATIVE_WORDS for word in words
    )

    total = positive_count + negative_count

    if total == 0 or positive_count == negative_count:
        return {
            "sentiment": "neutral",
            "positive_score": 0.0,
            "negative_score": 0.0,
            "neutral_score": 1.0
        }

    positive_score = positive_count / total
    negative_score = negative_count / total

    if positive_count > negative_count:
        sentiment = "positive"
    else:
        sentiment = "negative"

    return {
        "sentiment": sentiment,
        "positive_score": round(positive_score, 4),
        "negative_score": round(negative_score, 4),
        "neutral_score": 0.0
    }
