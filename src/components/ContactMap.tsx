"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Map as MapIcon } from 'lucide-react';

export default function ContactMap() {
  const [isMobile, setIsMobile] = useState(false);
  const [isMiniMobile, setIsMiniMobile] = useState(false);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
      setIsMiniMobile(window.innerWidth < 480);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    
    // Intersection Observer for Lazy Loading Map
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' } // Load when map is within 200px of viewport
    );

    if (mapRef.current) {
      observer.observe(mapRef.current);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
    };
  }, []);

  return (
    <section id="contact" style={{
      padding: isMobile ? '4rem 1.2rem' : '10rem 2rem',
      backgroundColor: 'transparent',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      <div className="container" style={{ maxWidth: '1280px', width: '100%' }}>
        <motion.div
           initial={{ opacity: 0, y: 10 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
           style={{ textAlign: 'center', marginBottom: isMobile ? '2.5rem' : '6rem' }}
        >
          <p style={{ color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.4em', fontSize: '0.7rem', fontWeight: 600, marginBottom: '0.8rem', opacity: 0.6 }}>
            Visit Us
          </p>
          <h2 style={{
            color: '#FFFFFF',
            fontSize: isMobile ? '2.5rem' : 'clamp(2.5rem, 5vw, 4.5rem)',
            lineHeight: 1.1,
            marginBottom: '1rem',
            fontFamily: 'var(--font-heading)'
          }}>
            Find Your Way
          </h2>
        </motion.div>

        <div style={{
          display: 'grid',
          // Force side-by-side even on mobile unless it's extremely narrow
          gridTemplateColumns: isMiniMobile ? '1fr' : (isMobile ? '0.8fr 1fr' : '1.2fr 1fr'),
          backgroundColor: '#111111',
          borderRadius: isMobile ? '24px' : '48px',
          overflow: 'hidden',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          boxShadow: '0 40px 100px rgba(0,0,0,0.5)',
          minHeight: isMobile ? 'auto' : '600px'
        }}>
          {/* Map Embed - Slide in from left */}
          <motion.div 
            ref={mapRef}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            style={{ 
              height: isMiniMobile ? '250px' : 'auto', 
              width: '100%', 
              filter: 'grayscale(1) invert(0.9) contrast(1.2)',
              position: 'relative',
              backgroundColor: '#1a1a1a' // Placeholder color
            }}
          >
            {!shouldLoadMap ? (
              <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1rem',
                color: 'rgba(255,255,255,0.2)'
              }}>
                <MapIcon size={40} />
                <span style={{ fontSize: '0.8rem', letterSpacing: '0.1em' }}>INITIALIZING VISION...</span>
              </div>
            ) : (
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.5134606700!2d78.3169992!3d17.4778827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93c08cf5fa0d%3A0xdddd726e92b9e4d1!2sPratarasah!5e0!3m2!1sen!2sin!4v1712952000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            )}
          </motion.div>

          {/* Location Info - Slide in from right */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
            style={{ 
              padding: isMobile ? (isMiniMobile ? '2rem 1.5rem' : '1.5rem') : '5rem 4rem', 
              display: 'flex', 
              flexDirection: 'column', 
              justifyContent: 'center', 
              gap: isMobile ? '1.5rem' : '3rem' 
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: isMobile ? '0.8rem' : '1.5rem' }}>
                 <div style={{ width: isMobile ? '35px' : '50px', height: isMobile ? '35px' : '50px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <MapPin size={isMobile ? 18 : 24} color="#C5A059" />
                 </div>
                 <h3 style={{ color: '#FFFFFF', fontSize: isMobile ? '1.2rem' : '1.8rem', fontFamily: 'var(--font-heading)', margin: 0 }}>Location</h3>
              </div>
              <p style={{ 
                color: 'rgba(255, 255, 255, 0.6)', 
                fontSize: isMobile ? '0.85rem' : '1.2rem', 
                lineHeight: 1.6, 
                maxWidth: '100%',
                margin: 0
              }}>
                Pratarasah, Gulmohar Park Colony, Hyderabad, 500019
              </p>
            </div>

            <motion.a
               href="https://www.google.com/maps/place/Pratarasah/@17.4778827,78.3169992,17z/data=!3m1!4b1!4m6!3m5!1s0x3bcb93c08cf5fa0d:0xdddd726e92b9e4d1!8m2!3d17.4778827!4d78.3195741!16s%2Fg%2F11z0zjp4cd"
               target="_blank"
               whileHover={!isMobile ? { scale: 1.02, backgroundColor: '#FFFFFF', color: '#000' } : {}}
               whileTap={{ scale: 0.98 }}
               style={{
                 display: 'inline-flex',
                 alignItems: 'center',
                 justifyContent: 'center',
                 gap: '0.6rem',
                 padding: isMobile ? '0.8rem 1.2rem' : '1.3rem 3rem',
                 borderRadius: '100px',
                 backgroundColor: 'transparent',
                 border: '1px solid rgba(255, 255, 255, 0.2)',
                 color: '#FFFFFF',
                 textDecoration: 'none',
                 fontWeight: 800,
                 letterSpacing: '0.1em',
                 textTransform: 'uppercase',
                 transition: 'all 0.3s',
                 fontSize: isMobile ? '0.7rem' : '0.9rem'
               }}
            >
              <Navigation size={isMobile ? 14 : 20} />
              Directions
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
