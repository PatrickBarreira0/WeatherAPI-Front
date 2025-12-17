import axios from 'axios';

const getErrorMessage = (error) => {
  if (error.response) {
    const status = error.response.status;
    const errorMessage = typeof error.response.data === 'string' 
      ? error.response.data 
      : error.response.data?.message || error.response.data?.error || 'Erro desconhecido';

    switch (status) {
      case 400:
        return 'Requisição inválida, verifique se o lugar existe e tente novamente.';
      case 401:
        return 'Acesso não autorizado. Verifique sua chave de API.';
      case 403:
        return 'Acesso negado. Permissões insuficientes.';
      case 404:
        return errorMessage;
      case 429:
        return 'Muitas requisições. Por favor, aguarde um momento.';
      case 500:
      case 502:
      case 503:
      case 504:
        return 'Erro no servidor. Tente novamente mais tarde.';
      default:
        return `Erro ao buscar dados: ${status} - ${errorMessage}`;
    }
  } else if (error.request) {
    if (error.code === 'ECONNABORTED') {
      return 'Tempo de resposta excedido. Verifique sua conexão.';
    } else if (error.code === 'ERR_NETWORK') {
      return 'Erro de rede. Verifique sua conexão com a internet.';
    } else {
      return 'Não foi possível conectar ao servidor. Verifique se a API está rodando.';
    }
  } else {
    return `Erro inesperado: ${error.message || 'Erro desconhecido'}`;
  }
};

const api = axios.create({
  timeout: 10000,
  headers: {
    'X-API-Key': process.env.REACT_APP_API_KEY
  }
});

api.interceptors.request.use(
  (config) => {
    if (config.headers && !config.headers['X-API-Key']) {
      config.headers['X-API-Key'] = process.env.REACT_APP_API_KEY;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const userFriendlyError = new Error(getErrorMessage(error));
    userFriendlyError.originalError = error;
    return Promise.reject(userFriendlyError);
  }
);

export default api;

