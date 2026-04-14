"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function NotFound() {
  return (
    <main style={{ 
      height: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      backgroundColor: 'transparent',
      textAlign: 'center',
      padding: '2rem'
    }}>
      {/* Background Glow */}
      <div style={{ position: 'fixed', inset: 0, zIndex: -1, opacity: 0.1, pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '60vw', height: '60vw', background: 'radial-gradient(circle, rgba(197, 160, 89, 0.3) 0%, transparent 70%)', filter: 'blur(120px)' }} />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] as const }}
      >
        <motion.p
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
          style={{ letterSpacing: '0.8em', fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '2rem', color: 'var(--color-primary)' }}
        >
          Error 404
        </motion.p>
        
        <h1 style={{ fontSize: 'clamp(3rem, 15vw, 8rem)', fontFamily: 'var(--font-heading)', margin: '0 0 2rem 0', lineHeight: 0.9 }}>
          A Lost <br/> Recipe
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
