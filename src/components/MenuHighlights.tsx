"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';

const menuItems = [
  { name: 'Nawabi Biryani', desc: 'Slow-cooked masterpiece with saffron and twenty-one secret spices.', price: '₹450' },
  { name: 'Sunehri Paneer', desc: 'Golden cubes of paneer in a rich, cashew-tomato reduction.', price: '₹320' },
  { name: 'Dakshini Fish Curry', desc: 'Coastal spices blended with fresh coconut milk and tamarind.', price: '₹480' }
];

export default function MenuHighlights() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={ref} style={{
      padding: '8rem 2rem',
      backgroundColor: '#000000',
      position: 'relative'
    }}>
      <div className="container" style={{
        maxWidth: '1280px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'minmax(300px, 1fr) 1.5fr',
        gap: '4rem',
        alignItems: 'center'
      }}>
        {/* Left Side: Text */}
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 1 }}
        >
          <h2 style={{
            color: 'var(--color-primary)',
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            lineHeight: 1.1,
            marginBottom: '1rem'
          }}>
            Showcase<br />Menu
          </h2>
          <p style={{
            color: 'var(--color-text-muted)',
            fontSize: '1.1rem',
            marginBottom: '2rem',
            maxWidth: '400px'
          }}>
            Explore our curated selection of timeless classics, reinvented for the modern palate while respecting ancient traditions.
          </p>
          <Link href="/menu" style={{ textDecoration: 'none' }}>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: 'var(--color-primary-dark)' }}
              whileTap={{ scale: 0.95 }}
              style={{
                marginTop: '1rem',
                padding: '1rem 2rem',
                fontSize: '0.95rem',
                fontWeight: 600,
                color: '#000000',
                backgroundColor: '#FFFFFF',
                border: 'none',
                borderRadius: '50px',
                cursor: 'pointer',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                boxShadow: '0 10px 20px rgba(255, 255, 255, 0.1)'
              }}
            >
              Click to know more menu
            </motion.button>
          </Link>
        </motion.div>

        {/* Right Side: Parallax List */}
        <motion.div style={{ y: y1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {menuItems.map((item, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: 1.02, x: 10 }}
              transition={{ type: 'spring', stiffness: 300 }}
              style={{
                backgroundColor: '#111111',
                padding: '2rem',
                borderRadius: '16px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                cursor: 'pointer'
              }}
            >
              <div>
                <h3 style={{ fontSize: '1.5rem', color: '#FFFFFF', marginBottom: '0.5rem' }}>{item.name}</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>{item.desc}</p>
              </div>
              <div style={{ color: 'var(--color-primary)', fontSize: '1.25rem', fontWeight: 600 }}>
                {item.price}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
