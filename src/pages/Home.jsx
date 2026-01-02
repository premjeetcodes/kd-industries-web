
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaAward, FaIndustry, FaCheckCircle, FaQuoteLeft } from 'react-icons/fa';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import ProductCard from '../components/ProductCard';

// Assets
import knobImg from '../assets/car_steering_knob_1767380660118.png';
import holderImg from '../assets/car_mobile_holder_1767380677322.png';
import dustbinImg from '../assets/car_dustbin_1767380693399.png';

const Home = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  // Mouse Parallax Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-300, 300], [5, -5]);
  const rotateY = useTransform(x, [-300, 300], [-5, 5]);

  const handleMouseMove = (event) => {
    x.set(event.clientX - window.innerWidth / 2);
    y.set(event.clientY - window.innerHeight / 2);
  };

  return (
    <div onMouseMove={handleMouseMove} style={{ overflowX: 'hidden' }}>
      {/* Hero Section */}
      <section style={{
        backgroundColor: 'var(--hero-bg)',
        color: 'var(--text-inverse)',
        padding: '8rem 0 10rem',
        position: 'relative',
        overflow: 'hidden',
        perspective: '1000px',
        transition: 'background-color 0.3s'
      }}>
        {/* Background Decorative Circles - Parallax */}
        <motion.div style={{ position: 'absolute', top: '-10%', right: '-5%', x: useTransform(x, [-500, 500], [-20, 20]), y: useTransform(y, [-500, 500], [-20, 20]) }}>
          <div style={{ width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,130,246,0.2) 0%, rgba(0,0,0,0) 70%)' }}></div>
        </motion.div>
        <motion.div style={{ position: 'absolute', bottom: '-10%', left: '-5%', x: useTransform(x, [-500, 500], [20, -20]), y: useTransform(y, [-500, 500], [20, -20]) }}>
          <div style={{ width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,0.1) 0%, rgba(0,0,0,0) 70%)' }}></div>
        </motion.div>

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '3rem', flexWrap: 'wrap' }}>
            {/* Left Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              style={{ maxWidth: '600px', flex: '1 1 500px', rotateX, rotateY }}
            >
              <span style={{ color: 'var(--brand-amber)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem', display: 'block', marginBottom: '1rem' }}>
                Welcome to KD Industries
              </span>
              <h1 style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', margin: '0 0 1.5rem', color: 'var(--text-inverse)', lineHeight: 1.1, fontFamily: 'var(--font-heading)' }}>
                Premium Car Accessories <br /><span style={{ color: 'var(--brand-blue)' }}>Reimagined</span>
              </h1>
              <p style={{ fontSize: '1.25rem', color: 'var(--text-muted-inverse)', marginBottom: '2.5rem', maxWidth: '500px', lineHeight: 1.6 }}>
                Enhance your driving comfort with our high-quality steering knobs, mobile holders, and organization solutions.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link to="/products" className="btn btn-accent" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
                  View Collection <FaArrowRight />
                </Link>
                <Link to="/contact" className="btn btn-gradient-border">
                  Contact Us
                </Link>
              </div>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ flex: '1 1 400px', display: 'flex', justifyContent: 'center', perspective: '1000px' }}
            >
              <motion.img
                src={knobImg}
                alt="Premium Steering Knob"
                style={{
                  width: '100%',
                  maxWidth: '500px',
                  filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.3))',
                  transformStyle: 'preserve-3d'
                }}
                animate={{
                  y: [0, -20, 0],
                  rotateZ: [0, 2, 0]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 6,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature Highlights (Overlap Hero) */}
      <div className="container" style={{ position: 'relative', zIndex: 10, marginTop: '-4rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {[
            { icon: <FaAward size={30} />, title: "Premium Quality", desc: "Top-grade materials for durability." },
            { icon: <FaIndustry size={30} />, title: "In-House Mfg", desc: "Complete quality control." },
            { icon: <FaCheckCircle size={30} />, title: "Trusted Brand", desc: "Serving customers since 2016." }
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              whileHover={{ scale: 1.05, translateY: -10 }}
              className="card border-animate"
              style={{
                padding: '2.5rem 2rem',
                borderRadius: '1rem',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                display: 'flex',
                alignItems: 'start',
                gap: '1rem',
                backgroundColor: 'var(--card-bg)'
              }}
            >
              <div style={{ color: 'var(--brand-blue)', backgroundColor: 'var(--surface-alt)', padding: '1rem', borderRadius: '0.5rem' }}>
                {feature.icon}
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{feature.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', margin: 0 }}>{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Featured Products - Alternating Background */}
      <section className="section" style={{ backgroundColor: 'var(--surface-alt)', paddingTop: '6rem' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="section-title"
              style={{ margin: 0, textAlign: 'left', display: 'block', width: 'auto' }}
            >
              Featured Products
            </motion.h2>
            <Link to="/products" style={{ color: 'var(--brand-blue)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              View All <FaArrowRight />
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
            {[
              { name: "Car Steering Knob", cat: "Driving Aid", desc: "Smooth rotation glossy finish steering knob.", img: knobImg },
              { name: "Mobile Holder 360", cat: "Interior Accessories", desc: "Strong suction cup mount with 360 rotation.", img: holderImg },
              { name: "Car Dustbin", cat: "Organization", desc: "Compact dustbin that fits perfectly in cup holder.", img: dustbinImg }
            ].map((prod, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <ProductCard
                  name={prod.name}
                  category={prod.cat}
                  description={prod.desc}
                  image={prod.img}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work - White Background for Contrast */}
      <section className="section" style={{ backgroundColor: 'var(--card-bg)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 className="section-title" style={{ display: 'inline-block' }}>Our Process</h2>
            <p style={{ maxWidth: '600px', margin: '1rem auto 0', color: 'var(--text-muted)' }}>Simple steps to get your premium car accessories delivered to your doorstep.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', textAlign: 'center' }}>
            {[
              { step: "01", title: "Inquiry", text: "Browse products and select what you need." },
              { step: "02", title: "Quote", text: "Values and pricing discussed over WhatsApp." },
              { step: "03", title: "Order", text: "Confirm quantity and specifications." },
              { step: "04", title: "Delivery", text: "Fast shipping to your location." }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                style={{ position: 'relative' }}
              >
                <div style={{ fontSize: '5rem', fontWeight: '900', color: 'var(--border-color)', position: 'absolute', top: '-1.5rem', left: '50%', transform: 'translateX(-50%)', opacity: 0.3, zIndex: 0, transition: 'color 0.3s' }} className="step-number">
                  {item.step}
                </div>
                <div style={{ position: 'relative', zIndex: 1, paddingTop: '2.5rem' }}>
                  <h3 style={{ marginBottom: '0.5rem', fontWeight: '700' }}>{item.title}</h3>
                  <p style={{ color: 'var(--text-muted)' }}>{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials - Background Color for Contrast */}
      <section className="section" style={{ backgroundColor: 'var(--bg-color)' }}>
        <div className="container">
          <h2 className="section-title">What Clients Say</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {[
              { name: "Rajesh Kumar", role: "Distributor, Delhi", text: "KD Industries has consistently provided top quality steering knobs. My customers love the finish." },
              { name: "Amit Singh", role: "Retailer, Punjab", text: "Great pricing and prompt delivery. The mobile holders are very durable." },
              { name: "Sneha Gupta", role: "Individual Buyer", text: "Ordered a non-slip mat for my car. Works perfectly and looks premium." }
            ].map((t, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="card"
                style={{ padding: '2.5rem', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', border: '1px solid var(--border-color)' }}
              >
                <FaQuoteLeft size={30} color="var(--border-color)" style={{ marginBottom: '1.5rem' }} />
                <p style={{ fontStyle: 'italic', marginBottom: '2rem', color: 'var(--text-muted)', lineHeight: '1.8' }}>"{t.text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: 'auto' }}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '50%', backgroundColor: 'var(--secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '1.2rem' }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', margin: 0, fontWeight: '700' }}>{t.name}</h4>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{t.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

