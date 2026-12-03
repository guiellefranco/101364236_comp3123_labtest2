import { useState, useEffect } from "react";
import { getWeatherObservable } from "./services/weatherService";
import "./App.css";
import {
  Droplets,
  Wind,
  Gauge,
  Eye,
  ThermometerSnowflake,
  ThermometerSun,
  Cloud,
  Compass,
  Sunrise,
  Sunset,
} from "lucide-react";
import WeatherBackground from "./components/WeatherBackground";

function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState("");

  // Retrieve weather data using an RxJS Observable
  const fetchWeather = (cityName) => {
    setLoading(true);
    setError("");

    return getWeatherObservable(cityName).subscribe({
      next: (data) => {
        setWeather(data);
      },
      error: (err) => {
        setError(err.message);
        setWeather(null);
        setLoading(false);
      },
      complete: () => {
        setLoading(false);
      },
    });
  };

  // Fetch Toronto weather on initial load using RxJS
  useEffect(() => {
    const subscription = getWeatherObservable("Toronto,CA").subscribe({
      next: (data) => {
        setWeather(data);
      },
      error: (err) => {
        setError(err.message);
        setWeather(null);
        setLoading(false);
      },
      complete: () => {
        setLoading(false);
      },
    });

    // Clean up the subscription when the component unmounts
    return () => subscription.unsubscribe();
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

  // Determine the theme based on the current weather condition
  const weatherTheme = weather?.weather?.[0]?.main?.toLowerCase() || "default";

  // Determine whether it is nighttime in the selected city
  const isNight = weather?.weather?.[0]?.icon?.endsWith("n") || false;

  return (
    <div
      className={`weather-app theme-${weatherTheme} ${isNight ? "night-mode" : ""}`}
    >
      <WeatherBackground weather={weather} />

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

      {/* Loading indicator */}
      {loading && (
        <div className="loading-container" role="status">
          <div className="loading-spinner" aria-hidden="true"></div>
          <h3>Fetching weather information</h3>
          <p>Please wait a moment...</p>
        </div>
      )}

      {/* Error message */}
      {error && (
        <div className="error-container" role="alert">
          <div className="error-icon">!</div>

          <div className="error-content">
            <h3>Unable to retrieve weather</h3>
            <p>{error}</p>
          </div>

          <button
            className="error-close"
            onClick={() => setError("")}
            aria-label="Dismiss error message"
            type="button"
          >
            ×
          </button>
        </div>
      )}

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
              <Droplets className="detail-icon" />
              <h3>Humidity</h3>
              <p>{weather.main.humidity}%</p>
            </div>

            <div className="detail-card">
              <Wind className="detail-icon" />
              <h3>Wind Speed</h3>
              <p>{(weather.wind.speed * 3.6).toFixed(1)} km/h</p>
            </div>

            <div className="detail-card">
              <Gauge className="detail-icon" />
              <h3>Pressure</h3>
              <p>{weather.main.pressure} hPa</p>
            </div>

            <div className="detail-card">
              <Eye className="detail-icon" />
              <h3>Visibility</h3>
              <p>{(weather.visibility / 1000).toFixed(1)} km</p>
            </div>

            <div className="detail-card">
              <ThermometerSnowflake className="detail-icon" />
              <h3>Minimum Temperature</h3>
              <p>{Math.round(weather.main.temp_min)}°C</p>
            </div>

            <div className="detail-card">
              <ThermometerSun className="detail-icon" />
              <h3>Maximum Temperature</h3>
              <p>{Math.round(weather.main.temp_max)}°C</p>
            </div>

            <div className="detail-card">
              <Cloud className="detail-icon" />
              <h3>Cloud Coverage</h3>
              <p>{weather.clouds.all}%</p>
            </div>

            <div className="detail-card">
              <Compass className="detail-icon" />
              <h3>Wind Direction</h3>
              <p>{weather.wind.deg}°</p>
            </div>

            <div className="detail-card">
              <Sunrise className="detail-icon" />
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
              <Sunset className="detail-icon" />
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

            {/* Additional API information */}

            <div className="detail-card">
              <h3>Latitude</h3>
              <p>{weather.coord.lat.toFixed(2)}°</p>
            </div>

            <div className="detail-card">
              <h3>Longitude</h3>
              <p>{weather.coord.lon.toFixed(2)}°</p>
            </div>

            <div className="detail-card">
              <h3>Sea-Level Pressure</h3>
              <p>
                {weather.main.sea_level != null
                  ? `${weather.main.sea_level} hPa`
                  : "N/A"}
              </p>
            </div>

            <div className="detail-card">
              <h3>Ground-Level Pressure</h3>
              <p>
                {weather.main.grnd_level != null
                  ? `${weather.main.grnd_level} hPa`
                  : "N/A"}
              </p>
            </div>

            <div className="detail-card">
              <h3>Last Updated (Local)</h3>
              <p>
                {new Date(
                  (weather.dt + weather.timezone) * 1000,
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

      {/* Footer */}
      <footer className="weather-footer">
        <p>
          Weather data provided by{" "}
          <a
            href="https://openweathermap.org/"
            target="_blank"
            rel="noopener noreferrer"
          >
            OpenWeatherMap
          </a>
        </p>

        <p>Developed by Khaila Franco | COMP3123</p>

        <p>© {new Date().getFullYear()} Weather Dashboard</p>
      </footer>
    </div>
  );
}

export default App;
