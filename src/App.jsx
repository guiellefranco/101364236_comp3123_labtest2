import { useState, useEffect } from 'react'
import { getWeather } from './services/weatherService'
import './App.css'

function App() {
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [city, setCity] = useState('')

  // Retrieve weather information
  const fetchWeather = async (cityName) => {
    setLoading(true)
    setError('')

    try {
      const data = await getWeather(cityName)
      setWeather(data)
    } catch (err) {
      setError(err.message)
      setWeather(null)
    } finally {
      setLoading(false)
    }
  }

  // Load Toronto weather by default
  useEffect(() => {
    fetchWeather('Toronto,CA')
  }, [])

  // Handle city search
  const handleSearch = (event) => {
    event.preventDefault()

    if (!city.trim()) {
      setError('Please enter a city name.')
      return
    }

    fetchWeather(city.trim())
    setCity('')
  }

  return (
    <div className="weather-app">
      <header>
        <h1>Weather Dashboard</h1>
        <p>Explore current weather conditions around the world.</p>
      </header>

      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Enter a city name..."
          value={city}
          onChange={(event) => setCity(event.target.value)}
        />

        <button type="submit" disabled={loading}>
          Search
        </button>
      </form>

      {loading && <p>Loading weather information...</p>}

      {error && <p>{error}</p>}

      {!loading && weather && (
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