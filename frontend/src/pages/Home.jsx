import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import WhyChooseUs from '../components/WhyChooseUs';
import FadeIn from '../components/FadeIn';
import '../styles/home.css';
import lawOfficeLibrary from '../assets/hero/law_office_library.jpg';
import lawOfficeLibraryMobile from '../assets/hero/law_office_library_mobile.jpg';

const Home = () => {
    return (
        <div className="home-page">
            <SEO
                title="Matrix Law Offices | Indirect Tax, GST & Commercial Litigation Law Firm in Kolkata"
                description="Matrix Law Offices, led by Advocate Sandip Choraria in Kolkata since 1990, provides expert representation in GST, VAT, Service Tax, Customs, Excise, NCLT, Commercial Suits, and Mediation across Kolkata, Mumbai, and Indore."
                keywords="Matrix Law Offices Kolkata, Advocate Sandip Choraria, Best GST Lawyer Kolkata, Indirect Tax Advocate, Calcutta High Court Lawyer, Customs Excise Lawyer, NCLT IBC Kolkata, Commercial Litigation Mumbai Indore"
            />
            <Hero />

            {/* Introduction Section */}
            <section className="section-intro">
                <div className="container intro-flex">
                    <FadeIn direction="up">
                        <div className="intro-content">
                            <span className="intro-badge">Premier Legal Services</span>
                            <h2 className="section-title">Your Trusted Legal Advisors</h2>
                            <p className="section-text">
                                For over three decades, Matrix Law Offices has stood as a beacon of legal excellence
                                and integrity. We provide comprehensive legal solutions tailored to the unique needs
                                of individuals and corporations alike. Our team of dedicated attorneys brings
                                unparalleled expertise across multiple practice areas.
                            </p>
                            <div className="cta-group">
                                <Link to="/practice-areas" className="btn btn-primary shine-effect">
                                    Explore Our Services
                                </Link>
                                <Link to="/about" className="btn btn-outline">
                                    Learn About Us
                                </Link>
                            </div>
                        </div>
                    </FadeIn>

                    <FadeIn delay={0.2} direction="left">
                        <div className="intro-image">
                            <div className="image-container">
                                <picture>
                                    <source media="(max-width: 768px)" srcSet={lawOfficeLibraryMobile} />
                                    <img
                                        src={lawOfficeLibrary}
                                        alt="Matrix Law Offices legal library and chambers desk"
                                        loading="lazy"
                                        decoding="async"
                                        width="1024"
                                        height="768"
                                    />
                                </picture>
                                <div className="image-overlay"></div>
                            </div>
                            <div className="experience-badge">
                                <span className="exp-number">35+</span>
                                <span className="exp-text">Years of<br />Excellence</span>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </section>



            <WhyChooseUs />


        </div>
    );
};

export default Home;
