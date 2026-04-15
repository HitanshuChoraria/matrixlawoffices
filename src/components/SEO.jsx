import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, keywords, image, url }) => {
    const siteName = "Matrix Law Offices";
    const fullTitle = `${title} | ${siteName}`;
    const defaultDescription = "Matrix Law Offices provides expert legal services in Corporate Law, Litigation, Property Law, and Taxation in India. Trusted by businesses and individuals.";
    const defaultKeywords = "Matrix Law Offices, Law Firm India, Corporate Lawyer, Property Dispute Advocate, GST Lawyer, Litigation Firm Mumbai, Delhi, Bangalore";

    const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://matrixlawoffices.com';

    return (
        <Helmet>
            {/* Standard Meta Tags */}
            <title>{fullTitle}</title>
            <meta name="description" content={description || defaultDescription} />
            <meta name="keywords" content={keywords || defaultKeywords} />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content="website" />
            <meta property="og:url" content={url || currentUrl} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description || defaultDescription} />
            <meta property="og:image" content={image || "/og-image.jpg"} />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:url" content={url || currentUrl} />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description || defaultDescription} />
            <meta name="twitter:image" content={image || "/og-image.jpg"} />

            {/* Canonical Link */}
            <link rel="canonical" href={url || currentUrl} />
        </Helmet>
    );
};

export default SEO;
