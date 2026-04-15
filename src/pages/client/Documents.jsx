import React from 'react';

const ClientDocuments = () => {
    const documents = [
        { name: 'Contract_Draft_v2.pdf', case: 'CAS-2024-001', type: 'Contract', date: 'Dec 20, 2024', size: '2.4 MB' },
        { name: 'Merger_Agreement_Final.pdf', case: 'CAS-2024-003', type: 'Agreement', date: 'Dec 18, 2024', size: '3.1 MB' },
        { name: 'Due_Diligence_Report.pdf', case: 'CAS-2024-003', type: 'Report', date: 'Dec 15, 2024', size: '5.8 MB' },
        { name: 'Client_Intake_Form.pdf', case: 'CAS-2024-001', type: 'Form', date: 'Dec 1, 2024', size: '0.5 MB' },
        { name: 'Trademark_Certificate.pdf', case: 'CAS-2023-045', type: 'Certificate', date: 'Nov 10, 2023', size: '1.2 MB' },
    ];

    return (
        <div className="client-documents-page">
            <div className="client-section-header" style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--primary-navy)' }}>Documents</h1>
                <p style={{ color: 'var(--text-muted)' }}>Access and download your case documents</p>
            </div>

            <div className="client-card">
                <div className="client-card-body" style={{ padding: 0 }}>
                    <table className="dashboard-table">
                        <thead>
                            <tr>
                                <th>Document Name</th>
                                <th>Case</th>
                                <th>Type</th>
                                <th>Date</th>
                                <th>Size</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {documents.map((doc, idx) => (
                                <tr key={idx}>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '20px', height: '20px', color: '#ef4444' }}>
                                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                                <polyline points="14 2 14 8 20 8" />
                                            </svg>
                                            <strong>{doc.name}</strong>
                                        </div>
                                    </td>
                                    <td>{doc.case}</td>
                                    <td>{doc.type}</td>
                                    <td>{doc.date}</td>
                                    <td>{doc.size}</td>
                                    <td>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button className="action-btn" title="View">
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                                    <circle cx="12" cy="12" r="3" />
                                                </svg>
                                            </button>
                                            <button className="action-btn" title="Download">
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                                    <polyline points="7 10 12 15 17 10" />
                                                    <line x1="12" y1="15" x2="12" y2="3" />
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

export default ClientDocuments;
