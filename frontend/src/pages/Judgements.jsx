import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { api } from '../services/api';
import SEO from '../components/SEO';
import FadeIn from '../components/FadeIn';
import '../styles/judgements.css';

const NewsCard = ({ item }) => (
    <div className="news-card">
        <div className="news-header">
            <div className="news-tags">
                <span className={`tag tag-${item.type || 'ruling'}`}>{item.category}</span>
                {item.source && <span className="tag tag-source">{item.source}</span>}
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
            <span className="judgement-court">{item.court}</span>
            <p className="news-excerpt">{item.excerpt}</p>
            <div className="news-footer">
                <a href={item.link} className="read-more-link" target="_blank" rel="noopener noreferrer">
                    Read Full Report
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                </a>
            </div>
        </div>
    </div>
);

const SkeletonCard = () => (
    <div className="news-card skeleton-card" aria-hidden="true">
        <div className="news-header">
            <div className="skeleton-pill"></div>
            <div className="skeleton-line short"></div>
        </div>
        <div className="news-content">
            <div className="skeleton-line title"></div>
            <div className="skeleton-line title half"></div>
            <div className="skeleton-line short"></div>
            <div className="skeleton-line"></div>
            <div className="skeleton-line"></div>
        </div>
    </div>
);

const Judgements = () => {
    const [judgements, setJudgements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState('');
    const [updatedAt, setUpdatedAt] = useState(null);
    const [filter, setFilter] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const fetchJudgements = useCallback(async (forceRefresh = false) => {
        if (forceRefresh) {
            setRefreshing(true);
        } else {
            setLoading(true);
        }
        setError('');

        try {
            const endpoint = forceRefresh ? '/api/judgements?refresh=1' : '/api/judgements';
            const data = await api.get(endpoint);
            if (data?.success && Array.isArray(data.items)) {
                setJudgements(data.items);
                setUpdatedAt(data.updatedAt || null);
            } else {
                setError(data?.message || 'Unable to load latest Calcutta High Court judgments right now.');
            }
        } catch (err) {
            console.error('Failed to fetch judgements:', err);
            setError('Could not connect to the judgements feed. Please try again.');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchJudgements(false);
    }, [fetchJudgements]);

    const categories = useMemo(() => {
        const unique = Array.from(new Set(judgements.map((item) => item.category).filter(Boolean)));
        return ['All', ...unique];
    }, [judgements]);

    useEffect(() => {
        if (!categories.includes(filter)) {
            setFilter('All');
        }
    }, [categories, filter]);

    const filteredJudgements = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        return judgements.filter((item) => {
            const matchesCategory = filter === 'All' || item.category === filter;
            const matchesSearch =
                !query ||
                item.title.toLowerCase().includes(query) ||
                item.excerpt.toLowerCase().includes(query) ||
                (item.source && item.source.toLowerCase().includes(query)) ||
                (item.category && item.category.toLowerCase().includes(query));
            return matchesCategory && matchesSearch;
        });
    }, [judgements, filter, searchQuery]);

    const formattedUpdated = updatedAt
        ? new Date(updatedAt).toLocaleString('en-IN', {
              day: '2-digit',
              month: 'short',
              hour: '2-digit',
              minute: '2-digit',
          })
        : '';

    return (
        <div className="judgements-page">
            <SEO
                title="Latest Calcutta High Court Judgments | GST, Tax & Commercial Law"
                description="Live updates on the latest Calcutta High Court judgments covering GST, Indirect Tax, Customs, Excise, Direct Tax, NCLT, and commercial matters."
                keywords="Calcutta High Court Judgments, Latest Calcutta HC GST Rulings, Indirect Tax Orders Kolkata, Income Tax Calcutta High Court, Legal Updates India"
                breadcrumbName="Judgements"
            />

            {/* Hero Section */}
            <section className="judgements-hero">
                <div className="container">
                    <FadeIn direction="up">
                        <div className="hero-content">
                            <h1>Calcutta High Court Judgments</h1>
                            <p>
                                Live tracking of recent rulings and orders from the Calcutta High Court across GST, Customs, Excise, Direct Tax, and commercial matters.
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
                                    placeholder="Search judgments, sections, topics, or sources..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <div className="filter-tabs">
                                {categories.map((cat) => (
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

            {/* Live Judgements Section */}
            <section className="new-judgements-section">
                <div className="container">
                    <div className="section-title-wrapper">
                        <FadeIn direction="right">
                            <h2>Latest Rulings</h2>
                        </FadeIn>
                        <FadeIn direction="left" delay={0.1}>
                            <p className="section-subtitle">
                                Automatically pulled from live Indian legal reporting feeds and prioritized for tax, GST, customs, and commercial relevance.
                            </p>
                        </FadeIn>

                        <div className="live-feed-bar">
                            <span className="live-indicator">
                                <span className="live-dot"></span>
                                Live · Calcutta High Court
                                {formattedUpdated && <span className="live-time"> · Updated {formattedUpdated}</span>}
                            </span>
                            <button
                                className="refresh-btn"
                                onClick={() => fetchJudgements(true)}
                                disabled={loading || refreshing}
                            >
                                <svg className={refreshing ? 'spin' : ''} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="23 4 23 10 17 10"></polyline>
                                    <polyline points="1 20 1 14 7 14"></polyline>
                                    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
                                </svg>
                                {refreshing ? 'Refreshing...' : 'Refresh Feed'}
                            </button>
                        </div>
                    </div>

                    {loading ? (
                        <div className="news-grid">
                            {Array.from({ length: 6 }).map((_, i) => (
                                <SkeletonCard key={i} />
                            ))}
                        </div>
                    ) : error ? (
                        <div className="feed-error-state">
                            <h3>Unable to load live judgments</h3>
                            <p>{error}</p>
                            <button onClick={() => fetchJudgements(true)} className="btn btn-primary">
                                Try Again
                            </button>
                        </div>
                    ) : filteredJudgements.length > 0 ? (
                        <div className="news-grid">
                            {filteredJudgements.map((item, index) => (
                                <FadeIn key={item.id} delay={Math.min(index * 0.05, 0.3)} direction="up">
                                    <NewsCard item={item} />
                                </FadeIn>
                            ))}
                        </div>
                    ) : (
                        <div className="feed-error-state">
                            <h3>No matching judgments found</h3>
                            <p>Try clearing your search or selecting another category.</p>
                            <button
                                onClick={() => {
                                    setSearchQuery('');
                                    setFilter('All');
                                }}
                                className="btn btn-primary"
                            >
                                Reset Filters
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Judgements;
