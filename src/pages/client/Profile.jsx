import React from 'react';
import { useAuth } from '../../context/AuthContext';

const ClientProfile = () => {
    const { user } = useAuth();

    return (
        <div className="client-profile-page">
            <div className="client-section-header" style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--primary-navy)' }}>My Profile</h1>
                <p style={{ color: 'var(--text-muted)' }}>Manage your account information</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1.5rem' }}>
                {/* Profile Summary */}
                <div className="client-card">
                    <div className="client-card-body" style={{ textAlign: 'center' }}>
                        <div style={{
                            width: '100px',
                            height: '100px',
                            background: 'var(--gradient-gold)',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '2rem',
                            fontWeight: 700,
                            color: 'var(--primary-navy)',
                            margin: '0 auto 1rem'
                        }}>
                            {user?.avatar}
                        </div>
                        <h2 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)', marginBottom: '0.25rem' }}>{user?.name}</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>{user?.company}</p>
                        <button style={{
                            padding: '0.5rem 1rem',
                            background: 'var(--bg-off-white)',
                            border: 'none',
                            borderRadius: '8px',
                            color: 'var(--primary-navy)',
                            fontWeight: 500,
                            cursor: 'pointer'
                        }}>
                            Change Photo
                        </button>
                    </div>
                </div>

                {/* Profile Form */}
                <div className="client-card">
                    <div className="client-card-header">
                        <h2>Personal Information</h2>
                    </div>
                    <div className="client-card-body">
                        <form style={{ display: 'grid', gap: '1.5rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, color: 'var(--primary-navy)', marginBottom: '0.5rem' }}>Full Name</label>
                                    <input type="text" defaultValue={user?.name} style={{
                                        width: '100%',
                                        padding: '0.75rem 1rem',
                                        border: '2px solid #e2e8f0',
                                        borderRadius: '8px',
                                        fontSize: '0.95rem'
                                    }} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, color: 'var(--primary-navy)', marginBottom: '0.5rem' }}>Email</label>
                                    <input type="email" defaultValue={user?.email} style={{
                                        width: '100%',
                                        padding: '0.75rem 1rem',
                                        border: '2px solid #e2e8f0',
                                        borderRadius: '8px',
                                        fontSize: '0.95rem'
                                    }} />
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, color: 'var(--primary-navy)', marginBottom: '0.5rem' }}>Phone</label>
                                    <input type="tel" defaultValue="+1 555-0123" style={{
                                        width: '100%',
                                        padding: '0.75rem 1rem',
                                        border: '2px solid #e2e8f0',
                                        borderRadius: '8px',
                                        fontSize: '0.95rem'
                                    }} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, color: 'var(--primary-navy)', marginBottom: '0.5rem' }}>Company</label>
                                    <input type="text" defaultValue={user?.company} style={{
                                        width: '100%',
                                        padding: '0.75rem 1rem',
                                        border: '2px solid #e2e8f0',
                                        borderRadius: '8px',
                                        fontSize: '0.95rem'
                                    }} />
                                </div>
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, color: 'var(--primary-navy)', marginBottom: '0.5rem' }}>Address</label>
                                <textarea defaultValue="123 Business Street, Suite 100, New York, NY 10001" style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem',
                                    border: '2px solid #e2e8f0',
                                    borderRadius: '8px',
                                    fontSize: '0.95rem',
                                    minHeight: '80px',
                                    resize: 'vertical'
                                }} />
                            </div>
                            <button type="submit" className="btn-save-profile">Save Changes</button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Password Change */}
            <div className="client-card" style={{ marginTop: '1.5rem' }}>
                <div className="client-card-header">
                    <h2>Change Password</h2>
                </div>
                <div className="client-card-body">
                    <form style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', maxWidth: '900px' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, color: 'var(--primary-navy)', marginBottom: '0.5rem' }}>Current Password</label>
                            <input type="password" placeholder="Enter current password" style={{
                                width: '100%',
                                padding: '0.75rem 1rem',
                                border: '2px solid #e2e8f0',
                                borderRadius: '8px',
                                fontSize: '0.95rem'
                            }} />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, color: 'var(--primary-navy)', marginBottom: '0.5rem' }}>New Password</label>
                            <input type="password" placeholder="Enter new password" style={{
                                width: '100%',
                                padding: '0.75rem 1rem',
                                border: '2px solid #e2e8f0',
                                borderRadius: '8px',
                                fontSize: '0.95rem'
                            }} />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, color: 'var(--primary-navy)', marginBottom: '0.5rem' }}>Confirm Password</label>
                            <input type="password" placeholder="Confirm new password" style={{
                                width: '100%',
                                padding: '0.75rem 1rem',
                                border: '2px solid #e2e8f0',
                                borderRadius: '8px',
                                fontSize: '0.95rem'
                            }} />
                        </div>
                    </form>
                    <button type="submit" className="btn-update-password" style={{ marginTop: '1rem' }}>Update Password</button>
                </div>
            </div>
        </div>
    );
};

export default ClientProfile;
