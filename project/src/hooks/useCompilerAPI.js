import { useState, useEffect } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const useCompilerAPI = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const compileQuantum = async (code, options = {}) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/compile/quantum`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code,
          optimize: options.optimize ?? true,
          entanglement_aware: options.entanglement_aware ?? true,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Compilation failed');
      }

      setLoading(false);
      return data;
    } catch (err) {
      setError(err.message);
      setLoading(false);
      throw err;
    }
  };

  const compileClassical = async (code, language = 'c', options = {}) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/compile/classical`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code,
          language,
          optimize: options.optimize ?? true,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Compilation failed');
      }

      setLoading(false);
      return data;
    } catch (err) {
      setError(err.message);
      setLoading(false);
      throw err;
    }
  };

  const getExamples = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/examples`);
      const data = await response.json();
      return data;
    } catch (err) {
      console.error('Failed to fetch examples:', err);
      return { quantum: [], classical: [], assembly: [] };
    }
  };

  const healthCheck = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/health`);
      const data = await response.json();
      return data;
    } catch (err) {
      console.error('Health check failed:', err);
      return { status: 'unhealthy' };
    }
  };

  return {
    compileQuantum,
    compileClassical,
    getExamples,
    healthCheck,
    loading,
    error,
  };
};
