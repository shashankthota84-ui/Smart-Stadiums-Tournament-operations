import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Bell, Shield, Settings, User } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import '../../styles/global.css';

const Header = ({ sidebarOpen, toggleSidebar }) => {
  const navigate = useNavigate();
  const { alerts, weather } = useApp();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const activeAlertsCount = alerts.filter(a => a.status === 'Active').length;

  return (
    <header style={{
      position: 'fixed',
      top: 0,
      right: 0,
      left: sidebarOpen ? '260px' : '80px',
      height: '70px',
      backgroundColor: 'rgba(15, 23, 42, 0.75)',
      backdropFilter: 'var(--glass-blur)',
      borderBottom: '1px solid var(--border-color)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      zIndex: 99,
      transition: 'var(--transition-normal)'
    }}>
      {/* Left section: Collapse Menu & Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button
          onClick={toggleSidebar}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#fff',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          <Menu size={22} />
        </button>
        <div>
          <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>SmartArena Portal</span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginLeft: '12px' }}>
            {time.toLocaleDateString()} {time.toLocaleTimeString()}
          </span>
        </div>
      </div>

      {/* Right section: System Weather, Security Alerts indicator, Settings, User Profile */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        {/* Weather Indicator */}
        <div style={{
          fontSize: '0.85rem',
          color: 'var(--text-muted)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          paddingRight: '16px',
          borderRight: '1px solid rgba(255,255,255,0.08)'
        }}>
          <span>Roof: <strong>Open</strong></span>
          <span>•</span>
          <span>{weather.temp} {weather.condition}</span>
        </div>

        {/* Security Notification Bell */}
        <div
          onClick={() => navigate('/notifications')}
          style={{ position: 'relative', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
        >
          <Bell size={20} style={{ color: activeAlertsCount > 0 ? 'var(--warning)' : 'var(--text-muted)' }} />
          {activeAlertsCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '-6px',
              right: '-6px',
              backgroundColor: 'var(--danger)',
              color: 'white',
              fontSize: '0.65rem',
              fontWeight: 'bold',
              borderRadius: '50%',
              width: '16px',
              height: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {activeAlertsCount}
            </span>
          )}
        </div>

        {/* Settings Shortcuts */}
        <div onClick={() => navigate('/settings')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
          <Settings size={20} style={{ color: 'var(--text-muted)' }} />
        </div>

        {/* User Card */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            backgroundColor: 'var(--primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 600,
            fontSize: '0.9rem'
          }}>
            A
          </div>
          <div style={{ display: 'none', flexDirection: 'column' }} className="d-md-flex">
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Arena Admin</span>
            <span style={{ fontSize: '0.7rem', color: 'var(--accent)' }}>System Controller</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
