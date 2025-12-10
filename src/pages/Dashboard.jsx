// src/pages/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser, logout } from '../services/auth';
import { getUserData } from '../services/database';
import Calendar from '../components/Calendar';
import Clock from '../components/Clock';
import Leaderboard from '../components/Leaderboard';

const Dashboard = () => {
  const [userData, setUserData] = useState({ visits: [], totalHours: 0 });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = getCurrentUser();

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    if (user) {
      setLoading(true);
      const data = await getUserData(user.id);
      setUserData(data);
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="notebook-page">
      <div style={styles.header}>
        <h1 className="sketch-underline">Welcome, {user?.name}!</h1>
        <div style={styles.headerButtons}>
          <button onClick={() => navigate('/gym-log')} style={styles.logBtn}>
            Log Visit
          </button>
          <button onClick={handleLogout} style={styles.logoutBtn}>
            Logout
          </button>
        </div>
      </div>

      {loading ? (
        <div style={styles.loading}>Loading your data...</div>
      ) : (
        <div style={styles.grid}>
          <div className="notebook-card">
            <h2 style={styles.sectionTitle}>📊 Your Stats</h2>
            <div style={styles.stats}>
              <div style={styles.statCard}>
                <div style={styles.statValue}>{userData.visits.length}</div>
                <div style={styles.statLabel}>Total Visits</div>
              </div>
              <div style={styles.statCard}>
                <div style={styles.statValue}>{userData.totalHours.toFixed(1)}</div>
                <div style={styles.statLabel}>Total Hours</div>
              </div>
            </div>
          </div>

          <div className="notebook-card">
            <Clock />
          </div>

          <div className="notebook-card" style={styles.fullWidth}>
            <Calendar visits={userData.visits} />
          </div>

          <div className="notebook-card" style={styles.fullWidth}>
            <h2 style={styles.sectionTitle}>📝 Recent Visits</h2>
            <div style={styles.visitList}>
              {userData.visits.slice(0, 5).map((visit) => (
                <div key={visit.id} style={styles.visitItem}>
                  <span style={styles.visitDate}>
                    {new Date(visit.date).toLocaleDateString('en-US', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                  <span style={styles.visitDuration}>{visit.duration} hours</span>
                </div>
              ))}
              {userData.visits.length === 0 && (
                <div style={styles.emptyState}>
                  <p style={styles.emptyText}>No visits logged yet!</p>
                  <button onClick={() => navigate('/gym-log')} style={styles.startBtn}>
                    Log Your First Visit
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="notebook-card" style={styles.fullWidth}>
            <Leaderboard />
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
    flexWrap: 'wrap',
    gap: '20px',
  },
  headerButtons: {
    display: 'flex',
    gap: '10px',
  },
  logBtn: {
    padding: '10px 20px',
    background: '#3498db',
    color: '#fff',
    border: '2px solid #2980b9',
  },
  logoutBtn: {
    padding: '10px 20px',
    background: '#e74c3c',
    color: '#fff',
    border: '2px solid #c0392b',
  },
  loading: {
    textAlign: 'center',
    fontSize: '24px',
    padding: '100px',
    color: '#3498db',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px',
  },
  fullWidth: {
    gridColumn: '1 / -1',
  },
  sectionTitle: {
    fontSize: '24px',
    marginBottom: '20px',
    borderBottom: '2px solid #2c2c2c',
    paddingBottom: '10px',
  },
  stats: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
  },
  statCard: {
    textAlign: 'center',
    padding: '20px',
    border: '3px dashed #2c2c2c',
  },
  statValue: {
    fontSize: '48px',
    fontWeight: 'bold',
    color: '#3498db',
  },
  statLabel: {
    fontSize: '14px',
    marginTop: '5px',
  },
  visitList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  visitItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px',
    border: '2px solid #2c2c2c',
    background: '#fff',
  },
  visitDate: {
    fontSize: '16px',
    fontWeight: 'bold',
  },
  visitDuration: {
    fontSize: '16px',
    color: '#3498db',
  },
  emptyState: {
    textAlign: 'center',
    padding: '40px',
  },
  emptyText: {
    color: '#999',
    fontSize: '18px',
    marginBottom: '20px',
  },
  startBtn: {
    padding: '15px 30px',
    fontSize: '16px',
    background: '#3498db',
    color: '#fff',
    border: '2px solid #2980b9',
  },
};

export default Dashboard;