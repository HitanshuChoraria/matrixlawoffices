import React, { useState } from 'react';

const MyCases = () => {
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    const cases = [
        { id: 'CAS-2024-001', client: 'Tech Corp Ltd.', type: 'Corporate Law', status: 'active', assignedDate: 'Dec 1, 2024', nextHearing: 'Dec 25, 2024', priority: 'high' },
        { id: 'CAS-2024-002', client: 'John Anderson', type: 'Civil Litigation', status: 'pending', assignedDate: 'Dec 5, 2024', nextHearing: 'Dec 28, 2024', priority: 'high' },
        { id: 'CAS-2024-003', client: 'Smith Industries', type: 'Mergers & Acquisitions', status: 'active', assignedDate: 'Dec 10, 2024', nextHearing: 'Jan 5, 2025', priority: 'medium' },
        { id: 'CAS-2024-004', client: 'Emily Roberts', type: 'Family Law', status: 'closed', assignedDate: 'Nov 15, 2024', nextHearing: '-', priority: 'low' },
        { id: 'CAS-2024-005', client: 'Global Finance Inc.', type: 'Banking Law', status: 'active', assignedDate: 'Dec 12, 2024', nextHearing: 'Jan 10, 2025', priority: 'medium' },
        { id: 'CAS-2024-006', client: 'David Chen', type: 'Real Estate', status: 'pending', assignedDate: 'Dec 18, 2024', nextHearing: 'Jan 15, 2025', priority: 'low' },
    ];

    const filteredCases = cases.filter(c => {
        const matchesFilter = filter === 'all' || c.status === filter;
        const matchesSearch = c.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
            c.id.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <div className="cases-page">
            <div className="page-title-section">
                <h1>My Cases</h1>
                <p>Manage and track all your assigned cases</p>
            </div>

            <div className="dashboard-card">
                <div className="card-header">
                    <div className="cases-filters">
                        <div className="filter-tabs">
                            {['all', 'active', 'pending', 'closed'].map(f => (
                                <button
                                    key={f}
                                    className={`filter-tab ${filter === f ? 'active' : ''}`}
                                    onClick={() => setFilter(f)}
                                >
                                    {f.charAt(0).toUpperCase() + f.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="cases-search">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search cases..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
                <div className="card-body" style={{ padding: 0 }}>
                    <table className="dashboard-table">
                        <thead>
                            <tr>
                                <th>Case ID</th>
                                <th>Client</th>
                                <th>Type</th>
                                <th>Status</th>
                                <th>Priority</th>
                                <th>Assigned</th>
                                <th>Next Hearing</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredCases.map((c, idx) => (
                                <tr key={idx}>
                                    <td><strong>{c.id}</strong></td>
                                    <td>{c.client}</td>
                                    <td>{c.type}</td>
                                    <td><span className={`status-badge ${c.status}`}>{c.status}</span></td>
                                    <td><span className={`task-priority ${c.priority}`}>{c.priority}</span></td>
                                    <td>{c.assignedDate}</td>
                                    <td>{c.nextHearing}</td>
                                    <td>
                                        <button className="action-btn">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" />
                                            </svg>
                                        </button>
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

export default MyCases;
