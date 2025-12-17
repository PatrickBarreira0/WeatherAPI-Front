### Configuração do Front-End

1.  Navegue até a pasta do projeto React:
    ```bash
    cd weather-frontend
    ```

2.  Instale as dependências:
    ```bash
    npm install
    ```

3.  Configure as variáveis de ambiente:
    - Certifique-se de que existe um arquivo `.env` na pasta `weather-frontend`
    - O arquivo deve conter:
      ```
      REACT_APP_API_KEY="senha"
      REACT_APP_API_URL=http://localhost:5283/weather
      ```
    - Ajuste o `REACT_APP_API_KEY` para corresponder ao valor configurado no `appsettings.json` do backend
    - Ajuste o `REACT_APP_API_URL` se a API estiver rodando em uma porta diferente

4.  Execute a aplicação:
    ```bash
    npm start
    ```
    *O navegador abrirá em `http://localhost:3000`.*

---

## Como Testar

### Via Aplicação (React)
1.  Digite o nome de uma cidade (ex: "Paris", "Sao Paulo") no campo de texto.
2.  Clique em "Buscar".
3.  Os dados (Temperatura, Ícone, Região) serão exibidos.