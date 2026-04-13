import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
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
  PointElement, 
  LineElement,
  ArcElement,
  RadialLinearScale
} from 'chart.js';
import { Bar, Line, Doughnut, Radar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale, 
  LinearScale, 
  BarElement, 
  PointElement,
  LineElement,
  ArcElement,
  RadialLinearScale,
  Title, 
  Tooltip, 
  Legend
);

export default function StudentDashboard() {
  const { isDark } = useTheme();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  
  // Form States
  const [newSubject, setNewSubject] = useState({ subject_name: '', marks: '', attendance: '' });
  const [newHabit, setNewHabit] = useState({ habit_name: '', target_days: 30 });
  const [newSkill, setNewSkill] = useState({ skill_name: '', progress: 0 });
  const [newGoal, setNewGoal] = useState({ title: '', target: '', progress: 0 });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get('/student/dashboard');
      setAnalytics(response.data.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddSubject = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post('/student/subjects', newSubject);
      setNewSubject({ subject_name: '', marks: '', attendance: '' });
      fetchDashboardData();
    } catch (error) { console.error(error); }
  };

  const handleAddHabit = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post('/student/habits', newHabit);
      setNewHabit({ habit_name: '', target_days: 30 });
      fetchDashboardData();
    } catch (error) { console.error(error); }
  };

  const handleCompleteHabit = async (id) => {
    try {
      await axiosInstance.post(`/student/habits/${id}/complete`);
      fetchDashboardData();
    } catch (error) { console.error(error); }
  };

  const handleAddSkill = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post('/student/skills', newSkill);
      setNewSkill({ skill_name: '', progress: 0 });
      fetchDashboardData();
    } catch (error) { console.error(error); }
  };

  const handleAddGoal = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post('/student/goals', newGoal);
      setNewGoal({ title: '', target: '', progress: 0 });
      fetchDashboardData();
    } catch (error) { console.error(error); }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center" style={{ height: '100vh' }}>
        <div className="animate-pulse flex flex-col items-center">
            <div style={{ fontSize: '3rem' }}>🚀</div>
            <h2 className="gradient-text">Initializing TrackNest AI...</h2>
        </div>
      </div>
    );
  }

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom', labels: { color: isDark ? '#fff' : '#000', font: { family: 'Outfit' } } },
    },
    scales: {
      y: { grid: { color: isDark ? '#334155' : '#e2e8f0' }, ticks: { color: isDark ? '#94a3b8' : '#64748b' } },
      x: { grid: { display: false }, ticks: { color: isDark ? '#94a3b8' : '#64748b' } }
    }
  };

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar />
        
        <div className="fade-in">
          {/* Header Section */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '0.25rem' }}>Student Intelligent Hub</h1>
              <p style={{ opacity: 0.7 }}>Welcome back! Here's your real-time performance intelligence.</p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="tabs-container">
            {['overview', 'subjects', 'habits', 'skills', 'goals', 'study'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="animate-up">
              {/* Top Stats */}
              <div className="grid grid-cols-4 gap-4 mb-6">
                <StatCard title="Productivity Score" value={`${analytics.productivity.score}%`} icon="⚡" color="var(--accent)" />
                <StatCard title="Avg Academic" value={`${analytics.academics.avgMarks}%`} icon="📚" color="var(--success)" />
                <StatCard title="Habit Streak" value={`${analytics.habits.avgConsistency}%`} icon="🔥" color="var(--warning)" />
                <StatCard title="Study Hours" value={`${analytics.study.totalHours}h`} icon="⏱️" color="#a855f7" />
              </div>

              {/* Main Analytics Grid */}
              <div className="grid grid-cols-3 gap-6 mb-6">
                {/* AI Performance Prediction */}
                <div className="card glass col-span-2">
                  <div className="flex justify-between items-center mb-4">
                    <h3>🤖 AI Performance Forecast (Next Exam)</h3>
                    <span className="badge badge-success">Confidence: {analytics.performance.prediction.confidence}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-8">
                     <div className="flex flex-col items-center justify-center p-6" style={{ background: 'var(--bg-tertiary)', borderRadius: '1rem' }}>
                        <h1 style={{ fontSize: '4rem', margin: 0 }} className="gradient-text">{analytics.performance.prediction.predictedScore}%</h1>
                        <p className="badge badge-info">Predicted Score</p>
                     </div>
                     <div className="flex flex-col justify-center">
                        <div className="mb-4">
                            <label>Trend Analysis</label>
                            <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>{analytics.performance.prediction.trend}</p>
                        </div>
                        <div className="progress-container">
                            <div className="progress-bar" style={{ width: `${analytics.performance.prediction.predictedScore}%` }} />
                        </div>
                        <p style={{ fontSize: '0.875rem', opacity: 0.7, marginTop: '0.5rem' }}>Based on recent {analytics.academics.subjectList.length} subjects & study patterns.</p>
                     </div>
                  </div>
                </div>

                {/* Industry Readiness */}
                <div className="card glass">
                  <h3 className="mb-4">🎯 Career Readiness</h3>
                  <div className="flex flex-col items-center text-center p-4">
                    <div style={{ width: '150px', height: '150px', position: 'relative', marginBottom: '1.5rem' }}>
                        <Doughnut 
                            data={{
                                labels: ['Ready', 'To-Go'],
                                datasets: [{
                                    data: [analytics.career?.industryReadiness?.score || 0, 100 - (analytics.career?.industryReadiness?.score || 0)],
                                    backgroundColor: ['#6366f1', 'rgba(0,0,0,0.1)'],
                                    borderWidth: 0
                                }]
                            }}
                            options={{ cutout: '80%', plugins: { legend: { display: false } } }}
                        />
                        <div style={{ 
                            position: 'absolute', 
                            top: '50%', left: '50%', 
                            transform: 'translate(-50%, -50%)',
                            fontSize: '1.5rem', fontWeight: 800
                        }}>
                            {analytics.career?.industryReadiness?.score || 0}%
                        </div>
                    </div>
                    <p className="badge badge-warning mb-2">{analytics.career?.industryReadiness?.level || 'Analyzing'}</p>
                    <p style={{ fontSize: '0.875rem', opacity: 0.7 }}>Your skill set matches modern Tech Industry standards.</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {/* Academic Insights */}
                <div className="card glass">
                  <h3 className="mb-4">📉 Subject Performance Distribution</h3>
                  <Radar 
                    data={{
                        labels: analytics.academics.subjectList.map(s => s.subject_name),
                        datasets: [{
                            label: 'Marks %',
                            data: analytics.academics.subjectList.map(s => s.marks),
                            backgroundColor: 'rgba(99, 102, 241, 0.2)',
                            borderColor: '#6366f1',
                            pointBackgroundColor: '#6366f1',
                        }]
                    }}
                    options={{ scales: { r: { grid: { color: isDark ? '#334155' : '#e2e8f0' }, ticks: { display: false }, min: 0, max: 100 } } }}
                  />
                </div>

                {/* AI Smart Suggestions */}
                <div className="card glass">
                  <h3 className="mb-4">💡 Smart AI Recommendations</h3>
                  <div className="flex flex-col gap-4">
                    {analytics.ai.insights.map((insight, idx) => (
                        <div key={idx} className="flex gap-4 p-4" style={{ background: 'var(--bg-tertiary)', borderRadius: '1rem', borderLeft: '4px solid var(--accent)' }}>
                            <span style={{ fontSize: '1.5rem' }}>{insight.type === 'warning' ? '⚠️' : '🎯'}</span>
                            <div>
                                <p style={{ fontWeight: 700, margin: 0 }}>{insight.message}</p>
                                <p style={{ fontSize: '0.875rem', opacity: 0.7, margin: 0 }}>{insight.suggestion}</p>
                            </div>
                        </div>
                    ))}
                    {analytics.career?.suggestions?.slice(0, 2).map((career, idx) => (
                        <div key={idx} className="flex gap-4 p-4" style={{ background: 'var(--accent-light)', borderRadius: '1rem', borderLeft: '4px solid #10b981' }}>
                            <span style={{ fontSize: '1.5rem' }}>🚀</span>
                            <div>
                                <p style={{ fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>Career Path: {career.jobTitle}</p>
                                <p style={{ fontSize: '0.875rem', opacity: 0.8, margin: 0, color: 'var(--text-primary)' }}>Match: {career.matchPercentage}% | Growth: {career.industryDemand}</p>
                            </div>
                        </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Subjects Tab */}
          {activeTab === 'subjects' && (
            <div className="animate-up">
              <div className="grid grid-cols-3 gap-6">
                <div className="card glass col-span-1">
                  <h3>➕ Add New Subject</h3>
                  <form onSubmit={handleAddSubject}>
                    <div className="input-group">
                      <label>Subject Name</label>
                      <input 
                        type="text" 
                        value={newSubject.subject_name} 
                        onChange={e => setNewSubject({...newSubject, subject_name: e.target.value})} 
                        placeholder="e.g. Data Structures"
                        required 
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="input-group">
                            <label>Marks (%)</label>
                            <input 
                                type="number" 
                                value={newSubject.marks} 
                                onChange={e => setNewSubject({...newSubject, marks: e.target.value})} 
                                placeholder="0-100"
                                required 
                            />
                        </div>
                        <div className="input-group">
                            <label>Attendance (%)</label>
                            <input 
                                type="number" 
                                value={newSubject.attendance} 
                                onChange={e => setNewSubject({...newSubject, attendance: e.target.value})} 
                                placeholder="0-100"
                                required 
                            />
                        </div>
                    </div>
                    <button type="submit" className="btn btn-primary w-full">Save Subject</button>
                  </form>
                </div>

                <div className="col-span-2">
                    <div className="grid grid-cols-2 gap-4">
                        {analytics.academics.subjectList.map(s => (
                            <div key={s.id} className="card glass flex justify-between items-center">
                                <div>
                                    <h4 style={{ margin: 0 }}>{s.subject_name}</h4>
                                    <p className="badge badge-info mt-2">Attendance: {s.attendance}%</p>
                                </div>
                                <div className="text-right">
                                    <span style={{ fontSize: '2rem', fontWeight: 800 }} className={s.marks < 40 ? 'danger-text' : 'success-text'}>{s.marks}</span>
                                    <p style={{ margin: 0, fontSize: '0.75rem', opacity: 0.7 }}>Score / 100</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
              </div>
            </div>
          )}

          {/* Habits Tab */}
          {activeTab === 'habits' && (
            <div className="animate-up">
              <div className="grid grid-cols-3 gap-6">
                <div className="card glass">
                    <h3>➕ New Habit</h3>
                    <form onSubmit={handleAddHabit}>
                        <div className="input-group">
                            <label>Focus Task</label>
                            <input 
                                type="text" 
                                value={newHabit.habit_name} 
                                onChange={e => setNewHabit({...newHabit, habit_name: e.target.value})} 
                                placeholder="e.g. Morning Coding"
                                required 
                            />
                        </div>
                        <div className="input-group">
                            <label>Target Days</label>
                            <input 
                                type="number" 
                                value={newHabit.target_days} 
                                onChange={e => setNewHabit({...newHabit, target_days: e.target.value})} 
                                required 
                            />
                        </div>
                        <button type="submit" className="btn btn-primary w-full">Initialize Habit</button>
                    </form>
                </div>

                <div className="col-span-2 grid grid-cols-2 gap-4">
                    {analytics.habits.list.map(h => (
                        <div key={h.id} className="card glass">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h4 style={{ margin: 0 }}>{h.habit_name}</h4>
                                    <p style={{ margin: 0, opacity: 0.6, fontSize: '0.875rem' }}>Consistency: {h.consistency}%</p>
                                </div>
                                <button onClick={() => handleCompleteHabit(h.id)} className="btn btn-icon" style={{ background: 'var(--success)', color: 'white' }}>✓</button>
                            </div>
                            <div className="progress-container">
                                <div className="progress-bar" style={{ width: `${h.consistency}%` }} />
                            </div>
                            <div className="flex justify-between mt-2">
                                <span className="badge badge-warning">Streak: {h.current_streak} days</span>
                                <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>Goal: {h.target_days} days</span>
                            </div>
                        </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* Skills Tab */}
          {activeTab === 'skills' && (
             <div className="animate-up">
                <div className="grid grid-cols-4 gap-4">
                    {/* Add Skill Card */}
                    <div className="card glass">
                        <h3>Add Skill</h3>
                        <form onSubmit={handleAddSkill}>
                            <input 
                                type="text" 
                                className="mb-4"
                                value={newSkill.skill_name} 
                                onChange={e => setNewSkill({...newSkill, skill_name: e.target.value})} 
                                placeholder="Skill Name" 
                                required 
                            />
                            <label>Initial Progress (%)</label>
                            <input 
                                type="number" 
                                className="mb-4"
                                value={newSkill.progress} 
                                onChange={e => setNewSkill({...newSkill, progress: e.target.value})} 
                                max="100" 
                                required 
                            />
                            <button type="submit" className="btn btn-primary w-full">Save Skill</button>
                        </form>
                    </div>

                    {/* Skill List */}
                    {analytics.skills.list.map(s => (
                        <div key={s.id} className="card glass">
                            <h4>{s.skill_name}</h4>
                            <div className="progress-container mb-2">
                                <div className="progress-bar" style={{ width: `${s.progress}%` }} />
                            </div>
                            <div className="flex justify-between">
                                <span style={{ fontWeight: 800 }}>{s.progress}%</span>
                                <span className="badge badge-info">{s.category || 'Tech'}</span>
                            </div>
                        </div>
                    ))}
                </div>
             </div>
          )}

          {/* Goals Tab */}
          {activeTab === 'goals' && (
             <div className="animate-up">
                <div className="grid grid-cols-4 gap-4">
                    <div className="card glass">
                        <h3>New Goal</h3>
                        <form onSubmit={handleAddGoal}>
                            <input 
                                type="text" className="mb-4"
                                value={newGoal.title} 
                                onChange={e => setNewGoal({...newGoal, title: e.target.value})} 
                                placeholder="Goal Title" required 
                            />
                             <input 
                                type="text" className="mb-4"
                                value={newGoal.target} 
                                onChange={e => setNewGoal({...newGoal, target: e.target.value})} 
                                placeholder="Target Description" 
                            />
                            <button type="submit" className="btn btn-primary w-full">Set Goal</button>
                        </form>
                    </div>
                    {analytics.goals.list.map(g => (
                        <div key={g.id} className="card glass">
                            <h4>{g.title}</h4>
                            <p style={{ fontSize: '0.875rem', opacity: 0.7 }}>{g.target}</p>
                            <div className="progress-container mb-2">
                                <div className="progress-bar" style={{ width: `${g.progress}%` }} />
                            </div>
                            <span className="badge badge-success">{g.status}</span>
                        </div>
                    ))}
                </div>
             </div>
          )}

          {/* Study Timer Tab */}
          {activeTab === 'study' && (
             <div className="animate-up card glass">
                <div className="flex flex-col items-center py-10">
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Focus Study Session</h2>
                    <div style={{ 
                        width: '250px', height: '250px', 
                        borderRadius: '50%', 
                        border: '8px solid var(--accent)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '4rem', fontWeight: 800,
                        boxShadow: '0 0 40px var(--accent-light)'
                    }}>
                        25:00
                    </div>
                    <div className="flex gap-4 mt-10">
                        <button className="btn btn-primary" style={{ paddingInline: '3rem' }}>START SESSION</button>
                        <button className="btn btn-secondary">RESET</button>
                    </div>
                    <p className="mt-6" style={{ opacity: 0.6 }}>Pomodoro technique: 25m Focus | 5m Rest</p>
                </div>
             </div>
          )}
        </div>
      </main>
    </div>
  );
}
