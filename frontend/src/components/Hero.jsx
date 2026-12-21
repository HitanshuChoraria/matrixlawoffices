import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/hero.css';

import luxuryFirm from '../assets/hero/luxury_firm.png';
import luxuryFirmMobile from '../assets/hero/luxury_firm_mobile.jpg';
import justiceStatue from '../assets/hero/justice_statue.png';
import expertDiscussion from '../assets/hero/expert_discussion.png';
import lawBooks from '../assets/hero/law_books.png';

const sliderImages = [
    luxuryFirm,
    justiceStatue,
    expertDiscussion,
    lawBooks
];

const taglines = [
    'GST and Customs Law',
    'Insolvency and Bankruptcy Code',
    'Commercial Litigation and Arbitration',
    'Income Tax',
];

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [currentTagline, setCurrentTagline] = useState(0);
    const [isTyping, setIsTyping] = useState(true);
    const [extraSlidesReady, setExtraSlidesReady] = useState(false);

    // Defer loading secondary hero slides so mobile LCP only downloads slide 0 immediately
    useEffect(() => {
        let timeoutId;
        const enableSlides = () => setExtraSlidesReady(true);

        if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
            const idleId = window.requestIdleCallback(enableSlides, { timeout: 3000 });
            return () => window.cancelIdleCallback(idleId);
        }

        timeoutId = setTimeout(enableSlides, 2500);
        return () => clearTimeout(timeoutId);
    }, []);

    useEffect(() => {
        if (!extraSlidesReady) return;
        const slideInterval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
        }, 5000);
        return () => clearInterval(slideInterval);
    }, [extraSlidesReady]);

    useEffect(() => {
        let resetTimer;
        const taglineInterval = setInterval(() => {
            setIsTyping(false);
            resetTimer = setTimeout(() => {
                setCurrentTagline((prev) => (prev + 1) % taglines.length);
                setIsTyping(true);
            }, 500);
        }, 4000);
        return () => {
            clearInterval(taglineInterval);
            clearTimeout(resetTimer);
        };
    }, []);

    const handleDotClick = (idx) => {
        if (!extraSlidesReady && idx > 0) {
            setExtraSlidesReady(true);
        }
        setCurrentSlide(idx);
    };

    return (
        <div className="hero-section" id="home">
            {/* Background Slides */}
            {sliderImages.map((img, index) => {
                const shouldRender = index === 0 || extraSlidesReady || index === currentSlide;
                const isInitialActive = index === 0 && !extraSlidesReady && currentSlide === 0;
                return (
                    <div
                        key={index}
                        className={`hero-slide ${index === currentSlide ? 'active' : ''} ${isInitialActive ? 'initial' : ''}`}
                    >
                        {shouldRender && index === 0 ? (
                            <picture>
                                <source media="(max-width: 768px)" srcSet={luxuryFirmMobile} />
                                <img
                                    src={img}
                                    alt="Matrix Law Offices - Legal Excellence"
                                    className="hero-slide-img"
                                    loading="eager"
                                    decoding="sync"
                                    width="1024"
                                    height="1024"
                                />
                            </picture>
                        ) : shouldRender ? (
                            <img
                                src={img}
                                alt={`Matrix Law Offices - Legal Excellence Slide ${index + 1}`}
                                className="hero-slide-img"
                                loading="lazy"
                                decoding="async"
                                width="1024"
                                height="1024"
                            />
                        ) : null}
                    </div>
                );
            })}

            <div className="hero-overlay"></div>

            {/* Floating decorative elements */}
            <div className="hero-decorations">
                <div className="floating-shape shape-1"></div>
                <div className="floating-shape shape-2"></div>
                <div className="floating-shape shape-3"></div>
                <div className="floating-line line-1"></div>
                <div className="floating-line line-2"></div>
            </div>

            <div className="hero-main-content">
                <div className="hero-badge">
                    <span className="badge-dot"></span>
                    Established 1990
                </div>

                <h1 className="hero-title">
                    Excellence in <span className="text-gold">Legal Practice</span>
                </h1>

                <div className="hero-tagline">
                    <span className="tagline-prefix">Specialists in</span>
                    <span className={`tagline-text ${isTyping ? 'typing' : ''}`}>
                        {taglines[currentTagline]}
                    </span>
                </div>

                <p className="hero-subtitle">
                    Your Trusted Partners for Indirect and Direct Taxes - Compliance and Litigation, Complex Corporate Litigation and Arbitration
                    across India's major Courts and Tribunals.
                </p>

                <div className="hero-cta">
                    <Link to="/contact" className="btn btn-primary btn-lg shine-effect">
                        <span>Book Consultation</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </Link>
                    <Link to="/practice-areas" className="btn btn-outline-light btn-lg">
                        Explore Services
                    </Link>
                </div>

                {/* Trust indicators */}
                <div className="hero-trust">
                    <div className="trust-item">
                        <span className="trust-number">35+</span>
                        <span className="trust-label">Years</span>
                    </div>
                    <div className="trust-divider"></div>
                    <div className="trust-item">
                        <span className="trust-number">15000+</span>
                        <span className="trust-label">Cases Won</span>
                    </div>
                    <div className="trust-divider"></div>
                    <div className="trust-item">
                        <span className="trust-number">5000+</span>
                        <span className="trust-label">Clients</span>
                    </div>
                </div>

                <div className="slider-dots">
                    {sliderImages.map((_, idx) => (
                        <button
                            key={idx}
                            className={`slider-dot ${idx === currentSlide ? 'active' : ''}`}
                            onClick={() => handleDotClick(idx)}
                            aria-label={`Go to slide ${idx + 1}`}
                        ></button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Hero;
