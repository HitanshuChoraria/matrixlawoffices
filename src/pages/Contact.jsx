import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import SEO from '../components/SEO';
import FadeIn from '../components/FadeIn';
import '../styles/contact.css';
import '../styles/about.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        issueType: 'Corporate Law',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [focusedField, setFocusedField] = useState(null);

    const [searchParams] = useSearchParams();

    useEffect(() => {
        const lawyerName = searchParams.get('lawyer');
        if (lawyerName) {
            setFormData(prev => ({
                ...prev,
                message: `I would like to book an appointment with ${lawyerName} for a legal consultation.`
            }));
        }
    }, [searchParams]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
        const response = await api.post("/api/contact", {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            issueType: formData.issueType,
            message: formData.message,
        });

        if (response.success) {
            setSubmitted(true);
        } else {
            alert(response.message || "Something went wrong. Please try again.");
        }
    } catch (error) {
        console.error(error);
        alert("Server error. Please try again later.");
    } finally {
        setIsSubmitting(false);
    }
};

    return (
        <div className="contact-page">
            <SEO
                title="Contact Us | Book a Legal Consultation"
                description="Contact Matrix Law Offices for legal assistance in India. Reach our offices in Mumbai, Delhi, and Bangalore. Book your legal consultation today."
                keywords="Law Office Contact, Legal Consultation India, Matrix Law Offices Phone, Lawyer Office Address"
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
                                    <a href="tel:+919830022880" className="quick-value">+91 98300 22880</a>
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
                                    <span className="quick-value">Mon - Sat: 9AM - 7PM</span>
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
                                    <form onSubmit={handleSubmit}>
                                        <div className="form-row">
                                            <div className={`form-group ${focusedField === 'name' || formData.name ? 'focused' : ''}`}>
                                                <input
                                                    type="text"
                                                    id="name"
                                                    name="name"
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
                                                <label className="select-label">Legal Issue Type</label>
                                                <div className="select-wrapper">
                                                    <select
                                                        id="issueType"
                                                        name="issueType"
                                                        value={formData.issueType}
                                                        onChange={handleChange}
                                                    >
                                                        <option>Corporate Law</option>
                                                        <option>Civil Litigation</option>
                                                        <option>Criminal Defense</option>
                                                        <option>Property Dispute</option>
                                                        <option>Family Law</option>
                                                        <option>Intellectual Property</option>
                                                        <option>Tax Law & GST</option>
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
                                    <p>123 Legal Avenue, Supreme Tower, Connaught Place, New Delhi - 110001</p>
                                </div>
                                <div className="map-container">
                                    <iframe
                                        title="Matrix Law Offices Location"
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.9566974797176!2d77.2173163150826!3d28.630985982418386!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd343f82a17f%3A0xe5449q1bd7e9b2b!2sConnaught%20Place%2C%20New%20Delhi%2C%20Delhi%20110001!5e0!3m2!1sen!2sin!4v1625576895698!5m2!1sen!2sin"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen=""
                                        loading="lazy"
                                    ></iframe>
                                </div>
                                <div className="map-actions">
                                    <a
                                        href="https://goo.gl/maps/xyz"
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
