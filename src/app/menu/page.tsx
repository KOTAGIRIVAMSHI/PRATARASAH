"use client";

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';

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
  const [mounted, setMounted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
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

  const activeCatRef = useRef<HTMLButtonElement>(null);
  const [activeRect, setActiveRect] = useState({ left: 0, width: 0 });

  useEffect(() => {
    if (activeCatRef.current) {
      setActiveRect({
        left: activeCatRef.current.offsetLeft,
        width: activeCatRef.current.offsetWidth
      });
    }
  }, [activeCategory]);

  const scrollCategories = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 250;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <main style={{ backgroundColor: 'transparent', minHeight: '100vh', color: '#fff' }}>
      {/* Background Decor */}
      <div style={{ position: 'fixed', inset: 0, zIndex: -1, opacity: 0.15, pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: '10%', right: '-10%', width: '50vw', height: '50vw', background: 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%)', filter: 'blur(100px)' }} />
        <div style={{ position: 'absolute', bottom: '10%', left: '-10%', width: '60vw', height: '60vw', background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)', filter: 'blur(120px)' }} />
      </div>

      {/* Header */}
      <div style={{ padding: isMobile ? '8rem 1.2rem 4rem' : '12rem 2rem 6rem', textAlign: 'center', position: 'relative' }}>
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <p style={{ letterSpacing: '0.6em', fontSize: '0.6rem', textTransform: 'uppercase', marginBottom: '1.2rem', color: 'var(--color-primary)', fontWeight: 800 }}>
            Artisanal Selection
          </p>
          <h1 style={{ fontSize: 'clamp(3.5rem, 12vw, 7rem)', fontFamily: 'var(--font-heading)', margin: 0, lineHeight: 0.85, letterSpacing: '-0.04em' }}>
            The Menu
          </h1>
        </motion.div>
      </div>

      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: isMobile ? '0 1.2rem 8rem' : '0 2rem 12rem' }}>
        {/* Floating Search & Chips */}
        <div style={{ 
          position: 'sticky', 
          top: '70px', 
          zIndex: 40, 
          padding: '1.5rem 0', 
          marginTop: '-1rem'
        }}>
          {/* Centered Search Pill */}
          <div style={{ 
            maxWidth: '500px', 
            margin: '0 auto 1.5rem', 
            position: 'relative'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderRadius: '100px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              padding: '0 1.5rem',
              boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
              transition: 'transform 0.3s ease, border-color 0.3s ease',
            }}>
              <Search style={{ opacity: 0.5, color: 'var(--color-primary)' }} size={16} />
              <input 
                type="text" 
                placeholder="SEARCH DISHES..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '1rem 1rem',
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: '#fff',
                  fontSize: '0.8rem',
                  letterSpacing: '0.2em',
                  outline: 'none',
                  fontFamily: 'var(--font-heading)'
                }}
                suppressHydrationWarning
              />
            </div>
          </div>

          {/* Floating Category Chips - Scrollable Fix */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            {!isMobile && (
              <button 
                onClick={() => scrollCategories('left')}
                style={{ 
                  backgroundColor: 'rgba(255,255,255,0.1)', 
                  border: '1px solid rgba(255,255,255,0.1)', 
                  borderRadius: '50%', 
                  padding: '0.4rem', 
                  color: '#fff', 
                  cursor: 'pointer',
                  zIndex: 2,
                  backdropFilter: 'blur(10px)',
                  marginRight: '1rem'
                }}
              >
                <ChevronLeft size={20} />
              </button>
            )}

            <div 
              style={{ 
                width: '100%',
                overflowX: 'auto',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
                WebkitOverflowScrolling: 'touch',
                padding: '0 1rem 1rem',
                display: 'flex',
                justifyContent: isMobile ? 'flex-start' : 'center'
              }}
              ref={scrollRef}
            >
              <div
                className="filter-scroll-container"
                style={{ 
                  display: 'flex', 
                  gap: '0.8rem', 
                  justifyContent: 'flex-start',
                  minWidth: 'max-content',
                  padding: '0 1rem'
                }}
              >
                <style jsx global>{`
                  .filter-scroll-container::-webkit-scrollbar {
                    display: none;
                  }
                `}</style>
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    style={{
                      padding: '0.65rem 1.6rem',
                      backgroundColor: activeCategory === cat ? '#fff' : 'rgba(255,255,255,0.03)',
                      backdropFilter: 'blur(10px)',
                      borderRadius: '100px',
                      border: '1px solid',
                      borderColor: activeCategory === cat ? '#fff' : 'rgba(255,255,255,0.1)',
                      color: activeCategory === cat ? '#000' : 'rgba(255,255,255,0.6)',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                      boxShadow: activeCategory === cat ? '0 15px 30px rgba(255,255,255,0.15)' : 'none'
                    }}
                    suppressHydrationWarning
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {!isMobile && (
              <button 
                onClick={() => scrollCategories('right')}
                style={{ 
                  backgroundColor: 'rgba(255,255,255,0.1)', 
                  border: '1px solid rgba(255,255,255,0.1)', 
                  borderRadius: '50%', 
                  padding: '0.4rem', 
                  color: '#fff', 
                  cursor: 'pointer',
                  zIndex: 2,
                  backdropFilter: 'blur(10px)',
                  marginLeft: '1rem'
                }}
              >
                <ChevronRight size={20} />
              </button>
            )}
          </div>
        </div>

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
                <motion.div 
                  variants={itemVariants}
                  style={{ marginBottom: isMobile ? '3rem' : '4rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}
                >
                  <h2 style={{ 
                    fontFamily: 'var(--font-heading)', 
                    fontSize: isMobile ? '1.4rem' : '1.8rem', 
                    color: 'var(--color-primary)', 
                    margin: 0,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap'
                  }}>
                    {catName}
                  </h2>
                  <div style={{ height: '1px', flex: 1, background: 'linear-gradient(to right, rgba(197, 160, 89, 0.4), transparent)' }} />
                </motion.div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '1.5rem' : '2rem' }}>
                  {items.map((item) => (
                    <motion.div 
                      key={item.name} 
                      variants={itemVariants}
                      whileHover={{ x: 10 }}
                      style={{ 
                        display: 'flex', 
                        alignItems: 'baseline', 
                        gap: '1rem',
                        cursor: 'pointer'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexShrink: 0, opacity: 0.6 }}>
                        {item.isVeg ? (
                          <div style={{ width: '10px', height: '10px', border: '1px solid #4CAF50', padding: '1px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: '#4CAF50' }} />
                          </div>
                        ) : (
                          <div style={{ width: '10px', height: '10px', border: '1px solid #FF5722', padding: '1px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: '#FF5722' }} />
                          </div>
                        )}
                      </div>
                      
                      <div style={{ flex: 1, display: 'flex', alignItems: 'baseline', gap: '0.8rem' }}>
                        <span style={{ 
                          fontSize: isMobile ? '1.1rem' : '1.3rem', 
                          fontWeight: 500, 
                          fontFamily: 'var(--font-heading)',
                          letterSpacing: '0.02em',
                          color: 'rgba(255,255,255,0.95)',
                          lineHeight: 1.2,
                          transition: 'color 0.3s'
                        }}>
                          {item.name}
                        </span>
                        
                        <div style={{ flex: 1, borderBottom: '1px dotted rgba(255,255,255,0.1)', marginBottom: '0.45em' }} />

                        <span style={{ 
                          fontSize: isMobile ? '1rem' : '1.2rem', 
                          fontWeight: 800, 
                          color: 'var(--color-primary)',
                          fontFamily: 'var(--font-heading)',
                          flexShrink: 0,
                          textAlign: 'right',
                          minWidth: '60px'
                        }}>
                          ₹{item.price}
                        </span>
                      </div>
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
