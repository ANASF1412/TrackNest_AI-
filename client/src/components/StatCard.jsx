import React from 'react';

export default function StatCard({ title, value, icon, color }) {
  return (
    <div className="card glass stat-card fade-in">
      <div 
        className="stat-icon" 
        style={{ 
            backgroundColor: `${color}20`, 
            color: color, 
            border: `1px solid ${color}40` 
        }}
      >
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="stat-label">{title}</span>
        <span className="stat-value">{value}</span>
      </div>
    </div>
  );
}
