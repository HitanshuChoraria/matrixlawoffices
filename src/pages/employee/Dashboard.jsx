import React from 'react';
import { Link } from 'react-router-dom';

const EmployeeDashboard = () => {
    const stats = [
        { label: 'Active Cases', value: 24, change: '+3 this week', icon: 'folder', color: 'blue' },
        { label: 'Pending Tasks', value: 12, change: '4 urgent', icon: 'tasks', color: 'orange' },
        { label: 'Upcoming Hearings', value: 5, change: 'Next: Tomorrow', icon: 'calendar', color: 'purple' },
        { label: 'Billable Hours', value: '156h', change: '+12h this week', icon: 'clock', color: 'green' },
    ];

    const recentCases = [
        { id: 'CAS-2024-001', client: 'Tech Corp Ltd.', type: 'Corporate Law', status: 'active', date: 'Dec 20, 2024' },
        { id: 'CAS-2024-002', client: 'John Anderson', type: 'Civil Litigation', status: 'pending', date: 'Dec 18, 2024' },
        { id: 'CAS-2024-003', client: 'Smith Industries', type: 'M&A', status: 'active', date: 'Dec 15, 2024' },
        { id: 'CAS-2024-004', client: 'Emily Roberts', type: 'Family Law', status: 'closed', date: 'Dec 10, 2024' },
    ];

    const pendingTasks = [
        { title: 'Review contract for Tech Corp merger', priority: 'high', due: 'Today' },
        { title: 'Prepare documents for Anderson hearing', priority: 'high', due: 'Tomorrow' },
        { title: 'Client meeting preparation', priority: 'medium', due: 'Dec 24' },
        { title: 'File quarterly compliance report', priority: 'low', due: 'Dec 28' },
    ];

    const todaySchedule = [
        { time: '9:00', period: 'AM', title: 'Team Meeting', location: 'Conference Room A' },
        { time: '11:00', period: 'AM', title: 'Client Call - Tech Corp', location: 'Virtual' },
        { time: '2:00', period: 'PM', title: 'Court Hearing - Anderson Case', location: 'District Court' },
        { time: '4:30', period: 'PM', title: 'Document Review', location: 'Office' },
    ];

    return (
        <div className="employee-dashboard-home">
            <div className="page-title-section">
                <h1>Welcome back, John</h1>
                <p>Here's what's happening with your cases today.</p>
            </div>

            {/* Stats Grid */}
            <div className="stats-grid">
                {stats.map((stat, idx) => (
                    <div key={idx} className="stat-card">
                        <div className={`stat-icon ${stat.color}`}>
                            {stat.icon === 'folder' && (
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                                </svg>
                            )}
                            {stat.icon === 'tasks' && (
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                                </svg>
                            )}
                            {stat.icon === 'calendar' && (
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                    <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
                                    <line x1="3" y1="10" x2="21" y2="10" />
                                </svg>
                            )}
                            {stat.icon === 'clock' && (
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                                </svg>
                            )}
                        </div>
                        <div className="stat-info">
                            <h3>{stat.label}</h3>
                            <div className="stat-number">{stat.value}</div>
                            <div className="stat-change">{stat.change}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Dashboard Grid */}
            <div className="dashboard-grid">
                {/* Recent Cases */}
                <div className="dashboard-card">
                    <div className="card-header">
                        <h2>Recent Cases</h2>
                        <Link to="/employee/cases" className="card-header-action">
                            View All
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="9 18 15 12 9 6" />
                            </svg>
                        </Link>
                    </div>
                    <div className="card-body" style={{ padding: 0 }}>
                        <table className="dashboard-table">
                            <thead>
                                <tr>
                                    <th>Case ID</th>
                                    <th>Client</th>
                                    <th>Type</th>
                                    <th>Status</th>
                                    <th>Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentCases.map((c, idx) => (
                                    <tr key={idx}>
                                        <td><strong>{c.id}</strong></td>
                                        <td>{c.client}</td>
                                        <td>{c.type}</td>
                                        <td><span className={`status-badge ${c.status}`}>{c.status}</span></td>
                                        <td>{c.date}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Today's Schedule */}
                <div className="dashboard-card">
                    <div className="card-header">
                        <h2>Today's Schedule</h2>
                        <Link to="/employee/calendar" className="card-header-action">
                            View Calendar
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="9 18 15 12 9 6" />
                            </svg>
                        </Link>
                    </div>
                    <div className="card-body">
                        {todaySchedule.map((item, idx) => (
                            <div key={idx} className="schedule-item">
                                <div className="schedule-time">
                                    <div className="time">{item.time}</div>
                                    <div className="period">{item.period}</div>
                                </div>
                                <div className="schedule-event">
                                    <div className="schedule-title">{item.title}</div>
                                    <div className="schedule-location">{item.location}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Pending Tasks */}
                <div className="dashboard-card">
                    <div className="card-header">
                        <h2>Pending Tasks</h2>
                        <Link to="/employee/tasks" className="card-header-action">
                            View All
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="9 18 15 12 9 6" />
                            </svg>
                        </Link>
                    </div>
                    <div className="card-body">
                        <div className="task-list">
                            {pendingTasks.map((task, idx) => (
                                <div key={idx} className="task-item">
                                    <div className="task-checkbox"></div>
                                    <div className="task-content">
                                        <div className="task-title">{task.title}</div>
                                        <div className="task-meta">Due: {task.due}</div>
                                    </div>
                                    <span className={`task-priority ${task.priority}`}>{task.priority}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="dashboard-card">
                    <div className="card-header">
                        <h2>Quick Actions</h2>
                    </div>
                    <div className="card-body">
                        <div className="quick-actions">
                            <button className="quick-action-btn">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                    <polyline points="14 2 14 8 20 8" /><line x1="12" y1="18" x2="12" y2="12" />
                                    <line x1="9" y1="15" x2="15" y2="15" />
                                </svg>
                                New Case
                            </button>
                            <button className="quick-action-btn">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                                </svg>
                                Log Time
                            </button>
                            <button className="quick-action-btn">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                </svg>
                                New Message
                            </button>
                            <button className="quick-action-btn">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                    <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
                                    <line x1="3" y1="10" x2="21" y2="10" />
                                </svg>
                                Schedule
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmployeeDashboard;
