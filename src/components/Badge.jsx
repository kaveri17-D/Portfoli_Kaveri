import React from 'react';

export const Badge = ({ text = "Open to Software Development Internships", className = "" }) => {
  return (
    <div className={`badge-status ${className}`}>
      <span className="badge-status-dot"></span>
      <span>{text}</span>
    </div>
  );
};

export default Badge;
