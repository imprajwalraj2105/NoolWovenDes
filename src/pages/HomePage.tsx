import React from 'react';
import { SilkCurtainHero } from '../components/home/SilkCurtainHero';
import { FeaturedCollections } from '../components/home/FeaturedCollections';
import { WhyChooseNool } from '../components/home/WhyChooseNool';
import { TrendingSection } from '../components/home/TrendingSection';
import { HeritageCraftSection } from '../components/home/HeritageCraftSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { NewsletterSection } from '../components/home/NewsletterSection';

export const HomePage: React.FC = () => {
  return (
    <main className="min-h-screen bg-nool-cream">
      {/* Signature Animated Silk Saree Curtain Hero */}
      <SilkCurtainHero />

      {/* Featured Categories (Cotton Classics, Silk Elegance, Festival Finest, Everyday Stories) */}
      <FeaturedCollections />

      {/* Why Choose NOOL 4-Pillar Value Grid */}
      <WhyChooseNool />

      {/* New Arrivals & Trending Saree Showcase */}
      <TrendingSection />

      {/* The 6-Stage Loom Weaving Craft & Master Weaver Feature */}
      <HeritageCraftSection />

      {/* Customer Testimonials & Verified Stories Carousel */}
      <TestimonialsSection />

      {/* Newsletter Signup & Discount Reward */}
      <NewsletterSection />
    </main>
  );
};
