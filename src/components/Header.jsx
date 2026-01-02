import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaEnvelope, FaWhatsapp, FaBars, FaTimes, FaChevronDown, FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import '../index.css';

const Header = () => {
    const { theme, toggleTheme } = useTheme();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
    const timeoutRef = useRef(null);

    const handleMouseEnter = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        setIsMegaMenuOpen(true);
    };

    const handleMouseLeave = () => {
        timeoutRef.current = setTimeout(() => {
            setIsMegaMenuOpen(false);
        }, 300); // 300ms delay to allow bridging the gap
    };

    const menuCategories = [
        {
            title: "Car Phone Holder",
            items: ["Car Non Slip Mat", "One Side Car Phone Holder", "Ok Mobile Stand", "Car phone holder"]
        },
        {
            title: "Steering Knob",
            items: ["Car Steering Knob", "Car Steering Wheel Knob", "Power Handle"]
        },
        {
            title: "Car Dustbin",
            items: ["Plastic Car Dustbin", "Mini Trash Can"]
        },
        {
            title: "Autofy Car Mobile Holder",
            items: ["Jaguar Dashboard Car Mobile Holder", "Universal Mount"]
        },
        {
            title: "Wheel Accessories",
            items: ["Car Steering Knob", "Spinner Knob"]
        }
        // Added "Phone Holder" from image as a duplicate category name, mapped to first column for simplicity or created new if distinct.
        // Based on image "Phone Holder" column seems similar to first, but kept separate if needed.
    ];

    return (
        <header className="header" style={{ position: 'sticky', top: 0, zIndex: 1000, boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
            {/* Top Contact Strip */}
            <div className="top-bar" style={{ padding: '0.5rem 0', fontSize: '0.9rem' }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', gap: '1.5rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <FaPhoneAlt size={12} /> +91 98765 43210
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <FaEnvelope size={12} /> sales@kdindustries.com
                        </span>
                    </div>
                    <div className="gst-info" style={{ opacity: 0.8 }}>
                        GST: 07BXAPG7503E1ZX
                    </div>
                </div>
            </div>

            {/* Main Navigation */}
            <div className="container" style={{ position: 'relative' }}>
                <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 0' }}>
                    <Link to="/" style={{ fontSize: '1.8rem', fontWeight: '800', fontFamily: 'var(--font-heading)', color: 'var(--brand-navy)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ backgroundColor: 'var(--brand-red)', color: 'white', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>KD</span> <span style={{ color: 'var(--text-main)' }}>Industries</span>
                    </Link>

                    {/* Mobile Menu Button */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <button
                            onClick={toggleTheme}
                            style={{ background: 'none', color: 'var(--text-main)', fontSize: '1.2rem', padding: '0.5rem' }}
                            title="Toggle Theme"
                        >
                            {theme === 'light' ? <FaMoon /> : <FaSun color="#fbbf24" />}
                        </button>

                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            style={{ display: 'none', background: 'none', fontSize: '1.5rem', color: 'var(--text-main)' }}
                            className="mobile-menu-btn"
                        >
                            {isMenuOpen ? <FaTimes /> : <FaBars />}
                        </button>
                    </div>

                    {/* Desktop Links */}
                    <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`} style={{ display: 'flex', gap: '2rem', fontWeight: '500', alignItems: 'center', margin: 0, padding: 0 }}>
                        <li><Link to="/" style={{ color: 'var(--nav-link-color)' }}>Home</Link></li>

                        {/* Mega Menu Trigger */}
                        <li
                            className="mega-menu-trigger"
                            onMouseEnter={handleMouseEnter}
                            onMouseLeave={handleMouseLeave}
                            style={{ position: 'static', padding: '1rem 0', cursor: 'pointer' }}
                        >
                            <Link to="/products" style={{ color: 'var(--nav-link-color)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                Business Segments <FaChevronDown size={10} />
                            </Link>

                            {/* Mega Menu Content */}
                            <div
                                className={`mega-menu ${isMegaMenuOpen ? 'visible' : ''}`}
                                style={{
                                    position: 'absolute',
                                    top: '100%',
                                    left: 0,
                                    width: '100%',
                                    backgroundColor: 'var(--background-color)',
                                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                                    borderTop: '1px solid var(--border-color)',
                                    padding: '2rem',
                                    display: 'none', // toggled via class
                                    zIndex: 1100,
                                }}
                                onMouseEnter={handleMouseEnter}
                                onMouseLeave={handleMouseLeave}
                            >
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem' }}>
                                    {menuCategories.map((cat, idx) => (
                                        <div key={idx}>
                                            <h4 style={{ color: 'var(--brand-blue)', borderBottom: '2px solid var(--border-color)', paddingBottom: '0.5rem', marginBottom: '1rem', fontSize: '1rem' }}>{cat.title}</h4>
                                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                                {cat.items.map((item, i) => (
                                                    <li key={i}>
                                                        <Link to="/products" style={{ color: 'var(--text-muted)', fontSize: '0.9rem', ':hover': { color: 'var(--brand-blue)' } }}>
                                                            {item}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                    <div style={{ display: 'flex', alignItems: 'end', justifyContent: 'flex-end' }}>
                                        <Link to="/products" className="btn btn-primary" style={{ fontSize: '0.9rem' }}>
                                            View All Categories
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </li>

                        <li><Link to="/about" style={{ color: 'var(--primary)' }}>About Us</Link></li>
                        <li><Link to="/photos" style={{ color: 'var(--primary)' }}>Photos</Link></li>
                        <li><Link to="/contact" style={{ color: 'var(--primary)' }}>Contact Us</Link></li>
                    </ul>

                    <a
                        href="https://wa.me/919876543210"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-accent chat-btn"
                    >
                        <FaWhatsapp size={18} /> Contact Supplier
                    </a>
                </nav>
            </div>

            <style>{`
        .mega-menu.visible {
            display: block !important;
            animation: fadeIn 0.2s ease-in-out;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 768px) {
          .nav-links {
            display: none !important;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: white;
            padding: 2rem;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            align-items: flex-start !important;
          }
          .nav-links.open {
            display: flex !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
          .chat-btn {
            display: none;
          }
          .mega-menu {
             position: static !important;
             box-shadow: none !important;
             padding: 0 0 0 1rem !important;
             background: white !important;
             border-top: none !important;
          }
          .mega-menu.visible {
              display: none !important; /* Hide mega menu complex layout on mobile, just rely on main link */
          }
          .mega-menu-trigger:hover .mega-menu {
              display: none !important; 
          }
        }
      `}</style>
        </header>
    );
};

export default Header;
