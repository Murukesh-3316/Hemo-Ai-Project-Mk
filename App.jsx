import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './Navigation';
import Auth from './Auth';
import Dashboard from './Dashboard';
import Upload from './Upload';
import History from './History';
import Profile from './Profile';

const AppContent = () => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/';

  return (
    <>
      {!isAuthPage && <Navigation />}

      <Routes>
        <Route path="/" element={<Auth />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/history" element={<History />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
