"use client";

import React from 'react';
import HeroSection from '@/components/HeroSection';
import MenuHighlights from '@/components/MenuHighlights';
import AmenitiesSection from '@/components/AmenitiesSection';
import ReviewsSection from '@/components/ReviewsSection';
import BookingCTASection from '@/components/BookingCTASection';
import FooterSection from '@/components/FooterSection';

export default function Home() {
  return (
    <main style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
      <HeroSection />
      <MenuHighlights />
      <AmenitiesSection />
      <ReviewsSection />
      <BookingCTASection />
      <FooterSection />
    </main>
  );
}
