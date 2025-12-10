// src/pages/GymLog.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser, logout } from '../services/auth';
import { getUserData, addVisit, deleteVisit } from '../services/database';

const GymLog = () => {
  const [userData, setUserData] = useState({ visits: [], totalHours: 0 });
  const [selectedDate, setSelectedDate] = useState('');
  const [duration, setDuration] = useState('');
  const [loading, setLoading] = useState(false);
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

  const handleAddVisit = async (e) => {
    e.preventDefault();
    if (selectedDate && duration) {
      setLoading(true);
      try {
        await addVisit(user.id, selectedDate, parseFloat(duration));
        await loadUserData();
        setSelectedDate('');
        setDuration('');
      } catch (error) {
        alert('Error adding visit. Please try again.');
      }
      setLoading(false);
    }
  };

  const handleDeleteVisit = async (visitId) => {
    if (window.confirm('Delete this visit?')) {
      setLoading(true);
      try {
        await deleteVisit(visitId);
        await loadUserData();
      } catch (error) {
        alert('Error deleting visit. Please try again.');
      }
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
        <h1 className="sketch-underline">Gym Visit Log</h1>
        <div style={styles.headerButtons}>
          <button onClick={() => navigate('/dashboard')} style={styles.navBtn}>
            Dashboard
          </button>
          <button onClick={handleLogout} style={styles.logoutBtn}>
            Logout
          </button>
        </div>
      </div>

      <div style={styles.grid}>
        <div className="notebook-card">
          <h2 style={styles.sectionTitle}>📝 Add New Visit</h2>
          <form onSubmit={handleAddVisit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Date:</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                max={new Date().toISOString().split('T')[0]}
                required
              />
            </div>
            
            <div style={styles.inputGroup}>
              <label style={styles.label}>Duration (hours):</label>
              <input
                type="number"
                step="0.5"
                min="0.5"
                max="10"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="e.g., 2.5"
                required
              />
            </div>
            
            <button type="submit" style={styles.addBtn} disabled={loading}>
              {loading ? 'Adding...' : 'Add Visit'}
            </button>
          </form>
        </div>

        <div className="notebook-card">
          <h2 style={styles.sectionTitle}>📊 Your Summary</h2>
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

        <div className="notebook-card" style={styles.fullWidth}>
          <h2 style={styles.sectionTitle}>📋 All Visits</h2>
          {loading ? (
            <p style={styles.loadingText}>Loading...</p>
          ) : (
            <div style={styles.visitList}>
              {userData.visits.map((visit) => (
                <div key={visit.id} style={styles.visitItem}>
                  <div style={styles.visitInfo}>
                    <span style={styles.visitDate}>
                      {new Date(visit.date).toLocaleDateString('en-US', {
                        weekday: 'short',
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                    <span style={styles.visitDuration}>{visit.duration} hours</span>
                  </div>
                  <button
                    onClick={() => handleDeleteVisit(visit.id)}
                    style={styles.deleteBtn}
                    disabled={loading}
                  >
                    Delete
                  </button>
                </div>
              ))}
              {userData.visits.length === 0 && (
                <p style={styles.emptyText}>No visits recorded yet. Add your first gym visit!</p>
              )}
            </div>
          )}
        </div>
      </div>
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
  navBtn: {
    padding: '10px 20px',
  },
  logoutBtn: {
    padding: '10px 20px',
    background: '#e74c3c',
    color: '#fff',
    border: '2px solid #c0392b',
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
  addBtn: {
    padding: '15px',
    fontSize: '16px',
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
    maxHeight: '500px',
    overflowY: 'auto',
  },
  visitItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px',
    border: '2px solid #2c2c2c',
    background: '#fff',
  },
  visitInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
  },
  visitDate: {
    fontSize: '16px',
    fontWeight: 'bold',
  },
  visitDuration: {
    fontSize: '14px',
    color: '#666',
  },
  deleteBtn: {
    padding: '10px 20px',
    background: '#e74c3c',
    color: '#fff',
    border: '2px solid #c0392b',
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    padding: '40px',
    fontSize: '18px',
  },
  loadingText: {
    textAlign: 'center',
    padding: '40px',
    fontSize: '18px',
    color: '#3498db',
  },
};

export default GymLog;