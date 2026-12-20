import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const Settings = () => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('profile');

    return (
        <div className="settings-page">
            <div className="page-title-section">
                <h1>Settings</h1>
                <p>Manage your account and preferences</p>
            </div>

            <div className="settings-layout">
                <div className="settings-sidebar dashboard-card">
                    <nav className="settings-nav">
                        {['profile', 'security', 'notifications', 'preferences'].map(tab => (
                            <button
                                key={tab}
                                className={`settings-nav-item ${activeTab === tab ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab)}
                            >
                                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </button>
                        ))}
                    </nav>
                </div>

                <div className="settings-content dashboard-card">
                    {activeTab === 'profile' && (
                        <>
                            <div className="card-header">
                                <h2>Profile Settings</h2>
                            </div>
                            <div className="card-body">
                                <div className="settings-profile-header">
                                    <div className="profile-avatar-large">
                                        {user?.avatar}
                                    </div>
                                    <button className="btn-change-photo">Change Photo</button>
                                </div>
                                <form className="settings-form">
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Full Name</label>
                                            <input type="text" defaultValue={user?.name} />
                                        </div>
                                        <div className="form-group">
                                            <label>Email</label>
                                            <input type="email" defaultValue={user?.email} />
                                        </div>
                                    </div>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Role</label>
                                            <input type="text" defaultValue={user?.role} disabled />
                                        </div>
                                        <div className="form-group">
                                            <label>Phone</label>
                                            <input type="tel" defaultValue="+1 555-0123" />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label>Bio</label>
                                        <textarea rows="3" defaultValue="Senior Partner specializing in corporate law and mergers & acquisitions."></textarea>
                                    </div>
                                    <button type="submit" className="btn-save">Save Changes</button>
                                </form>
                            </div>
                        </>
                    )}

                    {activeTab === 'security' && (
                        <>
                            <div className="card-header">
                                <h2>Security Settings</h2>
                            </div>
                            <div className="card-body">
                                <form className="settings-form">
                                    <h3>Change Password</h3>
                                    <div className="form-group">
                                        <label>Current Password</label>
                                        <input type="password" placeholder="Enter current password" />
                                    </div>
                                    <div className="form-group">
                                        <label>New Password</label>
                                        <input type="password" placeholder="Enter new password" />
                                    </div>
                                    <div className="form-group">
                                        <label>Confirm New Password</label>
                                        <input type="password" placeholder="Confirm new password" />
                                    </div>
                                    <button type="submit" className="btn-save">Update Password</button>
                                </form>
                            </div>
                        </>
                    )}

                    {activeTab === 'notifications' && (
                        <>
                            <div className="card-header">
                                <h2>Notification Settings</h2>
                            </div>
                            <div className="card-body">
                                <div className="notification-settings">
                                    {[
                                        { label: 'Email notifications for new messages', enabled: true },
                                        { label: 'Case updates and reminders', enabled: true },
                                        { label: 'Hearing date reminders', enabled: true },
                                        { label: 'Task deadline alerts', enabled: false },
                                        { label: 'Weekly summary reports', enabled: true },
                                    ].map((setting, idx) => (
                                        <div key={idx} className="notification-item">
                                            <span>{setting.label}</span>
                                            <label className="toggle">
                                                <input type="checkbox" defaultChecked={setting.enabled} />
                                                <span className="toggle-slider"></span>
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}

                    {activeTab === 'preferences' && (
                        <>
                            <div className="card-header">
                                <h2>Preferences</h2>
                            </div>
                            <div className="card-body">
                                <form className="settings-form">
                                    <div className="form-group">
                                        <label>Language</label>
                                        <select defaultValue="en">
                                            <option value="en">English</option>
                                            <option value="es">Spanish</option>
                                            <option value="fr">French</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Time Zone</label>
                                        <select defaultValue="est">
                                            <option value="est">Eastern Time (EST)</option>
                                            <option value="cst">Central Time (CST)</option>
                                            <option value="pst">Pacific Time (PST)</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Date Format</label>
                                        <select defaultValue="mdy">
                                            <option value="mdy">MM/DD/YYYY</option>
                                            <option value="dmy">DD/MM/YYYY</option>
                                            <option value="ymd">YYYY-MM-DD</option>
                                        </select>
                                    </div>
                                    <button type="submit" className="btn-save">Save Preferences</button>
                                </form>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Settings;
