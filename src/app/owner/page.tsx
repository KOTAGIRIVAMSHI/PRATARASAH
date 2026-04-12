"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function OwnerPage() {
  return (
    <main style={{ minHeight: '100vh', padding: '8rem 2rem 4rem 2rem', backgroundColor: '#000000' }}>
      <div className="container" style={{ maxWidth: '1000px', display: 'flex', flexDirection: 'column', gap: '4rem' }}>
        
        {/* Header */}
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           style={{ textAlign: 'center' }}
        >
          <h1 style={{ color: '#FFFFFF', fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1rem' }}>
            Meet the Visionary
          </h1>
          <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
            The passion, the discipline, and the heart behind the Festival of Flavors.
          </p>
        </motion.div>

        {/* Content Split */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
               position: 'relative',
               width: '100%',
               aspectRatio: '3/4',
               borderRadius: '24px',
               backgroundColor: '#111111',
               border: '1px solid rgba(255, 255, 255, 0.1)',
               boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
               display: 'flex',
               alignItems: 'center',
               justifyContent: 'center',
               overflow: 'hidden'
            }}
          >
            <div style={{ 
              position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, 
              background: 'radial-gradient(circle, #FFFFFF 0%, transparent 60%)', 
              opacity: 0.03 
            }} />
            <h3 style={{ color: '#FFFFFF', fontSize: '1.5rem', opacity: 0.2, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
               Founder Portrait
            </h3>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <h2 style={{ fontSize: '2.2rem', color: '#FFFFFF', fontFamily: 'var(--font-heading)', lineHeight: 1.2 }}>
              A Journey Rooted in Tradition
            </h2>
            <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '1.05rem', lineHeight: 1.7 }}>
              Pratarasa was born from a singular, uncompromising vision: to elevate classic Indian cuisine into a modern, majestic dining experience without losing the soul of home-cooked warmth.
            </p>
            <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '1.05rem', lineHeight: 1.7 }}>
              Every spice is handpicked, every recipe a legacy passed down through generations. Creating Pratarasa wasn't just about opening a restaurant; it was about opening the doors to a rich cultural heritage.
            </p>
            
            <div style={{ marginTop: '1rem', padding: '2rem', backgroundColor: '#111111', borderRadius: '16px', borderLeft: '4px solid #FFFFFF' }}>
              <h4 style={{ color: '#FFFFFF', marginBottom: '1rem', fontSize: '1.2rem', fontFamily: 'var(--font-heading)' }}>Direct Contact</h4>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <li style={{ display: 'flex', gap: '1rem', alignItems: 'center', color: 'rgba(255, 255, 255, 0.7)' }}>
                  <Phone size={18} color="#FFFFFF" />
                  <span><strong>9177422402</strong></span>
                </li>
                <li style={{ display: 'flex', gap: '1rem', alignItems: 'center', color: 'rgba(255, 255, 255, 0.7)' }}>
                  <Mail size={18} color="#FFFFFF" />
                  <span>founder@pratarasa.in</span>
                </li>
                <li style={{ display: 'flex', gap: '1rem', alignItems: 'center', color: 'rgba(255, 255, 255, 0.7)' }}>
                  <MapPin size={18} color="#FFFFFF" />
                  <span>Gulmohar Park Colony, Hyderabad</span>
                </li>
              </ul>
            </div>
          </motion.div>

        </div>
      </div>
    </main>
  );
}
