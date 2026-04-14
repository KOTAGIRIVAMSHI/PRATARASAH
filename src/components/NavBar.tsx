"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu as MenuIcon, X } from 'lucide-react';

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    
    handleScroll();
    handleResize();
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Close menu when navigating
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Menu', href: '/menu' },
    { label: 'About Owner', href: '/owner' },
  ];

  return (
    <>
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, type: 'spring' }}
        style={{
          position: 'fixed',
          top: isMobile ? '1rem' : '1.5rem',
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '0 1rem'
        }}
      >
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: isMobile ? 'space-between' : 'flex-start',
          width: isMobile ? '100%' : 'auto',
          maxWidth: isMobile ? '600px' : 'none',
          gap: isMobile ? '0' : '2rem',
          padding: isMobile ? '0.6rem 1.2rem' : '0.8rem 1.5rem',
          backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.92)' : 'rgba(255, 255, 255, 0.7)',
          backdropFilter: 'blur(15px)',
          WebkitBackdropFilter: 'blur(15px)',
          border: '1px solid rgba(0, 0, 0, 0.08)',
          borderRadius: '50px',
          boxShadow: scrolled ? '0 10px 40px rgba(0,0,0,0.1)' : 'none',
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Image 
                src="/pratarasah-logo.png" 
                alt="Pratarasah Logo" 
                width={isMobile ? 32 : 40} 
                height={isMobile ? 32 : 40} 
                style={{ objectFit: 'contain', borderRadius: '50%' }}
              />
              <span style={{ 
                fontWeight: 800, 
                fontFamily: 'var(--font-heading)', 
                color: '#000000', 
                fontSize: isMobile ? '0.9rem' : '1.05rem',
                letterSpacing: '0.12em'
              }}>
                PRATARASAH
              </span>
            </Link>
            
            {!isMobile && (
              <div style={{ marginLeft: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderLeft: '1px solid rgba(0,0,0,0.1)', paddingLeft: '1.5rem' }}>
                {(() => {
                  const now = new Date();
                  const istTime = new Date(now.getTime() + (330 * 60 * 1000));
                  const hours = istTime.getUTCHours() + istTime.getUTCMinutes()/60;
                  const isOpen = hours >= 12 && hours < 23.5;
                  return (
                    <>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: isOpen ? '#4CAF50' : '#FF5722' }} />
                      <span style={{ fontSize: '0.6rem', fontWeight: 900, color: '#000', opacity: 0.6, letterSpacing: '0.05em' }}>{isOpen ? 'OPEN' : 'CLOSED'}</span>
                    </>
                  );
                })()}
              </div>
            )}
          </div>
          
          {isMobile ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMenuOpen(true)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#000',
                  cursor: 'pointer',
                  padding: '0.4rem'
                }}
              >
                <MenuIcon size={24} />
              </motion.button>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.85rem', fontWeight: 700 }}>
                {navLinks.map(link => (
                  <Link 
                    key={link.href} 
                    href={link.href} 
                    style={{ 
                      color: pathname === link.href ? 'var(--color-primary)' : '#000000', 
                      transition: 'all 0.3s',
                      textDecoration: pathname === link.href ? 'underline' : 'none',
                      textUnderlineOffset: '6px',
                      textDecorationThickness: '2px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <Link href="/#booking">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    marginLeft: '1rem',
                    padding: '0.55rem 1.4rem',
                    backgroundColor: '#000000',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '50px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    fontSize: '0.8rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}
                >
                  Book
                </motion.button>
              </Link>
            </>
          )}
        </nav>
      </motion.div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: '#FFFFFF',
              zIndex: 2000,
              display: 'flex',
              flexDirection: 'column',
              padding: '2rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMenuOpen(false)}
                style={{
                  background: 'rgba(0,0,0,0.05)',
                  border: 'none',
                  color: '#000',
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={24} />
              </motion.button>
            </div>

            <div style={{ 
              flex: 1, 
              display: 'flex', 
              flexDirection: 'column', 
              justifyContent: 'center', 
              gap: '2.5rem',
              paddingLeft: '1rem'
            }}>
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.1 + 0.2 }}
                >
                  <Link 
                    href={link.href}
                    style={{
                      fontSize: '3rem',
                      fontFamily: 'var(--font-heading)',
                      color: pathname === link.href ? 'var(--color-primary)' : '#000',
                      textDecoration: 'none',
                      lineHeight: 1
                    }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <Link href="/#booking" onClick={() => setIsMenuOpen(false)}>
                  <button
                    style={{
                      backgroundColor: '#000',
                      color: '#fff',
                      border: 'none',
                      padding: '1.2rem 2.5rem',
                      borderRadius: '100px',
                      fontSize: '1rem',
                      fontWeight: 900,
                      textTransform: 'uppercase',
                      letterSpacing: '0.1rem',
                      marginTop: '1rem',
                      width: '100%'
                    }}
                  >
                    Book Table
                  </button>
                </Link>
              </motion.div>
            </div>

            <div style={{ borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '2rem', marginTop: 'auto' }}>
              <p style={{ color: 'rgba(0,0,0,0.3)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 800 }}>
                Pratarasah &bull; Hyderabad
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
