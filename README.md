# Stock AI – NEPSE Stock Prediction and Analysis System

## Overview

Stock AI is a web-based stock market prediction and analysis platform designed for the Nepal Stock Exchange (NEPSE).

It combines machine learning, financial sentiment analysis, and generative AI to help users explore stock market trends and understand relevant market information.

## Key Features

- User registration and login.
- Stock price prediction using multiple machine learning models.
- Model comparison using historical backtesting and MAPE.
- Financial news sentiment analysis using FinBERT.
- Automatic sentiment processing when news articles are saved.
- AI-powered market analysis using Google Gemini.
- Storage of generated stock predictions.
- Financial news analysis.

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Python, Django, Django REST Framework |
| Database | PostgreSQL |
| Machine Learning | Scikit-learn, XGBoost, Statsmodels |
| Sentiment Analysis | FinBERT, Transformers, PyTorch |
| Generative AI | Google Gemini API |
| Version Control | Git and GitHub |

## Project Structure

```text
Stock-AI-project/
├── backend/
│   ├── backend/
│   ├── stocks/
│   ├── ai_agent/
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   └── stock-ai/
└── README.md
```
## Installation and Setup

### Prerequisites

- Python 3.10 or later
- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone git@github.com:Swostika0/Stock-AI-project.git
cd Stock-AI-project
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it in Git Bash:

```bash
source venv/Scripts/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure PostgreSQL database settings and environment variables.

Run migrations:

```bash
python manage.py migrate
```

Start the backend server:

```bash
python manage.py runserver
```

Backend URL: `http://127.0.0.1:8000/`

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend/stock-ai
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend URL: `http://localhost:5173/`

## Environment Variables

Create a local `.env` file in the appropriate backend location and configure the required variables.

```env
SECRET_KEY=your_django_secret_key
DEBUG=True
DB_NAME=your_database_name
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_HOST=localhost
DB_PORT=5432
GEMINI_API_KEY=your_gemini_api_key
```

**Important:** Never commit your `.env` file or expose API keys and secret credentials in a public repository.
## Machine Learning Models

Stock AI supports the following forecasting models:

| Model | Description |
|---|---|
| Linear Regression | Models trends in historical stock prices |
| Moving Average | Uses the average of recent closing prices |
| Naive Forecasting | Uses the latest closing price as the forecast |
| ARIMA | Analyzes time-series patterns |
| XGBoost | Uses gradient-boosted decision trees for forecasting |

Model performance is evaluated using Mean Absolute Percentage Error (MAPE) through historical backtesting.

## Sentiment Analysis

The platform uses FinBERT, a financial-domain language model based on BERT, to analyze financial news.

It classifies news into three sentiment categories:

- Positive
- Negative
- Neutral

The model also generates confidence scores for each sentiment category. Sentiment results are stored in the database.

## AI Analyst

The AI Analyst integrates Google's Gemini API to answer stock market-related questions.

It uses available stock information, prediction context, and recent news articles to generate contextual responses.

## Limitations

- Stock market predictions are estimates and cannot guarantee future prices.
- Prediction accuracy depends on the quality and availability of historical data.
- Public holidays and unexpected market events may affect trading-date calculations.
- Sentiment analysis depends on the context and quality of available news.
- AI-generated responses may contain inaccuracies.

## Future Enhancements

- Integration of LSTM and other deep learning models.
- Real-time NEPSE data integration.
- Improved news and social media data collection.
- Additional technical indicators and visualizations.
- Enhanced model evaluation and optimization.

## Team

**Project:** Stock AI – NEPSE Stock Prediction and Analysis System

**Developed as an academic project.**

### Team Members

- Add team member names here.

---

*Stock AI aims to combine machine learning and artificial intelligence to make NEPSE stock market analysis more accessible and informative.*