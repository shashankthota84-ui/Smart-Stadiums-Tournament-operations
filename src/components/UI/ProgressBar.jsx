import React from 'react';
import '../../styles/global.css';

const ProgressBar = ({ percentage, color = 'var(--primary)', height = '8px', showLabel = true }) => {
  return (
    <div style={{ width: '100%' }}>
      {showLabel && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.8rem', fontWeight: '500' }}>
          <span style={{ color: 'var(--text-muted)' }}>Progress</span>
          <span>{percentage}%</span>
        </div>
      )}
      <div style={{
        width: '100%',
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: '999px',
        overflow: 'hidden',
        height
      }}>
        <div style={{
          height: '100%',
          width: `${percentage}%`,
          background: color,
          borderRadius: '999px',
          transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
        }} />
      </div>
    </div>
  );
};

export default ProgressBar;
