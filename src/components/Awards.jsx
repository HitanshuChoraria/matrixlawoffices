import React from 'react';
import './Awards.css';

const awards = [
    { name: 'Best Law Firm 2024', org: 'Legal Excellence Awards' },
    { name: 'Top Corporate Lawyers', org: 'India Business Law Journal' },
    { name: 'Excellence in Litigation', org: 'Bar Council of India' },
    { name: 'Client Choice Award', org: 'Chambers & Partners' },
    { name: 'Outstanding Legal Services', org: 'Asian Legal Business' },
    { name: 'Trusted Adviser 2023', org: 'Legal 500' },
];

const Awards = () => {
    // Duplicate awards for seamless infinite scroll
    const duplicatedAwards = [...awards, ...awards];

    return (
        <section className="awards-section">
            <div className="container">
                <div className="awards-header text-center">
                    <span className="awards-label">Recognized Excellence</span>
                    <h3>Awards & Accolades</h3>
                </div>
            </div>

            <div className="awards-marquee">
                <div className="marquee-track">
                    {duplicatedAwards.map((award, index) => (
                        <div key={index} className="award-item">
                            <div className="award-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <circle cx="12" cy="8" r="6" />
                                    <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
                                </svg>
                            </div>
                            <div className="award-info">
                                <span className="award-name">{award.name}</span>
                                <span className="award-org">{award.org}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Awards;
