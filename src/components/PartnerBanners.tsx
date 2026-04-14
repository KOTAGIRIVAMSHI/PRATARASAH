"use client";

import React from 'react';
import { motion } from 'framer-motion';

export default function PartnerBanners() {
  return (
    <div style={{
      padding: '4rem 0',
      backgroundColor: 'rgba(0,0,0,1)',
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
      overflow: 'hidden',
      position: 'relative'
    }}>
      {/* Background Glow */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '100%',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(197, 160, 89, 0.2), transparent)',
        filter: 'blur(40px)'
      }} />

      <div className="animate-marquee" style={{ gap: '4rem' }}>
        {[...Array(6)].map((_, i) => (
          <div key={i} style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '4rem', 
            whiteSpace: 'nowrap',
            color: 'rgba(255,255,255,0.4)',
            fontSize: '1rem',
            fontWeight: 800,
            letterSpacing: '0.4em',
            textTransform: 'uppercase'
          }}>
            <span>COMING SOON ON SWIGGY</span>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', border: '1px solid var(--color-primary)' }} />
            <span>ZOMATO DELIVERY</span>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-primary)' }} />
            <span style={{ color: 'var(--color-primary)' }}>RESERVATIONS OPEN</span>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', border: '1px solid var(--color-primary)' }} />
          </div>
        ))}
      </div>
    </div>
  );
}
