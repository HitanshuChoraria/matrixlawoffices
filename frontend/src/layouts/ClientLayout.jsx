import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/client-dashboard.css';

const ClientLayout = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const menuItems = [
        { name: 'Dashboard', path: '/client' },
        { name: 'My Cases', path: '/client/cases' },
        { name: 'Documents', path: '/client/documents' },
        { name: 'Billing', path: '/client/billing' },
        { name: 'Messages', path: '/client/messages' },
        { name: 'Profile', path: '/client/profile' },
    ];

    return (
        <div className="client-dashboard">
            {/* Top Navigation */}
            <header className="client-header">
                <div className="client-header-content">
                    <div className="client-logo">
                        <div className="client-logo-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                                <path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
                            </svg>
                        </div>
                        <span className="client-logo-text">Matrix <span>Law Offices</span></span>
                    </div>

                    <button
                        className="mobile-nav-toggle"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="3" y1="12" x2="21" y2="12" />
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <line x1="3" y1="18" x2="21" y2="18" />
                        </svg>
                    </button>

                    <nav className={`client-nav ${mobileMenuOpen ? 'open' : ''}`}>
                        {menuItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === '/client'}
                                className={({ isActive }) => `client-nav-link ${isActive ? 'active' : ''}`}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item.name}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="client-header-actions">
                        <button className="notification-btn">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            <span className="notification-dot"></span>
                        </button>

                        <div className="client-user-menu">
                            <button
                                className="client-user-btn"
                                onClick={() => setUserMenuOpen(!userMenuOpen)}
                            >
                                <span className="client-user-avatar">{user?.avatar}</span>
                                <span className="client-user-name">{user?.name}</span>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={userMenuOpen ? 'open' : ''}>
                                    <polyline points="6 9 12 15 18 9" />
                                </svg>
                            </button>
                            {userMenuOpen && (
                                <div className="client-user-dropdown">
                                    <NavLink to="/client/profile" className="dropdown-item" onClick={() => setUserMenuOpen(false)}>
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                            <circle cx="12" cy="7" r="4" />
                                        </svg>
                                        My Profile
                                    </NavLink>
                                    <button className="dropdown-item logout" onClick={handleLogout}>
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                            <polyline points="16 17 21 12 16 7" />
                                            <line x1="21" y1="12" x2="9" y2="12" />
                                        </svg>
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="client-main">
                <div className="client-content">
                    <Outlet />
                </div>
            </main>

            {/* Footer */}
            <footer className="client-footer">
                <p>© {new Date().getFullYear()} Matrix Law Offices. All rights reserved.</p>
                <div className="footer-links">
                    <Link to="/terms">Terms of Service</Link>
                    <Link to="/privacy">Privacy Policy</Link>
                    <Link to="/contact">Contact Support</Link>
                </div>
            </footer>
        </div>
    );
};

export default ClientLayout;
