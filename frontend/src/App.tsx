import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './index.css';

interface HealthStatus {
  status: string;
  service: string;
}

function App() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const response = await axios.get<HealthStatus>('http://localhost:8000/health');
        setHealth(response.data);
        setError(null);
      } catch (err) {
        setError('Backend API is not responding');
        console.error('Health check failed:', err);
      } finally {
        setLoading(false);
      }
    };

    checkHealth();
  }, []);

  return (
    <div className="app">
      <h1>SmartViews Dashboard</h1>
      
      <div className="health-status">
        <h2>Backend Status</h2>
        {loading && <p>Checking backend health...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {health && (
          <div>
            <p>Status: <strong>{health.status}</strong></p>
            <p>Service: {health.service}</p>
          </div>
        )}
      </div>

      <p>Welcome to your SmartViews application!</p>
    </div>
  );
}

export default App;