"use client";

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

const menuItems = [
  { 
    name: 'Nawabi Biryani', 
    desc: 'Slow-cooked masterpiece with saffron and twenty-one secret spices.', 
    price: '₹450',
    img: '/images/hero_biryani.png'
  },
  { 
    name: 'Sunehri Paneer', 
    desc: 'Golden cubes of paneer in a rich, cashew-tomato reduction.', 
    price: '₹320',
    img: '/images/paneer.png'
  },
  { 
    name: 'Dakshini Fish Curry', 
    desc: 'Coastal spices blended with fresh coconut milk and tamarind.', 
    price: '₹480',
    img: '/images/fish.png'
  }
];

export default function MenuHighlights() {
  const ref = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const yParallax = useTransform(scrollYProgress, [0, 1], [isMobile ? 0 : 100, isMobile ? 0 : -100]);

  return (
    <section ref={ref} style={{
      padding: isMobile ? '4rem 1.5rem' : '10rem 2rem',
      backgroundColor: 'transparent',
      position: 'relative',
      overflow: 'hidden',
      borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
    }}>
      <div className="container" style={{
        maxWidth: '1280px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
        gap: isMobile ? '3rem' : '6rem',
        alignItems: 'center'
      }}>
        {/* Left Side: Text */}
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as const }}
           style={{ maxWidth: '500px' }}
        >
          <p style={{ color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.4em', fontSize: '0.8rem', fontWeight: 600, marginBottom: '1.5rem', opacity: 0.6 }}>
            Signature Creations
          </p>
          <h2 style={{
            color: '#FFFFFF',
            fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
            lineHeight: 1,
            marginBottom: '1.5rem',
            fontFamily: 'var(--font-heading)'
          }}>
            Showcase Menu
          </h2>
          <p style={{
            color: 'rgba(255, 255, 255, 0.6)',
            fontSize: isMobile ? '1rem' : '1.1rem',
            marginBottom: isMobile ? '2rem' : '3.5rem',
            lineHeight: 1.8
          }}>
            Explore our curated selection of timeless classics, reinvented for the modern palate while respecting ancient traditions.
          </p>
          <Link href="/menu" style={{ textDecoration: 'none' }}>
            <motion.button
              whileHover={!isMobile ? { scale: 1.05, backgroundColor: '#FFFFFF', color: '#000' } : {}}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: isMobile ? '1.1rem 2.2rem' : '1.3rem 3rem',
                fontSize: '0.9rem',
                fontWeight: 700,
                color: '#FFFFFF',
                backgroundColor: 'transparent',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '100px',
                cursor: 'pointer',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                transition: 'all 0.3s ease'
              }}
            >
              View Full Menu
            </motion.button>
          </Link>
        </motion.div>

        {/* Right Side: List with Images */}
        <motion.div 
          className="will-change-transform"
          style={{ y: yParallax, display: 'flex', flexDirection: 'column', gap: isMobile ? '1.2rem' : '2.5rem' }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15 }
            }
          }}
        >
          {menuItems.map((item, idx) => {
            const x = useMotionValue(0);
            const y = useMotionValue(0);
            const mouseXSpring = useSpring(x);
            const mouseYSpring = useSpring(y);
            
            const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
            const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

            const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
              if (isMobile) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const width = rect.width;
              const height = rect.height;
              const mouseX = e.clientX - rect.left;
              const mouseY = e.clientY - rect.top;
              const xPct = (mouseX / width) - 0.5;
              const yPct = (mouseY / height) - 0.5;
              x.set(xPct);
              y.set(yPct);
            };

            const handleMouseLeave = () => {
              x.set(0);
              y.set(0);
            };

            return (
              <motion.div 
                key={idx}
                variants={{
                  hidden: { opacity: 0, x: 50 },
                  visible: { opacity: 1, x: 0 }
                }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                  perspective: '1000px',
                  backgroundColor: '#111111',
                  borderRadius: isMobile ? '24px' : '32px',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  display: 'flex',
                  gap: isMobile ? '1.2rem' : '2.5rem',
                  padding: isMobile ? '1rem' : '1.8rem',
                  alignItems: 'center',
                  boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
                  cursor: 'pointer',
                  rotateX: isMobile ? 0 : rotateX,
                  rotateY: isMobile ? 0 : rotateY,
                  transformStyle: 'preserve-3d'
                }}
              >
                <div style={{ 
                  position: 'relative', 
                  width: isMobile ? '90px' : '130px', 
                  height: isMobile ? '90px' : '130px', 
                  flexShrink: 0, 
                  borderRadius: '20px', 
                  overflow: 'hidden',
                  transform: 'translateZ(50px)' 
                }}>
                  <Image src={item.img} alt={item.name} fill style={{ objectFit: 'cover' }} />
                </div>
                <div style={{ flex: 1, transform: 'translateZ(30px)' }}>
                  <h3 style={{ fontSize: isMobile ? '1.3rem' : '1.6rem', color: '#FFFFFF', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>{item.name}</h3>
                  <p style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: isMobile ? '0.8rem' : '0.95rem', lineHeight: 1.5 }}>
                    {isMobile ? item.desc.substring(0, 50) + '...' : item.desc}
                  </p>
                  <div style={{ color: 'var(--color-primary)', fontSize: isMobile ? '1rem' : '1.2rem', fontWeight: 800, marginTop: '0.75rem' }}>
                    {item.price}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
