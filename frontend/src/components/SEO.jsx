import React from 'react';
import { Helmet } from 'react-helmet-async';

const SITE_URL = 'https://matrixlawoffices.com';
const SITE_NAME = 'Matrix Law Offices';
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;
const DEFAULT_DESCRIPTION =
    'Matrix Law Offices is a Kolkata-based legal practice led by Advocate Sandip Choraria since 1990, specializing in GST, VAT, Service Tax, Customs, Excise, Company Law (NCLT), Commercial Suits, and Mediation across Kolkata, Mumbai, and Indore.';
const DEFAULT_KEYWORDS =
    'Matrix Law Offices, Advocate Sandip Choraria, GST Lawyer Kolkata, Indirect Tax Advocate India, Customs Excise Service Tax Lawyer, Calcutta High Court Advocate, NCLT IBC Lawyer Kolkata, Commercial Litigation Mumbai Indore';

const normalizeCanonicalUrl = (explicitUrl) => {
    if (explicitUrl) return explicitUrl;
    if (typeof window === 'undefined') return `${SITE_URL}/`;
    const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
    return cleanPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${cleanPath}`;
};

const toAbsoluteUrl = (pathOrUrl) => {
    if (!pathOrUrl) return DEFAULT_IMAGE;
    if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
    return `${SITE_URL}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
};

const SEO = ({
    title,
    description,
    keywords,
    image,
    url,
    ogType = 'website',
    noindex = false,
    breadcrumbName = null,
    structuredData = null,
}) => {
    const fullTitle = title
        ? title.toLowerCase().includes(SITE_NAME.toLowerCase())
            ? title
            : `${title} | ${SITE_NAME}`
        : `${SITE_NAME} | Indirect Tax, GST & Commercial Litigation Law Firm in Kolkata`;

    const metaDescription = description || DEFAULT_DESCRIPTION;
    const canonicalUrl = normalizeCanonicalUrl(url);
    const ogImage = toAbsoluteUrl(image);

    const breadcrumbSchema =
        breadcrumbName && !noindex
            ? {
                  '@context': 'https://schema.org',
                  '@type': 'BreadcrumbList',
                  itemListElement: [
                      {
                          '@type': 'ListItem',
                          position: 1,
                          name: 'Home',
                          item: `${SITE_URL}/`,
                      },
                      {
                          '@type': 'ListItem',
                          position: 2,
                          name: breadcrumbName,
                          item: canonicalUrl,
                      },
                  ],
              }
            : null;

    return (
        <Helmet>
            {/* Standard Meta Tags */}
            <title>{fullTitle}</title>
            <meta name="description" content={metaDescription} />
            <meta name="keywords" content={keywords || DEFAULT_KEYWORDS} />
            <meta name="author" content={SITE_NAME} />
            <meta
                name="robots"
                content={
                    noindex
                        ? 'noindex, nofollow'
                        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
                }
            />

            {/* Canonical Link */}
            {!noindex && <link rel="canonical" href={canonicalUrl} />}

            {/* Open Graph / Facebook */}
            <meta property="og:site_name" content={SITE_NAME} />
            <meta property="og:locale" content="en_IN" />
            <meta property="og:type" content={ogType} />
            <meta property="og:url" content={canonicalUrl} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={metaDescription} />
            <meta property="og:image" content={ogImage} />
            <meta property="og:image:alt" content="Matrix Law Offices — Kolkata Tax & Commercial Law Firm" />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:url" content={canonicalUrl} />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={metaDescription} />
            <meta name="twitter:image" content={ogImage} />
            <meta name="twitter:image:alt" content="Matrix Law Offices — Kolkata Tax & Commercial Law Firm" />

            {/* Breadcrumb Structured Data */}
            {breadcrumbSchema && (
                <script type="application/ld+json">
                    {JSON.stringify(breadcrumbSchema)}
                </script>
            )}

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
