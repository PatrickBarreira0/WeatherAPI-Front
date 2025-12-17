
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

    if (!city || city.trim() === '') {
      setError('Por favor, digite o nome de uma cidade.');
      return;
    }

    try {
      const apiKey = process.env.REACT_APP_API_KEY;
      const apiUrl = `${process.env.REACT_APP_API_URL}/weather/${city}`;

      const response = await axios.get(apiUrl, {
        headers: {
          'X-API-Key': apiKey
        },
        timeout: 10000
      });

      setWeatherData(response.data);

    } catch (err) {
      if (err.response) {
        const status = err.response.status;
        const errorMessage = typeof err.response.data === 'string' 
          ? err.response.data 
          : err.response.data?.message || err.response.data?.error || 'Erro desconhecido';

        switch (status) {
          case 400:
            setError(`Requisição inválida, verifique se o lugar existe e tente novamente.`);
            break;
          case 401:
            setError('Acesso não autorizado. Verifique sua chave de API.');
            break;
          case 403:
            setError('Acesso negado. Permissões insuficientes.');
            break;
          case 404:
            setError(`Cidade não encontrada. Verifique o nome e tente novamente.`);
            break;
          case 429:
            setError('Muitas requisições. Por favor, aguarde um momento.');
            break;
          case 500:
          case 502:
          case 503:
          case 504:
            setError('Erro no servidor. Tente novamente mais tarde.');
            break;
          default:
            setError(`Erro ao buscar dados: ${status} - ${errorMessage}`);
        }
      } else if (err.request) {
        if (err.code === 'ECONNABORTED') {
          setError('Tempo de resposta excedido. Verifique sua conexão.');
        } else if (err.code === 'ERR_NETWORK') {
          setError('Erro de rede. Verifique sua conexão com a internet.');
        } else {
          setError('Não foi possível conectar ao servidor. Verifique se a API está rodando.');
        }
      } else {
        setError(`Erro inesperado: ${err.message || 'Erro desconhecido'}`);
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