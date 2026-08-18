import { useState } from "react";
import CityList from "./CityList";
import CityForecast from "./CityForecast";
import "./App.css";

function App() {
  const [selectedCity, setSelectedCity] = useState("");

  const cities = ["NewYork", "London", "Tokyo"];

  function handleCitySelect(city) {
    setSelectedCity(city);
  }

  function handleBack() {
    setSelectedCity("");
  }

  return (
    <div className="app">
      <h1>React Weather App</h1>

      {!selectedCity && (
        <CityList
          cities={cities}
          onCitySelect={handleCitySelect}
        />
      )}

      {selectedCity && (
        <CityForecast
          selectedCity={selectedCity}
          onBack={handleBack}
        />
      )}
    </div>
  );
}

export default App;