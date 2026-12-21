import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import FadeIn from '../components/FadeIn';
import '../styles/practice-areas.css';
import '../styles/about.css';

const allPractices = [
    {
        title: 'GST & Indirect Tax Law',
        shortDesc: 'GST, VAT, service tax & central excise advisory and litigation',
        desc: 'Comprehensive indirect tax services covering GST, VAT, service tax, and central excise—including registration, compliance, input tax credit advisory, audits, assessments, and appellate representation before tribunals and High Courts.',
        features: ['GST Compliance', 'VAT & Service Tax', 'Central Excise', 'Refunds & Appeals'],
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <line x1="2" y1="10" x2="22" y2="10" />
                <path d="M7 15h.01M11 15h.01" />
            </svg>
        )
    },
    {
        title: 'Customs Law',
        shortDesc: 'Expertise in cross-border trade regulations',
        desc: 'Navigating complex customs regulations, duty classifications, valuation disputes, and representation before Adjudicating Authorities and CESTAT for import-export matters.',
        features: ['Import/Export Duty', 'Classification', 'Valuation Disputes', 'Drawback Claims'],
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
            </svg>
        )
    },
    {
        title: 'Direct Tax',
        shortDesc: 'Personalized tax strategies and compliance',
        desc: 'Providing strategic advice on income tax planning, transfer pricing, international taxation, and representation in complex tax litigation and settlements.',
        features: ['Corporate Tax', 'Transfer Pricing', 'Logistics Tax', 'Search & Seizure'],
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="4" y="2" width="16" height="20" rx="2" />
                <path d="M8 6h8M8 10h8M8 14h8M8 18h8" />
            </svg>
        )
    },
    {
        title: 'Insolvency and Bankruptcy Code',
        shortDesc: 'Legal solutions for corporate insolvency',
        desc: 'Comprehensive support for Corporate Insolvency Resolution Process (CIRP), liquidation proceedings, and representation before NCLT and NCLAT for both creditors and debtors.',
        features: ['NCLT Litigation', 'CIRP Process', 'Debt Recovery', 'Liquidation'],
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M9 12l2 2 4-4" />
            </svg>
        )
    },
    {
        title: 'Commercial and Corporate Law',
        shortDesc: 'Protecting your business interests',
        desc: 'Expert guidance on company formation, M&A, joint ventures, corporate governance, and drafting complex commercial contracts to safeguard business interests.',
        features: ['M&A Advisory', 'Joint Ventures', 'Corporate Governance', 'Commercial Contracts'],
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        )
    },
    {
        title: 'Arbitration & Mediation',
        shortDesc: 'Efficient alternative dispute resolution',
        desc: 'Resolving complex commercial disputes through domestic and international arbitration, mediation, and conciliation to achieve time-sensitive and cost-effective outcomes.',
        features: ['Domestic Arbitration', 'International Disputes', 'Mediation', 'Enforcement'],
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
            </svg>
        )
    },
    {
        title: 'Real Estate & Property Law',
        shortDesc: 'Secure property transactions and titles',
        desc: 'End-to-end legal support for real estate projects including title verification, due diligence, RERA compliance, and resolution of property-related disputes.',
        features: ['Title Search', 'RERA Compliance', 'Conveyancing', 'Property Disputes'],
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 21h18" />
                <path d="M5 21V7l7-4 7 4v14" />
                <path d="M9 21v-6h6v6" />
            </svg>
        )
    },
    {
        title: 'Contract Drafting & Vetting',
        shortDesc: 'Airtight legal agreements for every need',
        desc: 'Meticulous drafting and vetting of various legal instruments including NDAs, employment contracts, service agreements, and licensing deals to minimize legal risks.',
        features: ['NDAs', 'Service Agreements', 'Licensing', 'Risk Assessment'],
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
        )
    },
    {
        title: 'Banking & Finance',
        shortDesc: 'Advisory for financial institutions and borrowers',
        desc: 'Specialized legal services for banking regulations, project finance, debt restructuring, SARFAESI matters, and compliance with RBI guidelines.',
        features: ['Project Finance', 'SARFAESI', 'Restructuring', 'Regulatory'],
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="7" width="20" height="14" rx="2" />
                <path d="M7 11h.01" />
                <path d="M11 11h.01" />
                <path d="M7 15h.01" />
                <path d="M11 15h.01" />
                <path d="M15 15h5" />
                <path d="M15 11h5" />
            </svg>
        )
    },
];

