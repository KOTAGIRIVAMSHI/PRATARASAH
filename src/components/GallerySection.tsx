"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1563379091339-0efb17a395da?auto=format&fit=crop&q=80&w=2070",
    title: "Signature Dum Biryani",
    desc: "A timeless masterpiece of flavor and tradition."
  },
  {
    src: "https://images.unsplash.com/photo-1601050690597-df056fb04791?auto=format&fit=crop&q=80&w=2070",
    title: "Golden Paneer Tikka",
    desc: "Redefining traditional hospitality."
  },
  {
    src: "https://images.unsplash.com/photo-1514327132754-abd0743e299e?auto=format&fit=crop&q=80&w=2070",
    title: "The Nawabi Kebab",
    desc: "Succulent cuts of artisan tradition."
  },
  {
    src: "https://images.unsplash.com/photo-1596797052846-3c29ffc128c1?auto=format&fit=crop&q=80&w=1974",
    title: "Coastal Prawns Curry",
    desc: "A vibrant tribute to the south."
  }
];

export default function GallerySection() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const GalleryCard = ({ img, idx }: { img: typeof galleryImages[0], idx: number }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 1.2, 
        delay: isMobile ? 0 : idx * 0.1, 
        ease: [0.16, 1, 0.3, 1] as const 
      }}
      whileHover={!isMobile ? { y: -20, scale: 1.02 } : {}}
      style={{
        position: 'relative',
        flex: isMobile ? '0 0 300px' : 'auto',
        height: isMobile ? '400px' : '550px',
        borderRadius: isMobile ? '32px' : '40px',
        overflow: 'hidden',
        backgroundColor: '#111',
        cursor: 'pointer',
        boxShadow: '0 40px 80px rgba(0,0,0,0.6)',
        marginRight: isMobile ? '1.5rem' : '0'
      }}
    >
      <Image 
        src={img.src} 
        alt={img.title} 
        fill 
        style={{ objectFit: 'cover', opacity: 0.6 }} 
        sizes="(max-width: 768px) 300px, 400px"
      />
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to top, rgba(0,0,0,0.95), transparent 60%)',
        padding: isMobile ? '2rem' : '3rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end'
      }}>
        <h3 style={{ 
          color: '#fff', 
          fontSize: isMobile ? '1.6rem' : '2rem', 
          fontFamily: 'var(--font-heading)', 
          marginBottom: '0.8rem',
          lineHeight: 1.1
        }}>
          {img.title}
        </h3>
        <p style={{ 
          color: 'rgba(255,255,255,0.6)', 
          fontSize: isMobile ? '0.85rem' : '1rem', 
          lineHeight: 1.6,
          margin: 0
        }}>
          {img.desc}
        </p>
      </div>
    </motion.div>
  );

  return (
    <section style={{ 
      padding: isMobile ? '4rem 0' : '10rem 2rem', 
      backgroundColor: 'transparent', 
      overflow: 'hidden' 
    }}>
      <div className="container" style={{ maxWidth: '1400px', margin: '0 auto', padding: isMobile ? '0 2rem' : '0' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as const }}
          style={{ textAlign: isMobile ? 'left' : 'center', marginBottom: isMobile ? '3rem' : '6rem' }}
        >
          <p style={{ color: '#C5A059', letterSpacing: '0.4em', textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: 800, marginBottom: '1.5rem' }}>
            Visual Heritage
          </p>
          <h2 style={{ 
            fontSize: 'clamp(3rem, 8vw, 5rem)', 
            fontFamily: 'var(--font-heading)', 
            color: '#fff',
            margin: 0,
            lineHeight: 1.1
          }}>
            From Our Kitchen
          </h2>
        </motion.div>
      </div>

      {/* Marquee for Mobile, Grid for Desktop */}
      {isMobile ? (
        <div style={{ overflow: 'hidden', whiteSpace: 'nowrap', width: '100%' }}>
          <motion.div
            animate={{ x: ["-100%", "0%"] }}
            transition={{ ease: "linear", duration: 30, repeat: Infinity }}
            style={{ display: 'flex' }}
          >
            {[...galleryImages, ...galleryImages, ...galleryImages].map((img, idx) => (
              <GalleryCard key={idx} img={img} idx={idx} />
            ))}
          </motion.div>
        </div>
      ) : (
        <div className="container" style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '2.5rem'
          }}>
            {galleryImages.map((img, idx) => (
              <GalleryCard key={idx} img={img} idx={idx} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
