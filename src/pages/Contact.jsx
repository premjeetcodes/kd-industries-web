import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
    return (
        <div className="section">
            <div className="container">
                <h1 className="section-title">Contact Us</h1>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', justifyContent: 'center' }}>

                    {/* Contact Details */}
                    <div style={{ flex: 1, minWidth: '300px' }}>
                        <h2 style={{ marginBottom: '2rem' }}>Get in Touch</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ backgroundColor: 'var(--secondary)', color: 'white', padding: '1rem', borderRadius: '50%', height: '50px', width: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <FaMapMarkerAlt size={20} />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.1rem', margin: 0 }}>Visit Us</h3>
                                    <p style={{ color: 'var(--gray)' }}>
                                        KD Industries<br />
                                        2/371, 12 C Khno. 85/13, Nihal Vihar,<br />
                                        Nangloi, New Delhi-110041, India
                                    </p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ backgroundColor: 'var(--accent)', color: 'white', padding: '1rem', borderRadius: '50%', height: '50px', width: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <FaPhoneAlt size={20} />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.1rem', margin: 0 }}>Call Us</h3>
                                    <p style={{ color: 'var(--gray)' }}>
                                        +91 98765 43210 (Mobile)<br />
                                        +91 11 2345 6789 (Office)
                                    </p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '1rem', borderRadius: '50%', height: '50px', width: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <FaEnvelope size={20} />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.1rem', margin: 0 }}>Email Us</h3>
                                    <p style={{ color: 'var(--gray)' }}>
                                        sales@kdindustries.com<br />
                                        info@kdindustries.com
                                    </p>
                                </div>
                            </div>

                        </div>

                        <div style={{ marginTop: '3rem' }}>
                            <a
                                href="https://wa.me/919876543210"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-primary"
                                style={{ width: '100%', maxWidth: '300px' }}
                            >
                                <FaWhatsapp size={20} /> Chat regarding requirement
                            </a>
                        </div>
                    </div>

                    {/* Form */}
                    <div style={{ flex: 1, minWidth: '300px', backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                        <h2 style={{ marginBottom: '1.5rem' }}>Send a Message</h2>
                        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Name</label>
                                <input type="text" placeholder="Your Name" style={{ width: '100%', padding: '0.8rem', border: '1px solid #e2e8f0', borderRadius: '0.5rem' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Phone Number</label>
                                <input type="tel" placeholder="+91 9999999999" style={{ width: '100%', padding: '0.8rem', border: '1px solid #e2e8f0', borderRadius: '0.5rem' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Requirement</label>
                                <textarea rows="4" placeholder="Tell us what you need..." style={{ width: '100%', padding: '0.8rem', border: '1px solid #e2e8f0', borderRadius: '0.5rem', fontFamily: 'inherit' }}></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>Send Message</button>
                        </form>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Contact;
