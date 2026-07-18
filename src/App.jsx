import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

// Layout
import Sidebar from './components/Navigation/Sidebar';
import Header from './components/Navigation/Header';
import AIAssistant from './components/AI/AIAssistant';

// Pages
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Tournaments from './pages/Tournaments';
import LiveMatch from './pages/LiveMatch';
import CrowdMonitoring from './pages/CrowdMonitoring';
import StadiumMap from './pages/StadiumMap';
import TicketManagement from './pages/TicketManagement';
import SecurityCenter from './pages/SecurityCenter';
import Analytics from './pages/Analytics';
import Notifications from './pages/Notifications';
import Settings from './pages/Settings';

// Style
import './styles/global.css';

const LayoutWrapper = () => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Check if landing page
  const isLanding = location.pathname === '/';

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  if (isLanding) {
    return (
      <Routes>
        <Route path="/" element={<Landing />} />
      </Routes>
    );
  }

  return (
    <div className="app-container">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      <div className={`main-content ${sidebarOpen ? '' : 'collapsed'}`}>
        <Header sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/tournaments" element={<Tournaments />} />
            <Route path="/live-match" element={<LiveMatch />} />
            <Route path="/crowd" element={<CrowdMonitoring />} />
            <Route path="/stadium-map" element={<StadiumMap />} />
            <Route path="/tickets" element={<TicketManagement />} />
            <Route path="/security" element={<SecurityCenter />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
        <AIAssistant />
      </div>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <Router>
        <LayoutWrapper />
      </Router>
    </AppProvider>
  );
}

export default App;
