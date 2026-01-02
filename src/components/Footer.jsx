import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaLinkedin, FaInstagram, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: 'var(--brand-navy)', color: 'var(--text-inverse)', paddingTop: '4rem', paddingBottom: '2rem', borderTop: '1px solid var(--border-color)' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>

                    {/* Company Info */}
                    <div>
                        <h3 style={{ color: 'var(--text-inverse)', marginBottom: '1.5rem' }}>KD Industries</h3>
                        <p style={{ color: 'var(--text-muted-inverse)', marginBottom: '1.5rem', opacity: 0.8 }}>
                            Leading manufacturer of premium automotive accessories since 2016. We specialize in steering knobs, mobile holders, and more.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <a href="#" style={{ color: 'var(--text-inverse)', opacity: 0.8 }}><FaFacebook size={24} /></a>
                            <a href="#" style={{ color: 'var(--text-inverse)', opacity: 0.8 }}><FaLinkedin size={24} /></a>
                            <a href="#" style={{ color: 'var(--text-inverse)', opacity: 0.8 }}><FaInstagram size={24} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 style={{ color: 'var(--text-inverse)', marginBottom: '1.5rem' }}>Quick Links</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            <li><Link to="/" style={{ color: 'var(--text-muted-inverse)', opacity: 0.8 }}>Home</Link></li>
                            <li><Link to="/products" style={{ color: 'var(--text-muted-inverse)', opacity: 0.8 }}>Business Segments</Link></li>
                            <li><Link to="/about" style={{ color: 'var(--text-muted-inverse)', opacity: 0.8 }}>About Us</Link></li>
                            <li><Link to="/contact" style={{ color: 'var(--text-muted-inverse)', opacity: 0.8 }}>Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 style={{ color: 'var(--text-inverse)', marginBottom: '1.5rem' }}>Reach Us</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <li style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted-inverse)', opacity: 0.8 }}>
                                <FaMapMarkerAlt size={20} style={{ flexShrink: 0 }} />
                                <span>2/371, 12 C Khno. 85/13, Nihal Vihar, Nangloi, New Delhi-110041, India</span>
                            </li>
                            <li style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted-inverse)', opacity: 0.8 }}>
                                <FaPhoneAlt /> +91 98765 43210
                            </li>
                            <li style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted-inverse)', opacity: 0.8 }}>
                                <FaEnvelope /> info@kdindustries.com
                            </li>
                        </ul>
                    </div>
                </div>

                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem', textAlign: 'center', color: 'var(--text-muted-inverse)', opacity: 0.6 }}>
                    &copy; {new Date().getFullYear()} KD Industries. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
