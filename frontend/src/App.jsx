import { useState } from 'react'
import PredictionForm from './components/PredictionForm'
import Result from './components/Result'
import './App.css'

function App() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handlePredict = async (formData) => {
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await fetch('http://127.0.0.1:5000/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!response.ok) throw new Error('Prediction failed. Make sure Flask server is running.')

      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      {!result ? (
        <div className="container form-view">
          <div className="header">
            <h1 className="title">Air Quality Index Prediction</h1>
            <p className="subtitle">
              Predict PM2.5 concentration based on weather parameters (New Delhi)
            </p>
          </div>
          <div className="form-body">
            <PredictionForm onSubmit={handlePredict} loading={loading} />
            {error && <div className="error-box">{error}</div>}
          </div>
        </div>
      ) : (
        <div className="container result-view">
          <Result data={result} onReset={() => setResult(null)} />
        </div>
      )}
    </div>
  )
}

export default App