const PracticeAreas = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedPractice, setSelectedPractice] = useState(null);

    const filteredPractices = allPractices.filter(item =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.desc.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="practice-page">
            <SEO
                title="Practice Areas | GST, Indirect Tax, Customs, NCLT & Commercial Litigation"
                description="Explore legal services at Matrix Law Offices: GST, VAT, Service Tax, Customs, Central Excise, Direct Tax, IBC & NCLT, Commercial Litigation, Arbitration, and Mediation across Kolkata, Mumbai, and Indore."
                keywords="GST Lawyer Kolkata, VAT Service Tax Advocate, Customs Excise Litigation, NCLT IBC Lawyer, Commercial Suits Mediation India, Direct Tax Consultancy"
                breadcrumbName="Practice Areas"
            />

            <div className="page-header practice-header">
                <div className="page-header-overlay"></div>
                <div className="container">
                    <FadeIn direction="up">
                        <span className="page-label">What We Do</span>
                        <h1>Our Practice Areas</h1>
                        <p>Comprehensive Legal Solutions Across 9+ Specialized Domains</p>
                    </FadeIn>
                </div>
            </div>

            {/* Stats Bar */}
            <section className="practice-stats">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-item">
                            <span className="stat-number">9+</span>
                            <span className="stat-label">Practice Areas</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <span className="stat-number">25+</span>
                            <span className="stat-label">Legal Experts</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <span className="stat-number">20000+</span>
                            <span className="stat-label">Cases Handled</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <span className="stat-number">72%</span>
                            <span className="stat-label">Success Rate</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="practice-content">
                <div className="container">
                    {/* Search Bar */}
                    <FadeIn direction="up">
                        <div className="search-section">
                            <h2>Find Your Legal Solution</h2>
                            <div className="search-wrapper">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="11" cy="11" r="8" />
                                    <path d="M21 21l-4.35-4.35" />
                                </svg>
                                <input
                                    type="text"
                                    placeholder="Search for legal services (e.g. 'Tax', 'Contract', 'Property')..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                                {searchTerm && (
                                    <button
                                        onClick={() => setSearchTerm('')}
                                        className="clear-btn"
                                        aria-label="Clear search"
                                    >
                                        ×
                                    </button>
                                )}
                            </div>
                        </div>
                    </FadeIn>

                    {/* Practice Cards Grid */}
                    <div className="practice-grid">
                        {filteredPractices.map((item, idx) => {
                            const isExpanded = selectedPractice === item.title;
                            const toggleCard = () => setSelectedPractice(isExpanded ? null : item.title);
                            return (
                            <FadeIn key={item.title} delay={idx * 0.05} direction="up">
                                <div
                                    className={`practice-card ${isExpanded ? 'expanded' : ''}`}
                                    onClick={toggleCard}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ') {
                                            e.preventDefault();
                                            toggleCard();
                                        }
                                    }}
                                    role="button"
                                    tabIndex={0}
                                    aria-expanded={isExpanded}
                                >
                                    <div className="card-main">
                                        <div className="card-icon">
                                            {item.icon}
                                        </div>
                                        <div className="card-info">
                                            <h3>{item.title}</h3>
                                            <p className="short-desc">{item.shortDesc}</p>
                                        </div>
                                        <div className="card-arrow">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <polyline points="6 9 12 15 18 9" />
                                            </svg>
                                        </div>
                                    </div>

                                    <div className="card-expanded">
                                        <p className="full-desc">{item.desc}</p>
                                        <div className="feature-tags">
                                            {item.features.map((feature, i) => (
                                                <span key={i} className="feature-tag">{feature}</span>
                                            ))}
                                        </div>
                                        <Link
                                            to={`/contact?service=${encodeURIComponent(item.title)}`}
                                            className="btn btn-primary shine-effect"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            Get Consultation
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M5 12h14M12 5l7 7-7 7" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            </FadeIn>
                            );
                        })}
                    </div>

                    {filteredPractices.length === 0 && (
                        <FadeIn direction="up">
                            <div className="no-results">
                                <div className="no-results-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                        <circle cx="11" cy="11" r="8" />
                                        <path d="M21 21l-4.35-4.35" />
                                        <path d="M8 8l6 6M14 8l-6 6" />
                                    </svg>
                                </div>
                                <h3>No matching services found</h3>
                                <p>Try a different keyword or browse all our practice areas below.</p>
                                <button onClick={() => setSearchTerm('')} className="btn btn-primary">
                                    View All Services
                                </button>
                            </div>
                        </FadeIn>
                    )}
                </div>
            </section>

            {/* Why Choose Us for Legal Services */}
            <section className="practice-why">
                <div className="container">
                    <FadeIn direction="up">
                        <div className="section-header text-center">
                            <span className="section-label">Our Approach</span>
                            <h2 className="section-title">Why Choose Matrix for Legal Services</h2>
                        </div>
                    </FadeIn>

                    <div className="why-grid">
                        <FadeIn delay={0.1} direction="up">
                            <div className="why-card">
                                <div className="why-number">01</div>
                                <h4>Expert Team</h4>
                                <p>Team of 25+ expert Lawyers and Chartered Accountants specializing across diverse practice areas</p>
                            </div>
                        </FadeIn>
                        <FadeIn delay={0.2} direction="up">
                            <div className="why-card">
                                <div className="why-number">02</div>
                                <h4>Proven Track Record</h4>
                                <p>72% success rate with 20000+ cases handled successfully</p>
                            </div>
                        </FadeIn>
                        <FadeIn delay={0.3} direction="up">
                            <div className="why-card">
                                <div className="why-number">03</div>
                                <h4>Client-First Approach</h4>
                                <p>Personalized strategies tailored to your unique legal needs</p>
                            </div>
                        </FadeIn>
                        <FadeIn delay={0.4} direction="up">
                            <div className="why-card">
                                <div className="why-number">04</div>
                                <h4>Transparent Billing</h4>
                                <p>Clear fee structures with no hidden costs or surprises</p>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PracticeAreas;
