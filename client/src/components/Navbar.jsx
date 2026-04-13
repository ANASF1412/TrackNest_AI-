import React from 'react';
import { useAuth } from '../context/AuthContext';
import DarkModeToggle from './DarkModeToggle';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav
      className="glass"
      style={{
        padding: '0.75rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'sticky',
        top: 0,
        zIndex: 90,
        marginBottom: '2rem',
        borderRadius: '1.25rem',
        marginTop: '1rem',
        marginInline: '1rem',
      }}
    >
      <div className="flex items-center gap-4">
        <h3 style={{ margin: 0, fontWeight: 800 }} className="gradient-text">
           Panel
        </h3>
        <span className="badge badge-info">{user?.role}</span>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
            <div style={{ 
                width: '8px', 
                height: '8px', 
                borderRadius: '50%', 
                background: '#10b981',
                boxShadow: '0 0 10px #10b981'
            }} />
            <span style={{ fontSize: '0.875rem', fontWeight: 600, opacity: 0.8 }}>Server Online</span>
        </div>
        <DarkModeToggle />
        <button
          onClick={logout}
          className="btn btn-primary"
          style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
