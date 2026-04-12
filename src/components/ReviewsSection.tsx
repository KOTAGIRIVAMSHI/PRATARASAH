"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviewsData = [
  { text: "Loved it. The food was amazing. The ambiance is pleasant, and the place is very family friendly great for dining with family", author: "Attada Vikranth" },
  { text: "Service and ambiguity was so pleasant. Foods was also good. Must try restaurant.", author: "Mounusha Nambiar" },
  { text: "Food is very tasty service is good", author: "murari mayur" },
  { text: "Must visit", author: "ajay kumar" },
  { text: "Awesome", author: "Shaik Ayan" },
  { text: "Awesome", author: "Mujahid Mujju" },
  { text: "The place was incredible, and the atmosphere is perfect. Exceptional service and amazing flavors—easily my new favorite spot. Highly recommended!", author: "Shiva Prasad Kasala" },
  { text: "An ossum spot if ur looking for budget- frndly yet high quality Food..", author: "Meghana Masimukku" },
  { text: "Best food with very reasonable Prices Many food Options as well", author: "Suresh Nallapu" }
];

const row1 = reviewsData.slice(0, 5);
const row2 = reviewsData.slice(5, 9);

const ReviewCard = ({ text, author, isMobile }: { text: string, author: string, isMobile: boolean }) => (
  <div style={{
    minWidth: isMobile ? '300px' : '400px',
    maxWidth: isMobile ? '350px' : '450px',
    padding: isMobile ? '2rem' : '3rem',
    backgroundColor: '#111111',
    borderRadius: '32px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    marginRight: isMobile ? '1.5rem' : '2.5rem',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    whiteSpace: 'normal',
    minHeight: isMobile ? '220px' : '300px',
    boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
  }}>
    <div style={{ position: 'absolute', top: '-15px', left: '2rem', fontSize: isMobile ? '3rem' : '4.5rem', color: '#FFFFFF', lineHeight: 1, opacity: 0.1, fontFamily: 'var(--font-heading)' }}>
      "
    </div>
    <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '1.5rem', position: 'relative', zIndex: 1 }}>
       {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={isMobile ? 14 : 18} fill="var(--color-primary)" color="var(--color-primary)" />)}
    </div>
    <p style={{ 
      color: 'rgba(255, 255, 255, 0.7)', 
      fontSize: isMobile ? '0.9rem' : '1.05rem', 
      lineHeight: '1.7',
      fontStyle: 'italic', 
      marginBottom: '2rem', 
      position: 'relative', 
      zIndex: 1, 
      flex: 1,
      overflowWrap: 'break-word'
    }}>
      {text}
    </p>
    <h4 style={{ color: 'var(--color-primary)', fontSize: isMobile ? '0.75rem' : '0.9rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: 'auto', fontWeight: 800 }}>
      — {author}
    </h4>
  </div>
);

export default function ReviewsSection() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section style={{
      padding: isMobile ? '4rem 0' : '10rem 0',
      backgroundColor: 'transparent',
      position: 'relative',
      overflow: 'hidden',
      borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
    }}>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as const }}
        style={{ textAlign: 'center', marginBottom: isMobile ? '3rem' : '6rem', padding: '0 2rem' }}
      >
        <h2 style={{ 
          color: '#FFFFFF', 
          fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', 
          marginBottom: '0.5rem', 
          fontFamily: 'var(--font-heading)',
          lineHeight: 1.1 
        }}>
          Guest Experiences
        </h2>
        <p style={{ color: 'var(--color-primary)', fontSize: '1.2rem', letterSpacing: '0.05em', opacity: 0.8 }}>
          What our diners are saying about Pratarasah
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
        style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '2rem' : '4rem' }}
      >
        <div style={{ overflow: 'hidden', whiteSpace: 'nowrap', display: 'flex', padding: '1rem 0' }}>
          <motion.div
             animate={{ x: ["-50%", "0%"] }}
             transition={{ ease: "linear", duration: 60, repeat: Infinity }}
             style={{ display: 'flex', paddingLeft: '2.5rem' }}
          >
             {[...row1, ...row1, ...row1].map((review, idx) => (
                <ReviewCard key={idx} text={review.text} author={review.author} isMobile={isMobile} />
             ))}
          </motion.div>
        </div>

        <div style={{ overflow: 'hidden', whiteSpace: 'nowrap', display: 'flex', padding: '1rem 0' }}>
          <motion.div
             animate={{ x: ["-50%", "0%"] }}
             transition={{ ease: "linear", duration: 80, repeat: Infinity }}
             style={{ display: 'flex', paddingLeft: '2.5rem', marginLeft: '-150px' }}
          >
             {[...row2, ...row2, ...row2].map((review, idx) => (
                <ReviewCard key={idx} text={review.text} author={review.author} isMobile={isMobile} />
             ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
