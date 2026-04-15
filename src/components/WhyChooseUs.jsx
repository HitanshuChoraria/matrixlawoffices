import React from 'react';
import { Link } from 'react-router-dom';
import FadeIn from './FadeIn';
import './WhyChooseUs.css';

const features = [
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="5" />
                <path d="M3 21v-2a7 7 0 0 1 7-7h4a7 7 0 0 1 7 7v2" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                <path d="M21 21v-2a4 4 0 0 0-3-3.85" />
            </svg>
        ),
        title: '25+ Years Experience',
        description: 'Decades of proven legal expertise serving clients across India with unwavering dedication.'
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
            </svg>
        ),
        title: '15000+ Cases Won',
        description: 'Exceptional track record of successful verdicts and settlements across diverse practice areas.'
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M9 12l2 2 4-4" />
            </svg>
        ),
        title: 'Trusted & Confidential',
        description: 'Strict attorney-client privilege with complete discretion in handling sensitive matters.'
    }
];

const WhyChooseUs = () => {
    return (
        <section className="why-choose-section">
            <div className="container">
                <FadeIn direction="up">
                    <div className="section-header text-center">
                        <span className="section-badge">Why Matrix Law Offices</span>
                        <h2 className="section-title">Excellence You Can Trust</h2>
                        <p className="section-subtitle">
                            Combining legal expertise with a client-first approach to deliver exceptional results.
                        </p>
                    </div>
                </FadeIn>

                <div className="features-grid">
                    {features.map((feature, index) => (
                        <FadeIn key={index} delay={index * 0.1} direction="up">
                            <div className="feature-card">
                                <div className="feature-icon">
                                    {feature.icon}
                                </div>
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                                <div className="feature-decoration"></div>
                            </div>
                        </FadeIn>
                    ))}
                </div>

                <FadeIn delay={0.4} direction="up">
                    <div className="cta-wrapper text-center">
                        <Link to="/about" className="btn btn-outline">
                            Learn More About Us
                        </Link>
                    </div>
                </FadeIn>
            </div>

            {/* Decorative elements */}
            <div className="decoration-circle decoration-1"></div>
            <div className="decoration-circle decoration-2"></div>
        </section>
    );
};

export default WhyChooseUs;
