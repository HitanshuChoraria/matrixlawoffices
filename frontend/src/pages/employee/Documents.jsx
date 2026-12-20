import React, { useState } from 'react';

const Documents = () => {
    const [category, setCategory] = useState('all');

    const documents = [
        { name: 'Tech Corp Merger Agreement.pdf', type: 'Contract', case: 'CAS-2024-001', date: 'Dec 20, 2024', size: '2.4 MB' },
        { name: 'Anderson Case Brief.docx', type: 'Brief', case: 'CAS-2024-002', date: 'Dec 18, 2024', size: '1.2 MB' },
        { name: 'Smith Industries Due Diligence.pdf', type: 'Report', case: 'CAS-2024-003', date: 'Dec 15, 2024', size: '5.8 MB' },
        { name: 'Client Intake Form - Roberts.pdf', type: 'Form', case: 'CAS-2024-004', date: 'Dec 10, 2024', size: '0.5 MB' },
        { name: 'Court Filing Receipt.pdf', type: 'Filing', case: 'CAS-2024-002', date: 'Dec 8, 2024', size: '0.3 MB' },
        { name: 'Meeting Notes - Dec 5.docx', type: 'Notes', case: 'CAS-2024-001', date: 'Dec 5, 2024', size: '0.8 MB' },
    ];

    const categories = ['all', 'Contract', 'Brief', 'Report', 'Form', 'Filing', 'Notes'];

    const filteredDocs = category === 'all' ? documents : documents.filter(d => d.type === category);

    return (
        <div className="documents-page">
            <div className="page-title-section">
                <h1>Documents</h1>
                <p>Access and manage case documents</p>
            </div>

            <div className="dashboard-card">
                <div className="card-header">
                    <div className="filter-tabs">
                        {categories.map(c => (
                            <button
                                key={c}
                                className={`filter-tab ${category === c ? 'active' : ''}`}
                                onClick={() => setCategory(c)}
                            >
                                {c === 'all' ? 'All' : c}
                            </button>
                        ))}
                    </div>
                    <button className="btn-upload">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
                        </svg>
                        Upload
                    </button>
                </div>
                <div className="card-body" style={{ padding: 0 }}>
                    <table className="dashboard-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Type</th>
                                <th>Case</th>
                                <th>Date</th>
                                <th>Size</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredDocs.map((doc, idx) => (
                                <tr key={idx}>
                                    <td>
                                        <div className="doc-name">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                                <polyline points="14 2 14 8 20 8" />
                                            </svg>
                                            {doc.name}
                                        </div>
                                    </td>
                                    <td><span className="doc-type">{doc.type}</span></td>
                                    <td>{doc.case}</td>
                                    <td>{doc.date}</td>
                                    <td>{doc.size}</td>
                                    <td>
                                        <div className="doc-actions">
                                            <button className="action-btn" title="View">
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                                    <circle cx="12" cy="12" r="3" />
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

export default Documents;
