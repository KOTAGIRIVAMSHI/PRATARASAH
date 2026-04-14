"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const phoneNumber = "9177422402";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=Hello! I would like to inquire about a table reservation at Pratarasah.`;

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', damping: 12 }}
      style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        zIndex: 5000,
      }}
    >
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1, y: -5 }}
        whileTap={{ scale: 0.9 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '60px',
          height: '60px',
          backgroundColor: '#25D366',
          borderRadius: '50%',
          boxShadow: '0 10px 30px rgba(37, 211, 102, 0.4)',
          color: '#fff',
          textDecoration: 'none',
          position: 'relative'
        }}
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle size={30} fill="currentColor" />
        
        {/* Pulsing Aura */}
        <motion.div
          animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            position: 'absolute',
            inset: -5,
            border: '2px solid #25D366',
            borderRadius: '50%',
            opacity: 0.3
          }}
        />
      </motion.a>
    </motion.div>
  );
}
