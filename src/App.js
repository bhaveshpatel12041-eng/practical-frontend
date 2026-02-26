import React, { useEffect, useState } from 'react';
import axios from 'axios';
import logo from './logo.svg';
import './App.css';

function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
        const response = await axios.get(`${apiUrl}/hello`);
        setData(response.data);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1>API Integration</h1>

        {loading && <p>Loading data from backend...</p>}
        {error && <p style={{ color: '#ff6b6b' }}>Error: {error}</p>}
        {data && (
          <div className="api-response" style={{
            background: 'rgba(255, 255, 255, 0.1)',
            padding: '20px',
            borderRadius: '10px',
            backdropFilter: 'blur(5px)',
            marginTop: '20px'
          }}>
            <p>Message from Backend:</p>
            <h2 style={{ color: '#61dafb' }}>{data.message}</h2>
            <p>Status: {data.status}</p>
          </div>
        )}

        <p style={{ marginTop: '30px' }}>
          Edit <code>src/App.js</code> and save to reload.
        </p>
      </header>
    </div>
  );
}

export default App;
