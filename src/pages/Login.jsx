// src/pages/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/auth';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(username, password);
    
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="notebook-page">
      <div style={styles.container}>
        <div className="notebook-card" style={styles.card}>
          <h1 style={styles.title} className="sketch-underline">
            Gym Tracker
          </h1>
          
          <p style={styles.subtitle}>Login to track your progress</p>
          
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Username:</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                style={styles.input}
                required
              />
            </div>
            
            <div style={styles.inputGroup}>
              <label style={styles.label}>Password:</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                style={styles.input}
                required
              />
            </div>
            
            {error && <div style={styles.error}>{error}</div>}
            
            <button type="submit" style={styles.button}>
              Login
            </button>
          </form>
          
          <div style={styles.credentials}>
            <p style={styles.credTitle}>Test Credentials:</p>
            <p>User 1: user1 / pass1</p>
            <p>User 2: user2 / pass2</p>
            <p>User 3: user3 / pass3</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 'calc(100vh - 80px)',
    padding: '20px',
  },
  card: {
    maxWidth: '450px',
    width: '100%',
  },
  title: {
    fontSize: '48px',
    textAlign: 'center',
    marginBottom: '10px',
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: '30px',
    fontSize: '18px',
    color: '#666',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '16px',
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
  },
  button: {
    width: '100%',
    padding: '15px',
    fontSize: '18px',
    marginTop: '10px',
  },
  error: {
    color: '#e74c3c',
    textAlign: 'center',
    padding: '10px',
    border: '2px solid #e74c3c',
    background: '#ffe6e6',
  },
  credentials: {
    marginTop: '30px',
    padding: '15px',
    background: '#fff44f',
    border: '2px dashed #2c2c2c',
    fontSize: '14px',
  },
  credTitle: {
    fontWeight: 'bold',
    marginBottom: '10px',
  },
};

export default Login;