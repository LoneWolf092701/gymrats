// src/components/Leaderboard.jsx
import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getLeaderboardData } from '../services/database';

const Leaderboard = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = () => {
    const leaderboardData = getLeaderboardData();
    setData(leaderboardData.sort((a, b) => b.hours - a.hours));
  };

  return (
    <div>
      <h2 style={styles.title}>🏆 Leaderboard</h2>
      
      <div style={styles.chartContainer}>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2c2c2c" />
            <XAxis dataKey="name" stroke="#2c2c2c" />
            <YAxis stroke="#2c2c2c" />
            <Tooltip 
              contentStyle={{
                border: '2px solid #2c2c2c',
                background: '#fff',
                fontFamily: 'Courier New, monospace',
              }}
            />
            <Legend />
            <Bar dataKey="hours" fill="#3498db" stroke="#2c2c2c" strokeWidth={2} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={styles.table}>
        <div style={styles.tableHeader}>
          <div style={styles.headerCell}>Rank</div>
          <div style={styles.headerCell}>Name</div>
          <div style={styles.headerCell}>Total Hours</div>
          <div style={styles.headerCell}>Visits</div>
        </div>
        {data.map((user, index) => (
          <div key={user.name} style={styles.tableRow}>
            <div style={styles.cell}>
              {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : index + 1}
            </div>
            <div style={styles.cell}>{user.name}</div>
            <div style={styles.cell}>{user.hours.toFixed(1)}</div>
            <div style={styles.cell}>{user.visits}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  title: {
    fontSize: '24px',
    marginBottom: '20px',
    borderBottom: '2px solid #2c2c2c',
    paddingBottom: '10px',
  },
  chartContainer: {
    marginBottom: '30px',
    padding: '20px',
    background: '#fff',
    border: '2px solid #2c2c2c',
  },
  table: {
    border: '2px solid #2c2c2c',
    background: '#fff',
  },
  tableHeader: {
    display: 'grid',
    gridTemplateColumns: '80px 1fr 120px 100px',
    background: '#f0f0f0',
    fontWeight: 'bold',
    borderBottom: '2px solid #2c2c2c',
  },
  headerCell: {
    padding: '15px',
    borderRight: '2px solid #2c2c2c',
  },
  tableRow: {
    display: 'grid',
    gridTemplateColumns: '80px 1fr 120px 100px',
    borderBottom: '1px solid #d4d4d4',
  },
  cell: {
    padding: '15px',
    borderRight: '1px solid #d4d4d4',
    display: 'flex',
    alignItems: 'center',
  },
};

export default Leaderboard;