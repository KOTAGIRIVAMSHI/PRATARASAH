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
  <motion.div 
    className="heritage-card" 
    whileHover={{ 
      rotateX: isMobile ? 0 : 5, 
      rotateY: isMobile ? 0 : 5,
      perspective: 1000
    }}
    style={{
      minWidth: isMobile ? '300px' : '400px',
      maxWidth: isMobile ? '350px' : '450px',
      padding: isMobile ? '2rem' : '2.5rem',
      borderRadius: '32px',
      marginRight: isMobile ? '1.5rem' : '2.5rem',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      whiteSpace: 'normal',
      minHeight: isMobile ? '240px' : '320px',
    }}
  >
    <div style={{ position: 'absolute', top: '1.5rem', right: '2rem', fontSize: '4rem', color: '#C5A059', lineHeight: 1, opacity: 0.1, fontFamily: 'serif' }}>
      ”
    </div>
    
    <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '1.5rem' }}>
       {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={isMobile ? 12 : 14} fill="#C5A059" color="#C5A059" />)}
    </div>

    <p style={{ 
      color: 'rgba(255, 255, 255, 0.85)', 
      fontSize: isMobile ? '0.9rem' : '1.05rem', 
      lineHeight: '1.6',
      fontWeight: 400,
      marginBottom: '2.5rem', 
      flex: 1,
      overflowWrap: 'break-word'
    }}>
      {text}
    </p>

    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1.5rem' }}>
      <div className="avatar-gold" style={{ 
        width: isMobile ? '36px' : '44px', 
        height: isMobile ? '36px' : '44px', 
        borderRadius: '50%',
        fontSize: isMobile ? '0.8rem' : '0.9rem',
        flexShrink: 0
      }}>
        {author.charAt(0)}
      </div>
      <div>
        <h4 style={{ 
          color: '#FFFFFF', 
          fontSize: isMobile ? '0.85rem' : '0.95rem', 
          fontFamily: 'var(--font-heading)',
          fontWeight: 700,
          margin: 0,
          letterSpacing: '0.05em'
        }}>
          {author}
        </h4>
        <p style={{ color: '#C5A059', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0.2rem 0 0 0', fontWeight: 600 }}>
          Verified Guest
        </p>
      </div>
    </div>
  </motion.div>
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
          lineHeight: 1.1,
          textShadow: '0 0 30px rgba(197, 160, 89, 0.2)' 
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
        <div style={{ overflow: 'hidden', width: '100%' }}>
          <div className="animate-marquee">
            {[...row1, ...row1, ...row1, ...row1].map((review, idx) => (
              <ReviewCard key={idx} text={review.text} author={review.author} isMobile={isMobile} />
            ))}
          </div>
        </div>

        <div style={{ overflow: 'hidden', width: '100%' }}>
          <div className="animate-marquee-reverse">
            {[...row2, ...row2, ...row2, ...row2].map((review, idx) => (
              <ReviewCard key={idx} text={review.text} author={review.author} isMobile={isMobile} />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Review Us Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        style={{ 
          marginTop: isMobile ? '4rem' : '6rem', 
          textAlign: 'center' 
        }}
      >
        <a 
          href="https://search.google.com/local/writereview?placeid=ChIJDfr1jMCTyzsR0eS5km5y3d0"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-review-us"
        >
          <Star size={18} fill="currentColor" />
          Review Us on Google
        </a>
      </motion.div>
    </section>
  );
}
