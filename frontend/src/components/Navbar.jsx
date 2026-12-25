import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [loginDropdownOpen, setLoginDropdownOpen] = useState(false);
    const [userDropdownOpen, setUserDropdownOpen] = useState(false);

    const location = useLocation();
    const navigate = useNavigate();
    const { user, userType, isAuthenticated, logout } = useAuth();
    const loginDropdownRef = useRef(null);
    const userDropdownRef = useRef(null);
    const lastScrollYRef = useRef(0);
    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            // Navbar background change
            if (!isHome || currentScrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }

            // Hide on scroll down, show on scroll up
            if (currentScrollY > lastScrollYRef.current && currentScrollY > 100) {
                setHidden(true);
            } else {
                setHidden(false);
            }

            lastScrollYRef.current = currentScrollY;
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, [isHome]);

    // Close dropdowns on click outside or Escape key
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (loginDropdownRef.current && !loginDropdownRef.current.contains(e.target)) {
                setLoginDropdownOpen(false);
            }
            if (userDropdownRef.current && !userDropdownRef.current.contains(e.target)) {
                setUserDropdownOpen(false);
            }
        };
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setIsOpen(false);
                setLoginDropdownOpen(false);
                setUserDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsOpen(false);
        setLoginDropdownOpen(false);
        setUserDropdownOpen(false);
    }, [location]);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Practice Areas', path: '/practice-areas' },
        { name: 'Judgements', path: '/judgements' },
        { name: 'Our Team', path: '/team' },
        { name: 'Blog', path: '/blog' },
        { name: 'About Us', path: '/about' },
        { name: 'Contact Us', path: '/contact' },
    ];

    return (
        <>
            <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${hidden ? 'hidden' : ''}`}>
                <div className="container navbar-container">
                    <Link to="/" className="logo">
                        <span className="logo-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                                <path d="M2 17l10 5 10-5" />
                                <path d="M2 12l10 5 10-5" />
                            </svg>
                        </span>
                        <span className="logo-text">
                            Matrix <span className="logo-accent">Law Offices</span>
                        </span>
                    </Link>

                    <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
                        <div className="nav-menu-inner">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={`nav-link ${location.pathname === link.path ? 'active-link' : ''}`}
                                >
                                    {link.name}
                                    <span className="nav-link-indicator"></span>
                                </Link>
                            ))}
                        </div>

                        {isAuthenticated ? (
                            <div className="user-dropdown-container" ref={userDropdownRef}>
                                <button
                                    className="user-menu-btn"
                                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                                    aria-expanded={userDropdownOpen}
                                    aria-haspopup="menu"
                                >
                                    <span className="user-avatar">{user?.avatar}</span>
                                    <span className="user-name">{user?.name?.split(' ')[0]}</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`dropdown-arrow ${userDropdownOpen ? 'open' : ''}`}>
                                        <polyline points="6 9 12 15 18 9" />
                                    </svg>
                                </button>
                                <div className={`user-dropdown ${userDropdownOpen ? 'open' : ''}`}>
                                    <div className="dropdown-user-info">
                                        <span className="dropdown-user-avatar">{user?.avatar}</span>
                                        <div>
                                            <div className="dropdown-user-name">{user?.name}</div>
                                            <div className="dropdown-user-role">{user?.role || user?.company}</div>
                                        </div>
                                    </div>
                                    <div className="dropdown-divider"></div>
                                    <Link
                                        to={userType === 'employee' ? '/employee' : '/client'}
                                        className="dropdown-item"
                                        rel="nofollow"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <rect x="3" y="3" width="7" height="7" />
                                            <rect x="14" y="3" width="7" height="7" />
                                            <rect x="14" y="14" width="7" height="7" />
                                            <rect x="3" y="14" width="7" height="7" />
                                        </svg>
                                        Dashboard
                                    </Link>
                                    <button className="dropdown-item logout-btn" onClick={handleLogout}>
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                            <polyline points="16 17 21 12 16 7" />
                                            <line x1="21" y1="12" x2="9" y2="12" />
                                        </svg>
                                        Logout
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="login-dropdown-container" ref={loginDropdownRef}>
                                <button
                                    className="btn btn-primary nav-cta"
                                    onClick={() => setLoginDropdownOpen(!loginDropdownOpen)}
                                    aria-expanded={loginDropdownOpen}
                                    aria-haspopup="menu"
                                >
                                    Login
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`dropdown-arrow ${loginDropdownOpen ? 'open' : ''}`}>
                                        <polyline points="6 9 12 15 18 9" />
                                    </svg>
                                </button>
                                <div className={`login-dropdown ${loginDropdownOpen ? 'open' : ''}`}>
                                    <Link to="/employee-login" className="dropdown-item" rel="nofollow">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                            <circle cx="12" cy="7" r="4" />
                                        </svg>
                                        Employee Login
                                    </Link>
                                    <Link to="/client-login" className="dropdown-item" rel="nofollow">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                            <circle cx="9" cy="7" r="4" />
                                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                        </svg>
                                        Client Login
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>

                    <button
                        className={`hamburger ${isOpen ? 'active' : ''}`}
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle navigation menu"
                        aria-expanded={isOpen}
                    >
                        <span className="bar"></span>
                        <span className="bar"></span>
                        <span className="bar"></span>
                    </button>
                </div>
            </nav>

            {/* Mobile menu overlay */}
            <div
                className={`nav-overlay ${isOpen ? 'active' : ''}`}
                onClick={() => setIsOpen(false)}
            ></div>
        </>
    );
};

export default Navbar;
