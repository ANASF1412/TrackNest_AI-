/**
 * Announcement Card Component
 * TrackNest AI - Display Announcements
 */

import React from 'react';
import { useTheme } from '../context/ThemeContext';

export default function AnnouncementCard({ title, content, priority, postedBy, createdAt }) {
  const { isDark } = useTheme();

  const priorityColor = {
    high: '#f44336',
    medium: '#ff9800',
    low: '#4caf50',
  }[priority] || '#4a90e2';

  return (
    <div
      style={{
        backgroundColor: isDark ? '#2d2d2d' : 'white',
        border: `1px solid ${isDark ? '#444' : '#e0e0e0'}`,
        borderRadius: '8px',
        padding: '1.5rem',
        marginBottom: '1rem',
        boxShadow: isDark
          ? '0 2px 10px rgba(0, 0, 0, 0.3)'
          : '0 2px 10px rgba(0, 0, 0, 0.1)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
        <div>
          <h3 style={{ margin: '0 0 0.5rem 0' }}>{title}</h3>
          <p style={{ margin: '0.5rem 0', opacity: 0.7, fontSize: '0.9rem' }}>
            {content}
          </p>
          <small style={{ opacity: 0.6 }}>
            Posted by {postedBy || 'Admin'} • {new Date(createdAt).toLocaleDateString()}
          </small>
        </div>
        <span
          style={{
            backgroundColor: priorityColor,
            color: 'white',
            padding: '0.25rem 0.75rem',
            borderRadius: '20px',
            fontSize: '0.85rem',
            fontWeight: 'bold',
            textTransform: 'capitalize',
          }}
        >
          {priority}
        </span>
      </div>
    </div>
  );
}
