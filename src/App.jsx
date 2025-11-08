import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import FarmerDashboard from './pages/FarmerDashboard';
import ExpertDashboard from './pages/ExpertDashboard';
import AdminDashboard from './pages/AdminDashboard';
import PublicPortal from './pages/PublicPortal';
import CommunitySection from './pages/CommunitySection';
import ResourceLibrary from './pages/ResourceLibrary';
import ExpertsPage from './pages/ExpertsPage';
import { UserProvider } from './context/UserContext';

function App() {
  return (
    <UserProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/farmer-dashboard" element={<FarmerDashboard />} />
            <Route path="/expert-dashboard" element={<ExpertDashboard />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/explore" element={<PublicPortal />} />
            <Route path="/community" element={<CommunitySection />} />
            <Route path="/resources" element={<ResourceLibrary />} />
            <Route path="/experts" element={<ExpertsPage />} />
          </Routes>
        </div>
      </Router>
    </UserProvider>
  );
}

export default App;
