import React, { useState, useEffect } from 'react';
import axiosInstance from '../api/axiosInstance';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend,
  ArcElement
} from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [allUsers, setAllUsers] = useState(null);
  const [systemAnalytics, setSystemAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const [statsRes, usersRes, analyticsRes] = await Promise.all([
        axiosInstance.get('/admin/statistics/platform'),
        axiosInstance.get('/admin/users'),
        axiosInstance.get('/admin/analytics/system'),
      ]);
      setStats(statsRes.data.data);
      setAllUsers(usersRes.data.data);
      setSystemAnalytics(analyticsRes.data.data);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center" style={{ height: '100vh' }}>
      <h2 className="gradient-text">Initializing Secure Admin Command...</h2>
    </div>
  );

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar />
        
        <div className="fade-in">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="gradient-text" style={{ fontSize: '2.5rem' }}>System Infrastructure Hub</h1>
              <p style={{ opacity: 0.7 }}>Global control for TrackNest AI Academic ecosystem.</p>
            </div>
          </div>

          <div className="tabs-container">
            {['overview', 'users', 'system-usage'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab === 'system-usage' ? 'analytics' : tab)}
                className={`tab-btn ${activeTab === (tab === 'system-usage' ? 'analytics' : tab) ? 'active' : ''}`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && stats && (
            <div className="animate-up">
              <div className="grid grid-cols-4 gap-6 mb-6">
                <StatCard title="Total Nodes (Users)" value={stats.platform.totalUsers} icon="🌐" color="var(--accent)" />
                <StatCard title="Active Pulse" value={stats.platform.activeUsers} icon="📡" color="var(--success)" />
                <StatCard title="System Health" value={stats.systemHealth.status} icon="🛠️" color="var(--warning)" />
                <StatCard title="Total Assets" value={stats.content.totalRecords} icon="📂" color="#a855f7" />
              </div>

              <div className="grid grid-cols-2 gap-6">
                 <div className="card glass">
                    <h3>🏛️ Platform Segmentation</h3>
                    <div className="flex justify-center p-6">
                        <div style={{ width: '300px' }}>
                            <Pie 
                                data={{
                                    labels: ['Students', 'Staff', 'Admins'],
                                    datasets: [{
                                        data: [stats.platform.students, stats.platform.staff, stats.platform.admins],
                                        backgroundColor: ['#6366f1', '#10b981', '#f59e0b'],
                                        borderWidth: 0
                                    }]
                                }}
                            />
                        </div>
                    </div>
                 </div>
                 
                 <div className="card glass flex flex-col justify-center">
                    <h3 className="mb-4">⚡ Infrastructure Insights</h3>
                    <div className="flex flex-col gap-4">
                        <div className="p-4" style={{ background: 'var(--bg-tertiary)', borderRadius: '1rem' }}>
                            <p style={{ margin: 0, opacity: 0.7 }}>Last System Sync</p>
                            <p style={{ margin: 0, fontWeight: 700 }}>{new Date(stats.systemHealth.lastChecked).toLocaleString()}</p>
                        </div>
                        <div className="p-4" style={{ background: 'var(--accent-light)', borderRadius: '1rem', color: 'var(--text-primary)' }}>
                            <p style={{ margin: 0, fontWeight: 700 }}>Version 1.0.4 - LTS</p>
                            <p style={{ margin: 0, opacity: 0.8 }}>PostgreSQL Connection Stable (SSL)</p>
                        </div>
                    </div>
                 </div>
              </div>
            </div>
          )}

          {activeTab === 'users' && allUsers && (
            <div className="animate-up card glass">
              <div className="flex justify-between items-center mb-6">
                <h3>👨‍💼 Global User Registry</h3>
                <div className="flex gap-2">
                    <span className="badge badge-info">Students: {allUsers.breakdown.students}</span>
                    <span className="badge badge-success">Staff: {allUsers.breakdown.staff}</span>
                </div>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table className="w-full" style={{ borderCollapse: 'separate', borderSpacing: '0 8px' }}>
                  <thead>
                    <tr style={{ textAlign: 'left', opacity: 0.6, fontSize: '0.875rem' }}>
                      <th style={{ padding: '1rem' }}>IDENTITY</th>
                      <th style={{ padding: '1rem' }}>AUTHENTICATION</th>
                      <th style={{ padding: '1rem' }}>ROLE</th>
                      <th style={{ padding: '1rem' }}>DEPT</th>
                      <th style={{ padding: '1rem' }}>ACCESS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allUsers.users.map((u) => (
                      <tr key={u.id} style={{ background: 'var(--bg-tertiary)', borderRadius: '1rem' }}>
                        <td style={{ padding: '1rem', fontWeight: 600, borderRadius: '1rem 0 0 1rem' }}>{u.name}</td>
                        <td style={{ padding: '1rem', opacity: 0.8 }}>{u.email}</td>
                        <td style={{ padding: '1rem' }}>
                            <span className={`badge ${u.role === 'admin' ? 'badge-danger' : u.role === 'staff' ? 'badge-info' : 'badge-warning'}`}>{u.role}</span>
                        </td>
                        <td style={{ padding: '1rem' }}>{u.department || 'GLOBAL'}</td>
                        <td style={{ padding: '1rem', borderRadius: '0 1rem 1rem 0' }}>
                           <span className={`badge ${u.isActive ? 'badge-success' : 'badge-danger'}`}>{u.isActive ? 'AUTHORIZED' : 'REVOKED'}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'analytics' && systemAnalytics && (
            <div className="animate-up">
                <div className="grid grid-cols-2 gap-6">
                    <div className="card glass">
                        <h3>🏢 Departmental Footprint</h3>
                        <Bar 
                            data={{
                                labels: Object.keys(systemAnalytics.departments),
                                datasets: [{
                                    label: 'Total Students',
                                    data: Object.values(systemAnalytics.departments).map(d => d.count),
                                    backgroundColor: 'var(--accent)',
                                    borderRadius: 8
                                }]
                            }}
                        />
                    </div>
                    <div className="card glass">
                        <h3>📉 System-Wide Performance</h3>
                        <div className="grid grid-cols-2 gap-4 mt-10">
                            <div className="p-6 text-center" style={{ background: 'var(--bg-tertiary)', borderRadius: '1rem' }}>
                                <h1 className="gradient-text">{systemAnalytics.academics.systemAvgMarks}%</h1>
                                <p style={{ opacity: 0.6 }}>Avg Score</p>
                            </div>
                            <div className="p-6 text-center" style={{ background: 'var(--bg-tertiary)', borderRadius: '1rem' }}>
                                <h1 className="gradient-text">{systemAnalytics.academics.systemAvgAttendance}%</h1>
                                <p style={{ opacity: 0.6 }}>Avg Attendance</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
