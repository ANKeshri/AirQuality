import AqiGauge from './AqiGauge'

function Result({ data, onReset }) {
  const { pm25, category } = data

  return (
    <div className="result-panel">
      <div className="gauge-container">
        <AqiGauge value={pm25} category={category} />
      </div>

      <div className="result-info">
        <p className="result-aqi-label">Current Air Quality Prediction</p>
        <p className="result-pm25">PM2.5: <strong>{pm25} µg/m³</strong></p>
      </div>

      <div className="result-city">
        <h2>New Delhi, India</h2>
      </div>

      <div className="result-extras">
        <div className="forecast-row">
          <div className="forecast-item">
            <span className="forecast-label">Forecast AQI</span>
            <span className="forecast-dot" style={{ background: getCategoryColor(category) }}></span>
            <span className="forecast-text">{category}</span>
          </div>
        </div>
      </div>

      <div className="result-actions">
        <button className="btn-predict-again" onClick={onReset}>
          Predict Again
        </button>
      </div>
    </div>
  )
}

function getCategoryColor(category) {
  const map = {
    'Good': '#00e400',
    'Moderate': '#ffff00',
    'Unhealthy for Sensitive Groups': '#ff7e00',
    'Unhealthy': '#ff0000',
    'Very Unhealthy': '#8f3f97',
    'Hazardous': '#7e0023',
  }
  return map[category] || '#7e0023'
}

export default Result
