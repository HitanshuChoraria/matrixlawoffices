import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import '../styles/about.css';

const NotFound = () => {
    return (
        <div className="not-found-page">
            <SEO
                title="Page Not Found"
                description="The page you are looking for could not be found on Matrix Law Offices."
                noindex
            />
            <div className="not-found-card">
                <span className="not-found-code">404</span>
                <h1>Page Not Found</h1>
                <p>
                    The page you are looking for may have been moved, renamed, or is temporarily unavailable.
                </p>
                <div className="not-found-actions">
                    <Link to="/" className="btn btn-primary">
                        Return Home
                    </Link>
                    <Link to="/practice-areas" className="btn btn-outline">
                        Practice Areas
                    </Link>
                    <Link to="/contact" className="btn btn-outline">
                        Contact Us
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default NotFound;
