"use client";

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';

// Unified Menu Data from menu.txt
const menuData = [
  // NON-VEG STARTERS
  { name: "Chicken Spring Roll", price: "159", cat: "Non-Veg Starters", isVeg: false },
  { name: "Chicken Drumstick", price: "219", cat: "Non-Veg Starters", isVeg: false },
  { name: "Chilli Chicken", price: "199", cat: "Non-Veg Starters", isVeg: false },
  { name: "Chicken 65", price: "199", cat: "Non-Veg Starters", isVeg: false },
  { name: "Chicken Manchurian", price: "199", cat: "Non-Veg Starters", isVeg: false },
  { name: "Pepper Chicken", price: "199", cat: "Non-Veg Starters", isVeg: false },
  { name: "Chicken Lollipop", price: "219", cat: "Non-Veg Starters", isVeg: false },
  { name: "Chicken Majestic", price: "219", cat: "Non-Veg Starters", isVeg: false },
  { name: "Andhra Chicken Dry", price: "199", cat: "Non-Veg Starters", isVeg: false },
  { name: "Kodi Vepudu", price: "199", cat: "Non-Veg Starters", isVeg: false },

  // TANDOOR
  { name: "Chicken Tikka", price: "219", cat: "Tandoor & Kabab", isVeg: false },
  { name: "Reshmi Kabab", price: "249", cat: "Tandoor & Kabab", isVeg: false },
  { name: "Tandoori Chicken Full", price: "399", cat: "Tandoor & Kabab", isVeg: false },
  { name: "Fish Tikka", price: "219", cat: "Tandoor & Kabab", isVeg: false },

  // BIRYANI
  { name: "Special Chicken Biryani", price: "169", cat: "Biryani", isVeg: false },
  { name: "Chicken Fry Piece Biryani", price: "179", cat: "Biryani", isVeg: false },
  { name: "Mutton Biryani", price: "259", cat: "Biryani", isVeg: false },
  { name: "Veg Biryani", price: "199", cat: "Biryani", isVeg: true },
  { name: "Paneer Biryani", price: "149", cat: "Biryani", isVeg: true },
  { name: "Pratarasah Spl. Family Pack", price: "849", cat: "Biryani", isVeg: false, isPopular: true },

  // VEG STARTERS
  { name: "Aloo 65", price: "129", cat: "Veg Starters", isVeg: true },
  { name: "Veg Spring Roll", price: "159", cat: "Veg Starters", isVeg: true },
  { name: "Gobi 65", price: "139", cat: "Veg Starters", isVeg: true },
  { name: "Paneer 65", price: "169", cat: "Veg Starters", isVeg: true },
  { name: "Crispy Corn", price: "149", cat: "Veg Starters", isVeg: true },

  // CHICKEN CURRIES
  { name: "Butter Chicken", price: "199", cat: "Mains", isVeg: false },
  { name: "Mughlai Chicken", price: "199", cat: "Mains", isVeg: false },
  { name: "Chicken Tikka Masala", price: "199", cat: "Mains", isVeg: false },

  // TIFFINS & DOSA
  { name: "Masala Dosa", price: "50", cat: "Tiffins & Dosa", isVeg: true },
  { name: "Plain Dosa", price: "40", cat: "Tiffins & Dosa", isVeg: true },
  { name: "Ghee Karam Dosa", price: "70", cat: "Tiffins & Dosa", isVeg: true },
  { name: "Poori", price: "50", cat: "Tiffins & Dosa", isVeg: true }
];

