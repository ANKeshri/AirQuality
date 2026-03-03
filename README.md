# Air Quality Prediction — New Delhi

Predict **PM2.5 concentration** for New Delhi using weather parameters. Built with a **Flask REST API** backend and a **React (Vite)** frontend.

---

## Table of Contents

- [Overview](#overview)
- [Data Source & Collection](#data-source--collection)
- [Project Architecture](#project-architecture)
- [Models Trained & Compared](#models-trained--compared)
- [Features Used](#features-used)
- [Tech Stack](#tech-stack)
- [Installation & Setup](#installation--setup)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Future Scope](#future-scope)

---

## Overview

Air pollution is a major health concern, especially in cities like **New Delhi**. This project predicts the daily **PM2.5** (Particulate Matter ≤ 2.5 µm) concentration based on weather features such as temperature, humidity, wind speed, and atmospheric pressure.

The model is trained on **6 years of historical data (2013–2018)** scraped from [tutiempo.net](https://en.tutiempo.net/) for the **New Delhi / Safdarjung** weather station (Station Code: **421820 / VIDD**).

---

## Data Source & Collection

| Source | Description |
|--------|-------------|
| **tutiempo.net** | Monthly weather data (temperature, humidity, pressure, visibility, wind) scraped as HTML pages |
| **CPCB / AQI CSVs** | Hourly PM2.5 readings from air quality monitoring stations in New Delhi |

### Data Pipeline

1. **`Html_script.py`** — Scrapes monthly weather HTML pages from tutiempo.net for station 421820 (2013–2018) and saves them to `Data/Html_Data/`
2. **`dataextractfile.py`** — Alternative data extraction script
3. **`Plot_AQI.py`** — Converts hourly PM2.5 readings from `Data/AQI/` into daily averages
4. **`Extract_combine.py`** — Parses the HTML files with BeautifulSoup, extracts weather features, merges them with daily PM2.5 averages, and produces the final dataset `Data/Real-Data/Real_Combine.csv`

---

## Project Architecture

```
┌──────────────────────┐       HTTP POST        ┌──────────────────────┐
│   React Frontend     │  ──────────────────►   │   Flask API          │
│   (Vite, port 5173)  │                        │   (port 5000)        │
│                      │  ◄──────────────────   │                      │
│   8 weather inputs   │    JSON { pm25,        │   Loads              │
│   → Submit form      │      category }        │   randomforest.pkl   │
└──────────────────────┘                        └──────────────────────┘
```

---

## Models Trained & Compared

Seven regression models were trained and evaluated across four Jupyter notebooks:

| # | Model | Notebook | RMSE | R² Score |
|---|-------|----------|------|----------|
| 1 | Linear Regression | `Linear Regression.ipynb` | 82.20 | — |
| 2 | Ridge Regression | `Ridge and Lasso Regression.ipynb` | — | — |
| 3 | Lasso Regression | `Ridge and Lasso Regression.ipynb` | 82.20 | — |
| 4 | Decision Tree | `Decision Tree .ipynb` | 76.30 | — |
| 5 | **Random Forest** | `Random Forest, Xgboost and Knn Regressor.ipynb` | **59.38** | ~0.59 |
| 6 | **XGBoost** | `Random Forest, Xgboost and Knn Regressor.ipynb` | **46.03** | — |
| 7 | KNN Regressor | `Random Forest, Xgboost and Knn Regressor.ipynb` | 70.89 | — |

> **Random Forest** is currently deployed in the app (`randomforest.pkl`), trained with the following hyperparameters after GridSearchCV:
> - `n_estimators = 700`
> - `max_depth = 20`
> - `max_features = 'sqrt'`
> - `min_samples_split = 15`
> - `min_samples_leaf = 1`

---

## Features Used

The model takes **8 weather parameters** as input:

| Feature | Description | Unit |
|---------|-------------|------|
| **T** | Average Temperature | °C |
| **TM** | Maximum Temperature | °C |
| **Tm** | Minimum Temperature | °C |
| **SLP** | Atmospheric Pressure at Sea Level | hPa |
| **H** | Average Relative Humidity | % |
| **VV** | Average Visibility | km |
| **V** | Average Wind Speed | km/h |
| **VM** | Maximum Sustained Wind Speed | km/h |

**Target:** PM2.5 concentration (µg/m³)

### Air Quality Categories (output)

| PM2.5 Range | Category |
|-------------|----------|
| 0 – 50 | Good |
| 51 – 100 | Moderate |
| 101 – 150 | Unhealthy for Sensitive Groups |
| 151 – 200 | Unhealthy |
| 201 – 300 | Very Unhealthy |
| 300+ | Hazardous |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React, Vite, CSS |
| **Backend** | Flask, Flask-CORS |
| **ML** | scikit-learn (RandomForestRegressor) |
| **Data Processing** | Pandas, NumPy, BeautifulSoup |
| **Notebooks** | Jupyter (model training & evaluation) |
| **Scraping** | Requests, BeautifulSoup |

---

## Installation & Setup

### Prerequisites

- Python 3.9+
- Node.js 18+
- npm

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/Air-Quality-Prediction.git
cd Air-Quality-Prediction/AQI-Predict
```

### 2. Set up Python backend

```bash
python -m venv .venv

# Windows
.\.venv\Scripts\Activate.ps1

# macOS / Linux
source .venv/bin/activate

pip install -r requirements.txt
pip install flask-cors scikit-learn
```

### 3. Train the model (if `randomforest.pkl` is missing or incompatible)

```bash
python train_model.py
```

### 4. Start the Flask API

```bash
python app.py
```

The API will start at `http://127.0.0.1:5000`.

### 5. Set up React frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will start at `http://localhost:5173`.

---

## Usage

1. Open the React app in your browser.
2. Enter the 8 weather parameters (temperature, humidity, pressure, etc.).
3. Click **Predict**.
4. The app displays the predicted **PM2.5 value** and the corresponding **air quality category** with color coding.

### API Endpoint

```
POST /api/predict
Content-Type: application/json

{
  "T": 25, "TM": 32, "Tm": 18,
  "SLP": 1010, "H": 65,
  "VV": 3.5, "V": 8.2, "VM": 20
}

Response:
{
  "pm25": 142.37,
  "category": "Unhealthy for Sensitive Groups"
}
```

---

## Project Structure

```
AQI-Predict/
├── app.py                          # Flask REST API (serves predictions)
├── train_model.py                  # Retrain the Random Forest model
├── randomforest.pkl                # Trained model (pickle)
├── requirements.txt                # Python dependencies
├── README.md
│
├── Html_script.py                  # Scrape weather HTML from tutiempo.net
├── dataextractfile.py              # Alternative data extractor
├── Extract_combine.py              # Parse HTML + merge with PM2.5 → Real_Combine.csv
├── Plot_AQI.py                     # Convert hourly PM2.5 to daily averages
│
├── Decision Tree .ipynb            # Decision Tree model training
├── Linear Regression.ipynb         # Linear Regression model training
├── Ridge and Lasso Regression.ipynb# Ridge & Lasso model training
├── Random Forest, Xgboost and Knn Regressor.ipynb  # RF, XGB, KNN training
│
├── Data/
│   ├── AQI/                        # Hourly PM2.5 CSVs (2013–2018)
│   ├── Html_Data/                  # Scraped weather HTML (12 files/year × 6 years)
│   └── Real-Data/                  # Final merged datasets
│       └── Real_Combine.csv        # 733 rows × 9 columns (training data)
│
└── frontend/                       # React + Vite frontend
    ├── src/
    │   ├── App.jsx                 # Main component
    │   ├── App.css                 # Styling
    │   └── components/
    │       ├── PredictionForm.jsx   # Input form
    │       └── Result.jsx           # Prediction display
    ├── package.json
    └── vite.config.js
```

---

## Future Scope

- Switch to **XGBoost** (best RMSE: 46.03) for improved accuracy
- Add support for **multiple cities** (not just New Delhi)
- Fetch **real-time weather data** from an API instead of manual input
- Deploy to **AWS / Vercel / Render** for production
- Add **historical trend visualization** with charts
- Build the React app for production and serve via Flask 
