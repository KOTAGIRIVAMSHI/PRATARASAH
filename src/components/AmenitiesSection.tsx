"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CarFront, ShoppingBag, Utensils, MapPin } from 'lucide-react';

const amenities = [
  { 
    icon: Utensils, 
    title: 'Dine-In Excellence', 
    desc: 'Immerse yourself in our majestic atmosphere with full-service fine dining and traditional hospitality.' 
  },
  { 
    icon: ShoppingBag, 
    title: 'Premium Takeaway', 
    desc: 'Enjoy the Pratarasah experience at home with our curated and efficient takeaway service.' 
  },
  { 
    icon: MapPin, 
    title: 'Hassle-Free Parking', 
    desc: 'Plenty of space for your convenience, including a free parking lot and free street parking.' 
  }
];

const containerVariant = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariant = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

export default function AmenitiesSection() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const AmenityCard = ({ amenity, idx }: { amenity: typeof amenities[0], idx: number }) => (
    <motion.div 
      key={idx}
      variants={!isMobile ? itemVariant : {}}
      initial={isMobile ? { opacity: 1 } : {}}
      whileHover={!isMobile ? { y: -15 } : {}}
      style={{
        flex: isMobile ? '0 0 280px' : 'none',
        padding: isMobile ? '2rem 1.5rem' : '4rem 2.5rem',
        backgroundColor: '#111111',
        borderRadius: isMobile ? '24px' : '32px',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: isMobile ? 'flex-start' : 'center',
        gap: '1.5rem',
        boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        marginRight: isMobile ? '1.5rem' : '0',
        whiteSpace: 'normal'
      }}
    >
      <div style={{
        width: isMobile ? '50px' : '100px',
        height: isMobile ? '50px' : '100px',
        borderRadius: isMobile ? '12px' : '30% 70% 70% 30% / 30% 30% 70% 70%',
        background: isMobile ? 'rgba(255,255,255,0.05)' : 'linear-gradient(135deg, #FFFFFF 0%, #BBBBBB 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: isMobile ? 'var(--color-primary)' : '#000000',
        boxShadow: !isMobile ? '0 20px 40px rgba(0,0,0,0.3)' : 'none'
      }}>
        <amenity.icon size={isMobile ? 24 : 42} strokeWidth={1} />
      </div>
      <h3 style={{ fontSize: isMobile ? '1.3rem' : '1.8rem', color: '#FFFFFF', fontFamily: 'var(--font-heading)', margin: 0 }}>{amenity.title}</h3>
      <p style={{ 
        color: 'rgba(255,255,255,0.5)', 
        lineHeight: 1.8, 
        fontSize: isMobile ? '0.85rem' : '1.1rem',
        margin: 0,
        textAlign: isMobile ? 'left' : 'center'
      }}>
        {amenity.desc}
      </p>
    </motion.div>
  );

  return (
    <section style={{
      padding: isMobile ? '4rem 0' : '10rem 2rem',
      backgroundColor: 'transparent',
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div className="container" style={{ 
        maxWidth: '1400px', 
        margin: '0 auto',
        textAlign: isMobile ? 'left' : 'center',
        padding: isMobile ? '0 2rem' : '0'
      }}>
        {/* Header Logic */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as const }}
          style={{ marginBottom: isMobile ? '3rem' : '6rem' }}
        >
          <p style={{ 
            color: 'var(--color-primary)', 
            textTransform: 'uppercase', 
            letterSpacing: '0.4em', 
            fontSize: isMobile ? '0.7rem' : '0.8rem', 
            marginBottom: isMobile ? '0.8rem' : '1.5rem', 
            fontWeight: isMobile ? 800 : 600 
          }}>
            {isMobile ? 'Amenities' : 'Curated Amenities'}
          </p>
          <h2 style={{
            color: '#FFFFFF',
            fontSize: isMobile ? '2.5rem' : 'clamp(3rem, 6vw, 5rem)',
            lineHeight: 1.1,
            fontFamily: 'var(--font-heading)',
            margin: 0
          }}>
            The Art of {isMobile && <br/>}<span style={{ color: 'var(--color-primary)' }}>Hospitality</span>
          </h2>
        </motion.div>
      </div>

      {/* Content: Marquee for Mobile, Grid for Desktop */}
      {isMobile ? (
        <div style={{ overflow: 'hidden', whiteSpace: 'nowrap', width: '100%' }}>
          <motion.div
            animate={{ x: ["0%", "-100%"] }}
            transition={{ ease: "linear", duration: 25, repeat: Infinity }}
            style={{ display: 'flex' }}
          >
            {[...amenities, ...amenities, ...amenities, ...amenities].map((amenity, idx) => (
              <AmenityCard key={idx} amenity={amenity} idx={idx} />
            ))}
          </motion.div>
        </div>
      ) : (
        <div className="container" style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <motion.div 
            variants={containerVariant}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '4rem'
            }}
          >
            {amenities.map((amenity, idx) => (
              <AmenityCard key={idx} amenity={amenity} idx={idx} />
            ))}
          </motion.div>
        </div>
      )}
    </section>
  );
}
