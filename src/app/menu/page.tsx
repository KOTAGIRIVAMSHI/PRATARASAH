"use client";

import React from 'react';
import { motion } from 'framer-motion';

const fullMenu = [
  { category: "Starters", items: [
    { name: 'Paneer Tikka Sofiyana', desc: 'Fennel-scented paneer cooked in a tandoor.', price: '₹280' },
    { name: 'Guntur Chilli Chicken', desc: 'Andhra-style spicy chicken tossed with curry leaves.', price: '₹340' },
    { name: 'Mutton Galauti Kebab', desc: 'Melt-in-mouth lamb kebabs infused with rose petals.', price: '₹420' }
  ]},
  { category: "Main Course", items: [
    { name: 'Nawabi Biryani', desc: 'Slow-cooked masterpiece with saffron and twenty-one secret spices.', price: '₹450' },
    { name: 'Sunehri Paneer', desc: 'Golden cubes of paneer in a rich, cashew-tomato reduction.', price: '₹320' },
    { name: 'Dakshini Fish Curry', desc: 'Coastal spices blended with fresh coconut milk and tamarind.', price: '₹480' },
    { name: 'Dal Makhani', desc: 'Black lentils simmered overnight on the tandoor.', price: '₹260' }
  ]},
  { category: "Desserts", items: [
    { name: 'Khubani Ka Meetha', desc: 'Traditional apricot dessert served with fresh cream.', price: '₹180' },
    { name: 'Gulab Jamun Flambé', desc: 'Classic dessert served with a modern dark rum flambé.', price: '₹220' }
  ]}
];

export default function MenuPage() {
  return (
    <main style={{ minHeight: '100vh', padding: '8rem 2rem 4rem 2rem', backgroundColor: '#000000' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <h1 style={{ color: '#FFFFFF', fontSize: 'clamp(3rem, 6vw, 4.5rem)', marginBottom: '1rem' }}>Our Grand Menu</h1>
          <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
            A curated selection of timeless Indian classics spanning across varied regions, prepared with the finest ingredients and boundless passion.
          </p>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
          {fullMenu.map((section, sIdx) => (
            <motion.div 
              key={sIdx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8 }}
            >
              <h2 style={{ 
                fontSize: '2rem', 
                color: '#FFFFFF', 
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)', 
                paddingBottom: '0.5rem',
                marginBottom: '2rem',
                fontFamily: 'var(--font-heading)'
              }}>
                {section.category}
              </h2>

              <div style={{ display: 'grid', gap: '2rem' }}>
                {section.items.map((item, iIdx) => (
                  <div key={iIdx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ color: '#FFFFFF', fontSize: '1.3rem', marginBottom: '0.25rem' }}>{item.name}</h3>
                      <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.95rem' }}>{item.desc}</p>
                    </div>
                    <div style={{ color: '#FFFFFF', fontSize: '1.2rem', fontWeight: 600, marginTop: '0.25rem' }}>
                      {item.price}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
