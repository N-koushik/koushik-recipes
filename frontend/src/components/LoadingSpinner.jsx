import React from 'react';

const LoadingSpinner = ({ message = "Loading gourmet recipes..." }) => {
  return (
    <div className="spinner-wrapper">
      <div className="spinner"></div>
      <p style={{ color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.95rem' }}>
        {message}
      </p>
    </div>
  );
};

export default LoadingSpinner;
