"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, type: 'spring' }}
      style={{
        position: 'fixed',
        top: '1.5rem',
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '0 1rem'
      }}
    >
      <nav style={{
        display: 'flex',
        alignItems: 'center',
        gap: '2rem',
        padding: '0.8rem 1.5rem',
        backgroundColor: scrolled ? 'rgba(0, 0, 0, 0.95)' : 'rgba(0, 0, 0, 0.4)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '50px',
        boxShadow: scrolled ? '0 10px 40px rgba(0,0,0,0.4)' : 'none',
        transition: 'all 0.4s ease'
      }}>
        <div style={{ fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--color-primary)', fontSize: '1.2rem', marginRight: '1rem' }}>
          <Link href="/">PRATARASA</Link>
        </div>
        
        <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem', fontWeight: 500 }}>
          <Link href="/" style={{ color: pathname === '/' ? 'var(--color-primary)' : 'var(--color-text-muted)' }}>Home</Link>
          <Link href="/menu" style={{ color: pathname === '/menu' ? 'var(--color-primary)' : 'var(--color-text-muted)' }}>Menu</Link>
          <Link href="/owner" style={{ color: pathname === '/owner' ? 'var(--color-primary)' : 'var(--color-text-muted)' }}>About Owner</Link>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            marginLeft: '1rem',
            padding: '0.6rem 1.2rem',
            backgroundColor: '#FFFFFF',
            color: '#000000',
            border: 'none',
            borderRadius: '50px',
            fontWeight: 600,
            cursor: 'pointer',
            fontSize: '0.9rem'
          }}
          onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
        >
          Book
        </motion.button>
      </nav>
    </motion.div>
  );
}
