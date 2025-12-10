// src/components/Calendar.jsx
import React, { useState } from 'react';

const Calendar = ({ visits }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek };
  };

  const isVisitDay = (day) => {
    const dateStr = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      day
    ).toISOString().split('T')[0];
    
    return visits.some(visit => visit.date === dateStr);
  };

  const changeMonth = (direction) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1));
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentDate);
  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  const days = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(<div key={`empty-${i}`} style={styles.emptyDay}></div>);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(
      <div
        key={day}
        style={{
          ...styles.day,
          ...(isVisitDay(day) ? styles.visitDay : {}),
        }}
      >
        {day}
      </div>
    );
  }

  return (
    <div>
      <div style={styles.header}>
        <button onClick={() => changeMonth(-1)} style={styles.navBtn}>←</button>
        <h2 style={styles.monthTitle}>{monthName}</h2>
        <button onClick={() => changeMonth(1)} style={styles.navBtn}>→</button>
      </div>
      <div style={styles.weekDays}>
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} style={styles.weekDay}>{day}</div>
        ))}
      </div>
      <div style={styles.calendar}>{days}</div>
      <div style={styles.legend}>
        <span style={styles.legendItem}>
          <span style={{...styles.legendBox, background: '#3498db'}}></span>
          Gym Visit
        </span>
      </div>
    </div>
  );
};

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  monthTitle: {
    fontSize: '24px',
  },
  navBtn: {
    padding: '10px 20px',
    fontSize: '20px',
  },
  weekDays: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 1fr)',
    gap: '5px',
    marginBottom: '10px',
  },
  weekDay: {
    textAlign: 'center',
    fontWeight: 'bold',
    padding: '10px',
    borderBottom: '2px solid #2c2c2c',
  },
  calendar: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 1fr)',
    gap: '5px',
  },
  day: {
    aspectRatio: '1',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '2px solid #2c2c2c',
    background: '#fff',
    fontWeight: 'bold',
  },
  emptyDay: {
    aspectRatio: '1',
  },
  visitDay: {
    background: '#3498db',
    color: '#fff',
    position: 'relative',
  },
  legend: {
    marginTop: '20px',
    display: 'flex',
    gap: '20px',
    justifyContent: 'center',
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  legendBox: {
    width: '20px',
    height: '20px',
    border: '2px solid #2c2c2c',
  },
};

export default Calendar;