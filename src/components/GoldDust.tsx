"use client";

import React, { useMemo } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { usePathname } from 'next/navigation';

export default function GoldDust() {
  const [mounted, setMounted] = React.useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth mouse movement
  const springConfig = { damping: 25, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Parallax based on scroll
  const yScroll = useTransform(scrollY, [0, 1000], [0, -200]);

  React.useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - window.innerWidth / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Generate particles
  const particles = useMemo(() => {
    return [...Array(40)].map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.4 + 0.1,
      depth: Math.random() * 20 + 10 // For parallax
    }));
  }, []);

  if (!mounted || pathname === '/menu') return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: 5,
      overflow: 'hidden'
    }}>
      {particles.map((p) => (
        <Particle key={p.id} p={p} smoothX={smoothX} smoothY={smoothY} yScroll={yScroll} />
      ))}
    </div>
  );
}

function Particle({ p, smoothX, smoothY, yScroll }: { p: any, smoothX: any, smoothY: any, yScroll: any }) {
  const xParallax = useTransform(smoothX, (v: number) => (v / p.depth));
  const yParallax = useTransform(smoothY, (v: number) => (v / p.depth));

  return (
    <motion.div
      style={{
        position: 'absolute',
        left: `${p.x}%`,
        top: `${p.y}%`,
        width: p.size,
        height: p.size,
        borderRadius: '50%',
        backgroundColor: '#C5A059',
        opacity: p.opacity,
        boxShadow: '0 0 10px rgba(197, 160, 89, 0.4)',
        x: xParallax,
        y: yParallax,
        translateY: yScroll,
        willChange: 'transform'
      }}
      animate={{
        y: [0, -30, 0],
        x: [0, 20, 0],
        opacity: [p.opacity, p.opacity * 1.5, p.opacity],
      }}
      transition={{
        duration: p.duration,
        repeat: Infinity,
        delay: p.delay,
        ease: "easeInOut"
      }}
    />
  );
}
