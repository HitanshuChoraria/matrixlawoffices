import React, { useState } from 'react';

const Clients = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const clients = [
        { id: 1, name: 'Tech Corp Ltd.', contact: 'Michael Chen', email: 'michael@techcorp.com', phone: '+1 555-0101', cases: 3, status: 'active' },
        { id: 2, name: 'John Anderson', contact: 'John Anderson', email: 'john.anderson@email.com', phone: '+1 555-0102', cases: 1, status: 'active' },
        { id: 3, name: 'Smith Industries', contact: 'Sarah Smith', email: 'sarah@smithind.com', phone: '+1 555-0103', cases: 2, status: 'active' },
        { id: 4, name: 'Emily Roberts', contact: 'Emily Roberts', email: 'emily.r@email.com', phone: '+1 555-0104', cases: 1, status: 'inactive' },
        { id: 5, name: 'Global Finance Inc.', contact: 'James Wilson', email: 'jwilson@globalfin.com', phone: '+1 555-0105', cases: 2, status: 'active' },
        { id: 6, name: 'David Chen', contact: 'David Chen', email: 'david.chen@email.com', phone: '+1 555-0106', cases: 1, status: 'active' },
    ];

    const filteredClients = clients.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.contact.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="clients-page">
            <div className="page-title-section">
                <h1>Clients</h1>
                <p>Manage your client relationships</p>
            </div>

            <div className="dashboard-card">
                <div className="card-header">
                    <div className="cases-search">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search clients..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="btn-upload">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        Add Client
                    </button>
                </div>
                <div className="card-body clients-grid">
                    {filteredClients.map((client) => (
                        <div key={client.id} className="client-card">
                            <div className="client-avatar">
                                {client.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                            </div>
                            <div className="client-info">
                                <h3>{client.name}</h3>
                                <p className="client-contact">{client.contact}</p>
                                <p className="client-email">{client.email}</p>
                                <p className="client-phone">{client.phone}</p>
                            </div>
                            <div className="client-stats">
                                <div className="client-cases">{client.cases} Active Cases</div>
                                <span className={`status-badge ${client.status}`}>{client.status}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Clients;
