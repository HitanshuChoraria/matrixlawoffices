import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { api } from '../services/api';
import SEO from '../components/SEO';
import FadeIn from '../components/FadeIn';
import lawBooksImg from '../assets/hero/law_books.png';
import '../styles/blog.css';
import '../styles/about.css';

const BlogSkeleton = () => (
    <div className="blog-card blog-skeleton" aria-hidden="true">
        <div className="card-header">
            <div className="skeleton-pill"></div>
            <div className="skeleton-line short"></div>
        </div>
        <div className="skeleton-line title"></div>
        <div className="skeleton-line title half"></div>
        <div className="skeleton-line"></div>
        <div className="skeleton-line"></div>
        <div className="card-footer">
            <div className="skeleton-line short"></div>
            <div className="skeleton-line short"></div>
        </div>
    </div>
);

const Blog = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState('');
    const [updatedAt, setUpdatedAt] = useState(null);
    const [filter, setFilter] = useState('All');

    const fetchBlogs = useCallback(async (forceRefresh = false) => {
        if (forceRefresh) {
            setRefreshing(true);
        } else {
            setLoading(true);
        }
        setError('');

        try {
            const endpoint = forceRefresh ? '/api/blogs?refresh=1' : '/api/blogs';
            const data = await api.get(endpoint);
            if (data?.success && Array.isArray(data.items)) {
                setPosts(data.items);
                setUpdatedAt(data.updatedAt || null);
            } else {
                setError(data?.message || 'Unable to load latest Indian legal & tax blogs right now.');
            }
        } catch (err) {
            console.error('Failed to fetch blogs:', err);
            setError('Could not connect to the legal blog feed. Please try again.');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchBlogs(false);
    }, [fetchBlogs]);

    const categories = useMemo(() => {
        const unique = Array.from(new Set(posts.map((post) => post.tag).filter(Boolean)));
        return ['All', ...unique];
    }, [posts]);

    useEffect(() => {
        if (!categories.includes(filter)) {
            setFilter('All');
        }
    }, [categories, filter]);

    const featuredPost = posts.length > 0 ? posts[0] : null;
    const gridSource = featuredPost && filter === 'All' ? posts.slice(1) : posts;

    const filteredPosts = useMemo(() => {
        return filter === 'All'
            ? gridSource
            : posts.filter((post) => post.tag === filter);
    }, [filter, gridSource, posts]);

    const formattedUpdated = updatedAt
        ? new Date(updatedAt).toLocaleString('en-IN', {
              day: '2-digit',
              month: 'short',
              hour: '2-digit',
              minute: '2-digit',
          })
        : '';

    return (
        <div className="blog-page">
            <SEO
                title="Indian Legal & Tax Insights | GST, Customs, NCLT & Direct Tax Blog"
                description="Live Indian legal and tax articles covering GST, Indirect Tax, Customs, Excise, Direct Tax, Corporate Law, and NCLT from leading Indian legal publications."
                keywords="Indian GST Blog, Tax Law Articles India, Customs Excise Updates, NCLT Company Law Blog, Income Tax Analysis India"
                breadcrumbName="Blog"
            />

            <div className="page-header">
                <div className="page-header-overlay"></div>
                <div className="container">
                    <FadeIn direction="up">
                        <span className="page-label">Live Indian Legal Insights</span>
                        <h1>Our Blog</h1>
                        <p>Real-time tax, GST, customs, NCLT, and corporate law updates from across India.</p>
                    </FadeIn>
                </div>
            </div>

            <section className="blog-section">
                <div className="container">
                    <div className="blog-live-bar">
                        <span className="live-indicator">
                            <span className="live-dot"></span>
                            Live · India Tax &amp; Legal Feeds
                            {formattedUpdated && <span className="live-time"> · Updated {formattedUpdated}</span>}
                        </span>
                        <button
                            className="refresh-btn blog-refresh-btn"
                            onClick={() => fetchBlogs(true)}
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

                    {loading ? (
                        <div className="blog-grid">
                            {Array.from({ length: 6 }).map((_, i) => (
                                <BlogSkeleton key={i} />
                            ))}
                        </div>
                    ) : error ? (
                        <div className="no-results">
                            <h3>Unable to load live articles</h3>
                            <p>{error}</p>
                            <button onClick={() => fetchBlogs(true)} className="btn btn-primary">
                                Try Again
                            </button>
                        </div>
                    ) : (
                        <>
                            {/* Featured Post */}
                            {featuredPost && filter === 'All' && (
                                <FadeIn direction="up">
                                    <div className="featured-post">
                                        <div className="featured-image">
                                            <img src={lawBooksImg} alt={featuredPost.title} loading="lazy" decoding="async" />
                                            <span className="featured-badge">Latest Featured</span>
                                        </div>
                                        <div className="featured-content">
                                            <div className="post-meta">
                                                <span className="post-tag">{featuredPost.tag}</span>
                                                <span className="post-date">{featuredPost.date}</span>
                                                <span className="read-time">{featuredPost.readTime}</span>
                                            </div>
                                            <h2>{featuredPost.title}</h2>
                                            <p>{featuredPost.summary}</p>
                                            <div className="featured-source-row">
                                                <span className="post-source">
                                                    Source: <strong>{featuredPost.source}</strong>
                                                    {featuredPost.author && featuredPost.author !== featuredPost.source
                                                        ? ` · ${featuredPost.author}`
                                                        : ''}
                                                </span>
                                            </div>
                                            <a
                                                href={featuredPost.link}
                                                className="btn btn-primary shine-effect"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                Read Full Article
                                            </a>
                                        </div>
                                    </div>
                                </FadeIn>
                            )}

                            {/* Category Filters */}
                            <FadeIn delay={0.1} direction="up">
                                <div className="filter-section">
                                    <h3>Browse by Category</h3>
                                    <div className="filter-buttons">
                                        {categories.map((cat) => (
                                            <button
                                                key={cat}
                                                onClick={() => setFilter(cat)}
                                                className={`filter-btn ${filter === cat ? 'active' : ''}`}
                                            >
                                                {cat}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </FadeIn>

                            {/* Blog Grid */}
                            <div className="blog-grid">
                                {filteredPosts.map((post, idx) => (
                                    <FadeIn key={post.id} delay={Math.min(idx * 0.05, 0.25)} direction="up">
                                        <article className="blog-card">
                                            <div className="card-header">
                                                <span className="post-tag">{post.tag}</span>
                                                <span className="read-time">{post.readTime}</span>
                                            </div>
                                            <h3>{post.title}</h3>
                                            <p>{post.summary}</p>
                                            <div className="post-source-inline">
                                                {post.source}
                                                {post.author && post.author !== post.source ? ` · ${post.author}` : ''}
                                            </div>
                                            <div className="card-footer">
                                                <span className="post-date">{post.date}</span>
                                                <a
                                                    href={post.link}
                                                    className="read-link"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    Read More
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                                    </svg>
                                                </a>
                                            </div>
                                        </article>
                                    </FadeIn>
                                ))}
                            </div>

                            {filteredPosts.length === 0 && (
                                <div className="no-results">
                                    <h3>No articles found</h3>
                                    <p>Try selecting a different category.</p>
                                    <button onClick={() => setFilter('All')} className="btn btn-primary">
                                        View All Articles
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Blog;
