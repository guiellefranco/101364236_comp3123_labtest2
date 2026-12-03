import { useState, useEffect } from 'react'
import { getWeather } from './services/weatherService'
import './App.css'

function App() {
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  // Retrieve weather information
  const fetchWeather = async (city) => {
    setLoading(true)
    setError('')

    try {
      const data = await getWeather(city)
      setWeather(data)
    } catch (err) {
      setError(err.message)
      setWeather(null)
    } finally {
      setLoading(false)
    }
  }

  // Load Toronto weather when the application starts
  useEffect(() => {
    fetchWeather('Toronto,CA')
  }, [])

  return (
    <div className="weather-app">
      <header>
        <h1>Weather Dashboard</h1>
        <p>Explore current weather conditions around the world.</p>
      </header>

      {loading && <p>Loading weather information...</p>}

      {error && <p>{error}</p>}

      {weather && (
        <div className="weather-card">
          <h2>{weather.name}, {weather.sys.country}</h2>
          <h1>{Math.round(weather.main.temp)}°C</h1>
          <p>{weather.weather[0].description}</p>
        </div>
      )}
    </div>
  )
}

export default App