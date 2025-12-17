
import React, { useState } from 'react'; 
import axios from 'axios';
import './App.css';           

function App() {
 
  const [city, setCity] = useState(''); 
  const [weatherData, setWeatherData] = useState(null); 
  const [error, setError] = useState('');

  const fetchWeather = async () => {
    setWeatherData(null); 
    setError(''); 

    try {
      const apiKey = process.env.REACT_APP_API_KEY;
      const apiUrl = `${process.env.REACT_APP_API_URL}/weather/${city}`;

      const response = await axios.get(apiUrl, {
        headers: {
          'X-API-Key': apiKey
        }
      });

      setWeatherData(response.data);

    } catch (err) {
      if (err.response) {
        setError(`Erro ao buscar dados: ${err.response.status} - ${err.response.data}`);
      } else {
        setError('Não foi possível conectar ao servidor. Verifique se a API está rodando.');
      }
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