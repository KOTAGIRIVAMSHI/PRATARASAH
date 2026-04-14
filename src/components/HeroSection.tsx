"use client";

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';

export default function HeroSection() {
  const sectionRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  const dishY = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const secondaryY = useTransform(scrollYProgress, [0, 1], [0, -250]);
  const bgSkew = useTransform(scrollYProgress, [0, 1], [0, 10]);

  return (
    <section 
      ref={sectionRef}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        padding: isMobile ? '8rem 1.5rem 4rem 1.5rem' : '0 2rem'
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
        transition={{ duration: 2 }}
      />

      <motion.div 
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '1280px',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          y: textY
        }}>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2,
                delayChildren: 0.5
              }
            }
          }}
          style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 0.8, y: 0 }
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{
              color: 'var(--color-primary)',
              letterSpacing: '0.4em',
              textTransform: 'uppercase',
              fontSize: isMobile ? '0.7rem' : 'max(0.75rem, 1.25vw)',
              marginBottom: '1rem',
              fontWeight: 800
            }}
          >
            A Festival of Flavors
          </motion.p>
          
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 }
            }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] as const }}
            style={{
              fontSize: 'clamp(3rem, 15vw, 9rem)',
              lineHeight: 0.9,
              margin: '0 0 2rem 0',
              color: '#FFFFFF',
              letterSpacing: '-0.04em',
              fontFamily: 'var(--font-heading)',
              fontWeight: 700
            }}
          >
            Pratarasah
          </motion.h1>
        </motion.div>

        {/* Hero 3D Bowl Integration */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
          
          {/* Secondary Dish: Left (Paneer) - Hidden on mobile */}
            <motion.div
              className="animate-float will-change-transform"
              style={{
                position: 'absolute',
                left: '-5vw',
                width: 'clamp(200px, 22vw, 300px)',
                aspectRatio: '1',
                zIndex: 1,
                filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.5))',
                y: secondaryY
              }}
            >
              <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                {/* Glow */}
                <div style={{
                  position: 'absolute',
                  width: '130%', height: '130%',
                  background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
                  borderRadius: '50%',
                  top: '-15%', left: '-15%',
                  zIndex: -1,
                  filter: 'blur(20px)'
                }} />
                
                <div
                  className="animate-spin-slow-reverse"
                  style={{ 
                    position: 'relative', 
                    width: '100%', height: '100%', 
                    borderRadius: '50%', 
                    overflow: 'hidden', 
                    backgroundColor: '#FFFFFF',
                    border: '4px solid rgba(255, 255, 255, 0.1)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.6), inset 0 0 30px rgba(0,0,0,0.1)'
                  }}
                >
                  <Image src="/images/paneer.png" alt="Sunehri Paneer" fill style={{ objectFit: 'cover' }} />
                </div>
              </div>
            </motion.div>

          {/* Main Biryani Bowl */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 2, delay: 0.4, type: 'spring', damping: 20 }}
            whileHover={{ scale: 1.05 }}
            style={{
              width: isMobile ? '85vw' : 'min(75vw, 480px)',
              position: 'relative',
              aspectRatio: '1',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 2,
              y: dishY
            }}
          >
            <div style={{
              position: 'absolute',
              width: '140%', height: '140%',
              background: 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%)',
              borderRadius: '50%',
              zIndex: -1,
              filter: 'blur(40px)'
            }} />
            
            <div
              className="will-change-transform"
              style={{
                width: '100%',
                height: '100%',
                position: 'relative',
                borderRadius: '50%',
                overflow: 'hidden',
                backgroundColor: '#FFFFFF',
                boxShadow: '0 40px 80px rgba(0,0,0,0.8), inset 0 0 60px rgba(0,0,0,0.2)',
                border: '6px solid rgba(255, 255, 255, 0.1)'
              }}
            >
              <div className="animate-spin-slow" style={{ width: '100%', height: '100%', position: 'relative' }}>
                <Image 
                  src="/images/hero_biryani.png" 
                  alt="Pratarasa Signature Nawabi Biryani"
                  fill
                  priority
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>

            <div 
              className="animate-spin-slow-reverse will-change-transform"
              style={{
                position: 'absolute',
                width: '110%', height: '110%',
                borderRadius: '50%',
                border: '1px dashed rgba(255, 255, 255, 0.15)',
                pointerEvents: 'none'
              }} 
            />
          </motion.div>

          {/* Secondary Dish: Right (Fish) - Hidden on mobile */}
            <motion.div
              className="animate-float-delayed will-change-transform"
              style={{
                position: 'absolute',
                right: '-8vw',
                top: '5%',
                width: 'clamp(240px, 25vw, 350px)',
                aspectRatio: '1',
                zIndex: 1,
                filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.5))',
                y: secondaryY
              }}
            >
              <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                {/* Glow */}
                <div style={{
                  position: 'absolute',
                  width: '130%', height: '130%',
                  background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
                  borderRadius: '50%',
                  top: '-15%', left: '-15%',
                  zIndex: -1,
                  filter: 'blur(20px)'
                }} />

                <div
                  className="animate-spin-slow"
                  style={{ 
                    position: 'relative', 
                    width: '100%', height: '100%', 
                    borderRadius: '50%', 
                    overflow: 'hidden', 
                    backgroundColor: '#FFFFFF',
                    border: '4px solid rgba(255, 255, 255, 0.1)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.6), inset 0 0 30px rgba(0,0,0,0.1)'
                  }}
                >
                  <Image src="/images/fish.png" alt="Dakshini Fish Curry" fill style={{ objectFit: 'cover' }} />
                </div>
              </div>
            </motion.div>

        </div>
      </motion.div>
    </section>
  );
}
