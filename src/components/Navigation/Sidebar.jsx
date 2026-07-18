import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Trophy,
  Activity,
  Users,
  Map,
  Ticket,
  Shield,
  BarChart3,
  Settings,
  Bell,
  Home
} from 'lucide-react';
import '../../styles/global.css';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Tournaments', path: '/tournaments', icon: Trophy },
    { name: 'Live Match Center', path: '/live-match', icon: Activity },
    { name: 'Crowd Monitoring', path: '/crowd', icon: Users },
    { name: 'Smart Stadium Map', path: '/stadium-map', icon: Map },
    { name: 'Ticket Desk', path: '/tickets', icon: Ticket },
    { name: 'Security Hub', path: '/security', icon: Shield },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
    { name: 'Notifications', path: '/notifications', icon: Bell },
    { name: 'Settings', path: '/settings', icon: Settings }
  ];

  return (
    <div style={{
      width: isOpen ? '260px' : '80px',
      height: '100vh',
      backgroundColor: 'var(--bg-sidebar)',
      borderRight: '1px solid var(--border-color)',
      position: 'fixed',
      top: 0,
      left: 0,
      zIndex: 100,
      display: 'flex',
      flexDirection: 'column',
      transition: 'var(--transition-normal)',
      overflowX: 'hidden'
    }}>
      {/* Brand Header */}
      <div style={{
        padding: '24px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        cursor: 'pointer'
      }}>
        <div style={{
          width: '38px',
          height: '38px',
          borderRadius: '8px',
          background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.2rem',
          fontWeight: 'bold',
          flexShrink: 0
        }}>
          S
        </div>
        {isOpen && (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontWeight: 700, fontSize: '1rem', letterSpacing: '0.5px' }}>SmartArena</span>
            <span style={{ fontSize: '0.7rem', color: 'var(--secondary)', fontWeight: 600, textTransform: 'uppercase' }}>AI Operations</span>
          </div>
        )}
      </div>

      {/* Navigation Items */}
      <nav style={{
        flex: 1,
        padding: '20px 12px',
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        overflowY: 'auto'
      }}>
        <NavLink
          to="/"
          style={({ isActive }) => ({
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 14px',
            borderRadius: '8px',
            color: isActive ? '#fff' : 'var(--text-muted)',
            textDecoration: 'none',
            fontSize: '0.9rem',
            fontWeight: 500,
            background: isActive ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
            transition: 'var(--transition-fast)'
          })}
        >
          <Home size={18} style={{ flexShrink: 0 }} />
          {isOpen && <span>Home Portal</span>}
        </NavLink>

        <div style={{ height: '1px', backgroundColor: 'rgba(255, 255, 255, 0.05)', margin: '10px 0' }} />

        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 14px',
                borderRadius: '8px',
                color: isActive ? '#fff' : 'var(--text-muted)',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: 500,
                background: isActive ? 'linear-gradient(135deg, rgba(37,99,235,0.15) 0%, rgba(6,182,212,0.15) 100%)' : 'transparent',
                borderLeft: isActive ? '3px solid var(--primary)' : '3px solid transparent',
                transition: 'var(--transition-fast)'
              })}
            >
              <Icon size={18} style={{ flexShrink: 0 }} />
              {isOpen && <span>{item.name}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer Info */}
      {isOpen && (
        <div style={{
          padding: '20px',
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          fontSize: '0.75rem',
          color: 'var(--text-muted)',
          textAlign: 'center'
        }}>
          SmartArena v1.2.0 • AI-Active
        </div>
      )}
    </div>
  );
};

export default Sidebar;
