/**
 * Simple Bar Chart Component
 * TrackNest AI - Performance Visualization
 */

import React from 'react';
import { useTheme } from '../context/ThemeContext';

export default function BarChart({ data, title }) {
  const { isDark } = useTheme();

  if (!data || data.length === 0) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', opacity: 0.6 }}>
        No data available
      </div>
    );
  }

  const maxValue = Math.max(...data.map((d) => d.value || 0), 100);

  return (
    <div>
      <h3 style={{ marginBottom: '1rem' }}>{title}</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {data.map((item, index) => (
          <div key={index}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>{item.label}</span>
              <span style={{ fontWeight: 'bold' }}>{item.value}</span>
            </div>
            <div
              style={{
                backgroundColor: isDark ? '#444' : '#e0e0e0',
                borderRadius: '8px',
                height: '30px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  backgroundColor: '#4a90e2',
                  height: '100%',
                  width: `${(item.value / maxValue) * 100}%`,
                  transition: 'width 0.3s ease',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
