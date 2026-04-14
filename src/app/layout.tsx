import type { Metadata } from "next";
import { Cinzel, Outfit } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import PageLoader from "@/components/PageLoader";
import AmbientGlow from "@/components/AmbientGlow";
import FooterSection from "@/components/FooterSection";
import WhatsAppButton from "@/components/WhatsAppButton";
import GoldDust from "@/components/GoldDust";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "600", "700"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Pratarasah | Majestic Indian Dining & Traditional Flavors",
  description: "Experience the pinnacle of traditional Indian fine dining at Pratarasah, Hyderabad. Explore our curated Nawabi menu, signature biryanis, and coastal delicacies in an atmosphere of pure luxury.",
  metadataBase: new URL('https://pratarasa.in'),
  keywords: ["Indian Restaurant", "Fine Dining Hyderabad", "Traditional Indian Cuisine", "Nawabi Biryani", "Hyderabad Best Restaurant"],
  openGraph: {
    title: "Pratarasah | Majestic Indian Dining",
    description: "Immerse yourself in the rich traditions of Indian fine dining. Secure your spot and let us curate a memorable evening for you.",
    url: 'https://pratarasa.in',
    siteName: 'Pratarasah',
    images: [
      {
        url: '/images/hero_biryani.png',
        width: 1200,
        height: 630,
        alt: 'Pratarasah Fine Dining',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Pratarasah | Majestic Indian Dining",
    description: 'Experience the pinnacle of traditional Indian fine dining.',
    images: ['/images/hero_biryani.png'],
  },
  icons: {
    icon: '/pratarasah-logo.png',
    apple: '/pratarasah-logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Pratarasah",
    "image": "https://pratarasa.in/images/hero_biryani.png",
    "description": "Premium traditional Indian restaurant specializing in Nawabi cuisine and regional classics.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Gulmohar Park Colony, Lingampally",
      "addressLocality": "Hyderabad",
      "addressRegion": "Telangana",
      "postalCode": "500019",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 17.483,
      "longitude": 78.315
    },
    "url": "https://pratarasa.in",
    "telephone": "+919177422402",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "11:00",
        "closes": "23:00"
      }
    ],
    "menu": "https://pratarasa.in/menu",
    "servesCuisine": "Indian, Mughlai, Nawabi"
  };

  return (
    <html lang="en" className={`${cinzel.variable} ${outfit.variable}`} data-scroll-behavior="smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning style={{ 
        backgroundColor: 'var(--color-background)', 
        color: 'var(--color-text)',
        position: 'relative',
        margin: 0
      }}>
        <PageLoader />
        <AmbientGlow />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <GoldDust />
          <NavBar />
          {children}
          <FooterSection />
          <WhatsAppButton />
        </div>
      </body>
    </html>
  );
}
