"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { usePathname } from "next/navigation";

const letters = "PRATARASAH".split("");

// Professional easing for mechanical motion
const shutterEase = [0.77, 0, 0.175, 1] as const;

const containerVariants: Variants = {
  initial: { opacity: 1 },
  exit: (isFast: any) => ({
    opacity: 0,
    transition: { duration: 0.5, delay: isFast ? 0.5 : 1.4 },
  }),
};

const letterVariants: Variants = {
  initial: { y: 20, opacity: 0 },
  animate: ({ i, isFast }: any) => ({
    y: 0,
    opacity: 1,
    transition: {
      duration: isFast ? 0.3 : 0.8,
      delay: i * (isFast ? 0.04 : 0.1),
      ease: [0.215, 0.61, 0.355, 1] as const,
    },
  }),
};

const scanlineVariants: Variants = {
  initial: { scaleX: 0, opacity: 0 },
  animate: (isFast: any) => ({
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: isFast ? 0.3 : 0.6,
      delay: isFast ? 0.4 : 1.2,
      ease: "easeInOut",
    },
  }),
  exit: {
    opacity: 0,
    transition: { duration: 0.2 },
  },
};

const shutterVariants: Variants = {
  initial: { y: 0 },
  exit: ({ direction, isFast }: any) => ({
    y: direction === "up" ? "-100%" : "100%",
    transition: {
      duration: isFast ? 0.6 : 1.2,
      delay: isFast ? 0.5 : 1.4,
      ease: shutterEase,
    },
  }),
};

export default function PageLoader() {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(true);
  const [isFirstLoad, setIsFirstLoad] = useState(true);
  const [isFast, setIsFast] = useState(false);

  useEffect(() => {
    // Determine if this is a navigation click or initial load
    const isNavClick = !isFirstLoad;
    setIsFast(isNavClick);
    setIsLoading(true);

    const duration = isNavClick ? 1000 : 2600;
    const timer = setTimeout(() => {
      setIsLoading(false);
      setIsFirstLoad(false);
    }, duration);

    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          key="loader-container"
          custom={isFast}
          variants={containerVariants}
          initial="initial"
          exit="exit"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#000000",
            overflow: "hidden",
          }}
        >
          {/* Background Grain/Noise Texture */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0.03,
              zIndex: 1,
              pointerEvents: "none",
              background: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            }}
          />

          {/* Top Panel - Shutter */}
          <motion.div
            custom={{ direction: "up", isFast }}
            variants={shutterVariants}
            initial="initial"
            exit="exit"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "50.2%",
              backgroundColor: "#000000",
              zIndex: 2,
              borderBottom: "1px solid rgba(197, 160, 89, 0.15)",
            }}
          />

          {/* Bottom Panel - Shutter */}
          <motion.div
            custom={{ direction: "down", isFast }}
            variants={shutterVariants}
            initial="initial"
            exit="exit"
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "50.2%",
              backgroundColor: "#000000",
              zIndex: 2,
              borderTop: "1px solid rgba(197, 160, 89, 0.15)",
            }}
          />

          {/* Central Content */}
          <div style={{ position: "relative", zIndex: 3, textAlign: "center" }}>
            {/* Horizontal Scanline Reveal */}
            <motion.div
              custom={isFast}
              variants={scanlineVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              style={{
                position: "absolute",
                top: "50%",
                left: "-20vw",
                right: "-20vw",
                height: "1px",
                background: "linear-gradient(90deg, transparent, #C5A059, transparent)",
                boxShadow: "0 0 20px #C5A059",
                zIndex: 4,
              }}
            />

            <div style={{ display: "flex", gap: "0.15em", position: "relative" }}>
              {letters.map((letter, i) => (
                <motion.span
                  key={i}
                  custom={{ i, isFast }}
                  variants={letterVariants}
                  initial="initial"
                  animate="animate"
                  style={{
                    color: "#C5A059",
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(1.8rem, 6vw, 4rem)",
                    fontWeight: 700,
                    letterSpacing: "0.25em",
                    display: "inline-block",
                    textShadow: "0 0 15px rgba(197, 160, 89, 0.2)",
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: isFast ? 0.6 : 1.8, duration: 1 }}
              style={{
                marginTop: "1.5rem",
                color: "#FFFFFF",
                fontSize: "0.7rem",
                letterSpacing: "0.6em",
                textTransform: "uppercase",
                fontWeight: 600,
              }}
            >
              A festival of flavourS
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
