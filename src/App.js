// src/App.jsx
import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import './theme/globalStyles.css';

function App() {
  return (
    <Router basename="/gymrat">
      <AppRoutes />
    </Router>
  );
}

//changes
export default App;