import React, { useState, useMemo } from 'react';
import SEO from '../components/SEO';
import FadeIn from '../components/FadeIn';
import '../styles/judgements.css';

// Mock Data - Enhanced with categories
const newJudgements = [
    {
        id: 1,
        title: "Scheme of Arrangement U/s 230 Companies Act Can't Block CIRP Under IBC: Supreme Court",
        category: "Corporate",
        court: "Supreme Court of India",
        date: "Feb 24, 2026",
        excerpt: "The Supreme Court clarified that a defunct Scheme of Arrangement under the Companies Act does not bar the initiation of Corporate Insolvency Resolution Process (CIRP) proceedings.",
        link: "https://www.livelaw.in/top-stories/companies-act-scheme-of-arrangement-cant-block-insolvency-bankruptcy-code-cirp-supreme-court-249567",
        type: "ruling"
    },
    {
        id: 2,
        title: "Section 4A(3)(b) Employees Compensation Act: Insurer Not Liable For Penalty Imposed On Employer",
        category: "Corporate",
        court: "Supreme Court of India",
        date: "Feb 23, 2026",
        excerpt: "In a landmark ruling, the Supreme Court held that insurers are not liable to bear the penalty imposed on employers for delayed compensation payments to employees.",
        link: "https://www.livelaw.in/top-stories/employees-compensation-act-insurers-not-liable-to-pay-penalty-for-employers-delay-249512",
        type: "ruling"
    },
    {
        id: 3,
        title: "Landowners In Joint Development Agreements Not Automatically Liable For Developer Delays",
        category: "Real Estate",
        court: "Supreme Court of India",
        date: "Feb 23, 2026",
        excerpt: "The Court observed that landowners cannot be held vicariously liable for construction delays solely because they are partners in a Joint Development Agreement.",
        link: "https://www.livelaw.in/top-stories/consumer-protection-act-landowners-not-automatically-liable-for-developer-delays-249509",
        type: "ruling"
    },
    {
        id: 4,
        title: "Prior Approval Of CCI Mandatory For Combinations In Resolution Plans: Supreme Court",
        category: "Corporate",
        court: "Supreme Court of India",
        date: "Feb 20, 2026",
        excerpt: "A significant decision affirming that CCI approval is mandatory before a Resolution Plan containing a 'combination' is approved by the CoC.",
        link: "https://www.livelaw.in/top-stories/section-314-ibc-cci-approval-for-combination-resolution-plan-supreme-court-248911",
        type: "ruling"
    },
    {
        id: 5,
        title: "Supreme Court Upholds Power Of UGC To Annul Degrees Granted Illegally",
        category: "Education",
        court: "Supreme Court of India",
        date: "Feb 23, 2026",
        excerpt: "The Apex Court upheld the authority of the University Grants Commission to take action against institutions granting illegal or invalid degrees.",
        link: "https://www.livelaw.in/top-stories/supreme-court-upholds-ugc-power-to-annul-illegal-degrees-249515",
        type: "updates"
    },
    {
        id: 6,
        title: "DoT Directed To Adjust Spectrum Usage Charges In Landmark 2G Ruling",
        category: "Corporate",
        court: "Supreme Court of India",
        date: "Feb 23, 2026",
        excerpt: "Directives were issued to the Department of Telecommunications regarding the adjustment of spectrum charges for telecom operators in India.",
        link: "https://www.livelaw.in/top-stories/supreme-court-directs-dot-to-consider-adjustment-of-spectrum-usage-charges-249508",
        type: "updates"
    }
];

const NewsCard = ({ item }) => (
    <div className="news-card">
        <div className="news-header">
            <div className="news-tags">
                <span className={`tag tag-${item.type}`}>{item.category}</span>
            </div>
            <div className="news-date">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                {item.date}
            </div>
        </div>
        <div className="news-content">
            <h3>{item.title}</h3>
            <span className="judgement-court" style={{ display: 'inline-block', fontSize: '0.8rem', color: '#888', marginBottom: '0.5rem' }}>{item.court}</span>
            <p className="news-excerpt">{item.excerpt}</p>
            <div className="news-footer">
                <a href={item.link} className="read-more-link" target="_blank" rel="noopener noreferrer">
                    Read Full Analysis
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                </a>
            </div>
        </div>
    </div>
);

const Judgements = () => {
    const [filter, setFilter] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const categories = ['All', 'Taxation', 'Corporate', 'Criminal', 'Arbitration', 'Real Estate', 'Insolvency'];

    const filteredNewJudgements = useMemo(() => {
        return newJudgements.filter(item => {
            const matchesCategory = filter === 'All' || item.category === filter;
            const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [filter, searchQuery]);

    return (
        <div className="judgements-page">
            <SEO
                title="Legal Precedents & Judgements | Matrix Law Offices"
                description="Explore the latest legal developments and significant judicial rulings in corporate, tax, and criminal law."
                keywords="Matrix Law Judgements, Legal Updates, Case Studies, Supreme Court Updates, High Court Rulings"
            />

            {/* Premium Hero Section */}
            <section className="judgements-hero">
                <div className="container">
                    <FadeIn direction="up">
                        <div className="hero-content">
                            <h1>Legal Precedents & Judgements</h1>
                            <p>
                                Staying ahead of the curve with the latest legal developments across India's highest courts.
                            </p>
                        </div>
                    </FadeIn>

                    <FadeIn delay={0.2} direction="up">
                        <div className="search-filter-wrapper">
                            <div className="search-box">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="11" cy="11" r="8"></circle>
                                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                                </svg>
                                <input
                                    type="text"
                                    placeholder="Search judgements, topics, or keywords..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <div className="filter-tabs">
                                {categories.map(cat => (
                                    <button
                                        key={cat}
                                        className={`filter-btn ${filter === cat ? 'active' : ''}`}
                                        onClick={() => setFilter(cat)}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* New Judgements Section */}
            <section className="new-judgements-section">
                <div className="container">
                    <div className="section-title-wrapper">
                        <FadeIn direction="right">
                            <h2>Latest Judgements</h2>
                        </FadeIn>
                        <FadeIn direction="left" delay={0.1}>
                            <p className="section-subtitle">
                                Recent rulings and updates from the Supreme Court, High Courts, and Tribunals impacting the legal landscape in 2026.
                            </p>
                        </FadeIn>
                    </div>

                    <div className="news-grid">
                        {filteredNewJudgements.length > 0 ? (
                            filteredNewJudgements.map((item, index) => (
                                <FadeIn key={item.id} delay={index * 0.1} direction="up">
                                    <NewsCard item={item} />
                                </FadeIn>
                            ))
                        ) : (
                            <div className="no-results">No judgements found matching your criteria.</div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Judgements;
