"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';
import Image from 'next/image';

export default function FooterSection() {
  return (
    <footer style={{
      backgroundColor: '#FFFFFF',
      color: '#000000',
      padding: '6rem 2rem 3rem 2rem',
      borderTop: '1px solid #EEEEEE'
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
          marginBottom: '4rem',
          maxWidth: '1200px',
          margin: '0 auto 4rem'
        }}
      >
        {/* Brand & Socials */}
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
          <Image 
            src="/pratarasah-logo.png" 
            alt="Pratarasah Logo" 
            width={60} 
            height={60} 
            style={{ objectFit: 'contain', marginBottom: '1.5rem', borderRadius: '50%' }} 
          />
          <h2 style={{
            color: '#000000',
            fontSize: '2.5rem',
            fontFamily: 'var(--font-heading)',
            marginBottom: '1rem',
            letterSpacing: '-0.02em'
          }}>
            Pratarasah
          </h2>
          <p style={{ marginBottom: '1.5rem', lineHeight: 1.7, fontSize: '1.1rem' }}>
            A Festival of Flavors.<br/>
            Redefining traditional Indian dining with a modern, luxurious touch.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="https://www.instagram.com/pratarasah/" target="_blank" rel="noopener noreferrer" style={{ color: '#000000', fontWeight: 700, textDecoration: 'none', borderBottom: '2px solid #000000', paddingBottom: '2px', fontSize: '0.9rem' }}>@pratarasah</a>
          </div>
        </motion.div>

        {/* Location */}
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
          <h3 style={{ color: '#000000', fontSize: '1.1rem', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 900 }}>Find Us</h3>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <MapPin size={20} color="#000000" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
              <span style={{ lineHeight: 1.6, fontWeight: 500 }}>
                6-103/82, Gulmohar Park Colony,<br/>
                Lingampally, Hyderabad,<br/>
                Telangana, 500019
              </span>
            </li>
          </ul>
        </motion.div>

        {/* Contact */}
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
          <h3 style={{ color: '#000000', fontSize: '1.1rem', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 900 }}>Contact</h3>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <li style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <Phone size={20} color="#000000" />
              <span style={{ fontWeight: 500 }}>Owner Contact: <strong style={{ color: '#000000', fontWeight: 900 }}>9177422402</strong></span>
            </li>
            <li style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <Mail size={20} color="#000000" />
              <span style={{ fontWeight: 500 }}>reservations@pratarasa.in</span>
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
          borderTop: '1px solid #EEEEEE',
          fontSize: '0.8rem',
          color: '#000000',
          fontWeight: 700,
          letterSpacing: '0.05em'
        }}
      >
        <div style={{ marginBottom: '0.5rem' }}>
          © {new Date().getFullYear()} Pratarasah Dining. All Rights Reserved.
        </div>
        <div style={{ fontSize: '0.7rem', opacity: 0.6, fontWeight: 500 }}>
          Made by Vamshi Krishna &bull; <a href="mailto:vamshikrishna.dvlp@gmail.com" style={{ color: '#000000', textDecoration: 'none', borderBottom: '1px solid rgba(0,0,0,0.2)' }}>vamshikrishna.dvlp@gmail.com</a> &bull; <a href="tel:+919491464007" target="_blank" rel="noopener noreferrer" style={{ color: '#000000', textDecoration: 'none' }}>+91 9491464007</a> for any queries
        </div>
      </motion.div>
    </footer>

  );
}
