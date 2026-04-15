import React, { useState } from 'react';

const Messages = () => {
    const [selectedMessage, setSelectedMessage] = useState(0);

    const messages = [
        { id: 1, from: 'Michael Chen', company: 'Tech Corp Ltd.', subject: 'Re: Merger Agreement Updates', preview: 'Thank you for the updated documents. I have reviewed them and...', time: '10:30 AM', unread: true },
        { id: 2, from: 'Sarah Smith', company: 'Smith Industries', subject: 'Due Diligence Questions', preview: 'Hi John, I wanted to follow up on the due diligence report...', time: '9:15 AM', unread: true },
        { id: 3, from: 'John Anderson', company: '-', subject: 'Hearing Preparation', preview: 'Could you please send me the list of witnesses for the hearing?', time: 'Yesterday', unread: false },
        { id: 4, from: 'Partner Meeting', company: 'Internal', subject: 'Weekly Review Notes', preview: 'Attached are the notes from our weekly partner meeting...', time: 'Dec 20', unread: false },
        { id: 5, from: 'James Wilson', company: 'Global Finance', subject: 'Banking Compliance Query', preview: 'We need clarification on the new banking regulations...', time: 'Dec 19', unread: false },
    ];

    const selected = messages[selectedMessage];

    return (
        <div className="messages-page">
            <div className="page-title-section">
                <h1>Messages</h1>
                <p>Communicate with clients and team members</p>
            </div>

            <div className="messages-container">
                <div className="messages-list-card dashboard-card">
                    <div className="card-header">
                        <h2>Inbox</h2>
                        <button className="btn-compose">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                            </svg>
                        </button>
                    </div>
                    <div className="messages-list">
                        {messages.map((msg, idx) => (
                            <div
                                key={msg.id}
                                className={`message-item ${selectedMessage === idx ? 'selected' : ''} ${msg.unread ? 'unread' : ''}`}
                                onClick={() => setSelectedMessage(idx)}
                            >
                                <div className="message-avatar">
                                    {msg.from.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                </div>
                                <div className="message-content">
                                    <div className="message-header">
                                        <span className="message-from">{msg.from}</span>
                                        <span className="message-time">{msg.time}</span>
                                    </div>
                                    <div className="message-subject">{msg.subject}</div>
                                    <div className="message-preview">{msg.preview}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="message-detail-card dashboard-card">
                    <div className="card-header">
                        <div className="message-detail-header">
                            <div className="message-sender-avatar">
                                {selected.from.split(' ').map(n => n[0]).join('').slice(0, 2)}
                            </div>
                            <div>
                                <h2>{selected.subject}</h2>
                                <p>From: {selected.from} {selected.company !== '-' && `(${selected.company})`}</p>
                            </div>
                        </div>
                        <div className="message-actions">
                            <button className="action-btn" title="Reply">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="9 17 4 12 9 7" /><path d="M20 18v-2a4 4 0 0 0-4-4H4" />
                                </svg>
                            </button>
                            <button className="action-btn" title="Delete">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                </svg>
                            </button>
                        </div>
                    </div>
                    <div className="card-body message-body">
                        <p>{selected.preview}</p>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
                        <p>Please let me know if you have any questions.</p>
                        <p>Best regards,<br />{selected.from}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Messages;
