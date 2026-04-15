import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import FadeIn from '../components/FadeIn';
import '../styles/team.css';
import '../styles/about.css';

const teamMembers = [
    {
        name: 'Adv. Sandip Choraria',
        designation: 'Proprietor',
        specialization: 'Corporate Law & Mergers',
        experience: '28 Years',
        barId: 'D/1234/1995',
        image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        bio: 'Former legal counsel at major corporations with expertise in cross-border M&A transactions and corporate restructuring.',
        linkedin: '#',
        email: 'rajesh@matrixlaw.com'
    },
    {
        name: 'CA Payel Agarwal',
        designation: 'Principal Associates',
        specialization: 'Civil Litigation & Family Law',
        experience: '22 Years',
        barId: 'MH/5678/2001',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        bio: 'Renowned advocate specializing in high-profile civil disputes and sensitive family law matters.',
        linkedin: '#',
        email: 'priya@matrixlaw.com'
    },
    {
        name: 'Adv. Sukalpa Seal',
        designation: 'Senior Associate',
        specialization: 'Intellectual Property Rights',
        experience: '15 Years',
        barId: 'D/9012/2008',
        image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        bio: 'IP law expert with experience in patent litigation and trademark protection for tech companies.',
        linkedin: '#',
        email: 'amit@matrixlaw.com'
    },
    {
        name: 'Adv. Rajkumar Banerjee',
        designation: 'Senior Associate',
        specialization: 'Criminal Defense',
        experience: '10 Years',
        barId: 'D/3456/2013',
        image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        bio: 'Skilled criminal defense attorney with a track record of successful acquittals in complex cases.',
        linkedin: '#',
        email: 'sarah@matrixlaw.com'
    },
    {
        name: 'CA Chirag Thoria',
        designation: 'Senior Associate',
        specialization: 'Criminal Defense',
        experience: '10 Years',
        barId: 'D/3456/2013',
        image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        bio: 'Skilled criminal defense attorney with a track record of successful acquittals in complex cases.',
        linkedin: '#',
        email: 'sarah@matrixlaw.com'
    },
    {
        name: 'Adv. Akash Chakraborty ',
        designation: 'Associate',
        specialization: 'Criminal Defense',
        experience: '10 Years',
        barId: 'D/3456/2013',
        image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        bio: 'Skilled criminal defense attorney with a track record of successful acquittals in complex cases.',
        linkedin: '#',
        email: 'sarah@matrixlaw.com'
    },
    {
        name: 'Adv. Gunja Verma',
        designation: 'Junior Associate',
        specialization: 'Criminal Defense',
        experience: '10 Years',
        barId: 'D/3456/2013',
        image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        bio: 'Skilled criminal defense attorney with a track record of successful acquittals in complex cases.',
        linkedin: '#',
        email: 'sarah@matrixlaw.com'
    }
];

const Team = () => {
    return (
        <div className="team-page">
            <SEO
                title="Meet Our Expert Lawyers & Partners | Legal Experience"
                description="Our team of senior advocates and partners bring decades of experience in Corporate, Civil, and Criminal Law. Meet the legal experts at Matrix Law Offices."
                keywords="Senior Advocates India, Corporate Law Partners, Legal Team Mumbai, Experienced Lawyers Delhi"
            />

            <div className="page-header">
                <div className="page-header-overlay"></div>
                <div className="container">
                    <FadeIn direction="up">
                        <span className="page-label">Our Legal Experts</span>
                        <h1>Meet Our Team</h1>
                        <p>Experienced. Dedicated. Professional.</p>
                    </FadeIn>
                </div>
            </div>

            <section className="team-section">
                <div className="container">
                    <div className="team-grid">
                        {teamMembers.map((member, index) => (
                            <FadeIn key={index} delay={index * 0.1} direction="up">
                                <div className="team-card">
                                    <div className="card-image">
                                        <img src={member.image} alt={member.name} />
                                        <div className="card-overlay">
                                            <p className="member-bio">{member.bio}</p>
                                            <div className="social-links">
                                                <a href={member.linkedin} aria-label="LinkedIn">
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                                    </svg>
                                                </a>
                                                <a href={`mailto:${member.email}`} aria-label="Email">
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                                        <polyline points="22,6 12,13 2,6" />
                                                    </svg>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="card-content">
                                        <h3>{member.name}</h3>
                                        <span className="designation">{member.designation}</span>
                                        <div className="divider"></div>
                                        <div className="member-details">
                                            <div className="detail-item">
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                                                    <path d="M2 17l10 5 10-5" />
                                                    <path d="M2 12l10 5 10-5" />
                                                </svg>
                                                <span>{member.specialization}</span>
                                            </div>
                                            <div className="detail-item">
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <circle cx="12" cy="12" r="10" />
                                                    <polyline points="12 6 12 12 16 14" />
                                                </svg>
                                                <span>{member.experience}</span>
                                            </div>
                                        </div>
                                        <p className="bar-id">Bar Council ID: {member.barId}</p>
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
