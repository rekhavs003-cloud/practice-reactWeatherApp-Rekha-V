import { useEffect, useRef, useState } from "react";

const weatherData = {
  NewYork: {
    summary: "Sunny, 25°C",
    details: "Clear skies throughout the day with mild temperatures.",
  },

  London: {
    summary: "Cloudy, 18°C",
    details: "Overcast with occasional light rain in the afternoon.",
  },

  Tokyo: {
    summary: "Rainy, 22°C",
    details: "Continuous rain expected throughout the day.",
  },
};

function CityForecast({ selectedCity, onBack }) {
  const [weather, setWeather] = useState(null);

  const detailsRef = useRef(null);

  useEffect(() => {
    if (selectedCity) {
      setWeather(weatherData[selectedCity]);
    }
  }, [selectedCity]);

  function handleViewDetails() {
    detailsRef.current.scrollIntoView({
      behavior: "smooth",
    });
  }

  if (!selectedCity) {
    return null;
  }

  if (!weather) {
    return <p>Weather data not found.</p>;
  }

  return (
    <div>
      <h2>{selectedCity} Weather</h2>

      <p>{weather.summary}</p>

      <button onClick={handleViewDetails}>
        View Details
      </button>

      <div ref={detailsRef}>
        <h3>Detailed Weather</h3>
        <p>{weather.details}</p>
      </div>

      <button onClick={onBack}>
        Back
      </button>
    </div>
  );
}

export default CityForecast;