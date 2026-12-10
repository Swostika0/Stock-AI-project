
from datetime import timedelta

import numpy as np
from sklearn.linear_model import LinearRegression
from statsmodels.tsa.arima.model import ARIMA


def next_trading_dates(last_date, n):
    """NEPSE trades Sunday-Thursday. Public holidays are not handled."""
    dates, d = [], last_date
    while len(dates) < n:
        d += timedelta(days=1)
        if d.weekday() not in (4, 5):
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


def arima_forecast(closes, days):
    """Forecast future closing prices using ARIMA(5, 1, 0)."""
    values = np.asarray(closes, dtype=float)

    if len(values) < 30:
        raise ValueError("ARIMA requires at least 30 observations.")

    model = ARIMA(
        values,
        order=(5, 1, 0),
        enforce_stationarity=False,
        enforce_invertibility=False,
    )

    fitted = model.fit()
    predictions = fitted.forecast(steps=days)

    return predictions.tolist()


MODELS = {
    'linear': linear_forecast,
    'moving_avg': moving_average_forecast,
    'naive': naive_forecast,
    'arima': arima_forecast,
}


def backtest_mape(func, closes, horizon=5, tests=60):
    """Walk-forward test: predict and compare against actual prices."""
    errors = []

    for i in range(tests):
        cut = len(closes) - horizon - i

        if cut < 60:
            break

        try:
            pred = func(closes[:cut], horizon)[-1]
            actual = closes[cut + horizon - 1]

            if actual <= 0 or not np.isfinite(pred):
                continue

            errors.append(abs(pred - actual) / actual * 100)

        except Exception:
            continue

    return round(float(np.mean(errors)), 2) if errors else None
