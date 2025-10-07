import React from 'react';
import { Music } from 'lucide-react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ size = 'medium', text = 'Loading...', fullScreen = false }) => {
  const spinnerClass = `loading-spinner ${size} ${fullScreen ? 'full-screen' : ''}`;
  
  return (
    <div className={spinnerClass}>
      <div className="spinner-container">
        <div className="music-spinner">
          <Music className="music-icon" />
          <div className="spinner-ring"></div>
          <div className="spinner-ring delayed"></div>
        </div>
        {text && <p className="spinner-text">{text}</p>}
      </div>
    </div>
  );
};

export default LoadingSpinner;