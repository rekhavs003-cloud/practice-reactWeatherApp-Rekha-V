function CityList({ cities, onCitySelect }) {
  return (
    <div>
      <h2>Choose a City</h2>

      {cities.map((city) => (
        <button
          key={city}
          onClick={() => onCitySelect(city)}
        >
          {city}
        </button>
      ))}
    </div>
  );
}

export default CityList;