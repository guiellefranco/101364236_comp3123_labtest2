import { useState, useEffect } from "react";
import { getWeather } from "./services/weatherService";
import "./App.css";

function App() {
  // const [weather, setWeather] = useState(null);
  const [weather, setWeather] = useState({
    name: "Toronto",
    sys: {
      country: "CA",
      sunrise: 1796301000,
      sunset: 1796334000,
    },
    main: {
      temp: 3,
      feels_like: -2,
      humidity: 78,
      pressure: 1018,
      temp_min: 1,
      temp_max: 5,
    },
    weather: [
      {
        main: "Clouds",
        description: "overcast clouds",
        icon: "04d",
      },
    ],
    wind: {
      speed: 5,
      deg: 240,
    },
    visibility: 10000,
    clouds: {
      all: 100,
    },
    timezone: -18000,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState("");

  // Retrieve weather information
  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError("");

    try {
      const data = await getWeather(cityName);
      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  // Load Toronto weather by default
  // useEffect(() => {
  //   fetchWeather("Toronto,CA");
  // }, []);

  // Temporary useEffect to simulate loading state for the default weather data
  useEffect(() => {
    setLoading(false);
  }, []);

  // Handle city search
  const handleSearch = (event) => {
    event.preventDefault();

    if (!city.trim()) {
      setError("Please enter a city name.");
      return;
    }

    fetchWeather(city.trim());
    setCity("");
  };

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
          {/* Current weather */}
          <div className="current-weather">
            <h2>
              {weather.name}, {weather.sys.country}
            </h2>

            <img
              className="weather-icon"
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
              alt={weather.weather[0].description}
            />

            <h1>{Math.round(weather.main.temp)}°C</h1>
            <p className="weather-description">
              {weather.weather[0].description}
            </p>
            <p>Feels like {Math.round(weather.main.feels_like)}°C</p>
          </div>

          {/* Detailed weather information */}
          <div className="weather-details">
            <div className="detail-card">
              <h3>Humidity</h3>
              <p>{weather.main.humidity}%</p>
            </div>

            <div className="detail-card">
              <h3>Wind Speed</h3>
              <p>{(weather.wind.speed * 3.6).toFixed(1)} km/h</p>
            </div>

            <div className="detail-card">
              <h3>Pressure</h3>
              <p>{weather.main.pressure} hPa</p>
            </div>

            <div className="detail-card">
              <h3>Visibility</h3>
              <p>{(weather.visibility / 1000).toFixed(1)} km</p>
            </div>

            <div className="detail-card">
              <h3>Minimum Temperature</h3>
              <p>{Math.round(weather.main.temp_min)}°C</p>
            </div>

            <div className="detail-card">
              <h3>Maximum Temperature</h3>
              <p>{Math.round(weather.main.temp_max)}°C</p>
            </div>

            <div className="detail-card">
              <h3>Cloud Coverage</h3>
              <p>{weather.clouds.all}%</p>
            </div>

            <div className="detail-card">
              <h3>Wind Direction</h3>
              <p>{weather.wind.deg}°</p>
            </div>

            <div className="detail-card">
              <h3>Sunrise</h3>
              <p>
                {new Date(
                  (weather.sys.sunrise + weather.timezone) * 1000,
                ).toLocaleTimeString("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                  timeZone: "UTC",
                })}
              </p>
            </div>

            <div className="detail-card">
              <h3>Sunset</h3>
              <p>
                {new Date(
                  (weather.sys.sunset + weather.timezone) * 1000,
                ).toLocaleTimeString("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                  timeZone: "UTC",
                })}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
