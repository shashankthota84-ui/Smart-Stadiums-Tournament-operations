import React from 'react';
import '../../styles/global.css';

const Badge = ({ children, status = 'primary' }) => {
  return (
    <span className={`badge badge-${status}`}>
      {children}
    </span>
  );
};

export default Badge;
