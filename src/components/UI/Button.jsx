import React from 'react';
import '../../styles/global.css';

const Button = ({ children, variant = 'primary', onClick, type = 'button', disabled = false, className = '', icon: Icon }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-${variant} ${className}`}
      style={{ opacity: disabled ? 0.6 : 1, pointerEvents: disabled ? 'none' : 'auto' }}
    >
      {Icon && <Icon size={16} />}
      {children}
    </button>
  );
};

export default Button;
