"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { CarFront, ShoppingBag, UtensilsCrossed } from 'lucide-react';

const amenities = [
  { icon: UtensilsCrossed, title: 'Fine Dining', desc: 'Experience the warm, inviting ambiance that captures the essence of Indian hospitality.' },
  { icon: CarFront, title: 'Valet Parking', desc: 'Seamless arrival experience with our complimentary priority valet services.' },
  { icon: ShoppingBag, title: 'Premium Takeaway', desc: 'Bring the festival of flavors home with our carefully packaged gourmet takeaway.' }
];

const containerVariant = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariant = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

export default function AmenitiesSection() {
  return (
    <section style={{
      padding: '8rem 2rem',
      background: 'linear-gradient(180deg, #000000 0%, #111111 100%)',
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Subtle Background Ornament */}
      <div style={{
        position: 'absolute',
        top: '10%', left: '-5%',
        width: '300px', height: '300px',
        borderRadius: '50%',
        border: '1px solid rgba(255, 255, 255, 0.03)',
        zIndex: 0
      }} />

      <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ marginBottom: '5rem' }}
        >
          <p style={{ color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.3em', fontSize: '0.8rem', marginBottom: '1rem', fontWeight: 600 }}>
            Curated Amenities
          </p>
          <h2 style={{
            color: '#FFFFFF',
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            lineHeight: 1.1,
            fontFamily: 'var(--font-heading)'
          }}>
            The Art of <span style={{ color: 'var(--color-primary)' }}>Hospitality</span>
          </h2>
        </motion.div>

        <motion.div 
          variants={containerVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '4rem'
          }}
        >
          {amenities.map((amenity, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariant}
              whileHover={{ y: -10 }}
              style={{
                padding: '3rem 2rem',
                backgroundColor: '#111111',
                borderRadius: '24px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1.5rem',
                boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                transition: 'var(--transition-smooth)'
              }}
            >
              <div style={{
                width: '100px',
                height: '100px',
                borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%', /* Organic shape */
                background: 'linear-gradient(135deg, #FFFFFF 0%, #BBBBBB 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#000000',
                boxShadow: '0 15px 30px rgba(0,0,0,0.3)',
                marginBottom: '1rem'
              }}>
                <amenity.icon size={42} strokeWidth={1} />
              </div>
              <h3 style={{ fontSize: '1.6rem', color: '#FFFFFF', fontFamily: 'var(--font-heading)' }}>{amenity.title}</h3>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.8, fontSize: '1.05rem' }}>{amenity.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
