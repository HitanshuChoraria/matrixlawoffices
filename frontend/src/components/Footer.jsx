import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();
    const [showBackToTop, setShowBackToTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowBackToTop(window.scrollY > 400);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="footer">
            <div className="footer-main">
                <div className="container footer-grid">
                    {/* Brand Section */}
                    <div className="footer-section brand">
                        <Link to="/" className="footer-logo">
                            <span className="logo-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                                    <path d="M2 17l10 5 10-5" />
                                    <path d="M2 12l10 5 10-5" />
                                </svg>
                            </span>
                            <span className="logo-text">Matrix Law Offices</span>
                        </Link>
                        <p className="tagline">Excellence in Legal Services.</p>
                        <p className="description">
                            Trusted indirect &amp; direct tax, NCLT, commercial litigation, and arbitration practice active since 1990.
                        </p>
                        <p className="description" style={{ marginTop: '0.5rem', fontSize: '0.88rem', opacity: 0.85 }}>
                            Offices &amp; Associates: Kolkata · Mumbai · Indore
                        </p>
                        <div className="social-icons">
                            <a href="tel:+919748022880" aria-label="Call Matrix Law Offices" className="social-link" title="Call +91 97480 22880">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72" />
                                </svg>
                            </a>
                            <a href="mailto:contact@matrixlawoffices.com" aria-label="Email Matrix Law Offices" className="social-link" title="Email contact@matrixlawoffices.com">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                    <polyline points="22,6 12,13 2,6" />
                                </svg>
                            </a>
                            <a
                                href="https://www.google.com/maps/search/?api=1&query=Stephen+House,+4+B.B.D.+Bag,+Kolkata+700001"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Matrix Law Offices on Google Maps"
                                className="social-link"
                                title="Find us on Google Maps"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                    <circle cx="12" cy="10" r="3" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-section">
                        <h4>Quick Links</h4>
                        <ul className="footer-links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/practice-areas">Practice Areas</Link></li>
                            <li><Link to="/judgements">Judgements</Link></li>
                            <li><Link to="/team">Our Team</Link></li>
                            <li><Link to="/blog">Legal Blog</Link></li>
                            <li><Link to="/contact">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Practice Areas */}
                    <div className="footer-section">
                        <h4>Practice Areas</h4>
                        <ul className="footer-links">
                            <li><Link to="/practice-areas">GST &amp; Indirect Tax</Link></li>
                            <li><Link to="/practice-areas">Customs &amp; Excise</Link></li>
                            <li><Link to="/practice-areas">Direct Tax</Link></li>
                            <li><Link to="/practice-areas">IBC &amp; NCLT</Link></li>
                            <li><Link to="/practice-areas">Commercial Litigation</Link></li>
                            <li><Link to="/practice-areas">Arbitration &amp; Mediation</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="footer-section">
                        <h4>Contact Info</h4>
                        <div className="contact-info">
                            <div className="contact-item">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                    <circle cx="12" cy="10" r="3" />
                                </svg>
                                <div>
                                    <p>Stephen House, 4 B.B.D. Bag, 3rd Floor, Room No. 49</p>
                                    <p>Kolkata – 700001, India</p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72" />
                                </svg>
                                <div>
                                    <p><a href="tel:+919748022880">+91 97480 22880</a></p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                    <polyline points="22,6 12,13 2,6" />
                                </svg>
                                <p><a href="mailto:contact@matrixlawoffices.com">contact@matrixlawoffices.com</a></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Bottom */}
            <div className="footer-bottom">
                <div className="container footer-bottom-content">
                    <p>&copy; {currentYear} Matrix Law Offices. All rights reserved.</p>
                    <div className="footer-legal-links">
                        <Link to="/disclaimer">Disclaimer</Link>
                        <Link to="/privacy">Privacy Policy</Link>
                        <Link to="/terms">Terms of Use</Link>
                    </div>
                </div>
            </div>

            {/* Back to Top Button */}
            <button
                className={`back-to-top ${showBackToTop ? 'visible' : ''}`}
                onClick={scrollToTop}
                aria-label="Scroll to top"
            >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 19V5M5 12l7-7 7 7" />
                </svg>
            </button>
        </footer>
    );
};

export default Footer;
