"use client";

import React from 'react';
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

// Split reviews into two tracks
const row1 = reviewsData.slice(0, 5);
const row2 = reviewsData.slice(5, 9);

const ReviewCard = ({ text, author }: { text: string, author: string }) => (
  <div style={{
    minWidth: '350px',
    maxWidth: '450px',
    padding: '2.5rem',
    backgroundColor: '#111111',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    marginRight: '2rem',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    whiteSpace: 'normal', /* Ensure text wraps */
    minHeight: '320px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
  }}>
    <div style={{ position: 'absolute', top: '-15px', left: '2rem', fontSize: '4rem', color: '#FFFFFF', lineHeight: 1, opacity: 0.1, fontFamily: 'var(--font-heading)' }}>
      "
    </div>
    <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '1.5rem', position: 'relative', zIndex: 1 }}>
       {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill="var(--color-primary)" color="var(--color-primary)" />)}
    </div>
    <p style={{ 
      color: '#FFFFFF', 
      fontSize: '1rem', 
      lineHeight: '1.6',
      fontStyle: 'italic', 
      marginBottom: '2rem', 
      position: 'relative', 
      zIndex: 1, 
      flex: 1,
      overflowWrap: 'break-word' /* Handle long words */
    }}>
      {text}
    </p>
    <h4 style={{ color: 'var(--color-primary)', fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 'auto' }}>
      — {author}
    </h4>
  </div>
);

export default function ReviewsSection() {
  return (
    <section style={{
      padding: '8rem 0',
      backgroundColor: '#000000',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem', padding: '0 2rem' }}>
        <h2 style={{ color: '#FFFFFF', fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>
          Real Guest Experiences
        </h2>
        <p style={{ color: 'var(--color-primary)', fontSize: '1.2rem', letterSpacing: '0.05em' }}>
          Pulled directly from our authentic Google Reviews
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        {/* Track 1 - Left to Right */}
        <div style={{ overflow: 'hidden', whiteSpace: 'nowrap', display: 'flex', padding: '1rem 0' }}>
          <motion.div
             animate={{ x: ["-50%", "0%"] }}
             transition={{ ease: "linear", duration: 60, repeat: Infinity }}
             style={{ display: 'flex', paddingLeft: '2rem' }}
          >
             {/* Duplicate for infinite loop */}
             {[...row1, ...row1, ...row1].map((review, idx) => (
                <ReviewCard key={idx} text={review.text} author={review.author} />
             ))}
          </motion.div>
        </div>

        {/* Track 2 - Left to Right (offset/different speed) */}
        <div style={{ overflow: 'hidden', whiteSpace: 'nowrap', display: 'flex', padding: '1rem 0' }}>
          <motion.div
             animate={{ x: ["-50%", "0%"] }}
             transition={{ ease: "linear", duration: 80, repeat: Infinity }}
             style={{ display: 'flex', paddingLeft: '2rem', marginLeft: '-150px' }}
          >
             {/* Duplicate for infinite loop */}
             {[...row2, ...row2, ...row2].map((review, idx) => (
                <ReviewCard key={idx} text={review.text} author={review.author} />
             ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
