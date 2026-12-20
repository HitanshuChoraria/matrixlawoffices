import React from 'react';

const ClientBilling = () => {
    const invoices = [
        { id: 'INV-2024-012', description: 'Legal Services - December 2024', amount: '$3,500.00', date: 'Dec 15, 2024', status: 'pending', dueDate: 'Dec 30, 2024' },
        { id: 'INV-2024-008', description: 'Legal Services - November 2024', amount: '$2,800.00', date: 'Nov 15, 2024', status: 'paid', dueDate: 'Nov 30, 2024' },
        { id: 'INV-2024-004', description: 'Legal Services - October 2024', amount: '$4,200.00', date: 'Oct 15, 2024', status: 'paid', dueDate: 'Oct 30, 2024' },
    ];

    const summary = {
        totalBilled: '$10,500.00',
        outstanding: '$3,500.00',
        lastPayment: 'Nov 28, 2024',
    };

    return (
        <div className="client-billing-page">
            <div className="client-section-header" style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--primary-navy)' }}>Billing & Invoices</h1>
                <p style={{ color: 'var(--text-muted)' }}>View your invoices and payment history</p>
            </div>

            {/* Billing Summary */}
            <div className="client-stats" style={{ marginBottom: '2rem' }}>
                <div className="client-stat-card">
                    <div className="client-stat-icon blue">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                        </svg>
                    </div>
                    <div className="client-stat-info">
                        <h3>Total Billed (YTD)</h3>
                        <div className="client-stat-value">{summary.totalBilled}</div>
                    </div>
                </div>
                <div className="client-stat-card">
                    <div className="client-stat-icon" style={{ background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' }}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                        </svg>
                    </div>
                    <div className="client-stat-info">
                        <h3>Outstanding Balance</h3>
                        <div className="client-stat-value">{summary.outstanding}</div>
                    </div>
                </div>
                <div className="client-stat-card">
                    <div className="client-stat-icon green">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                        </svg>
                    </div>
                    <div className="client-stat-info">
                        <h3>Last Payment</h3>
                        <div className="client-stat-value" style={{ fontSize: '1.1rem' }}>{summary.lastPayment}</div>
                    </div>
                </div>
            </div>

            {/* Invoices */}
            <div className="client-card">
                <div className="client-card-header">
                    <h2>Invoices</h2>
                </div>
                <div className="client-card-body" style={{ padding: 0 }}>
                    <table className="dashboard-table">
                        <thead>
                            <tr>
                                <th>Invoice ID</th>
                                <th>Description</th>
                                <th>Amount</th>
                                <th>Date</th>
                                <th>Due Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {invoices.map((inv, idx) => (
                                <tr key={idx}>
                                    <td><strong>{inv.id}</strong></td>
                                    <td>{inv.description}</td>
                                    <td><strong>{inv.amount}</strong></td>
                                    <td>{inv.date}</td>
                                    <td>{inv.dueDate}</td>
                                    <td><span className={`status-badge ${inv.status === 'paid' ? 'active' : 'pending'}`}>{inv.status}</span></td>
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
                                            {inv.status === 'pending' && (
                                                <button className="btn-pay-now">Pay Now</button>
                                            )}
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

export default ClientBilling;
