import React from 'react';
import '../../styles/global.css';

const Button = React.memo(({ children, variant = 'primary', onClick, type = 'button', disabled = false, className = '', icon: Icon, ariaLabel }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel || (typeof children === 'string' ? children : 'Action Button')}
      className={`btn btn-${variant} ${className}`}
      style={{
        opacity: disabled ? 0.6 : 1,
        pointerEvents: disabled ? 'none' : 'auto',
        outline: 'none'
      }}
      onFocus={(e) => e.target.style.boxShadow = '0 0 0 3px var(--border-focus)'}
      onBlur={(e) => e.target.style.boxShadow = 'none'}
    >
      {Icon && <Icon size={16} aria-hidden="true" />}
      {children}
    </button>
  );
});

export default Button;
