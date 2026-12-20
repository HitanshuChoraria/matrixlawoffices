import React from 'react';

const Reports = () => {
    const reportTemplates = [
        { id: 1, name: 'Case Summary Report', description: 'Overview of all cases with status and key metrics', icon: 'folder' },
        { id: 2, name: 'Billing Report', description: 'Detailed billing and invoicing summary', icon: 'dollar' },
        { id: 3, name: 'Time Tracking Report', description: 'Billable hours breakdown by case and client', icon: 'clock' },
        { id: 4, name: 'Client Report', description: 'Client activity and engagement summary', icon: 'users' },
        { id: 5, name: 'Court Filings Report', description: 'Summary of all court filings and deadlines', icon: 'file' },
        { id: 6, name: 'Performance Report', description: 'Case outcomes and success metrics', icon: 'chart' },
    ];

    const recentReports = [
        { name: 'Monthly Billing Summary - November 2024', date: 'Dec 1, 2024', type: 'Billing' },
        { name: 'Case Status Report Q4', date: 'Nov 28, 2024', type: 'Cases' },
        { name: 'Time Tracking Summary - Week 47', date: 'Nov 24, 2024', type: 'Time' },
    ];

    return (
        <div className="reports-page">
            <div className="page-title-section">
                <h1>Reports</h1>
                <p>Generate and view analytical reports</p>
            </div>

            <div className="dashboard-card">
                <div className="card-header">
                    <h2>Report Templates</h2>
                </div>
                <div className="card-body">
                    <div className="reports-grid">
                        {reportTemplates.map((report) => (
                            <div key={report.id} className="report-template-card">
                                <div className="report-icon">
                                    {report.icon === 'folder' && (
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                                        </svg>
                                    )}
                                    {report.icon === 'dollar' && (
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                                        </svg>
                                    )}
                                    {report.icon === 'clock' && (
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                                        </svg>
                                    )}
                                    {report.icon === 'users' && (
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
                                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                        </svg>
                                    )}
                                    {report.icon === 'file' && (
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                            <polyline points="14 2 14 8 20 8" />
                                        </svg>
                                    )}
                                    {report.icon === 'chart' && (
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" />
                                            <line x1="6" y1="20" x2="6" y2="14" />
                                        </svg>
                                    )}
                                </div>
                                <h3>{report.name}</h3>
                                <p>{report.description}</p>
                                <button className="btn-generate">Generate Report</button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="dashboard-card">
                <div className="card-header">
                    <h2>Recent Reports</h2>
                </div>
                <div className="card-body" style={{ padding: 0 }}>
                    <table className="dashboard-table">
                        <thead>
                            <tr>
                                <th>Report Name</th>
                                <th>Type</th>
                                <th>Generated</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentReports.map((report, idx) => (
                                <tr key={idx}>
                                    <td><strong>{report.name}</strong></td>
                                    <td>{report.type}</td>
                                    <td>{report.date}</td>
                                    <td>
                                        <div className="doc-actions">
                                            <button className="action-btn" title="View">
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
                                                </svg>
                                            </button>
                                            <button className="action-btn" title="Download">
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                                    <polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                                                </svg>
                                            </button>
                                        </div>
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

export default Reports;
