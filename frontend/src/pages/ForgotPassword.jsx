import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import '../styles/auth.css';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email.trim()) return;
        setSubmitted(true);
    };

    return (
        <div className="auth-page">
            <SEO
                title="Reset Password"
                description="Request assistance resetting your Matrix Law Offices portal password."
                noindex
            />
            <div className="auth-left">
                <div className="auth-branding">
                    <div className="auth-logo">
                        <div className="auth-logo-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                                <path d="M2 17l10 5 10-5" />
                                <path d="M2 12l10 5 10-5" />
                            </svg>
                        </div>
                        <div className="auth-logo-text">Matrix <span>Law Offices</span></div>
                    </div>
                    <h2 className="auth-tagline">Account Recovery</h2>
                    <p className="auth-description">
                        Enter your registered email address and our office administrator will help you regain access securely.
                    </p>
                </div>
            </div>

            <div className="auth-right">
                <div className="auth-form-container">
                    <div className="auth-form-header">
                        <h1>Forgot Password</h1>
                        <p>Recover access to your portal account</p>
                    </div>

                    {submitted ? (
                        <div
                            style={{
                                background: 'rgba(16, 185, 129, 0.1)',
                                color: '#047857',
                                padding: '1.25rem',
                                borderRadius: '12px',
                                marginBottom: '1.5rem',
                                lineHeight: 1.6,
                            }}
                        >
                            <strong>Request noted.</strong> For security, please contact our office at{' '}
                            <a href="mailto:contact@matrixlawoffices.com" style={{ fontWeight: 600, textDecoration: 'underline' }}>
                                contact@matrixlawoffices.com
                            </a>{' '}
                            or call <a href="tel:+919830022880" style={{ fontWeight: 600 }}>+91 98300 22880</a> to complete identity verification and reset access for <strong>{email}</strong>.
                        </div>
                    ) : (
                        <form className="auth-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="reset-email">Registered Email Address</label>
                                <div className="input-with-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                        <polyline points="22,6 12,13 2,6" />
                                    </svg>
                                    <input
                                        type="email"
                                        id="reset-email"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        autoComplete="email"
                                        required
                                    />
                                </div>
                            </div>

                            <button type="submit" className="auth-submit">
                                Request Reset Instructions
                            </button>
                        </form>
                    )}

                    <div className="auth-footer" style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.95rem' }}>
                        <Link to="/client-login" style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>
                            Client Login
                        </Link>
                        {' · '}
                        <Link to="/employee-login" style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>
                            Employee Login
                        </Link>
                    </div>

                    <Link to="/" className="back-home">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M19 12H5M12 19l-7-7 7-7" />
                        </svg>
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
