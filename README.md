
# Weather Dashboard

## COMP3123 – Full Stack Development I – Lab Test 2

**Student Name:** Khaila Franco  
**Student ID:** 101364236  
**Course:** COMP3123 – Full Stack Development I  

## Project Links

- [GitHub Repository](https://github.com/guiellefranco/101364236_comp3123_labtest2)
- [Live Application – Vercel](https://101364236comp3123labtest2-psi.vercel.app)

## Project Description

Weather Dashboard is a responsive React web application that allows users to search for cities around the world and retrieve current weather information using the OpenWeatherMap API.

The application displays Toronto's weather by default and allows users to search for other cities. The interface dynamically changes its background based on weather conditions and whether it is daytime or nighttime in the selected location.

## Technologies Used

- React
- JavaScript
- Vite
- HTML5 and CSS3
- RxJS
- Lucide React
- OpenWeatherMap API
- Postman
- Git and GitHub
- Vercel

## Features

- Real-time weather information
- Dynamic city search
- Default weather display for Toronto
- Weather icons and descriptions
- Dynamic weather backgrounds
- Daytime and nighttime themes
- Responsive desktop and mobile layouts
- Loading indicator
- Dismissible error messages
- RxJS Observables for asynchronous API requests

## Weather Information Displayed

- City and country
- Current temperature
- Feels-like temperature
- Weather conditions
- Humidity
- Wind speed
- Atmospheric pressure
- Visibility
- Minimum and maximum temperatures
- Cloud coverage
- Wind direction
- Sunrise and sunset
- Latitude and longitude
- Sea-level pressure
- Ground-level pressure
- Last updated local time

## React Concepts Implemented

| Concept | Implementation |
|---|---|
| Functional Components | App and WeatherBackground components |
| State | useState manages weather data, search input, loading and errors |
| Effects | useEffect retrieves Toronto weather on initial load |
| Props | Weather data is passed to the WeatherBackground component |
| RxJS | Observables and subscriptions manage asynchronous weather requests |
| Conditional Rendering | Displays loading indicators, errors and weather information |

## API Information

This application uses the OpenWeatherMap Current Weather Data API.

**API Provider:** OpenWeatherMap

**Documentation:** https://openweathermap.org/current

**HTTP Method:** GET

**Endpoint:**

```text
https://api.openweathermap.org/data/2.5/weather
```

### Query Parameters

| Parameter | Description | Example |
|---|---|---|
| q | City name and optional country code | Toronto,CA |
| appid | OpenWeatherMap API key | YOUR_API_KEY |
| units | Temperature measurement system | metric |

### Example Request

```text
https://api.openweathermap.org/data/2.5/weather?q=Toronto,CA&appid=YOUR_API_KEY&units=metric
```

The API returns weather information in JSON format. The application retrieves this information using the Fetch API and wraps the request in an RxJS Observable.

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- OpenWeatherMap API key

### 1. Clone the repository

```bash
git clone https://github.com/guiellefranco/101364236_comp3123_labtest2.git
cd 101364236_comp3123_labtest2
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory using the provided `.env.example` file.

```bash
cp .env.example .env
```

Add your OpenWeatherMap API key:

```env
VITE_WEATHER_API_KEY=your_api_key_here
```

### 4. Start the application

```bash
npm run dev
```

Open the application at:

```text
http://localhost:5173
```

### 5. Run code validation

```bash
npm run lint
```

### 6. Create a production build

```bash
npm run build
```

## Application Screenshots

### 1. Default Weather – Toronto

Displays the current weather information for Toronto when the application initially loads.

![Toronto Weather](screenshots/toronto.png)

### 2. City Search – Manila

Demonstrates the search functionality and dynamically updated weather information.

![Manila Weather](screenshots/manila.png)

### 3. City Search – London

Demonstrates weather retrieval for another international city.

![London Weather](screenshots/london.png)

### 4. Error Handling

Displays a user-friendly error message when an invalid city is entered.

![Error Handling](screenshots/error.png)

### 5. Mobile Responsive View

Demonstrates the responsive layout on smaller screens.

![Mobile View](screenshots/mobile.png)

## API Testing with Postman

The OpenWeatherMap API endpoint was tested using Postman. A successful GET request returned a 200 OK response containing weather information in JSON format.

![Postman API Testing](screenshots/postman-toronto.png)

## Deployment

The application was successfully deployed to Vercel.

**Live Application:** https://101364236comp3123labtest2-psi.vercel.app

![Vercel Deployment](screenshots/vercel-deployment.png)

## Notes and Assumptions

- Toronto, Canada, is the default location.
- An internet connection and a valid OpenWeatherMap API key are required.
- Temperatures are displayed in degrees Celsius.
- Wind speed is converted from metres per second to kilometres per hour.
- Visibility is converted from metres to kilometres.
- Sunrise, sunset and weather update times are displayed using the selected city's local timezone.
- Weather backgrounds are determined by API weather conditions and day/night icon codes.
- Optional pressure measurements are displayed as N/A when unavailable.
- Internal API identifiers and response codes are not displayed because they are not relevant to the user.
- The application focuses on current weather conditions rather than extended forecasts.
- The `.env` file is excluded from version control. The `.env.example` file provides the required environment variable configuration.
- Vite environment variables are included in the client-side build and should not be considered private secrets.

## Author

**Khaila Franco**  
Student ID: 101364236  
COMP3123 – Full Stack Development I  
Lab Test 2 – Weather Dashboard