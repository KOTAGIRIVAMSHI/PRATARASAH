"use client";

import React from 'react';
import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section 
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        padding: '0 2rem'
      }}
    >
      {/* Dynamic Background Pattern */}
      <motion.div 
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: 'radial-gradient(circle at 50% 50%, #111111 0%, #000000 100%)',
          zIndex: 0,
          opacity: 0.8
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ duration: 1.5 }}
      />

      <div style={{
        position: 'relative',
        zIndex: 1,
        maxWidth: '1280px',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center'
      }}>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            color: 'var(--color-primary)',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            fontSize: '0.9rem',
            marginBottom: '1rem',
            fontWeight: 500
          }}
        >
          A Festival of Flavors
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          style={{
            fontSize: 'clamp(4rem, 10vw, 8rem)',
            lineHeight: 1.1,
            margin: 0,
            color: '#FFFFFF',
            letterSpacing: '-0.02em',
            paddingBottom: '0.2em'
          }}
        >
          Pratarasa
        </motion.h1>

        {/* Floating AI Generated Image Concept for "3D scrolling" feel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.5, delay: 0.6, type: 'spring' }}
          whileHover={{ scale: 1.05, rotate: 2 }}
          style={{
            marginTop: '3rem',
            width: 'min(100%, 500px)',
            aspectRatio: '1',
            borderRadius: '50%',
            background: 'radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.1) 0%, rgba(0, 0, 0, 0.9) 80%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 40px 100px rgba(0,0,0,0.9), inset 0 0 80px rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            overflow: 'hidden'
          }}
        >
          {/* We will use a placeholder styling resembling a premium top-down bowl of curry/biryani */}
          <div style={{
            width: '80%',
            height: '80%',
            borderRadius: '50%',
            background: 'radial-gradient(circle at 40% 40%, #FFFFFF 0%, #D4D4D4 100%)',
            boxShadow: 'inset 0 20px 40px rgba(0,0,0,0.1), 0 0 50px rgba(255,255,255,0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            border: '8px solid rgba(255, 255, 255, 0.1)'
          }}>
             <motion.div 
               className="animate-spin-slow"
               style={{
                 position: 'absolute',
                 width: '110%', height: '110%',
                 borderRadius: '50%',
                 border: '1px dashed rgba(255, 255, 255, 0.2)',
                 opacity: 0.3
               }} 
             />
             <span style={{ color: '#333', opacity: 0.6, letterSpacing: '0.4em', fontSize: '0.65rem', fontWeight: 600 }}>ARTISAN SILVER EDITION</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
