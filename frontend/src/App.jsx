import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import VitalsScanner from './pages/VitalsScanner';
import History from './pages/History';
import InfoPage from './pages/Info';
import SymptomChecker from './pages/SymptomChecker';
import Emergency from './pages/Emergency';
import Contacts from './pages/Contacts';
import Assistant from './pages/Assistant';
import Report from './pages/Report';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/scan" element={<VitalsScanner />} />
        <Route path="/assistant" element={<Assistant />} />
        <Route path="/symptoms" element={<SymptomChecker />} />
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/history" element={<History />} />
        <Route path="/info" element={<InfoPage />} />
        <Route path="/report" element={<Report />} />
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </Router>
  );
}

export default App;