import { useState } from 'react'

const fields = [
  { name: 'T', label: 'Average Temperature (°C)', placeholder: 'e.g. 25', step: 'any' },
  { name: 'TM', label: 'Maximum Temperature (°C)', placeholder: 'e.g. 35', step: 'any' },
  { name: 'Tm', label: 'Minimum Temperature (°C)', placeholder: 'e.g. 18', step: 'any' },
  { name: 'SLP', label: 'Atmospheric Pressure (hPa)', placeholder: 'e.g. 1015', step: 'any' },
  { name: 'H', label: 'Average Humidity (%)', placeholder: 'e.g. 70', step: 'any' },
  { name: 'VV', label: 'Average Visibility (km)', placeholder: 'e.g. 2.5', step: 'any' },
  { name: 'V', label: 'Average Wind Speed (km/h)', placeholder: 'e.g. 6.5', step: 'any' },
  { name: 'VM', label: 'Maximum Wind Speed (km/h)', placeholder: 'e.g. 15', step: 'any' },
]

const initialValues = Object.fromEntries(fields.map((f) => [f.name, '']))

function PredictionForm({ onSubmit, loading }) {
  const [values, setValues] = useState(initialValues)

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(values)
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-grid">
        {fields.map((field) => (
          <div className="form-group" key={field.name}>
            <label htmlFor={field.name}>{field.label}</label>
            <input
              type="number"
              id={field.name}
              name={field.name}
              step={field.step}
              placeholder={field.placeholder}
              value={values[field.name]}
              onChange={handleChange}
              required
            />
          </div>
        ))}
      </div>
      <button className="btn-predict" type="submit" disabled={loading}>
        {loading ? 'Predicting...' : 'Predict Air Quality'}
      </button>
    </form>
  )
}

export default PredictionForm
