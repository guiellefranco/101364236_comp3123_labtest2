import { defer } from "rxjs";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

// Retrieve current weather information by city name
export const getWeather = async (city) => {
    const response = await fetch(
        `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );

    if (!response.ok) {
        if (response.status === 404) {
            throw new Error("City not found.");
        }

        if (response.status === 401) {
            throw new Error("Invalid or inactive API key.");
        }

        throw new Error("Unable to retrieve weather data.");
    }

    return await response.json();
};

// Create an Observable for weather API requests
export const getWeatherObservable = (cityName) => {
  return defer(() => getWeather(cityName));
};