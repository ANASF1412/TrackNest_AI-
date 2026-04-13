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
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

export default function StaffDashboard() {
  const [allStudents, setAllStudents] = useState([]);
  const [atRiskStudents, setAtRiskStudents] = useState([]);
  const [classAnalytics, setClassAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [newAnnouncement, setNewAnnouncement] = useState({ title: '', message: '', priority: 'medium' });

  useEffect(() => {
    fetchStaffData();
  }, []);

  const fetchStaffData = async () => {
    try {
      setLoading(true);
      const [studentsRes, atRiskRes, analyticsRes] = await Promise.all([
        axiosInstance.get('/staff/students'),
        axiosInstance.get('/staff/students/risk/at-risk'),
        axiosInstance.get('/staff/analytics/class'),
      ]);
      setAllStudents(studentsRes.data.data);
      setAtRiskStudents(atRiskRes.data.data);
      setClassAnalytics(analyticsRes.data.data);
    } catch (error) {
      console.error('Error fetching staff data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePostAnnouncement = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post('/staff/announcements', { ...newAnnouncement, target_role: 'student' });
      setNewAnnouncement({ title: '', message: '', priority: 'medium' });
      alert('Announcement broadcasted to students!');
    } catch (error) { console.error(error); }
  };

  if (loading) return (
    <div className="flex items-center justify-center" style={{ height: '100vh' }}>
      <h2 className="gradient-text">Syncing Staff Intelligence...</h2>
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
              <h1 className="gradient-text" style={{ fontSize: '2.5rem' }}>Staff Oversight Dashboard</h1>
              <p style={{ opacity: 0.7 }}>Monitoring {allStudents.length} students across the academic ecosystem.</p>
            </div>
          </div>

          <div className="tabs-container">
            {['overview', 'students', 'at-risk', 'broadcast'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`tab-btn ${activeTab === (tab === 'broadcast' ? 'announcements' : tab) ? 'active' : ''}`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && classAnalytics && (
            <div className="animate-up">
              <div className="grid grid-cols-3 gap-6 mb-6">
                <StatCard title="Total Students" value={allStudents.length} icon="👨‍🎓" color="var(--accent)" />
                <StatCard title="At-Risk Profile" value={atRiskStudents.length} icon="⚠️" color="var(--danger)" />
                <StatCard title="Class Average" value={`${classAnalytics.classAverage}%`} icon="📈" color="var(--success)" />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="card glass">
                    <h3>🏆 Top Performers</h3>
                    <div className="flex flex-col gap-3">
                        {classAnalytics.toppers.map((topper, idx) => (
                            <div key={idx} className="flex justify-between items-center p-4" style={{ background: 'var(--bg-tertiary)', borderRadius: '1rem' }}>
                                <div className="flex items-center gap-4">
                                    <span style={{ fontWeight: 800, color: 'var(--accent)' }}>#{idx+1}</span>
                                    <span style={{ fontWeight: 600 }}>{topper.studentName}</span>
                                </div>
                                <span className="badge badge-success">{topper.avgMarks}% AVG</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="card glass">
                    <h3>📊 Class Score Distribution</h3>
                    <Bar 
                        data={{
                            labels: classAnalytics.distribution.map(d => d.studentName.split(' ')[0]),
                            datasets: [{
                                label: 'Student Score %',
                                data: classAnalytics.distribution.map(d => d.avgMarks),
                                backgroundColor: '#6366f1',
                                borderRadius: 8
                            }]
                        }}
                        options={{ responsive: true, plugins: { legend: { display: false } } }}
                    />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'students' && (
            <div className="animate-up card glass">
              <h3>👥 Active Student Roster</h3>
              <div style={{ overflowX: 'auto' }}>
                <table className="w-full" style={{ borderCollapse: 'separate', borderSpacing: '0 8px' }}>
                  <thead>
                    <tr style={{ textAlign: 'left', opacity: 0.6, fontSize: '0.875rem' }}>
                      <th style={{ padding: '1rem' }}>STUDENT NAME</th>
                      <th style={{ padding: '1rem' }}>EMAIL IDENTIFIER</th>
                      <th style={{ padding: '1rem' }}>DEPARTMENT</th>
                      <th style={{ padding: '1rem' }}>STATUS</th>
                      <th style={{ padding: '1rem' }}>ACTION</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allStudents.map((student) => (
                      <tr key={student.id} style={{ background: 'var(--bg-tertiary)', borderRadius: '1rem' }}>
                        <td style={{ padding: '1rem', fontWeight: 600, borderRadius: '1rem 0 0 1rem' }}>{student.name}</td>
                        <td style={{ padding: '1rem', opacity: 0.8 }}>{student.email}</td>
                        <td style={{ padding: '1rem' }}>{student.department}</td>
                        <td style={{ padding: '1rem' }}>
                            <span className="badge badge-success">Active</span>
                        </td>
                        <td style={{ padding: '1rem', borderRadius: '0 1rem 1rem 0' }}>
                          <button className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem' }}>View Analytics</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'at-risk' && (
            <div className="animate-up">
              <h2 className="mb-6">⚠️ High-Priority Interventions</h2>
              <div className="grid grid-cols-2 gap-6">
                {atRiskStudents.length > 0 ? atRiskStudents.map((student) => (
                  <div key={student.studentId} className="card glass" style={{ borderLeft: '6px solid var(--danger)' }}>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 style={{ margin: 0 }}>{student.name}</h3>
                        <p style={{ opacity: 0.7, margin: 0 }}>{student.email}</p>
                      </div>
                      <div className="text-right">
                         <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--danger)' }}>{student.risk.score}</span>
                         <p style={{ margin: 0, fontSize: '0.75rem', opacity: 0.7 }}>Risk Score</p>
                      </div>
                    </div>
                    
                    <div className="p-4 mb-4" style={{ background: 'var(--bg-tertiary)', borderRadius: '1rem' }}>
                        <p style={{ fontWeight: 700, margin: '0 0 0.5rem 0' }}>📋 Recommended Intervention:</p>
                        {student.risk.interventions.map((int, i) => (
                            <p key={i} style={{ fontSize: '0.875rem', margin: '0.25rem 0' }}>• <strong>{int.action}</strong>: {int.description}</p>
                        ))}
                    </div>
                    
                    <button className="btn btn-primary w-full">Initiate Counseling Session</button>
                  </div>
                )) : (
                    <div className="card glass col-span-2 text-center py-10">
                        <span style={{ fontSize: '3rem' }}>🎉</span>
                        <h3>All students are performing within expected parameters.</h3>
                    </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'broadcast' && (
            <div className="animate-up grid grid-cols-2 gap-6">
              <div className="card glass">
                <h3>📢 Global Broadcast System</h3>
                <form onSubmit={handlePostAnnouncement}>
                  <div className="input-group">
                    <label>Broadcast Title</label>
                    <input type="text" value={newAnnouncement.title} onChange={e => setNewAnnouncement({...newAnnouncement, title: e.target.value})} placeholder="e.g. End Semester Schedule" required />
                  </div>
                  <div className="input-group">
                    <label>Detailed Message</label>
                    <textarea value={newAnnouncement.message} onChange={e => setNewAnnouncement({...newAnnouncement, message: e.target.value})} placeholder="Enter important details here..." required rows="4" />
                  </div>
                  <div className="input-group">
                    <label>Urgency Level</label>
                    <select value={newAnnouncement.priority} onChange={e => setNewAnnouncement({...newAnnouncement, priority: e.target.value})}>
                      <option value="low">Standard Alert</option>
                      <option value="medium">Important Update</option>
                      <option value="high">Critical Notice</option>
                    </select>
                  </div>
                  <button type="submit" className="btn btn-primary w-full">Broadcast Now</button>
                </form>
              </div>
              <div className="flex flex-col justify-center items-center text-center opacity-70 p-10">
                 <div style={{ fontSize: '4rem' }}>📡</div>
                 <h3>Announcements are delivered in real-time to all student dashboards.</h3>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
