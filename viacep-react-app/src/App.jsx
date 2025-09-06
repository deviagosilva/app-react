import { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [cep, setCep] = useState('');
  const [uf, setUf] = useState('');
  const [cidade, setCidade] = useState('');
  const [logradouro, setLogradouro] = useState('');
  const [resultados, setResultados] = useState([]);
  const [erro, setErro] = useState(null);

  const buscarPorCep = async () => {
    if (!cep) return;

    try {
      const response = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
      setResultados([response.data]);
      setErro(null);
    } catch (error) {
      setErro('Erro ao buscar CEP.');
      setResultados([]);
    }
  };

  const buscarPorLocal = async () => {
    if (!uf || !cidade || !logradouro) return;

    try {
      const response = await axios.get(
        `https://viacep.com.br/ws/${uf}/${cidade}/${logradouro}/json/`
      );
      setResultados(response.data);
      setErro(null);
    } catch (error) {
      setErro('Erro ao buscar local.');
      setResultados([]);
    }
  };

  return (
    <div className="app-container">
      <h1>Consulta ViaCEP</h1>

      <div className="form-container">
        <div>
          <label>CEP:</label>
          <input
            type="text"
            value={cep}
            onChange={(e) => setCep(e.target.value)}
            placeholder="Ex: 01001000"
          />
          <button onClick={buscarPorCep}>Buscar por CEP</button>
        </div>

        <hr />

        <div>
          <label>UF:</label>
          <input
            type="text"
            value={uf}
            onChange={(e) => setUf(e.target.value.toUpperCase())}
            placeholder="Ex: SP"
            maxLength={2}
          />
          <label>Cidade:</label>
          <input
            type="text"
            value={cidade}
            onChange={(e) => setCidade(e.target.value)}
            placeholder="Ex: São Paulo"
          />
          <label>Logradouro:</label>
          <input
            type="text"
            value={logradouro}
            onChange={(e) => setLogradouro(e.target.value)}
            placeholder="Ex: Avenida Paulista"
          />
          <button onClick={buscarPorLocal}>Buscar por Local</button>
        </div>
      </div>

      {erro && <p className="erro">{erro}</p>}

      {resultados.length > 0 && (
        <div className="resultados">
          <h2>Resultados:</h2>
          <ul>
            {resultados.map((item, index) => (
              <li key={index}>
                <strong>CEP:</strong> {item.cep} <br />
                <strong>Logradouro:</strong> {item.logradouro} <br />
                <strong>Bairro:</strong> {item.bairro} <br />
                <strong>Cidade:</strong> {item.localidade} <br />
                <strong>UF:</strong> {item.uf}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
