import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import SEO from '../components/SEO';
import FadeIn from '../components/FadeIn';
import '../styles/contact.css';
import '../styles/about.css';

const ISSUE_OPTIONS = [
    'GST & Indirect Tax',
    'Customs & Central Excise',
    'Direct Tax',
    'Company Law (NCLT / IBC)',
    'Commercial Litigation',
    'Arbitration & Mediation',
    'Property Dispute',
    'Other',
];

function matchIssueType(raw = '') {
    const value = raw.toLowerCase();
    if (!value) return null;
    const exact = ISSUE_OPTIONS.find((opt) => opt.toLowerCase() === value);
    if (exact) return exact;
    if (/gst|indirect|vat|service tax/.test(value)) return 'GST & Indirect Tax';
    if (/custom|excise/.test(value)) return 'Customs & Central Excise';
    if (/direct tax|income tax/.test(value)) return 'Direct Tax';
    if (/nclt|ibc|insolvency|bankruptcy|company/.test(value)) return 'Company Law (NCLT / IBC)';
    if (/arbitrat|mediat/.test(value)) return 'Arbitration & Mediation';
    if (/property|real estate/.test(value)) return 'Property Dispute';
    if (/commercial|corporate|contract|banking|finance/.test(value)) return 'Commercial Litigation';
    return 'Other';
}

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        issueType: 'GST & Indirect Tax',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [submitError, setSubmitError] = useState('');
    const [focusedField, setFocusedField] = useState(null);

    const [searchParams] = useSearchParams();

    useEffect(() => {
        const lawyerName = searchParams.get('lawyer');
        const serviceParam = searchParams.get('service') || searchParams.get('issue');
        const matchedIssue = matchIssueType(serviceParam || '');

        if (!lawyerName && !serviceParam) return;

        setFormData((prev) => ({
            ...prev,
            issueType: matchedIssue || prev.issueType,
            message: lawyerName
                ? `I would like to book an appointment with ${lawyerName} for a legal consultation.`
                : serviceParam && !prev.message
                    ? `I would like to inquire about legal assistance regarding ${serviceParam}.`
                    : prev.message,
        }));
    }, [searchParams]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitError('');

        if (formData.name.trim().length < 2) {
            setSubmitError('Please enter your full name.');
            return;
        }
        if (formData.message.trim().length < 10) {
            setSubmitError('Please describe your legal matter in at least 10 characters.');
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await api.post('/api/contact', {
                name: formData.name.trim(),
                email: formData.email.trim(),
                phone: formData.phone.trim(),
                issueType: formData.issueType,
                message: formData.message.trim(),
            });

            if (response?.success) {
                setSubmitted(true);
                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    issueType: 'GST & Indirect Tax',
                    message: '',
                });
            } else {
                setSubmitError(response?.message || 'Unable to send your message right now. Please try again.');
            }
        } catch (error) {
            console.error(error);
            setSubmitError('Server error. Please try again later or call +91 97480 22880.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="contact-page">
            <SEO
                title="Contact Us | Book a Legal Consultation"
                description="Contact Matrix Law Offices in Kolkata (Stephen House, 4 B.B.D. Bag, 700001) for GST, indirect tax, NCLT, and commercial litigation counsel. Call +91 97480 22880 or email contact@matrixlawoffices.com."
                keywords="Matrix Law Offices Contact, Legal Consultation Kolkata, Matrix Law Offices Phone, Stephen House BBD Bag Lawyer, Advocate Sandip Choraria Contact"
                breadcrumbName="Contact Us"
            />

            <div className="page-header contact-header">
                <div className="page-header-overlay"></div>
                <div className="container">
                    <FadeIn direction="up">
                        <span className="page-label">Let's Connect</span>
                        <h1>Get In Touch</h1>
                        <p>Schedule a consultation with our expert legal team today</p>
                    </FadeIn>
                </div>
            </div>

            <section className="contact-section">
                <div className="container">
                    {/* Quick Contact Bar */}
                    <FadeIn direction="up">
                        <div className="quick-contact-bar">
                            <div className="quick-item">
                                <div className="quick-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72" />
                                    </svg>
                                </div>
                                <div className="quick-info">
                                    <span className="quick-label">Call Us</span>
                                    <a href="tel:+919748022880" className="quick-value">+91 97480 22880</a>
                                </div>
                            </div>
                            <div className="quick-divider"></div>
                            <div className="quick-item">
                                <div className="quick-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                        <polyline points="22,6 12,13 2,6" />
                                    </svg>
                                </div>
                                <div className="quick-info">
                                    <span className="quick-label">Email Us</span>
                                    <a href="mailto:contact@matrixlawoffices.com" className="quick-value">contact@matrixlawoffices.com</a>
                                </div>
                            </div>
                            <div className="quick-divider"></div>
                            <div className="quick-item">
                                <div className="quick-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="12" r="10" />
                                        <polyline points="12 6 12 12 16 14" />
                                    </svg>
                                </div>
                                <div className="quick-info">
                                    <span className="quick-label">Office Hours</span>
                                    <span className="quick-value">Mon - Sat: 10AM - 7PM</span>
                                </div>
                            </div>
                        </div>
                    </FadeIn>

                    <div className="contact-main-grid">
                        {/* Contact Form */}
                        <FadeIn direction="up" delay={0.1}>
                            <div className="contact-form-card">
                                <div className="form-header">
                                    <h2>Send us a Message</h2>
                                    <p>Fill out the form and our team will get back to you within 24 hours.</p>
                                </div>

                                {submitted ? (
                                    <div className="success-message">
                                        <div className="success-icon">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                                <polyline points="22 4 12 14.01 9 11.01" />
                                            </svg>
                                        </div>
                                        <h3>Message Sent Successfully!</h3>
                                        <p>Thank you for reaching out. Our legal team will review your query and respond within 24 business hours.</p>
                                        <button className="btn btn-primary" onClick={() => setSubmitted(false)}>
                                            Send Another Message
                                        </button>
                                    </div>
                                ) : (
                                    <form
                                        onSubmit={handleSubmit}
                                        toolname="submit_legal_inquiry"
                                        tooldescription="Submit a legal consultation inquiry to Matrix Law Offices (Kolkata)."
                                    >
                                        {submitError && (
                                            <div className="form-error-banner" role="alert">
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <circle cx="12" cy="12" r="10" />
                                                    <line x1="12" y1="8" x2="12" y2="12" />
                                                    <line x1="12" y1="16" x2="12.01" y2="16" />
                                                </svg>
                                                <span>{submitError}</span>
                                            </div>
                                        )}
                                        <div className="form-row">
                                            <div className={`form-group ${focusedField === 'name' || formData.name ? 'focused' : ''}`}>
                                                <input
                                                    type="text"
                                                    id="name"
                                                    name="name"
                                                    toolparamdescription="Full name of the person requesting legal consultation"
                                                    required
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    onFocus={() => setFocusedField('name')}
                                                    onBlur={() => setFocusedField(null)}
                                                />
                                                <label htmlFor="name">
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                                        <circle cx="12" cy="7" r="4" />
                                                    </svg>
                                                    Full Name *
                                                </label>
                                            </div>
                                            <div className={`form-group ${focusedField === 'email' || formData.email ? 'focused' : ''}`}>
                                                <input
                                                    type="email"
                                                    id="email"
                                                    name="email"
                                                    toolparamdescription="Email address for receiving a response from Matrix Law Offices"
                                                    required
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    onFocus={() => setFocusedField('email')}
                                                    onBlur={() => setFocusedField(null)}
                                                />
                                                <label htmlFor="email">
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                                        <polyline points="22,6 12,13 2,6" />
                                                    </svg>
                                                    Email Address *
                                                </label>
                                            </div>
                                        </div>

                                        <div className="form-row">
                                            <div className={`form-group ${focusedField === 'phone' || formData.phone ? 'focused' : ''}`}>
                                                <input
                                                    type="tel"
                                                    id="phone"
                                                    name="phone"
                                                    toolparamdescription="Optional contact phone number"
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                    onFocus={() => setFocusedField('phone')}
                                                    onBlur={() => setFocusedField(null)}
                                                />
                                                <label htmlFor="phone">
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72" />
                                                    </svg>
                                                    Phone Number
                                                </label>
                                            </div>
                                            <div className="form-group select-group">
                                                <label htmlFor="issueType" className="select-label">Legal Issue Type</label>
                                                <div className="select-wrapper">
                                                    <select
                                                        id="issueType"
                                                        name="issueType"
                                                        aria-label="Legal Issue Type"
                                                        toolparamdescription="Category of legal matter such as GST, Customs, Direct Tax, NCLT, or Commercial Litigation"
                                                        value={formData.issueType}
                                                        onChange={handleChange}
                                                    >
                                                        <option>GST &amp; Indirect Tax</option>
                                                        <option>Customs &amp; Central Excise</option>
                                                        <option>Direct Tax</option>
                                                        <option>Company Law (NCLT / IBC)</option>
                                                        <option>Commercial Litigation</option>
                                                        <option>Arbitration &amp; Mediation</option>
                                                        <option>Property Dispute</option>
                                                        <option>Other</option>
                                                    </select>
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <polyline points="6 9 12 15 18 9" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>

                                        <div className={`form-group textarea-group ${focusedField === 'message' || formData.message ? 'focused' : ''}`}>
                                            <textarea
                                                id="message"
                                                name="message"
                                                toolparamdescription="Brief summary of the legal inquiry or consultation request"
                                                rows="5"
                                                required
                                                value={formData.message}
                                                onChange={handleChange}
                                                onFocus={() => setFocusedField('message')}
                                                onBlur={() => setFocusedField(null)}
                                            ></textarea>
                                            <label htmlFor="message">
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                                </svg>
                                                Describe Your Legal Matter *
                                            </label>
                                        </div>

                                        <button
                                            type="submit"
                                            className={`btn btn-primary btn-submit shine-effect ${isSubmitting ? 'loading' : ''}`}
                                            disabled={isSubmitting}
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <span className="spinner"></span>
                                                    Sending...
                                                </>
                                            ) : (
                                                <>
                                                    Submit Request
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <line x1="22" y1="2" x2="11" y2="13" />
                                                        <polygon points="22 2 15 22 11 13 2 9 22 2" />
                                                    </svg>
                                                </>
                                            )}
                                        </button>

                                        <p className="form-disclaimer">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                            </svg>
                                            Your information is protected by attorney-client privilege
                                        </p>
                                    </form>
                                )}
                            </div>
                        </FadeIn>

                        {/* Map Section */}
                        <FadeIn direction="left" delay={0.2}>
                            <div className="map-card">
                                <div className="map-header">
                                    <h3>Visit Our Office</h3>
                                    <p>Stephen House, 4 B.B.D. Bag, 3rd Floor, Room No. 49, Kolkata – 700001</p>
                                    <p style={{ fontSize: '0.88rem', opacity: 0.8, marginTop: '0.35rem' }}>
                                        Associates &amp; Offices: Kolkata · Mumbai · Indore
                                    </p>
                                </div>
                                <div className="map-container">
                                    <iframe
                                        title="Matrix Law Offices Location"
                                        src="https://www.google.com/maps?q=Stephen+House,+4+B.B.D.+Bag,+Kolkata+700001&output=embed"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen=""
                                        loading="lazy"
                                    ></iframe>
                                </div>
                                <div className="map-actions">
                                    <a
                                        href="https://www.google.com/maps/search/?api=1&query=Stephen+House,+4+B.B.D.+Bag,+Kolkata+700001"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-outline"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                            <circle cx="12" cy="10" r="3" />
                                        </svg>
                                        Get Directions
                                    </a>
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
