"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, X, Send } from 'lucide-react';

export default function BookingCTASection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [guests, setGuests] = useState('2');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleWhatsAppRedirect = () => {
    setIsSubmitting(true);
    
    const message = `Namaste Pratarasah! 🙏\n\nI would like to request a reservation:\n\n📅 Date: ${date || 'To be decided'}\n⏰ Time: ${time || 'To be decided'}\n👥 Guests: ${guests}\n\nPlease confirm availability. Thank you!`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/919177422402?text=${encodedMessage}`;
    
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setIsSubmitting(false);
      setIsModalOpen(false);
    }, 800);
  };

  return (
    <section id="booking" style={{
      padding: isMobile ? '4rem 1.2rem' : '10rem 2rem',
      backgroundColor: 'transparent',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Glow */}
      <div style={{
        position: 'absolute',
        width: isMobile ? '400px' : '800px',
        height: isMobile ? '400px' : '800px',
        background: 'radial-gradient(circle, rgba(197, 160, 89, 0.08) 0%, transparent 70%)',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 0
      }} />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] as const }}
        style={{
          position: 'relative',
          zIndex: 1,
          backgroundColor: '#FFFFFF',
          padding: isMobile ? '3.5rem 1.5rem' : 'clamp(4rem, 8vw, 6rem) clamp(2.5rem, 5vw, 4rem)',
          borderRadius: isMobile ? '32px' : '48px',
          maxWidth: '1100px',
          width: '100%',
          textAlign: 'center',
          boxShadow: '0 50px 100px rgba(0,0,0,0.5)'
        }}
      >
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 0.6, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          style={{ color: '#000000', textTransform: 'uppercase', letterSpacing: '0.5em', fontSize: '0.75rem', fontWeight: 800, marginBottom: '2rem' }}
        >
          Limited Availability
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          style={{
            color: '#000000',
            fontSize: 'clamp(2.5rem, 8vw, 5.5rem)',
            lineHeight: 1,
            marginBottom: '2rem',
            fontFamily: 'var(--font-heading)',
            fontWeight: 700
          }}
        >
          Secure Your Table<br />at the Festival
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          style={{
            color: '#333333',
            fontSize: isMobile ? '1rem' : '1.25rem',
            maxWidth: '700px',
            margin: isMobile ? '0 auto 2.5rem auto' : '0 auto 3.5rem auto',
            lineHeight: 1.7
          }}
        >
          Join us for an evening where tradition meets majesty. Each reservation is a curated journey through India&apos;s finest culinary landscapes.
        </motion.p>
        
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={!isMobile ? { scale: 1.05 } : {}}
          whileTap={{ scale: 0.95 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          onClick={() => setIsModalOpen(true)}
          style={{
            padding: isMobile ? '1.2rem 2.5rem' : '1.5rem 4rem',
            fontSize: '1rem',
            fontWeight: 800,
            color: '#FFFFFF',
            backgroundColor: '#000000',
            border: 'none',
            borderRadius: '100px',
            cursor: 'pointer',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            boxShadow: '0 15px 30px rgba(0,0,0,0.2)'
          }}
        >
          Book Immediately
        </motion.button>
      </motion.div>

      {/* Reservation Modal - Keep as is, it's already optimized */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0, left: 0, right: 0, bottom: 0,
              backgroundColor: 'rgba(0,0,0,0.92)',
              zIndex: 2000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: isMobile ? '1rem' : '2rem',
              backdropFilter: 'blur(12px)'
            }}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              style={{
                backgroundColor: '#111111',
                padding: isMobile ? '2.5rem 1.5rem' : '3.5rem',
                borderRadius: '35px',
                maxWidth: '550px',
                width: '100%',
                maxHeight: '90vh',
                overflowY: 'auto',
                position: 'relative',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                boxShadow: '0 50px 100px rgba(0,0,0,0.8)'
              }}
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                style={{
                  position: 'absolute',
                  top: '1.5rem',
                  right: '1.5rem',
                  background: 'rgba(255,255,255,0.05)',
                  border: 'none',
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  width: '40px', height: '40px',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  zIndex: 10
                }}
              >
                <X size={20} />
              </button>

              <h3 style={{ color: '#FFFFFF', fontSize: isMobile ? '2rem' : '2.5rem', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>Reservation</h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.5)', marginBottom: '2.5rem', fontSize: isMobile ? '0.9rem' : '1.1rem' }}>Instant confirmation via WhatsApp</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '1.5rem' : '2rem' }}>
                <div>
                  <label style={{ display: 'block', color: 'rgba(197, 160, 89, 0.8)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '1rem', fontWeight: 600 }}>Guests</label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
                    {['2', '4', '6', '8+'].map(n => (
                      <button 
                        key={n} 
                        onClick={() => setGuests(n)}
                        style={{ 
                          padding: '1rem', 
                          borderRadius: '12px', 
                          backgroundColor: guests === n ? '#C5A059' : '#1A1A1A', 
                          border: '1px solid rgba(255,255,255,0.05)', 
                          color: guests === n ? '#000' : '#FFF', 
                          cursor: 'pointer', 
                          fontWeight: 700,
                          fontSize: '0.9rem'
                        }}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', color: 'rgba(197, 160, 89, 0.8)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '1rem', fontWeight: 600 }}>Date</label>
                    <div style={{ position: 'relative' }}>
                      <Calendar size={18} opacity={0.4} style={{ position: 'absolute', left: '1.2rem', top: '50%', transform: 'translateY(-50%)' }} />
                      <input 
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        style={{ 
                          width: '100%',
                          padding: '1.1rem 1.1rem 1.1rem 3.5rem', 
                          borderRadius: '14px', 
                          backgroundColor: '#1A1A1A', 
                          border: '1px solid rgba(255,255,255,0.05)', 
                          color: '#FFF', 
                          outline: 'none',
                          fontSize: '0.95rem'
                        }} 
                      />
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', color: 'rgba(197, 160, 89, 0.8)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '1rem', fontWeight: 600 }}>Time</label>
                    <div style={{ position: 'relative' }}>
                      <Clock size={18} opacity={0.4} style={{ position: 'absolute', left: '1.2rem', top: '50%', transform: 'translateY(-50%)' }} />
                      <input 
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        style={{ 
                          width: '100%',
                          padding: '1.1rem 1.1rem 1.1rem 3.5rem', 
                          borderRadius: '14px', 
                          backgroundColor: '#1A1A1A', 
                          border: '1px solid rgba(255,255,255,0.05)', 
                          color: '#FFF', 
                          outline: 'none',
                          fontSize: '0.95rem'
                        }} 
                      />
                    </div>
                  </div>
                </div>

                <motion.button
                   whileTap={{ scale: 0.98 }}
                   onClick={handleWhatsAppRedirect}
                   disabled={isSubmitting}
                   style={{
                     marginTop: '0.5rem',
                     padding: '1.2rem',
                     borderRadius: '100px',
                     backgroundColor: 'transparent',
                     border: '1px solid #FFFFFF',
                     color: '#FFFFFF',
                     fontWeight: 800,
                     letterSpacing: '0.2em',
                     textTransform: 'uppercase',
                     cursor: 'pointer',
                     display: 'flex',
                     alignItems: 'center',
                     justifyContent: 'center',
                     gap: '1rem',
                     fontSize: '0.85rem'
                   }}
                >
                  {isSubmitting ? 'Opening WhatsApp...' : (
                    <>
                      <Send size={18} />
                      Send to WhatsApp
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
