import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import '../index.css';

const ProductCard = ({ name, image, description, category }) => {
    const whatsappNumber = "919876543210";
    const message = `Hi Kd Industries, I am interested in ordering: ${name}`;
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    return (
        <div className="product-card" style={{
            backgroundColor: 'var(--card-bg)',
            borderRadius: '0.8rem',
            overflow: 'hidden',
            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
            border: '1px solid var(--border-color)',
            transition: 'transform 0.2s, background-color 0.3s, border-color 0.3s',
            display: 'flex',
            flexDirection: 'column'
        }}>
            <div style={{ height: '220px', overflow: 'hidden' }}>
                <img
                    src={image}
                    alt={name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
                    className="product-img"
                />
            </div>
            <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--brand-blue)', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.5rem' }}>
                    {category}
                </span>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>{name}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem', flex: 1 }}>{description}</p>

                <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ width: '100%', gap: '0.5rem' }}
                >
                    <FaWhatsapp size={18} /> Order on WhatsApp
                </a>
            </div>
            <style>{`
        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
        }
        .product-card:hover .product-img {
          transform: scale(1.05);
        }
      `}</style>
        </div>
    );
};

export default ProductCard;
