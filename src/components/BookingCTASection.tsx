"use client";

import React from 'react';
import { motion } from 'framer-motion';

export default function BookingCTASection() {
  return (
    <section style={{
      padding: '8rem 2rem',
      backgroundColor: 'var(--color-background)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative Elements */}
      <div style={{
        position: 'absolute',
        top: '-10rem', right: '-10rem',
        width: '30rem', height: '30rem',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(212,175,55,0.05) 0%, transparent 70%)',
        zIndex: 0
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <motion.div
           initial={{ opacity: 0, y: 40 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 1 }}
           style={{
             maxWidth: '900px',
             margin: '0 auto',
             padding: '6rem 2rem',
             backgroundColor: '#FFFFFF',
             borderRadius: '32px',
             border: '1px solid rgba(0, 0, 0, 0.05)',
             boxShadow: '0 40px 100px rgba(255, 255, 255, 0.05)',
             display: 'flex',
             flexDirection: 'column',
             alignItems: 'center',
             gap: '2.5rem',
             textAlign: 'center'
           }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <p style={{ color: '#000', textTransform: 'uppercase', letterSpacing: '0.4em', fontSize: '0.75rem', fontWeight: 700, opacity: 0.6 }}>
              Join the Celebration
            </p>
            <h2 style={{
              color: '#000',
              fontSize: 'clamp(2.2rem, 5vw, 4rem)',
              lineHeight: 1.1,
              fontFamily: 'var(--font-heading)'
            }}>
              Reserve Your Table Tonight
            </h2>
          </div>
          
          <p style={{ color: '#000', fontSize: '1.15rem', maxWidth: '550px', lineHeight: 1.8, opacity: 0.7 }}>
            Immerse yourself in the rich traditions of Indian fine dining. Secure your spot and let us curate a memorable evening for you.
          </p>

          <motion.button
            whileHover={{ scale: 1.05, opacity: 0.9, boxShadow: '0 15px 30px rgba(0, 0, 0, 0.2)' }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: '1.4rem 4rem',
              fontSize: '1rem',
              fontWeight: 700,
              color: '#FFFFFF',
              backgroundColor: '#000000',
              border: 'none',
              borderRadius: '100px',
              cursor: 'pointer',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
              transition: 'all 0.3s ease'
            }}
          >
            Book Immediately
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
