import React from 'react';
import '../../styles/global.css';

const StatCard = ({ title, value, icon: Icon, change, isPositive = true, color = 'var(--primary)' }) => {
  return (
    <div className="glass-card" style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '24px'
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 500 }}>{title}</span>
        <span style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--text-main)' }}>{value}</span>
        {change && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem' }}>
            <span style={{ color: isPositive ? 'var(--accent)' : 'var(--danger)', fontWeight: 600 }}>
              {isPositive ? '↑' : '↓'} {change}
            </span>
            <span style={{ color: 'var(--text-muted)' }}>vs last match</span>
          </div>
        )}
      </div>
      <div style={{
        backgroundColor: `rgba(255, 255, 255, 0.03)`,
        border: `1px solid rgba(255, 255, 255, 0.05)`,
        padding: '12px',
        borderRadius: '12px',
        color: color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {Icon && <Icon size={28} />}
      </div>
    </div>
  );
};

export default StatCard;
