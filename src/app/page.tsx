"use client";

import React from 'react';
import HeroSection from '@/components/HeroSection';
import MenuHighlights from '@/components/MenuHighlights';
import AmenitiesSection from '@/components/AmenitiesSection';
import ReviewsSection from '@/components/ReviewsSection';
import ContactMap from '@/components/ContactMap';
import BookingCTASection from '@/components/BookingCTASection';
import FooterSection from '@/components/FooterSection';
import GallerySection from '@/components/GallerySection';

export default function Home() {
  return (
    <main style={{ backgroundColor: 'transparent', minHeight: '100vh' }}>
      <HeroSection />
      <GallerySection />
      <MenuHighlights />
      <AmenitiesSection />
      <ReviewsSection />
      <ContactMap />
      <BookingCTASection />
      <FooterSection />
    </main>
  );
}
