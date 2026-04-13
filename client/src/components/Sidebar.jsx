import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  const { user } = useAuth();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(true);

  const studentMenuItems = [
    { path: '/student/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/student/subjects', label: 'Academics', icon: '📚' },
    { path: '/student/habits', label: 'Habits', icon: '⭐' },
    { path: '/student/study', label: 'Study Timer', icon: '⏱️' },
    { path: '/student/skills', label: 'Skills', icon: '🎯' },
    { path: '/student/goals', label: 'Goals', icon: '🚀' },
    { path: '/student/mood', label: 'Wellbeing', icon: '😊' },
  ];

  const staffMenuItems = [
    { path: '/staff/dashboard', label: 'Overview', icon: '📊' },
    { path: '/staff/students', label: 'Students', icon: '👥' },
    { path: '/staff/at-risk', label: 'At-Risk', icon: '⚠️' },
    { path: '/staff/announcements', label: 'Broadcast', icon: '📢' },
    { path: '/staff/analytics', label: 'Class Insights', icon: '📈' },
  ];

  const adminMenuItems = [
    { path: '/admin/dashboard', label: 'Admin Hub', icon: '🛡️' },
    { path: '/admin/users', label: 'Users', icon: '👨‍💼' },
    { path: '/admin/announcements', label: 'Global Alerts', icon: '📢' },
    { path: '/admin/analytics', label: 'Usage', icon: '📈' },
    { path: '/admin/statistics', label: 'Stats', icon: '📉' },
  ];

  let menuItems = [];
  if (user?.role === 'student') menuItems = studentMenuItems;
  else if (user?.role === 'staff') menuItems = staffMenuItems;
  else if (user?.role === 'admin') menuItems = adminMenuItems;

  return (
    <aside 
      className={`glass`}
      style={{
        width: isOpen ? 'var(--sidebar-width)' : '80px',
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
        padding: '1.5rem 1rem',
        transition: 'width 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        borderRight: '1px solid var(--border-color)',
      }}
    >
      <div className="flex items-center justify-between mb-6" style={{ padding: '0 0.5rem' }}>
        {isOpen && (
          <h2 className="gradient-text" style={{ margin: 0, fontSize: '1.25rem' }}>TrackNest AI</h2>
        )}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="btn-icon"
          style={{ background: 'var(--bg-tertiary)', border: 'none', cursor: 'pointer' }}
        >
          {isOpen ? '◀' : '▶'}
        </button>
      </div>

      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-4 ${isActive ? 'btn-primary' : 'btn-secondary'}`}
              style={{
                textDecoration: 'none',
                padding: '0.875rem 1rem',
                borderRadius: '0.75rem',
                justifyContent: isOpen ? 'flex-start' : 'center',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <span style={{ fontSize: '1.25rem' }}>{item.icon}</span>
              {isOpen && <span style={{ fontWeight: 600 }}>{item.label}</span>}
              {!isOpen && isActive && (
                <div style={{
                    position: 'absolute',
                    right: 0,
                    width: '4px',
                    height: '20px',
                    backgroundColor: 'white',
                    borderRadius: '4px 0 0 4px'
                }} />
              )}
            </Link>
          );
        })}
      </nav>

      <div style={{ marginTop: 'auto', padding: '1rem 0.5rem' }}>
        <div className="card glass flex items-center gap-4" style={{ padding: '0.75rem' }}>
          <div style={{ 
            width: '40px', 
            height: '40px', 
            borderRadius: '50%', 
            background: 'var(--gradient-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold'
          }}>
            {user?.name?.[0]?.toUpperCase() || 'U'}
          </div>
          {isOpen && (
            <div style={{ overflow: 'hidden' }}>
              <p style={{ margin: 0, fontWeight: 700, fontSize: '0.875rem', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{user?.name}</p>
              <p style={{ margin: 0, fontSize: '0.75rem', opacity: 0.7 }}>{user?.role}</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
