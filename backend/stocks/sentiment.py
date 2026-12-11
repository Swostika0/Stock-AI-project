import re
import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification

MODEL_NAME = "ProsusAI/finbert"

tokenizer = None
model = None


def load_finbert():
    global tokenizer, model

    if tokenizer is None or model is None:
        tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
        model = AutoModelForSequenceClassification.from_pretrained(MODEL_NAME)
        model.eval()

    return tokenizer, model


def analyze_with_finbert(text):
    tokenizer, model = load_finbert()

    inputs = tokenizer(
        text,
        return_tensors="pt",
        truncation=True,
        max_length=512
    )

    with torch.no_grad():
        outputs = model(**inputs)
        probabilities = torch.softmax(outputs.logits, dim=1)[0]

    labels = model.config.id2label

    scores = {
        str(labels[i]).lower(): float(probabilities[i])
        for i in range(len(probabilities))
    }

    positive = scores.get("positive", 0.0)
    negative = scores.get("negative", 0.0)
    neutral = scores.get("neutral", 0.0)

    sentiment = max(
        ["positive", "negative", "neutral"],
        key=lambda label: {
            "positive": positive,
            "negative": negative,
            "neutral": neutral
        }[label]
    )

    return {
        "sentiment": sentiment,
        "positive_score": round(positive, 4),
        "negative_score": round(negative, 4),
        "neutral_score": round(neutral, 4)
    }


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


def analyze_with_lexicon(text):
    words = re.findall(r"\b[a-zA-Z]+\b", text.lower())

    positive_count = sum(word in POSITIVE_WORDS for word in words)
    negative_count = sum(word in NEGATIVE_WORDS for word in words)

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

    return {
        "sentiment": "positive" if positive_count > negative_count else "negative",
        "positive_score": round(positive_score, 4),
        "negative_score": round(negative_score, 4),
        "neutral_score": 0.0
    }


def analyze_sentiment(text):
    try:
        return analyze_with_finbert(text)
    except Exception as error:
        print(f"FinBERT unavailable; using lexicon fallback: {error}")
        return analyze_with_lexicon(text)