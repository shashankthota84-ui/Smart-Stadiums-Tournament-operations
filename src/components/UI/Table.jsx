import React from 'react';
import '../../styles/global.css';

const Table = ({ headers, children }) => {
  return (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <table style={{
        width: '100%',
        borderCollapse: 'collapse',
        textAlign: 'left',
        fontSize: '0.9rem'
      }}>
        <thead>
          <tr style={{
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
          }}>
            {headers.map((h, i) => (
              <th key={i} style={{
                padding: '12px 16px',
                fontWeight: 600,
                color: 'var(--text-muted)'
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {children}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
