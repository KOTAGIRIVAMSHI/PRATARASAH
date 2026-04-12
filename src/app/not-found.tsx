"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function NotFound() {
  return (
    <main style={{
      minHeight: '100vh',
      backgroundColor: '#000000',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '2rem'
    }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <p style={{ color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.4em', fontSize: '1rem', fontWeight: 600, marginBottom: '2rem', opacity: 0.6 }}>
          Error 404
        </p>
        <h1 style={{
          color: '#FFFFFF',
          fontSize: 'clamp(3rem, 10vw, 8rem)',
          lineHeight: 1,
          fontFamily: 'var(--font-heading)',
          marginBottom: '2rem'
        }}>
          Lost in Tradition
        </h1>
        <p style={{
          color: 'rgba(255, 255, 255, 0.5)',
          fontSize: '1.2rem',
          maxWidth: '500px',
          margin: '0 auto 4rem auto',
          lineHeight: 1.6
        }}>
          The page you are looking for has been tucked away like a secret family recipe. Let's get you back to the main feast.
        </p>
        
        <Link href="/" style={{ textDecoration: 'none' }}>
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: '#FFFFFF', color: '#000' }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: '1.2rem 3rem',
              fontSize: '0.9rem',
              fontWeight: 700,
              color: '#FFFFFF',
              backgroundColor: 'transparent',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '100px',
              cursor: 'pointer',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              transition: 'all 0.3s'
            }}
          >
            Back to Home
          </motion.button>
        </Link>
      </motion.div>
    </main>
  );
}
