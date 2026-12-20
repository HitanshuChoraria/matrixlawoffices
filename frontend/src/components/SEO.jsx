import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, keywords, image, url, ogType = 'website', structuredData = null }) => {
    const siteName = "Matrix Law Offices";
    const fullTitle = `${title} | ${siteName}`;
    const defaultDescription = "Matrix Law Offices is a Kolkata-based legal practice led by Advocate Sandip Choraria since 1990, specializing in GST, VAT, Service Tax, Customs, Excise, Company Law (NCLT), Commercial Suits, and Mediation across Kolkata, Mumbai, and Indore.";
    const defaultKeywords = "Matrix Law Offices, Advocate Sandip Choraria, GST Lawyer Kolkata, Indirect Tax Advocate India, Customs Excise Service Tax Lawyer, Calcutta High Court Advocate, NCLT IBC Lawyer Kolkata, Commercial Litigation Mumbai Indore";

    const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://matrixlawoffices.com';

    return (
        <Helmet>
            {/* Standard Meta Tags */}
            <title>{fullTitle}</title>
            <meta name="description" content={description || defaultDescription} />
            <meta name="keywords" content={keywords || defaultKeywords} />
            <meta name="author" content="Matrix Law Offices" />

            {/* Open Graph / Facebook */}
            <meta property="og:site_name" content={siteName} />
            <meta property="og:type" content={ogType} />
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

            {/* Optional Per-Page Structured Data */}
            {structuredData && (
                <script type="application/ld+json">
                    {JSON.stringify(structuredData)}
                </script>
            )}
        </Helmet>
    );
};

export default SEO;
