import React, { useState } from 'react';

const TimeTracking = () => {
    const [selectedDate, setSelectedDate] = useState('2024-12-22');

    const timeEntries = [
        { id: 1, case: 'CAS-2024-001', client: 'Tech Corp Ltd.', description: 'Contract review and analysis', hours: 2.5, billable: true, date: 'Dec 22, 2024' },
        { id: 2, case: 'CAS-2024-002', client: 'John Anderson', description: 'Court hearing preparation', hours: 3.0, billable: true, date: 'Dec 22, 2024' },
        { id: 3, case: 'CAS-2024-003', client: 'Smith Industries', description: 'Due diligence research', hours: 1.5, billable: true, date: 'Dec 22, 2024' },
        { id: 4, case: '-', client: '-', description: 'Team meeting', hours: 1.0, billable: false, date: 'Dec 22, 2024' },
        { id: 5, case: 'CAS-2024-001', client: 'Tech Corp Ltd.', description: 'Client call', hours: 0.5, billable: true, date: 'Dec 21, 2024' },
    ];

    const weeklyStats = {
        totalHours: 38.5,
        billableHours: 32.0,
        nonBillableHours: 6.5,
        target: 40
    };

    return (
        <div className="time-tracking-page">
            <div className="page-title-section">
                <h1>Time Tracking</h1>
                <p>Log and manage billable hours</p>
            </div>

            <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
                <div className="stat-card">
                    <div className="stat-icon blue">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                        </svg>
                    </div>
                    <div className="stat-info">
                        <h3>Total Hours</h3>
                        <div className="stat-number">{weeklyStats.totalHours}h</div>
                        <div className="stat-change">This week</div>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon green">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                        </svg>
                    </div>
                    <div className="stat-info">
                        <h3>Billable Hours</h3>
                        <div className="stat-number">{weeklyStats.billableHours}h</div>
                        <div className="stat-change">{Math.round((weeklyStats.billableHours / weeklyStats.totalHours) * 100)}% of total</div>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon orange">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                        </svg>
                    </div>
                    <div className="stat-info">
                        <h3>Non-Billable</h3>
                        <div className="stat-number">{weeklyStats.nonBillableHours}h</div>
                        <div className="stat-change">Meetings, admin</div>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon purple">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                        </svg>
                    </div>
                    <div className="stat-info">
                        <h3>Weekly Target</h3>
                        <div className="stat-number">{Math.round((weeklyStats.totalHours / weeklyStats.target) * 100)}%</div>
                        <div className="stat-change">{weeklyStats.target - weeklyStats.totalHours}h remaining</div>
                    </div>
                </div>
            </div>

            <div className="dashboard-card">
                <div className="card-header">
                    <h2>Time Entries</h2>
                    <button className="btn-upload">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        Log Time
                    </button>
                </div>
                <div className="card-body" style={{ padding: 0 }}>
                    <table className="dashboard-table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Case</th>
                                <th>Client</th>
                                <th>Description</th>
                                <th>Hours</th>
                                <th>Billable</th>
                            </tr>
                        </thead>
                        <tbody>
                            {timeEntries.map((entry) => (
                                <tr key={entry.id}>
                                    <td>{entry.date}</td>
                                    <td><strong>{entry.case}</strong></td>
                                    <td>{entry.client}</td>
                                    <td>{entry.description}</td>
                                    <td><strong>{entry.hours}h</strong></td>
                                    <td>
                                        <span className={`status-badge ${entry.billable ? 'active' : 'closed'}`}>
                                            {entry.billable ? 'Yes' : 'No'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default TimeTracking;
