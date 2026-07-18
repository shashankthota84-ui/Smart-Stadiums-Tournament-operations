import React from 'react';
import { Search } from 'lucide-react';
import '../../styles/global.css';

const SearchBox = ({ value, onChange, placeholder = 'Search...' }) => {
  return (
    <div style={{
      position: 'relative',
      width: '100%',
      maxWidth: '300px'
    }}>
      <Search size={16} style={{
        position: 'absolute',
        left: '12px',
        top: '50%',
        transform: 'translateY(-50%)',
        color: 'var(--text-muted)',
        pointerEvents: 'none'
      }} />
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          width: '100%',
          padding: '10px 12px 10px 38px',
          backgroundColor: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid var(--border-color)',
          borderRadius: '8px',
          color: 'var(--text-main)',
          fontSize: '0.9rem',
          outline: 'none',
          transition: 'var(--transition-fast)'
        }}
        onFocus={e => e.target.style.borderColor = 'var(--primary)'}
        onBlur={e => e.target.style.borderColor = 'var(--border-color)'}
      />
    </div>
  );
};

export default SearchBox;
