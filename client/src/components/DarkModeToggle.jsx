/**
 * Dark Mode Toggle Component
 * TrackNest AI - Theme Switcher
 */

import React from 'react';
import { useTheme } from '../context/ThemeContext';

export default function DarkModeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      style={{
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        border: '1px solid white',
        color: 'white',
        width: '45px',
        height: '45px',
        borderRadius: '50%',
        cursor: 'pointer',
        fontSize: '1.2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      title={isDark ? 'Light Mode' : 'Dark Mode'}
    >
      {isDark ? '☀️' : '🌙'}
    </button>
  );
}
