from datetime import timedelta

import numpy as np
from sklearn.linear_model import LinearRegression


def next_trading_dates(last_date, n):
    """NEPSE trades Sunday-Thursday. Public holidays are not handled."""
    dates, d = [], last_date
    while len(dates) < n:
        d += timedelta(days=1)
        if d.weekday() not in (4, 5):   # skip Friday and Saturday
            dates.append(d)
    return dates


def linear_forecast(closes, days, window=60):
    y = np.array(closes[-window:], dtype=float)
    X = np.arange(len(y)).reshape(-1, 1)
    model = LinearRegression().fit(X, y)
    future = np.arange(len(y), len(y) + days).reshape(-1, 1)
    return model.predict(future).tolist()


def moving_average_forecast(closes, days, window=7):
    avg = float(np.mean(closes[-window:]))
    return [avg] * days


def naive_forecast(closes, days):
    return [float(closes[-1])] * days


MODELS = {
    'linear': linear_forecast,
    'moving_avg': moving_average_forecast,
    'naive': naive_forecast,
}


def backtest_mape(func, closes, horizon=5, tests=60):
    """Walk-forward test: pretend we are at an earlier day, predict `horizon`
    days ahead, compare with what really happened. Returns average % error."""
    errors = []
    for i in range(tests):
        cut = len(closes) - horizon - i
        if cut < 60:
            break
        pred = func(closes[:cut], horizon)[-1]
        actual = closes[cut + horizon - 1]
        errors.append(abs(pred - actual) / actual * 100)
    return round(float(np.mean(errors)), 2) if errors else None