const categories = ["All", "Biryani", "Tandoor & Kabab", "Non-Veg Starters", "Veg Starters", "Mains", "Tiffins & Dosa"];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const filteredItems = useMemo(() => {
    return menuData.filter(item => {
      const matchesCategory = activeCategory === "All" || item.cat === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const groupedItems = useMemo(() => {
    const groups: { [key: string]: typeof menuData } = {};
    filteredItems.forEach(item => {
      if (!groups[item.cat]) groups[item.cat] = [];
      groups[item.cat].push(item);
    });
    return groups;
  }, [filteredItems]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }
    }
  };

  return (
    <main style={{ backgroundColor: 'transparent', minHeight: '100vh', color: '#fff' }}>
      {/* Header */}
      <div style={{ padding: isMobile ? '6rem 1.2rem 2rem' : '10rem 2rem 4rem', textAlign: 'center' }}>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 1.5 }}
          style={{ letterSpacing: '0.4em', fontSize: '0.65rem', textTransform: 'uppercase', marginBottom: '1rem' }}
        >
          Pratarasah Signature
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as const }}
          style={{ fontSize: 'clamp(2.5rem, 10vw, 5rem)', fontFamily: 'var(--font-heading)', margin: 0 }}
        >
          The Menu
        </motion.h1>
      </div>

      <div className="container" style={{ maxWidth: '900px', margin: '0 auto', padding: isMobile ? '0 1.2rem 6rem' : '0 2rem 10rem' }}>
        {/* Search & Tabs */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          style={{ marginBottom: isMobile ? '3rem' : '5rem' }}
        >
          <div style={{ position: 'relative', marginBottom: isMobile ? '2rem' : '3rem' }}>
            <Search style={{ position: 'absolute', left: '0', top: '50%', transform: 'translateY(-50%)', opacity: 0.3 }} size={16} />
            <input 
              type="text" 
              placeholder="SEARCH DISHES..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '1rem 0 1rem 2.2rem',
                backgroundColor: 'transparent',
                border: 'none',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                color: '#fff',
                fontSize: '0.85rem',
                letterSpacing: '0.1em',
                outline: 'none'
              }}
            />
          </div>

          <div style={{ 
            display: 'flex', 
            gap: isMobile ? '1.5rem' : '2.5rem', 
            overflowX: 'auto', 
            scrollbarWidth: 'none', 
            maskImage: 'linear-gradient(to right, black 85%, transparent)',
            borderBottom: '1px solid rgba(255,255,255,0.05)' 
          }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '1rem 0',
                  backgroundColor: 'transparent',
                  border: 'none',
                  borderBottom: `2px solid ${activeCategory === cat ? '#C5A059' : 'transparent'}`,
                  color: activeCategory === cat ? '#fff' : 'rgba(255,255,255,0.4)',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.3s'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Menu Listings */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory + searchQuery}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            {Object.entries(groupedItems).map(([catName, items]) => (
              <div key={catName} style={{ marginBottom: isMobile ? '4rem' : '6rem' }}>
                <motion.h2 
                  variants={itemVariants}
                  style={{ 
                    fontFamily: 'var(--font-heading)', 
                    fontSize: isMobile ? '1.2rem' : '1.5rem', 
                    color: '#C5A059', 
                    marginBottom: isMobile ? '2rem' : '2.5rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase'
                  }}
                >
                  {catName}
                </motion.h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '1.2rem' : '1.5rem' }}>
                  {items.map((item) => (
                    <motion.div 
                      key={item.name} 
                      variants={itemVariants}
                      style={{ display: 'flex', alignItems: 'baseline', gap: '0.6rem' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexShrink: 0 }}>
                        {item.isVeg ? (
                          <div style={{ width: '8px', height: '8px', border: '1px solid #4CAF50', padding: '1px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: '#4CAF50' }} />
                          </div>
                        ) : (
                          <div style={{ width: '8px', height: '8px', border: '1px solid #FF5722', padding: '1px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: '#FF5722' }} />
                          </div>
                        )}
                      </div>
                      <span style={{ 
                        fontSize: isMobile ? '0.95rem' : '1.05rem', 
                        fontWeight: 400, 
                        letterSpacing: '0.02em',
                        color: 'rgba(255,255,255,0.95)',
                        lineHeight: 1.4
                      }}>
                        {item.name}
                      </span>
                      
                      <div style={{ flex: 1, borderBottom: '1px dotted rgba(255,255,255,0.12)', marginBottom: '0.45em' }} />

                      <span style={{ 
                        fontSize: isMobile ? '0.9rem' : '1rem', 
                        fontWeight: 700, 
                        color: '#C5A059',
                        fontFamily: 'var(--font-heading)',
                        flexShrink: 0
                      }}>
                        ₹{item.price}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}

            {filteredItems.length === 0 && (
              <motion.div 
                variants={itemVariants}
                style={{ textAlign: 'center', padding: '5rem 0', opacity: 0.3 }}
              >
                <p>No culinary gems found.</p>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}
