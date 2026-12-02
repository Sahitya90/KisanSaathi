
import React, { useState } from 'react';
import { Sprout, TrendingUp, CloudRain, Thermometer, MapPin, CalendarDays, FlaskConical, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './YieldPrediction.css';

const API_URL = 'http://localhost:5000/api';

const crops = [
  'Cassava',
  'Maize',
  'Plantains and others',
  'Potatoes',
  'Rice, paddy',
  'Sorghum',
  'Soybeans',
  'Sweet potatoes',
  'Wheat',
  'Yams'
];

export default function YieldPrediction() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    area: 'India',
    item: 'Maize',
    year: '2013',
    average_rain_fall_mm_per_year: '',
    pesticides_tonnes: '',
    avg_temp: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

    setResult(null);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const payload = {
        area: formData.area.trim(),
        item: formData.item,
        year: Number(formData.year),
        average_rain_fall_mm_per_year: Number(formData.average_rain_fall_mm_per_year),
        pesticides_tonnes: Number(formData.pesticides_tonnes),
        avg_temp: Number(formData.avg_temp)
      };

      const response = await fetch(`${API_URL}/predict-yield`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Unable to predict crop yield.');
      }

      setResult(data);

    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="yield-page">

      <div className="yield-header">
        <button
          className="yield-back-button"
          onClick={() => navigate('/')}
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="yield-heading">
          <div className="yield-icon">
            <TrendingUp size={30} />
          </div>

          <div>
            <h1>Crop Yield Prediction</h1>
            <p>
              Estimate agricultural crop yield using historical climate
              and agricultural data.
            </p>
          </div>
        </div>
      </div>

      <div className="yield-content">

        <div className="yield-form-card">

          <div className="yield-card-heading">
            <h2>Enter Agricultural Details</h2>
            <p>Provide the following information to generate a prediction.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="yield-form-grid">

              <div className="yield-field">
                <label>
                  <MapPin size={16} />
                  Country
                </label>

                <input
                  type="text"
                  name="area"
                  value={formData.area}
                  onChange={handleChange}
                  placeholder="Enter country name"
                  required
                />
              </div>

              <div className="yield-field">
                <label>
                  <Sprout size={16} />
                  Select Crop
                </label>

                <select
                  name="item"
                  value={formData.item}
                  onChange={handleChange}
                  required
                >
                  {crops.map((crop) => (
                    <option key={crop} value={crop}>
                      {crop}
                    </option>
                  ))}
                </select>
              </div>

              <div className="yield-field">
                <label>
                  <CalendarDays size={16} />
                  Year
                </label>

                <input
                  type="number"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  min="1990"
                  required
                />
              </div>

              <div className="yield-field">
                <label>
                  <CloudRain size={16} />
                  Annual Rainfall (mm)
                </label>

                <input
                  type="number"
                  name="average_rain_fall_mm_per_year"
                  value={formData.average_rain_fall_mm_per_year}
                  onChange={handleChange}
                  placeholder="e.g. 1083"
                  min="0"
                  step="any"
                  required
                />
              </div>

              <div className="yield-field">
                <label>
                  <FlaskConical size={16} />
                  Pesticide Usage (tonnes)
                </label>

                <input
                  type="number"
                  name="pesticides_tonnes"
                  value={formData.pesticides_tonnes}
                  onChange={handleChange}
                  placeholder="Country-level usage"
                  min="0"
                  step="any"
                  required
                />
              </div>

              <div className="yield-field">
                <label>
                  <Thermometer size={16} />
                  Average Temperature (°C)
                </label>

                <input
                  type="number"
                  name="avg_temp"
                  value={formData.avg_temp}
                  onChange={handleChange}
                  placeholder="e.g. 25"
                  step="any"
                  required
                />
              </div>

            </div>

            <div className="yield-notice">
              <strong>Important:</strong> This model uses historical
              country-level data. Rainfall, pesticide usage and temperature
              should represent the country-level dataset, not an individual
              farm. Its source data ends in 2013, so predictions for later
              years are extrapolations and may be unreliable.
            </div>

            {error && (
              <div className="yield-error">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="yield-submit-button"
              disabled={loading}
            >
              {loading ? 'Predicting...' : 'Predict Crop Yield'}
              {!loading && <TrendingUp size={19} />}
            </button>

          </form>
        </div>

        {result && (
          <div className="yield-result-card">

            <div className="yield-result-icon">
              <Sprout size={30} />
            </div>

            <p className="yield-result-label">Predicted Crop Yield</p>

            <h2>{result.predicted_yield_tonnes_ha.toLocaleString('en-IN')} tonnes/ha</h2>

            <div className="yield-result-details">
              <div>
                <span>Selected Crop</span>
                <strong>{result.crop}</strong>
              </div>

              <div>
                <span>Country</span>
                <strong>{result.country}</strong>
              </div>

              <div>
                <span>Yield (kg/ha)</span>
                <strong>
                  {result.predicted_yield_kg_ha.toLocaleString('en-IN')}
                </strong>
              </div>

              <div>
                <span>Yield (hg/ha)</span>
                <strong>
                  {result.predicted_yield_hg_ha.toLocaleString('en-IN')}
                </strong>
              </div>
            </div>

            <p className="yield-result-disclaimer">
              This is a model-generated estimate based on historical
              country-level data, not a guaranteed farm yield.
            </p>

          </div>
        )}

      </div>
    </div>
  );
}
