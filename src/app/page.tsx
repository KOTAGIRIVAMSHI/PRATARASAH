"use client";

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import HeroSection from '@/components/HeroSection';
import PartnerBanners from '@/components/PartnerBanners';

// Lazy load heavy components
const MenuHighlights = dynamic(() => import('@/components/MenuHighlights'), { ssr: true });
const AmenitiesSection = dynamic(() => import('@/components/AmenitiesSection'), { ssr: true });
const ReviewsSection = dynamic(() => import('@/components/ReviewsSection'), { ssr: true });
const ContactMap = dynamic(() => import('@/components/ContactMap'), { ssr: false });
const BookingCTASection = dynamic(() => import('@/components/BookingCTASection'), { ssr: true });
const GallerySection = dynamic(() => import('@/components/GallerySection'), { ssr: true });

export default function Home() {
  return (
    <main style={{ backgroundColor: 'transparent', minHeight: '100vh' }}>
      <HeroSection />
      <GallerySection />
      <MenuHighlights />
      <PartnerBanners />
      <AmenitiesSection />
      <ReviewsSection />
      <ContactMap />
      <BookingCTASection />
    </main>
  );
}
