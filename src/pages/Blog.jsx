import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import FadeIn from '../components/FadeIn';
import '../styles/blog.css';
import '../styles/about.css';

const featuredPost = {
    title: 'The Impact of 2026 Tax Reforms on Indian Multinational Enterprises',
    date: 'February 10, 2026',
    summary: 'A detailed analysis of how the OECD Pillar Two global minimum tax implementation affects Indian MNEs and their cross-border operations.',
    tag: 'Tax Law',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    readTime: '10 min read',
    link: 'https://taxguru.in/income-tax/impact-oecd-two-pillar-rules-indian-multinational-enterprises-mnes.html'
};

const allPosts = [
    {
        id: 1,
        title: 'Inheritance of Virtual Digital Assets in India: A Legal Overview',
        date: 'February 05, 2026',
        summary: 'Exploring the legal framework for the transfer of crypto-assets and VDAs through succession and wills under Indian law.',
        tag: 'Corporate',
        readTime: '7 min read',
        link: 'https://www.scconline.com/blog/post/2022/03/10/virtual-digital-assets-a-new-era-of-taxation-and-succession/'
    },
    {
        id: 2,
        title: 'ESG Imperatives in India: Navigating the Mandatory Reporting Landscape',
        date: 'January 28, 2026',
        summary: 'Understanding the new BRSR and ESG mandatory disclosures for large Indian real estate developers and corporations.',
        tag: 'Real Estate',
        readTime: '6 min read',
        link: 'https://www.mondaq.com/india/environmental-law/1446752/esg-imperatives-real-estate-india'
    },
    {
        id: 3,
        title: 'AI-Generated Works and Copyright Authorship: The Indian Perspective',
        date: 'January 15, 2026',
        summary: 'A look at recent judicial trends in India regarding the authorship and protection of creative works generated using Artificial Intelligence.',
        tag: 'IPR',
        readTime: '8 min read',
        link: 'https://spicyip.com/2023/12/ai-generated-works-and-copyright-authorship-the-indian-perspective.html'
    },
    {
        id: 4,
        title: 'Recent Amendments to the Companies Act 2013: Key Takeaways',
        date: 'January 05, 2026',
        summary: 'Summarizing the latest legislative changes aiming to improve the ease of doing business and corporate governance in India.',
        tag: 'Corporate',
        readTime: '6 min read',
        link: 'https://www.mcolegals.com/blog/recent-amendments-to-the-companies-act-2013-key-takeaways.php'
    }
];

const Blog = () => {
    const [filter, setFilter] = useState('All');

    const categories = ['All', 'Tax Law', 'Real Estate', 'IPR', 'Corporate'];

    const filteredPosts = filter === 'All'
        ? allPosts
        : allPosts.filter(post => post.tag === filter);

    return (
        <div className="blog-page">
            <SEO
                title="Legal Insights & Blog | Matrix Law Offices News"
                description="Read latest legal updates, insights, and news from Matrix Law Offices. Stay informed about developments in Indian law and corporate regulations."
                keywords="Legal Blog India, Law News Updates, Corporate Law Insights, Tax Law Articles"
            />

            <div className="page-header">
                <div className="page-header-overlay"></div>
                <div className="container">
                    <FadeIn direction="up">
                        <span className="page-label">Legal Insights</span>
                        <h1>Our Blog</h1>
                        <p>Stay informed with the latest legal updates and insights.</p>
                    </FadeIn>
                </div>
            </div>

            <section className="blog-section">
                <div className="container">
                    {/* Featured Post */}
                    <FadeIn direction="up">
                        <div className="featured-post">
                            <div className="featured-image">
                                <img src={featuredPost.image} alt={featuredPost.title} />
                                <span className="featured-badge">Featured</span>
                            </div>
                            <div className="featured-content">
                                <div className="post-meta">
                                    <span className="post-tag">{featuredPost.tag}</span>
                                    <span className="post-date">{featuredPost.date}</span>
                                    <span className="read-time">{featuredPost.readTime}</span>
                                </div>
                                <h2>{featuredPost.title}</h2>
                                <p>{featuredPost.summary}</p>
                                <a href={featuredPost.link} className="btn btn-primary shine-effect" target="_blank" rel="noopener noreferrer">
                                    Read Full Article
                                </a>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Category Filters */}
                    <FadeIn delay={0.1} direction="up">
                        <div className="filter-section">
                            <h3>Browse by Category</h3>
                            <div className="filter-buttons">
                                {categories.map(cat => (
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
                            <FadeIn key={idx} delay={idx * 0.1} direction="up">
                                <article className="blog-card">
                                    <div className="card-header">
                                        <span className="post-tag">{post.tag}</span>
                                        <span className="read-time">{post.readTime}</span>
                                    </div>
                                    <h3>{post.title}</h3>
                                    <p>{post.summary}</p>
                                    <div className="card-footer">
                                        <span className="post-date">{post.date}</span>
                                        <a href={post.link} className="read-link" target="_blank" rel="noopener noreferrer">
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
                </div>
            </section>
        </div>
    );
};

export default Blog;
