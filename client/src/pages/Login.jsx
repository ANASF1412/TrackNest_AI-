import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import axiosInstance from '../api/axiosInstance';
import DarkModeToggle from '../components/DarkModeToggle';

export default function Login() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const { isDark } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [demoCredentials, setDemoCredentials] = useState([]);

  useEffect(() => {
    if (isAuthenticated) navigate('/');
    fetchDemoCredentials();
  }, [isAuthenticated]);

  const fetchDemoCredentials = async () => {
    try {
      const response = await axiosInstance.get('/auth/demo-credentials');
      setDemoCredentials(response.data.credentials || []);
    } catch (err) { console.log(err); }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const result = await login(email, password);
    if (!result.success) setError(result.error);
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-blob" />
      <div className="auth-card glass card fade-in">
        <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem' }}>
          <DarkModeToggle />
        </div>

        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🎓</div>
          <h1 className="gradient-text" style={{ fontSize: '2.5rem', margin: 0 }}>TrackNest AI</h1>
          <p style={{ opacity: 0.7, fontWeight: 500 }}>Next-Gen Career & Academic Intelligence</p>
        </div>

        {error && (
          <div className="badge badge-danger w-full mb-6 py-3 text-center" style={{ borderRadius: '0.75rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>Intellectual Access Identifier (Email)</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@demo.com" required />
          </div>
          <div className="input-group">
            <label>Security Key (Password)</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required />
          </div>
          <button type="submit" className="btn btn-primary w-full mt-2" disabled={loading}>
            {loading ? 'AUTHENTICATING...' : 'SECURE LOGIN'}
          </button>
        </form>

        <div style={{ marginTop: '2.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '2rem' }}>
          <h4 style={{ textAlign: 'center', marginBottom: '1.5rem', opacity: 0.8 }}>PRE-CONFIGURATED ACCESS NODES</h4>
          <div className="grid grid-cols-1 gap-3">
            {demoCredentials.map((cred, idx) => (
              <button
                key={idx}
                onClick={() => { setEmail(cred.email); setPassword(cred.password); }}
                className="btn btn-secondary justify-between"
                style={{ padding: '0.75rem 1.25rem' }}
              >
                <div className="flex items-center gap-3">
                    <span style={{ fontSize: '1.25rem' }}>
                        {cred.role === 'admin' ? '🛡️' : cred.role === 'staff' ? '👨‍🏫' : '👨‍🎓'}
                    </span>
                    <span style={{ textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: 800 }}>{cred.role}</span>
                </div>
                <span style={{ fontSize: '0.875rem', opacity: 0.6 }}>{cred.email}</span>
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginTop: '3rem', textAlign: 'center', fontSize: '0.75rem', opacity: 0.5 }}>
            🚀 VIKSIT BHARAT 2047 | DIGITAL INDIA ECOSYSTEM
        </div>
      </div>
    </div>
  );
}
