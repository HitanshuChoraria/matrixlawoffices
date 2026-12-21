import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import FadeIn from '../components/FadeIn';
import '../styles/team.css';
import '../styles/about.css';
import sandipChorariaImg from '../assets/team/sandip-choraria.jpg';
import payelAgarwalImg from '../assets/team/payel-agarwal.jpg';
import sukalpaSealImg from '../assets/team/sukalpa-seal.jpg';
import rajkumarBanerjeeImg from '../assets/team/rajkumar-banerjee.jpg';
import chiragThoriaImg from '../assets/team/chirag-thoria.jpg';

const featuredMember = {
    name: 'Adv. Sandip Choraria',
    designation: 'Proprietor',
    specialization: 'Indirect Tax (GST, Customs, Excise) & Commercial Litigation',
    experience: '35+ Years (Since 1990)',
    barId: 'Bar Council of West Bengal (2002)',
    image: sandipChorariaImg,
    bio: 'Former Senior Standing Counsel for the Ministry of Finance (CBIC) at the Calcutta High Court (appointed Dec 7, 2020). Alumnus of the University of Calcutta, practicing in GST, VAT, Service Tax, Customs, Excise, NCLT, commercial suits, and mediations.',
    email: 'contact@matrixlawoffices.com'
};

const coreTeam = [
    {
        name: 'CA Payel Agarwal',
        image: payelAgarwalImg
    },
    {
        name: 'Adv. Sukalpa Seal',
        image: sukalpaSealImg
    },
    {
        name: 'Adv. Rajkumar Banerjee',
        image: rajkumarBanerjeeImg
    },
    {
        name: 'CA Chirag Thoria',
        image: chiragThoriaImg
    }
];

const Team = () => {
    return (
        <div className="team-page">
            <SEO
                title="Meet Our Legal Team | Advocate Sandip Choraria & Associates"
                description="Meet Advocate Sandip Choraria and the legal professionals at Matrix Law Offices across Kolkata, Mumbai, and Indore specializing in GST, indirect tax, NCLT, and commercial litigation."
                keywords="Advocate Sandip Choraria, Matrix Law Offices Team, GST Advocate Kolkata, Calcutta High Court Lawyers, Indirect Tax Team Mumbai Indore"
                breadcrumbName="Our Team"
            />

            <div className="page-header">
                <div className="page-header-overlay"></div>
                <div className="container">
                    <FadeIn direction="up">
                        <span className="page-label">Our Legal Experts</span>
                        <h1>Meet Our Team</h1>
                        <p>Core Leadership &amp; Senior Professionals — Supported by Plus 21 Associates</p>
                    </FadeIn>
                </div>
            </div>

            <section className="team-section">
                <div className="container">
                    {/* Featured Proprietor Card */}
                    <FadeIn direction="up">
                        <div className="team-card team-card-featured">
                            <div className="card-image">
                                <img src={featuredMember.image} alt={featuredMember.name} loading="eager" decoding="async" />
                            </div>
                            <div className="card-content">
                                <h3>{featuredMember.name}</h3>
                                <span className="designation">{featuredMember.designation}</span>
                                <div className="divider"></div>
                                <p className="featured-bio">{featuredMember.bio}</p>
                                <div className="member-details">
                                    <div className="detail-item">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M12 2L2 7l10 5 10-5-10-5z" />
                                            <path d="M2 17l10 5 10-5" />
                                            <path d="M2 12l10 5 10-5" />
                                        </svg>
                                        <span>{featuredMember.specialization}</span>
                                    </div>
                                    <div className="detail-item">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <circle cx="12" cy="12" r="10" />
                                            <polyline points="12 6 12 12 16 14" />
                                        </svg>
                                        <span>{featuredMember.experience}</span>
                                    </div>
                                </div>
                                <p className="bar-id">{featuredMember.barId}</p>
                                <div className="featured-actions">
                                    <Link
                                        to={`/contact?lawyer=${encodeURIComponent(featuredMember.name)}`}
                                        className="btn btn-primary shine-effect"
                                    >
                                        Book Appointment
                                    </Link>
                                    <a href={`mailto:${featuredMember.email}`} className="btn btn-outline">
                                        Email Directly
                                    </a>
                                </div>
                            </div>
                        </div>
                    </FadeIn>

                    {/* 4 Core Team Portraits */}
                    <div className="team-grid">
                        {coreTeam.map((member, index) => (
                            <FadeIn key={member.name} delay={index * 0.08} direction="up">
                                <div className="team-card team-card-minimal">
                                    <div className="card-image">
                                        <img src={member.image} alt={member.name} loading="lazy" decoding="async" />
                                    </div>
                                    <div className="card-content">
                                        <h3>{member.name}</h3>
                                        <div className="divider"></div>
                                        <Link
                                            to={`/contact?lawyer=${encodeURIComponent(member.name)}`}
                                            className="btn btn-outline book-btn"
                                        >
                                            Book Appointment
                                        </Link>
                                    </div>
                                </div>
                            </FadeIn>
                        ))}
                    </div>

                    {/* Plus 21 Associates Statement */}
                    <FadeIn delay={0.2} direction="up">
                        <div className="associates-banner">
                            <div className="associates-count">+21</div>
                            <div className="associates-text">
                                <span className="associates-label">Extended Legal Team</span>
                                <h3>Plus 21 Associates</h3>
                                <p>
                                    Backed by a dedicated team of 21 additional advocates, chartered accountants,
                                    and legal professionals supporting clients across Kolkata, Mumbai, and Indore.
                                </p>
                            </div>
                        </div>
                    </FadeIn>

                    <FadeIn delay={0.4} direction="up">
                        <div className="join-team-section">
                            <div className="join-content">
                                <h3>Join Our Team</h3>
                                <p>We are always looking for talented legal professionals to join our growing team.</p>
                            </div>
                            <a href="mailto:careers@matrixlawoffices.com" className="btn btn-primary shine-effect">
                                Send Your Resume
                            </a>
                        </div>
                    </FadeIn>
                </div>
            </section>
        </div>
    );
};

export default Team;
