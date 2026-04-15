import React from 'react';
import SEO from '../components/SEO';
import FadeIn from '../components/FadeIn';
import '../styles/about.css';

const timelineEvents = [
    { year: '1998', title: 'Foundation', desc: 'Matrix Law Offices established in New Delhi' },
    { year: '2005', title: 'Expansion', desc: 'Opened second office in Mumbai' },
    { year: '2012', title: 'Recognition', desc: 'Named Top 10 Law Firm by Legal 500' },
    { year: '2018', title: 'Growth', desc: 'Team expanded to 50+ legal professionals' },
    { year: '2024', title: 'Excellence', desc: 'Celebrating 25+ years of legal excellence' }
];

const values = [
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
        ),
        title: 'Integrity',
        desc: 'We uphold the highest standards of ethical conduct in all our dealings.'
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
        ),
        title: 'Excellence',
        desc: 'We strive for perfection in our legal research, drafting, and representation.'
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
        ),
        title: 'Confidentiality',
        desc: 'We honor the trust placed in us by maintaining strict attorney-client privilege.'
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                <line x1="9" y1="9" x2="9.01" y2="9" />
                <line x1="15" y1="9" x2="15.01" y2="9" />
            </svg>
        ),
        title: 'Results-Driven',
        desc: 'Our focus remains firmly on achieving the best possible outcomes for our clients.'
    }
];

const About = () => {
    return (
        <div className="about-page">
            <SEO
                title="About Us | Leading Law Firm in India"
                description="Matrix Law Offices has a legacy of excellence in providing legal solutions in India. Learn about our vision, mission, and the history of our firm."
                keywords="About Matrix Law Offices, Indian Law Firm History, Legal Excellence India, Law Firm Mission Vision"
            />

            <div className="page-header">
                <div className="page-header-overlay"></div>
                <div className="container">
                    <FadeIn direction="up">
                        <span className="page-label">About Us</span>
                        <h1>About Matrix Law Offices</h1>
                        <p>Building Trust. Delivering Results.</p>
                    </FadeIn>
                </div>
            </div>

            <section className="about-intro-section">
                <div className="container">
                    <div className="about-intro-grid">
                        <FadeIn direction="up">
                            <div className="about-text">
                                <span className="section-label">Our Story</span>
                                <h2 className="section-title">A Legacy of Legal Excellence</h2>
                                <p>
                                    Founded in 1990, Matrix Law Offices has evolved from a boutique consultancy into
                                    a full-service law firm of national repute. With over three decades of experience,
                                    we have established a legacy of trust and excellence in the legal fraternity.
                                </p>
                                <p>
                                    Our vision is to provide world-class legal services that are accessible,
                                    transparent, and result-oriented. We believe in building long-term relationships
                                    with our clients based on mutual trust and confidentiality.
                                </p>
                            </div>
                        </FadeIn>

                        <FadeIn direction="left" delay={0.2}>
                            <div className="mission-card">
                                <div className="mission-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                        <circle cx="12" cy="12" r="10" />
                                        <circle cx="12" cy="12" r="6" />
                                        <circle cx="12" cy="12" r="2" />
                                    </svg>
                                </div>
                                <h3>Our Mission</h3>
                                <p>
                                    To advocate for our clients' rights with unwavering dedication, utilizing specific
                                    legal expertise to deliver innovative and effective solutions for complex legal challenges.
                                </p>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* Timeline Section */}
            <section className="timeline-section">
                <div className="container">
                    <FadeIn direction="up">
                        <div className="section-header text-center">
                            <span className="section-label">Our Journey</span>
                            <h2 className="section-title">25+ Years of Excellence</h2>
                        </div>
                    </FadeIn>

                    <div className="timeline">
                        {timelineEvents.map((event, index) => (
                            <FadeIn key={index} delay={index * 0.1} direction={index % 2 === 0 ? 'left' : 'right'}>
                                <div className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                                    <div className="timeline-content">
                                        <span className="timeline-year">{event.year}</span>
                                        <h4>{event.title}</h4>
                                        <p>{event.desc}</p>
                                    </div>
                                </div>
                            </FadeIn>
                        ))}
                        <div className="timeline-line"></div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="values-section">
                <div className="container">
                    <FadeIn direction="up">
                        <div className="section-header text-center">
                            <span className="section-label">What We Stand For</span>
                            <h2 className="section-title">Our Core Values</h2>
                        </div>
                    </FadeIn>

                    <div className="values-grid">
                        {values.map((value, index) => (
                            <FadeIn key={index} delay={index * 0.1} direction="up">
                                <div className="value-card">
                                    <div className="value-icon">
                                        {value.icon}
                                    </div>
                                    <h3>{value.title}</h3>
                                    <p>{value.desc}</p>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
