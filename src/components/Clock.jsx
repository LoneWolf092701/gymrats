// src/components/Clock.jsx
import React, { useState, useEffect } from 'react';

const Clock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🕐 Current Time</h2>
      <div style={styles.timeDisplay}>{formatTime(time)}</div>
      <div style={styles.dateDisplay}>{formatDate(time)}</div>
    </div>
  );
};

const styles = {
  container: {
    textAlign: 'center',
  },
  title: {
    fontSize: '20px',
    marginBottom: '20px',
    borderBottom: '2px solid #2c2c2c',
    paddingBottom: '10px',
  },
  timeDisplay: {
    fontSize: '48px',
    fontWeight: 'bold',
    fontFamily: 'Courier New, monospace',
    marginBottom: '10px',
    color: '#3498db',
  },
  dateDisplay: {
    fontSize: '16px',
    color: '#666',
  },
};

export default Clock;