
import React, { useState } from 'react'; 
import api from './api';
import './App.css';           

function App() {
 
  const [city, setCity] = useState(''); 
  const [weatherData, setWeatherData] = useState(null); 
  const [error, setError] = useState('');

  const fetchWeather = async () => {
    setWeatherData(null); 
    setError(''); 

    if (!city || city.trim() === '') {
      setError('Por favor, digite o nome de uma cidade.');
      return;
    }

    try {
      const apiUrl = `${process.env.REACT_APP_API_URL}/weather/${city}`;
      const response = await api.get(apiUrl);
      setWeatherData(response.data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Consulte a Previsão do Tempo</h1>
        <div className="search-container">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Digite o nome da cidade"
          />
          <button onClick={fetchWeather}>Buscar</button>
        </div>

        {error && <p className="error">{error}</p>}

        {weatherData && (
          <div className="weather-info">
            <h2>{weatherData.city}, {weatherData.region} - {weatherData.country}</h2>
            <div className="weather-details">
              <img src={weatherData.iconUrl} alt={weatherData.condition} />
              <p className="temperature">{weatherData.tempC}°C</p>
              <p className="condition">{weatherData.condition}</p>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;