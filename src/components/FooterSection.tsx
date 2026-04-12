"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';
import Image from 'next/image';

export default function FooterSection() {
  return (
    <footer style={{
      backgroundColor: 'transparent',
      color: 'rgba(255, 255, 255, 0.7)',
      padding: '6rem 2rem 3rem 2rem',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)'
    }}>
      <motion.div 
        className="container" 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: { opacity: 0, y: 30 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 1,
              staggerChildren: 0.1,
              ease: [0.16, 1, 0.3, 1] as const
            }
          }
        }}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '4rem',
          marginBottom: '4rem'
        }}
      >
        {/* Brand & Socials */}
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
          <Image 
            src="/pratarasah-logo.png" 
            alt="Pratarasah Logo" 
            width={60} 
            height={60} 
            style={{ objectFit: 'contain', marginBottom: '1.5rem' }} 
          />
          <h2 style={{
            color: '#FFFFFF',
            fontSize: '2rem',
            fontFamily: 'var(--font-heading)',
            marginBottom: '1rem'
          }}>
            Pratarasah
          </h2>
          <p style={{ marginBottom: '1.5rem', lineHeight: 1.6 }}>
            A Festival of Flavors.<br/>
            Redefining traditional Indian dining with a modern, luxurious touch.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="#" style={{ color: '#FFFFFF', borderBottom: '1px solid rgba(255, 255, 255, 0.2)' }}>Instagram</a>
            <a href="#" style={{ color: '#FFFFFF', borderBottom: '1px solid rgba(255, 255, 255, 0.2)' }}>Facebook</a>
          </div>
        </motion.div>

        {/* Location */}
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
          <h3 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>Find Us</h3>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <MapPin size={20} color="#FFFFFF" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
              <span>
                6-103/82, Gulmohar Park Colony,<br/>
                Lingampally, Hyderabad,<br/>
                Telangana, 500019
              </span>
            </li>
          </ul>
        </motion.div>

        {/* Contact */}
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
          <h3 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>Contact</h3>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <Phone size={20} color="#FFFFFF" />
              <span>Owner Contact: <strong style={{ color: '#fff' }}>9177422402</strong></span>
            </li>
            <li style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <Mail size={20} color="#FFFFFF" />
              <span>reservations@pratarasa.in</span>
            </li>
          </ul>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
        style={{
          textAlign: 'center',
          paddingTop: '2rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          fontSize: '0.9rem'
        }}
      >
        © {new Date().getFullYear()} Pratarasah Dining. All Rights Reserved.
      </motion.div>
    </footer>
  );
}
