import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

// Assets (reusing imported assets)
import knobImg from '../assets/car_steering_knob_1767380660118.png';
import holderImg from '../assets/car_mobile_holder_1767380677322.png';
import dustbinImg from '../assets/car_dustbin_1767380693399.png';
import matImg from '../assets/car_non_slip_mat_1767380708579.png';

const photos = [
    { id: 1, name: 'Car Non Slip Mat', price: '₹ 55 / Piece', img: matImg },
    { id: 2, name: 'Car Steering Knob', price: '₹ 120 / Piece', img: knobImg },
    { id: 3, name: 'Car Dustbin', price: '₹ 85 / Piece', img: dustbinImg },
    { id: 4, name: 'Mobile Holder 360', price: '₹ 150 / Piece', img: holderImg },
    { id: 5, name: 'Steering Wheel Spinner', price: '₹ 110 / Piece', img: knobImg },
    { id: 6, name: 'Dashboard Mat', price: '₹ 60 / Piece', img: matImg },
    { id: 7, name: 'Magnetic Phone Mount', price: '₹ 180 / Piece', img: holderImg },
    { id: 8, name: 'Mini Trash Can', price: '₹ 90 / Piece', img: dustbinImg },
];

const Photos = () => {
    const whatsappNumber = "919876543210";

    const getQuoteLink = (productName) => {
        const message = `Hi Kd Industries, I am interested in getting a quote for: ${productName}`;
        return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    };

    return (
        <div className="section" style={{ backgroundColor: '#f8fafc' }}>
            <div className="container">
                <h1 className="section-title">Photos</h1>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '2rem' }}>
                    {photos.map(p => (
                        <div key={p.id} style={{
                            backgroundColor: 'white',
                            border: '1px solid #e2e8f0',
                            borderRadius: '0.5rem',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column'
                        }}>
                            <div style={{ height: '250px', overflow: 'hidden', borderBottom: '1px solid #e2e8f0' }}>
                                <img
                                    src={p.img}
                                    alt={p.name}
                                    style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '1rem', backgroundColor: '#fff' }}
                                />
                            </div>
                            <div style={{ padding: '1rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>{p.name}</h3>
                                <p style={{ fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '1rem', color: 'var(--dark)' }}>
                                    {p.price}
                                </p>

                                <a
                                    href={getQuoteLink(p.name)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn"
                                    style={{
                                        marginTop: 'auto',
                                        border: '1px solid var(--secondary)',
                                        color: 'var(--secondary)',
                                        fontWeight: 600,
                                        padding: '0.5rem',
                                        display: 'flex',
                                        justifyContent: 'center',
                                        fontSize: '0.9rem',
                                        transition: 'all 0.2s'
                                    }}
                                    onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--secondary)'; e.currentTarget.style.color = 'white'; }}
                                    onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--secondary)'; }}
                                >
                                    Get Best Quote
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Photos;
