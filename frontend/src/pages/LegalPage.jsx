import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import '../styles/about.css';

const LEGAL_CONTENT = {
    terms: {
        title: 'Terms of Use',
        label: 'Legal Information',
        subtitle: 'Conditions governing the use of the Matrix Law Offices website.',
        sections: [
            {
                heading: 'Informational Purpose Only',
                body: 'The content published on this website by Matrix Law Offices is provided solely for general informational purposes and does not constitute legal advice or a legal opinion. Viewing this website or submitting an inquiry does not create an attorney-client relationship.'
            },
            {
                heading: 'Accuracy & Third-Party Links',
                body: 'While we make every effort to keep our content and live legal update feeds accurate and current, Matrix Law Offices is not responsible for errors, omissions, or the content of external third-party websites linked from our Judgements or Blog pages.'
            },
            {
                heading: 'Intellectual Property',
                body: 'All branding, design elements, text, and original content on this website belong to Matrix Law Offices unless otherwise attributed and may not be reproduced without prior written permission.'
            },
            {
                heading: 'Governing Law',
                body: 'These Terms of Use are governed by the laws of India, and any dispute arising from use of this website shall be subject to the jurisdiction of competent courts in Kolkata, West Bengal.'
            }
        ]
    },
    privacy: {
        title: 'Privacy Policy',
        label: 'Data & Confidentiality',
        subtitle: 'How Matrix Law Offices handles information submitted through this website.',
        sections: [
            {
                heading: 'Information We Collect',
                body: 'When you submit our contact form, we collect the details you voluntarily provide, including your name, email address, phone number, legal matter category, and message content.'
            },
            {
                heading: 'How We Use Your Information',
                body: 'Submitted details are used solely to review your inquiry, respond to your consultation request, and communicate regarding potential legal representation. We do not sell or rent your personal information to third parties.'
            },
            {
                heading: 'Security & Confidentiality',
                body: 'We take reasonable technical and administrative precautions to protect submitted information. Please avoid sharing highly sensitive or confidential documents through public contact forms prior to formal engagement.'
            },
            {
                heading: 'Contact for Privacy Requests',
                body: 'To update or request deletion of information you submitted through this website, please email contact@matrixlawoffices.com or write to Stephen House, 4 B.B.D. Bag, 3rd Floor, Room No. 49, Kolkata – 700001.'
            }
        ]
    },
    disclaimer: {
        title: 'Bar Council Disclaimer',
        label: 'Regulatory Notice',
        subtitle: 'Published in accordance with the rules of the Bar Council of India.',
        sections: [
            {
                heading: 'No Solicitation or Advertisement',
                body: 'Under the rules of the Bar Council of India, advocates and law firms are prohibited from soliciting work or advertising. By accessing this website, you acknowledge that you are seeking information about Matrix Law Offices of your own accord and that there has been no solicitation, invitation, or inducement.'
            },
            {
                heading: 'No Attorney-Client Relationship',
                body: 'Neither the transmission nor receipt of information contained on this website creates an attorney-client relationship. Any reliance placed on material available on this site is strictly at your own risk, and specific legal advice should be sought from a qualified advocate for your particular matter.'
            }
        ]
    }
};

const LegalPage = ({ type = 'terms' }) => {
    const content = LEGAL_CONTENT[type] || LEGAL_CONTENT.terms;

    return (
        <div className="legal-page">
            <SEO
                title={content.title}
                description={content.subtitle}
                breadcrumbName={content.title}
            />

            <div className="page-header">
                <div className="container">
                    <span className="page-label">{content.label}</span>
                    <h1>{content.title}</h1>
                    <p>{content.subtitle}</p>
                </div>
            </div>

            <section className="legal-content-section">
                <div className="container">
                    <div className="legal-card">
                        {content.sections.map((section) => (
                            <div key={section.heading} className="legal-block">
                                <h2>{section.heading}</h2>
                                <p>{section.body}</p>
                            </div>
                        ))}
                        <div className="legal-footer-nav">
                            <Link to="/" className="btn btn-outline">Back to Home</Link>
                            <Link to="/contact" className="btn btn-primary">Contact Office</Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LegalPage;
