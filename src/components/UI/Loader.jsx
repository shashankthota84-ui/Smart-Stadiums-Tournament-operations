import React from 'react';
import '../../styles/global.css';

const Loader = ({ size = 40 }) => {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 0',
      width: '100%'
    }}>
      <div style={{
        width: size,
        height: size,
        border: '3px solid rgba(255, 255, 255, 0.05)',
        borderTop: '3px solid var(--primary)',
        borderRadius: '50%',
        animation: 'rotate 1s linear infinite'
      }} />
    </div>
  );
};

export default Loader;
