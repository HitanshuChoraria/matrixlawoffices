import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';
import Awards from '../components/Awards';
import FadeIn from '../components/FadeIn';
import '../styles/home.css';
import lawyerTeam from '../assets/hero/lawyer_team.png';

const Home = () => {

    useEffect(() => {
        api.get("/api/test")
            .then(data => {
                console.log("Backend connected:", data);
            })
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="home-page">
            <SEO
                title="Best Law Firm in India | Excellence in Legal Services"
                description="Matrix Law Offices is a premier law firm in India specializing in Corporate Law, Litigation, Property Disputes, and Taxation. Get expert legal advice today."
                keywords="Law Firm India, Corporate Lawyer Mumbai, Property Advocate Delhi, Best GST Lawyer, Litigation Services Bangalore"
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
                                <img
                                    src={lawyerTeam}
                                    alt="Legal professionals at Matrix Law Offices"
                                />
                                <div className="image-overlay"></div>
                            </div>
                            <div className="experience-badge">
                                <span className="exp-number">37+</span>
                                <span className="exp-text">Years of<br />Excellence</span>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </section>



            <WhyChooseUs />

            <FadeIn direction="up">
                <Testimonials />
            </FadeIn>

            <Awards />


        </div>
    );
};

export default Home;
