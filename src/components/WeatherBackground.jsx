import "./WeatherBackground.css";

function WeatherBackground({ weather }) {
  const condition =
    weather?.weather?.[0]?.main?.toLowerCase() || "default";

  const isNight =
    weather?.weather?.[0]?.icon?.endsWith("n") || false;

  const showClouds = [
    "clouds",
    "rain",
    "drizzle",
    "thunderstorm",
  ].includes(condition);

  const showRain = [
    "rain",
    "drizzle",
    "thunderstorm",
  ].includes(condition);

  const showMist = [
    "mist",
    "fog",
    "haze",
    "smoke",
  ].includes(condition);

  return (
    <div
      className={`weather-background ${isNight ? "night" : "day"}`}
      aria-hidden="true"
    >
      {/* Sun */}
      {!isNight && condition === "clear" && (
        <div className="background-sun" />
      )}

      {/* Moon and stars */}
      {isNight && (
        <>
          <div className="background-moon" />

          <div className="background-stars">
            {Array.from({ length: 35 }, (_, index) => (
              <span
                key={index}
                className="background-star"
                style={{
                  left: `${(index * 37) % 100}%`,
                  top: `${(index * 17) % 100}%`,
                  animationDelay: `${index % 5}s`,
                }}
              />
            ))}
          </div>
        </>
      )}

      {/* Moving clouds */}
      {showClouds && (
        <>
          <div className="background-cloud cloud-one" />
          <div className="background-cloud cloud-two" />
          <div className="background-cloud cloud-three" />
          <div className="background-cloud cloud-four" />
        </>
      )}

      {/* Falling rain */}
      {showRain && (
        <div className="background-rain">
          {Array.from({ length: 40 }, (_, index) => (
            <span
              key={index}
              className="raindrop"
              style={{
                left: `${(index * 13) % 100}%`,
                animationDelay: `${(index % 10) * 0.15}s`,
                animationDuration: `${0.7 + (index % 5) * 0.1}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Falling snow */}
      {condition === "snow" && (
        <div className="background-snow">
          {Array.from({ length: 35 }, (_, index) => (
            <span
              key={index}
              className="snowflake"
              style={{
                left: `${(index * 19) % 100}%`,
                animationDelay: `${index % 8}s`,
                animationDuration: `${5 + (index % 6)}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Fog and mist */}
      {showMist && (
        <>
          <div className="background-mist mist-one" />
          <div className="background-mist mist-two" />
        </>
      )}
    </div>
  );
}

export default WeatherBackground;