import React, { useState } from 'react';

const ClientMessages = () => {
    const [selectedMessage, setSelectedMessage] = useState(0);
    const [newMessage, setNewMessage] = useState('');

    const messages = [
        {
            id: 1,
            from: 'John Smith',
            role: 'Senior Partner',
            subject: 'Re: Contract Review Update',
            preview: 'I have reviewed the latest version of the contract and have some recommendations...',
            time: '10:30 AM',
            date: 'Dec 22, 2024',
            unread: true
        },
        {
            id: 2,
            from: 'Sarah Johnson',
            role: 'Associate',
            subject: 'Merger Documentation Status',
            preview: 'The documentation is progressing well. We should have the final draft ready by...',
            time: '2:15 PM',
            date: 'Dec 20, 2024',
            unread: false
        },
        {
            id: 3,
            from: 'Matrix Law Office',
            role: 'System',
            subject: 'Document Upload Confirmation',
            preview: 'Your document "Contract_Draft_v2.pdf" has been successfully uploaded to your case...',
            time: '9:00 AM',
            date: 'Dec 18, 2024',
            unread: false
        },
    ];

    const selected = messages[selectedMessage];

    return (
        <div className="client-messages-page">
            <div className="client-section-header" style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--primary-navy)' }}>Messages</h1>
                <p style={{ color: 'var(--text-muted)' }}>Communicate with your legal team</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '350px 1fr', gap: '1.5rem' }}>
                {/* Message List */}
                <div className="client-card">
                    <div className="client-card-header">
                        <h2>Inbox</h2>
                    </div>
                    <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
                        {messages.map((msg, idx) => (
                            <div
                                key={msg.id}
                                onClick={() => setSelectedMessage(idx)}
                                style={{
                                    padding: '1rem 1.5rem',
                                    borderBottom: '1px solid #f1f5f9',
                                    cursor: 'pointer',
                                    background: selectedMessage === idx ? 'var(--bg-off-white)' : 'transparent',
                                    borderLeft: selectedMessage === idx ? '3px solid var(--accent-gold)' : '3px solid transparent'
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                    <span style={{ fontWeight: msg.unread ? 600 : 500, color: 'var(--primary-navy)' }}>
                                        {msg.from}
                                    </span>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{msg.time}</span>
                                </div>
                                <div style={{ fontSize: '0.9rem', fontWeight: msg.unread ? 600 : 400, marginBottom: '0.25rem', color: 'var(--primary-navy)' }}>
                                    {msg.subject}
                                </div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                    {msg.preview}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Message Detail */}
                <div className="client-card">
                    <div className="client-card-header" style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <div>
                            <h2>{selected.subject}</h2>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                From: {selected.from} ({selected.role}) • {selected.date}
                            </p>
                        </div>
                    </div>
                    <div className="client-card-body">
                        <div style={{ minHeight: '200px', marginBottom: '2rem', lineHeight: 1.7 }}>
                            <p>{selected.preview}</p>
                            <p style={{ marginTop: '1rem' }}>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
                            </p>
                            <p style={{ marginTop: '1rem' }}>
                                Please let me know if you have any questions regarding this matter.
                            </p>
                            <p style={{ marginTop: '1.5rem' }}>
                                Best regards,<br />
                                {selected.from}
                            </p>
                        </div>

                        {/* Reply Section */}
                        <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '1.5rem' }}>
                            <h3 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--primary-navy)' }}>Reply</h3>
                            <textarea
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                placeholder="Type your message here..."
                                style={{
                                    width: '100%',
                                    minHeight: '100px',
                                    padding: '1rem',
                                    border: '2px solid #e2e8f0',
                                    borderRadius: '10px',
                                    fontSize: '0.95rem',
                                    fontFamily: 'var(--font-sans)',
                                    resize: 'vertical',
                                    marginBottom: '1rem'
                                }}
                            />
                            <button className="btn-send-message">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '18px', height: '18px' }}>
                                    <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                                </svg>
                                Send Message
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClientMessages;
