import React from 'react';
import ProductCard from '../components/ProductCard';

// Assets (reusing imported assets)
import knobImg from '../assets/car_steering_knob_1767380660118.png';
import holderImg from '../assets/car_mobile_holder_1767380677322.png';
import dustbinImg from '../assets/car_dustbin_1767380693399.png';
import matImg from '../assets/car_non_slip_mat_1767380708579.png';

const products = [
    { id: 1, name: 'Premium Steering Knob', category: 'Steering', img: knobImg, desc: 'Smooth handling knob for easy turns.' },
    { id: 2, name: 'Dashboard Mobile Holder', category: 'Mobile Accessories', img: holderImg, desc: 'Secure grip for all phone sizes.' },
    { id: 3, name: 'Car Dustbin', category: 'Utility', img: dustbinImg, desc: 'Keep your car clean with this compact dustbin.' },
    { id: 4, name: 'Anti-Slip Mat', category: 'Dashboard Accessories', img: matImg, desc: 'Prevent items from sliding on your dashboard.' },
    { id: 5, name: 'Steering Wheel Spinner', category: 'Steering', img: knobImg, desc: 'Classic design for comfort driving.' },
    { id: 6, name: 'Magnetic Phone Mount', category: 'Mobile Accessories', img: holderImg, desc: 'Quick snap-on magnetic holder.' },
    { id: 7, name: 'Bike Mobile Stand', category: 'Bike Accessories', img: holderImg, desc: 'Heavy duty holder for bikes and scooties.' },
    { id: 8, name: 'Power Handle Knob', category: 'Steering', img: knobImg, desc: 'Ergonomic design for power steering feel.' },
];

const BusinessSegments = () => {
    return (
        <div className="section">
            <div className="container">
                <h1 className="section-title">Business Segments</h1>
                <p style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3rem', color: 'var(--gray)' }}>
                    Explore our wide range of high-quality automotive accessories designed for comfort, safety, and style.
                    Directly order any product via WhatsApp.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                    {products.map(p => (
                        <ProductCard
                            key={p.id}
                            name={p.name}
                            category={p.category}
                            image={p.img}
                            description={p.desc}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BusinessSegments;
