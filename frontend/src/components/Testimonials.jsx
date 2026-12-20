import React, { useState, useEffect } from 'react';
import '../styles/testimonials.css';

const testimonials = [
    {
        text: "Matrix Law Offices provided exceptional legal counsel during our merger. Their attention to detail and strategic approach were invaluable.",
        author: "Rajesh Kumar",
        role: "CEO, TechInnovate Solutions",
        rating: 5
    },
    {
        text: "I am grateful for their support in my property dispute case. They handled everything with professionalism and empathy, securing a favorable outcome.",
        author: "Priya Sharma",
        role: "Private Client",
        rating: 5
    },
    {
        text: "The team at Matrix is highly knowledgeable and accessible. They made complex IP registration processes look simple.",
        author: "Amit Verma",
        role: "Founder, Verma Designs",
        rating: 5
    },
    {
        text: "Outstanding representation in our corporate litigation matter. Their courtroom expertise and preparation were second to none.",
        author: "Sanjay Mehta",
        role: "CFO, Global Enterprises Ltd",
        rating: 5
    },
    {
        text: "Matrix Law Offices helped us navigate complex tax compliance issues with ease. Their proactive advice saved us significant costs.",
        author: "Neha Gupta",
        role: "Director, Gupta Industries",
        rating: 5
    },
    {
        text: "Professional, responsive, and results-driven. They successfully resolved our family law matter with sensitivity and expertise.",
        author: "Vikram Singh",
        role: "Private Client",
        rating: 5
    }
];

const Testimonials = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [isPaused]);

    const nextTestimonial = () => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const renderStars = (rating) => {
        return [...Array(5)].map((_, i) => (
            <svg
                key={i}
                className={`star ${i < rating ? 'filled' : ''}`}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill={i < rating ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="2"
            >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
        ));
    };

    return (
        <section className="testimonials-section">
            <div className="testimonials-bg">
                <div className="bg-pattern"></div>
            </div>

            <div className="container">
                <div className="section-header text-center">
                    <span className="section-label">Client Testimonials</span>
                    <h2 className="section-title">What Our Clients Say</h2>
                    <p className="section-subtitle">
                        Trusted by businesses and individuals across India
                    </p>
                </div>

                <div
                    className="testimonial-carousel"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    <div className="testimonial-card">
                        <div className="quote-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                            </svg>
                        </div>

                        <div className="rating">
                            {renderStars(testimonials[activeIndex].rating)}
                        </div>

                        <p className="testimonial-text">{testimonials[activeIndex].text}</p>

                        <div className="testimonial-author">
                            <div className="author-avatar">
                                {testimonials[activeIndex].author.charAt(0)}
                            </div>
                            <div className="author-info">
                                <h4>{testimonials[activeIndex].author}</h4>
                                <span>{testimonials[activeIndex].role}</span>
                            </div>
                        </div>
                    </div>

                    <div className="carousel-controls">
                        <button onClick={prevTestimonial} className="control-btn" aria-label="Previous testimonial">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M19 12H5M12 19l-7-7 7-7" />
                            </svg>
                        </button>

                        <div className="dots">
                            {testimonials.map((_, idx) => (
                                <button
                                    key={idx}
                                    className={`dot ${idx === activeIndex ? 'active' : ''}`}
                                    onClick={() => setActiveIndex(idx)}
                                    aria-label={`Go to testimonial ${idx + 1}`}
                                />
                            ))}
                        </div>

                        <button onClick={nextTestimonial} className="control-btn" aria-label="Next testimonial">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
