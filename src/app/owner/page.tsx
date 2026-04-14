"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Phone, Mail, Quote, Image as ImageIcon, Star } from 'lucide-react';
import Image from 'next/image';

const FadeInText = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const TimelineMarker = ({ delay = 0 }: { delay?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-5%" }); // Reduced margin for better trigger
  
  return (
    <motion.div
      ref={ref}
      initial={{ scale: 0, opacity: 0 }}
      animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 15, delay }}
      style={{
        position: 'absolute',
        left: 'calc(2rem - 10px)', // Adjust based on timeline position
        zIndex: 10,
        backgroundColor: '#000',
        padding: '0.2rem',
        borderRadius: '50%',
        border: '1px solid rgba(255,255,255,0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <Star size={12} color="#fff" fill="#fff" />
    </motion.div>
  );
};

export default function OwnerPage() {
  const [mounted, setMounted] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setMounted(true);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const timelineHeight = useTransform(scrollYProgress, [0, 0.9], ["0%", "100%"]);

  return (
    <main 
      ref={containerRef}
      style={{ 
        minHeight: '100vh', 
        backgroundColor: '#000', 
        color: '#fff', 
        overflow: 'hidden',
        position: 'relative'
      }}
    >
      {/* Cinematic Background Decor */}
      <motion.div 
        style={{ 
          position: 'fixed', 
          inset: 0, 
          zIndex: 0, 
          opacity: 0.25,
          y: backgroundY,
          pointerEvents: 'none'
        }}
      >
        <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '70vw', height: '70vw', background: 'radial-gradient(circle, rgba(255, 255, 255, 0.12) 0%, transparent 70%)', filter: 'blur(150px)' }} />
        <div style={{ position: 'absolute', top: '20%', right: '-5%', width: '50vw', height: '50vw', background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)', filter: 'blur(130px)' }} />
        <div style={{ position: 'absolute', bottom: '-10%', left: '10%', width: '60vw', height: '60vw', background: 'radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, transparent 70%)', filter: 'blur(140px)' }} />
      </motion.div>

      {/* Global Background Blur Overlay */}
      <div style={{ 
        position: 'fixed', 
        inset: 0, 
        zIndex: 1, 
        backdropFilter: 'blur(40px)', 
        WebkitBackdropFilter: 'blur(40px)',
        opacity: 0.4,
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ 
        position: 'relative', 
        zIndex: 2, 
        maxWidth: '1200px', 
        margin: '0 auto',
        padding: isMobile ? '8rem 1.5rem 5rem 1.5rem' : '15rem 4rem 10rem 4rem' 
      }}>
        
        {/* Vertical Timeline Axis */}
        <div style={{ 
          position: 'absolute', 
          top: isMobile ? '12rem' : '25rem', 
          bottom: '25rem', 
          left: isMobile ? '0.8rem' : '2rem', 
          width: '1px', 
          backgroundColor: 'rgba(255,255,255,0.1)',
          zIndex: 5
        }}>
          <motion.div 
            style={{ 
              height: timelineHeight, 
              width: '100%', 
              backgroundColor: '#fff', 
              originY: 0,
              boxShadow: '0 0 15px rgba(255,255,255,0.3)'
            }} 
          />
        </div>

        {/* HERO SECTION */}
        <section style={{ marginBottom: isMobile ? '8rem' : '15rem', paddingLeft: isMobile ? '1.5rem' : '4rem' }}>
          <FadeInText>
            <p style={{ color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: isMobile ? '0.4em' : '0.8em', fontSize: '0.7rem', fontWeight: 800, marginBottom: '2rem' }}>
              The Legacy & The Evolution
            </p>
          </FadeInText>
          <FadeInText delay={0.2}>
            <h1 style={{ fontSize: 'clamp(2.5rem, 10vw, 8rem)', fontFamily: 'var(--font-heading)', lineHeight: 0.95, letterSpacing: '-0.04em', fontWeight: 600 }}>
              Our Story — <br/> 
              <span style={{ color: 'rgba(255,255,255,0.3)' }}>From Roots to</span><br/>
              Pratarasah
            </h1>
          </FadeInText>
          <FadeInText delay={0.4} className="mt-12">
            <div style={{ width: '100px', height: '1px', backgroundColor: 'var(--color-primary)', opacity: 0.5, marginTop: '3rem' }} />
          </FadeInText>
        </section>

        {/* 1997 SECTION */}
        <section style={{ 
          marginBottom: isMobile ? '8rem' : '15rem', 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: isMobile ? '3rem' : '6rem', 
          alignItems: 'center', 
          paddingLeft: isMobile ? '1.5rem' : '4rem', 
          position: 'relative' 
        }}>
          <div style={{ 
            position: 'absolute', 
            left: isMobile ? 'calc(0.8rem - 6px)' : 'calc(2rem - 6px)',
            top: '0.8rem'
          }}>
             <TimelineMarker />
          </div>
          
          <div style={{ order: isMobile ? 2 : 1 }}>
            <FadeInText>
              <h2 style={{ fontSize: isMobile ? '2.5rem' : 'clamp(2rem, 5vw, 4rem)', fontFamily: 'var(--font-heading)', color: 'var(--color-primary)', marginBottom: '0.5rem' }}>1997</h2>
              <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>The Intention</p>
            </FadeInText>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '2rem' }}>
              <FadeInText delay={0.2}>
                <p style={{ fontSize: isMobile ? '1.2rem' : '1.5rem', lineHeight: 1.5, fontWeight: 300, color: 'rgba(255,255,255,0.9)' }}>
                  Every great journey begins with a simple intention — ours began in 1997.
                </p>
              </FadeInText>
              <FadeInText delay={0.3}>
                <p style={{ fontSize: isMobile ? '0.95rem' : '1.1rem', lineHeight: 1.8, color: 'rgba(255,255,255,0.6)' }}>
                  What started as a humble food venture, <span style={{ color: '#fff' }}>Sri Sai Tiffins at HCU</span>, was built by my father with one goal: to serve fresh, honest and satisfying food to every customer.
                </p>
              </FadeInText>
              <FadeInText delay={0.4}>
                <p style={{ fontSize: isMobile ? '0.95rem' : '1.1rem', lineHeight: 1.8, color: 'rgba(255,255,255,0.6)' }}>
                  It wasn’t just a business; it was a commitment to quality, consistency and care — values that became the foundation of our family.
                </p>
              </FadeInText>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ 
              position: 'relative', 
              aspectRatio: '0.85', 
              borderRadius: isMobile ? '24px' : '40px', 
              overflow: 'hidden', 
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
              order: isMobile ? 1 : 2
            }}
          >
            <Image 
              src="/images/hcu.png" 
              alt="Sri Sai Tiffins at HCU - 1997"
              fill
              style={{ objectFit: 'cover' }}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000';
              }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)' }} />
          </motion.div>
        </section>

        {/* THE INSPIRATION SECTION */}
        <section style={{ marginBottom: isMobile ? '8rem' : '15rem', position: 'relative', paddingLeft: isMobile ? '1.5rem' : '4rem' }}>
          <Quote 
            size={isMobile ? 60 : 120} 
            style={{ position: 'absolute', top: isMobile ? '-30px' : '-60px', left: isMobile ? '-10px' : '-20px', opacity: 0.05, color: 'var(--color-primary)' }} 
          />
          <div style={{ maxWidth: '800px' }}>
            <FadeInText>
              <h3 style={{ fontSize: 'clamp(1.3rem, 4vw, 2.5rem)', lineHeight: 1.5, fontWeight: 400, color: 'rgba(255,255,255,0.9)', fontStyle: 'italic' }}>
                "Growing up around this environment, I didn’t just see a restaurant — I saw passion, hard work and the joy of feeding people. That experience shaped my dream."
              </h3>
            </FadeInText>
          </div>
        </section>

        {/* 2026 SECTION */}
        <section style={{ marginBottom: isMobile ? '8rem' : '15rem', paddingLeft: isMobile ? '1.5rem' : '4rem', position: 'relative' }}>
        <div style={{ 
            position: 'absolute', 
            left: isMobile ? 'calc(0.8rem - 6px)' : 'calc(2rem - 6px)',
            top: '0.8rem'
          }}>
             <TimelineMarker delay={0.2} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: isMobile ? '3rem' : '6rem', alignItems: 'center' }}>
            <motion.div 
              initial={{ opacity: 0, x: isMobile ? 0 : -50, y: isMobile ? 30 : 0 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              style={{ 
                position: 'relative', 
                aspectRatio: '1.2', 
                borderRadius: isMobile ? '24px' : '40px', 
                overflow: 'hidden', 
                backgroundColor: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(197, 160, 89, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: '1rem'
              }}
            >
              <ImageIcon size={32} color="rgba(197, 160, 89, 0.3)" />
              <p style={{ color: 'rgba(197, 160, 89, 0.4)', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em' }}>2026 EVOLUTION</p>
              
              <Image 
                src="/images/pratarasah_evolution.png" 
                alt="Pratarasah Evolution - 2026"
                fill
                style={{ objectFit: 'cover', opacity: 0 }}
                onLoad={(e) => (e.target as HTMLImageElement).style.opacity = '1'}
              />
            </motion.div>

            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '2rem' }}>
                <FadeInText>
                  <h2 style={{ fontSize: isMobile ? '2.5rem' : 'clamp(2rem, 5vw, 4rem)', fontFamily: 'var(--font-heading)', color: 'var(--color-primary)', marginBottom: '0.5rem' }}>2026</h2>
                  <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>The Evolution</p>
                </FadeInText>
                <FadeInText delay={0.2}>
                  <p style={{ fontSize: isMobile ? '1.2rem' : '1.5rem', lineHeight: 1.5, fontWeight: 300, color: 'rgba(255,255,255,0.9)' }}>
                    In 2026, that dream took a new form — Pratarasah.
                  </p>
                </FadeInText>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <FadeInText delay={0.3}>
                  <p style={{ fontSize: isMobile ? '0.95rem' : '1.1rem', lineHeight: 1.8, color: 'rgba(255,255,255,0.6)' }}>
                    Pratarasah is not just an extension of our past, but an evolution of it. While we carry forward the legacy of taste and trust built by my father, we also bring in new ideas, modern techniques and a fresh approach to dining.
                  </p>
                </FadeInText>
                <FadeInText delay={0.4}>
                  <p style={{ fontSize: isMobile ? '0.95rem' : '1.1rem', lineHeight: 1.8, color: 'rgba(255,255,255,0.6)' }}>
                    From early morning breakfasts to late-night meals, every dish we serve is prepared with the same belief we started with.
                  </p>
                </FadeInText>
              </div>
            </div>
          </div>
        </section>

        {/* OWNER/FOUNDER SECTION */}
        <section style={{ marginBottom: isMobile ? '8rem' : '15rem', paddingLeft: isMobile ? '1.5rem' : '4rem', position: 'relative' }}>
        <div style={{ 
            position: 'absolute', 
            left: isMobile ? 'calc(0.8rem - 6px)' : 'calc(2rem - 6px)',
            top: '0.8rem'
          }}>
             <TimelineMarker delay={0.4} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: isMobile ? '3rem' : '6rem', alignItems: 'center' }}>
            <div style={{ order: isMobile ? 2 : 1 }}>
              <FadeInText>
                <p style={{ color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.3em', fontSize: '0.75rem', fontWeight: 700, marginBottom: '1rem' }}>The Insight</p>
                <h2 style={{ fontSize: isMobile ? '2.2rem' : 'clamp(2.5rem, 5vw, 4rem)', fontFamily: 'var(--font-heading)', color: '#fff', marginBottom: '1.5rem' }}>- to be added !</h2>
              </FadeInText>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', color: 'rgba(255,255,255,0.7)', fontSize: isMobile ? '1rem' : '1.1rem', lineHeight: 1.8 }}>
                <FadeInText delay={0.2}>
                  <p>
                    [A personal message from the owner about the inspiration and vision behind Pratarasah. This section will reflect the heart of the journey.]
                  </p>
                </FadeInText>
                <FadeInText delay={0.3}>
                  <p>
                    [Additional details about the owner's philosophy, commitment to quality or a personal note to the diners.]
                  </p>
                </FadeInText>
              </div>

              <div style={{ marginTop: '2.5rem' }}>
                 <FadeInText delay={0.4}>
                    <div style={{ fontStyle: 'italic', fontSize: '1.3rem', fontFamily: 'var(--font-heading)', color: 'var(--color-primary)' }}>
                      [Signature]
                    </div>
                 </FadeInText>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, x: isMobile ? 0 : 50, y: isMobile ? 30 : 0 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              style={{ 
                position: 'relative', 
                aspectRatio: '0.75', 
                borderRadius: isMobile ? '24px' : '40px', 
                overflow: 'hidden', 
                backgroundColor: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
                order: isMobile ? 1 : 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: '1rem'
              }}
            >
              <ImageIcon size={40} color="rgba(255, 255, 255, 0.1)" />
              <p style={{ color: 'rgba(255, 255, 255, 0.2)', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em' }}>OWNER IMAGE</p>

              <Image 
                src="/images/owner.png" 
                alt="Owner - Founder of Pratarasah"
                fill
                style={{ objectFit: 'cover', opacity: 0 }}
                onLoad={(e) => (e.target as HTMLImageElement).style.opacity = '1'}
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)' }} />
            </motion.div>
          </div>
        </section>

        {/* PHILOSOPHY SECTION */}
        <section style={{ padding: isMobile ? '4rem 0' : '8rem 0', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <FadeInText>
            <h2 style={{ fontSize: isMobile ? '2.5rem' : 'clamp(2.5rem, 8vw, 6rem)', fontFamily: 'var(--font-heading)', lineHeight: 1.1, marginBottom: isMobile ? '2.5rem' : '4rem' }}>
              Good food brings <br/> <span style={{ color: 'var(--color-primary)' }}>people together.</span>
            </h2>
          </FadeInText>
          
          <FadeInText delay={0.3}>
            <div style={{ 
              display: 'inline-flex', 
              flexDirection: 'column', 
              gap: isMobile ? '1.5rem' : '2rem', 
              padding: isMobile ? '2rem 1rem' : '3rem', 
              border: '1px solid rgba(197, 160, 89, 0.2)', 
              borderRadius: isMobile ? '24px' : '400px',
              backgroundColor: 'rgba(255,255,255,0.02)',
              backdropFilter: 'blur(20px)',
              width: isMobile ? '100%' : 'auto'
            }}>
               <p style={{ textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.7rem', fontWeight: 800, color: 'var(--color-primary)' }}>
                Connect with the founder
              </p>
              <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: isMobile ? '1.2rem' : '3rem', justifyContent: 'center', alignItems: 'center' }}>
                <a href="tel:+919177422402" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#fff', fontSize: isMobile ? '1rem' : '1.1rem', fontWeight: 500 }} suppressHydrationWarning>
                   <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'rgba(197,160,89,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Phone size={16} color="var(--color-primary)" />
                   </div>
                   +91 9177422402
                </a>
                <a href="mailto:founder@pratarasa.in" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#fff', fontSize: isMobile ? '1rem' : '1.1rem', fontWeight: 500 }} suppressHydrationWarning>
                   <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'rgba(197,160,89,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Mail size={16} color="var(--color-primary)" />
                   </div>
                   founder@pratarasa.in
                </a>
              </div>
            </div>
          </FadeInText>
        </section>

      </div>
    </main>
  );
}
