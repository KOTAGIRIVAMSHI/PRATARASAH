"use client";

import React, { useRef, useEffect, useState } from "react";
import {
  motion,
  useSpring,
  useTransform,
  useMotionValue,
  useAnimationFrame,
  useVelocity,
  useScroll,
} from "framer-motion";

// Custom wrap function to avoid extra dependencies
const wrap = (min: number, max: number, v: number) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

interface InteractiveMarqueeProps {
  children: React.ReactNode;
  baseVelocity?: number; // Speed in pixels per second
  className?: string;
}

export default function InteractiveMarquee({
  children,
  baseVelocity = 50,
  className = "",
}: InteractiveMarqueeProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false,
  });

  const [isInteracting, setIsInteracting] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentWidth, setContentWidth] = useState(0);

  // Measure content width on mount and resize
  useEffect(() => {
    const updateWidth = () => {
      if (contentRef.current) {
        setContentWidth(contentRef.current.offsetWidth);
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, [children]);

  // Pixel-based wrap logic
  const x = useTransform(baseX, (v) => {
    if (contentWidth === 0) return "0px";
    return `${wrap(-contentWidth, 0, v)}px`;
  });

  useAnimationFrame((t, delta) => {
    if (isInteracting || contentWidth === 0) return;

    // Movement in pixels based on delta time
    let moveBy = baseVelocity * (delta / 1000);

    // Subtle scroll-based speed increase
    if (velocityFactor.get() !== 0) {
      moveBy += moveBy * Math.abs(velocityFactor.get() * 0.1);
    }

    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div 
      className={`relative overflow-hidden w-full ${className}`}
      onPointerDown={() => setIsInteracting(true)}
      onPointerUp={() => setIsInteracting(false)}
      onPointerLeave={() => setIsInteracting(false)}
      style={{ touchAction: "none" }} // Prevents browser scroll interference during drag
    >
      <motion.div 
        className="flex flex-nowrap whitespace-nowrap w-max" 
        style={{ x, cursor: "grab" }}
        drag="x"
        onDragStart={() => setIsInteracting(true)}
        onDragEnd={() => setIsInteracting(false)}
        onDrag={(e, info) => {
          // Direct 1:1 mapping of drag distance to movement
          baseX.set(baseX.get() + info.delta.x);
        }}
        // Disable built-in drag-to-set animation so our x transform remains the source of truth
        dragMomentum={false}
      >
        <div ref={contentRef} className="flex flex-nowrap">
          {children}
        </div>
        {/* Clone for seamless looping */}
        <div className="flex flex-nowrap">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
