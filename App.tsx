
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import QueueManager from './components/QueueManager';
import AppointmentManager from './components/AppointmentManager';
import DoctorManager from './components/DoctorManager';
import MainLayout from './components/MainLayout';
import { AppProvider } from './contexts/AppContext';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AppProvider>
      <HashRouter>
        {isAuthenticated ? (
          <MainLayout onLogout={handleLogout}>
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/queue" element={<QueueManager />} />
              <Route path="/appointments" element={<AppointmentManager />} />
              <Route path="/doctors" element={<DoctorManager />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </MainLayout>
        ) : (
          <Routes>
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        )}
      </HashRouter>
    </AppProvider>
  );
}

export default App;
