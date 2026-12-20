import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ClientDashboard = () => {
    const { user } = useAuth();

    const stats = [
        { label: 'Active Cases', value: 2, icon: 'folder', color: 'blue' },
        { label: 'Documents', value: 8, icon: 'file', color: 'green' },
        { label: 'Messages', value: 3, icon: 'message', color: 'purple' },
    ];

    const activeCases = [
        {
            id: 'CAS-2024-001',
            title: 'Corporate Agreement Review',
            type: 'Corporate Law',
            status: 'active',
            lawyer: 'John Smith',
            lastUpdate: 'Dec 20, 2024',
            nextAction: 'Document Review - Dec 25'
        },
        {
            id: 'CAS-2024-003',
            title: 'Business Merger Documentation',
            type: 'M&A',
            status: 'active',
            lawyer: 'Sarah Johnson',
            lastUpdate: 'Dec 18, 2024',
            nextAction: 'Client Meeting - Dec 26'
        },
    ];

    const recentUpdates = [
        { type: 'document', message: 'New document uploaded: Contract_Draft_v2.pdf', time: '2 hours ago' },
        { type: 'message', message: 'New message from John Smith regarding your case', time: '5 hours ago' },
        { type: 'case', message: 'Case CAS-2024-001 status updated', time: '1 day ago' },
    ];

    return (
        <div className="client-dashboard-home">
            {/* Welcome Banner */}
            <div className="client-welcome">
                <h1>Welcome back, {user?.name?.split(' ')[0]}</h1>
                <p>Track your cases, access documents, and communicate with your legal team.</p>
            </div>

            {/* Stats */}
            <div className="client-stats">
                {stats.map((stat, idx) => (
                    <div key={idx} className="client-stat-card">
                        <div className={`client-stat-icon ${stat.color}`}>
                            {stat.icon === 'folder' && (
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                                </svg>
                            )}
                            {stat.icon === 'file' && (
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                    <polyline points="14 2 14 8 20 8" />
                                </svg>
                            )}
                            {stat.icon === 'message' && (
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                </svg>
                            )}
                        </div>
                        <div className="client-stat-info">
                            <h3>{stat.label}</h3>
                            <div className="client-stat-value">{stat.value}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Access */}
            <div className="client-section">
                <div className="client-section-header">
                    <h2>Quick Access</h2>
                </div>
                <div className="quick-access-grid">
                    <Link to="/client/cases" className="quick-access-card">
                        <div className="quick-access-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                            </svg>
                        </div>
                        <h3>View My Cases</h3>
                    </Link>
                    <Link to="/client/documents" className="quick-access-card">
                        <div className="quick-access-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                <polyline points="14 2 14 8 20 8" />
                            </svg>
                        </div>
                        <h3>Documents</h3>
                    </Link>
                    <Link to="/client/messages" className="quick-access-card">
                        <div className="quick-access-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                            </svg>
                        </div>
                        <h3>Messages</h3>
                    </Link>
                    <Link to="/client/billing" className="quick-access-card">
                        <div className="quick-access-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                                <line x1="1" y1="10" x2="23" y2="10" />
                            </svg>
                        </div>
                        <h3>Billing</h3>
                    </Link>
                </div>
            </div>

            {/* Active Cases */}
            <div className="client-section">
                <div className="client-section-header">
                    <h2>Active Cases</h2>
                    <Link to="/client/cases">View All</Link>
                </div>
                {activeCases.map((c) => (
                    <div key={c.id} className="client-case-card">
                        <div className="case-card-header">
                            <div>
                                <div className="case-card-title">{c.title}</div>
                                <div className="case-card-id">{c.id}</div>
                            </div>
                            <span className={`status-badge ${c.status}`}>{c.status}</span>
                        </div>
                        <div className="case-card-body">
                            <div className="case-info-item">
                                <span className="case-info-label">Case Type</span>
                                <span className="case-info-value">{c.type}</span>
                            </div>
                            <div className="case-info-item">
                                <span className="case-info-label">Assigned Lawyer</span>
                                <span className="case-info-value">{c.lawyer}</span>
                            </div>
                            <div className="case-info-item">
                                <span className="case-info-label">Next Action</span>
                                <span className="case-info-value">{c.nextAction}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Updates */}
            <div className="client-section">
                <div className="client-section-header">
                    <h2>Recent Updates</h2>
                </div>
                <div className="client-card">
                    <div className="client-card-body">
                        {recentUpdates.map((update, idx) => (
                            <div key={idx} className="update-item">
                                <div className={`update-icon ${update.type}`}>
                                    {update.type === 'document' && (
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                            <polyline points="14 2 14 8 20 8" />
                                        </svg>
                                    )}
                                    {update.type === 'message' && (
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                        </svg>
                                    )}
                                    {update.type === 'case' && (
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                                        </svg>
                                    )}
                                </div>
                                <div className="update-content">
                                    <p>{update.message}</p>
                                    <span className="update-time">{update.time}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClientDashboard;
