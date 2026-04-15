import React from 'react';

const ClientCases = () => {
    const cases = [
        {
            id: 'CAS-2024-001',
            title: 'Corporate Agreement Review',
            type: 'Corporate Law',
            status: 'active',
            lawyer: 'John Smith',
            startDate: 'Dec 1, 2024',
            lastUpdate: 'Dec 20, 2024',
            description: 'Review and finalization of corporate merger agreement with Tech Corp Ltd.'
        },
        {
            id: 'CAS-2024-003',
            title: 'Business Merger Documentation',
            type: 'Mergers & Acquisitions',
            status: 'active',
            lawyer: 'Sarah Johnson',
            startDate: 'Dec 10, 2024',
            lastUpdate: 'Dec 18, 2024',
            description: 'Preparation of all legal documentation for the upcoming business merger.'
        },
        {
            id: 'CAS-2023-045',
            title: 'Trademark Registration',
            type: 'Intellectual Property',
            status: 'closed',
            lawyer: 'John Smith',
            startDate: 'Sep 15, 2023',
            lastUpdate: 'Nov 10, 2023',
            description: 'Successfully registered company trademark across multiple jurisdictions.'
        },
    ];

    return (
        <div className="client-cases-page">
            <div className="client-section-header" style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--primary-navy)' }}>My Cases</h1>
                <p style={{ color: 'var(--text-muted)' }}>Track and view details of all your legal cases</p>
            </div>

            {cases.map((c) => (
                <div key={c.id} className="client-case-card">
                    <div className="case-card-header">
                        <div>
                            <div className="case-card-title">{c.title}</div>
                            <div className="case-card-id">{c.id}</div>
                        </div>
                        <span className={`status-badge ${c.status}`}>{c.status}</span>
                    </div>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.9rem' }}>{c.description}</p>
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
                            <span className="case-info-label">Start Date</span>
                            <span className="case-info-value">{c.startDate}</span>
                        </div>
                        <div className="case-info-item">
                            <span className="case-info-label">Last Update</span>
                            <span className="case-info-value">{c.lastUpdate}</span>
                        </div>
                    </div>
                    <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #f1f5f9', display: 'flex', gap: '0.75rem' }}>
                        <button className="btn-view-details">View Details</button>
                        <button className="btn-contact-lawyer">Contact Lawyer</button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ClientCases;
