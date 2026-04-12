"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';
import Image from 'next/image';

export default function OwnerPage() {
  return (
    <main style={{ minHeight: '100vh', padding: '10rem 2rem 4rem 2rem', backgroundColor: 'transparent' }}>
      <div className="container" style={{ maxWidth: '1000px', display: 'flex', flexDirection: 'column', gap: '5rem' }}>
        
        {/* Header */}
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           style={{ textAlign: 'center' }}
        >
          <p style={{ color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.4em', fontSize: '0.75rem', fontWeight: 600, marginBottom: '1rem', opacity: 0.6 }}>
            The Visionary
          </p>
          <h1 style={{ color: '#FFFFFF', fontSize: 'clamp(2.5rem, 5vw, 5rem)', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>
            Meet the Heart of Pratarasa
          </h1>
          <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
            Experience the passion, the discipline, and the deep-rooted heritage behind every masterpiece at Pratarasa.
          </p>
        </motion.div>

        {/* Content Split */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '5rem', alignItems: 'flex-start' }}>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            style={{
               position: 'relative',
               width: '100%',
               aspectRatio: '0.8',
               borderRadius: '32px',
               overflow: 'hidden',
               boxShadow: '0 40px 100px rgba(0,0,0,0.8)',
               border: '1px solid rgba(255, 255, 255, 0.05)'
            }}
          >
            <Image 
              src="/images/founder.png" 
              alt="The Founder of Pratarasa"
              fill
              style={{ objectFit: 'cover' }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h2 style={{ fontSize: '2.5rem', color: '#FFFFFF', fontFamily: 'var(--font-heading)', lineHeight: 1.1 }}>
                A Journey Rooted in Tradition
              </h2>
              <div style={{ width: '60px', height: '2px', backgroundColor: '#FFFFFF', opacity: 0.3 }} />
            </div>
            
            <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '1.1rem', lineHeight: 1.8 }}>
              Pratarasa was born from a singular, uncompromising vision: to elevate classic Indian cuisine into a modern, majestic dining experience without losing the soul of home-cooked warmth.
            </p>
            <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '1.1rem', lineHeight: 1.8 }}>
              Every spice is handpicked, every recipe a legacy passed down through generations. Creating Pratarasa wasn't just about opening a restaurant; it was about opening the doors to a rich cultural heritage.
            </p>
            
            <div style={{ marginTop: '2rem', padding: '2.5rem', backgroundColor: '#111111', borderRadius: '24px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
              <h4 style={{ color: '#FFFFFF', marginBottom: '1.5rem', fontSize: '1.3rem', fontFamily: 'var(--font-heading)' }}>Direct Contact</h4>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <li style={{ display: 'flex', gap: '1.2rem', alignItems: 'center', color: 'rgba(255, 255, 255, 0.8)' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Phone size={18} color="#FFFFFF" />
                  </div>
                  <span><strong>+91 9177422402</strong></span>
                </li>
                <li style={{ display: 'flex', gap: '1.2rem', alignItems: 'center', color: 'rgba(255, 255, 255, 0.8)' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Mail size={18} color="#FFFFFF" />
                  </div>
                  <span>founder@pratarasa.in</span>
                </li>
                <li style={{ display: 'flex', gap: '1.2rem', alignItems: 'center', color: 'rgba(255, 255, 255, 0.8)' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <MapPin size={18} color="#FFFFFF" />
                  </div>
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
