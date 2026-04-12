"use client";

import React from 'react';
import { motion } from 'framer-motion';

const blobs = [
  { id: 1, color: 'rgba(255, 255, 255, 0.08)', size: '40vw', x: ['-20%', '80%', '-20%'], y: ['-20%', '20%', '-20%'], duration: 45 },
  { id: 2, color: 'rgba(255, 255, 255, 0.06)', size: '30vw', x: ['90%', '10%', '90%'], y: ['60%', '-10%', '60%'], duration: 55 },
  { id: 3, color: 'rgba(255, 255, 255, 0.04)', size: '50vw', x: ['-10%', '70%', '-10%'], y: ['80%', '20%', '80%'], duration: 65 },
  { id: 4, color: 'rgba(255, 255, 255, 0.05)', size: '35vw', x: ['40%', '110%', '40%'], y: ['30%', '90%', '30%'], duration: 50 },
];

export default function AmbientGlow() {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 0,
      pointerEvents: 'none',
      overflow: 'hidden',
      backgroundColor: 'transparent'
    }}>
      {blobs.map((blob) => (
        <motion.div
          key={blob.id}
          animate={{
            x: blob.x,
            y: blob.y,
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            position: 'absolute',
            width: blob.size,
            height: blob.size,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${blob.color} 0%, transparent 70%)`,
            filter: 'blur(80px)',
            opacity: 0.8,
          }}
        />
      ))}
      
      {/* Noise Texture Overlay for extra premium feel */}
      <div style={{
        position: 'absolute',
        inset: 0,
        opacity: 0.03,
        pointerEvents: 'none',
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        zIndex: 1
      }} />
    </div>
  );
}
