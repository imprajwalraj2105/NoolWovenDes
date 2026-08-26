import React from 'react';
import { Sparkles, ArrowRight, Compass, Feather } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const SilkCurtainHero: React.FC = () => {
  const { navigateTo } = useStore();

  return (
    <div className="relative min-h-[90vh] lg:min-h-[94vh] flex items-center overflow-hidden bg-nool-cream saree-weave-bg border-b border-nool-sand">
      {/* Background Decorative Traditional Motifs & Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-10 left-12 w-96 h-96 rounded-full bg-nool-gold-light/20 blur-3xl" />
        <div className="absolute bottom-10 right-20 w-[500px] h-[500px] rounded-full bg-nool-burgundy/5 blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-nool-sand/30 blur-2xl" />
      </div>

      {/* Subtle Loom Grid Lines watermark */}
      <div className="absolute inset-0 bg-subtle-grid pointer-events-none opacity-60" />

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left / Center Story Narrative */}
          <div className="lg:col-span-7 xl:col-span-6 space-y-6 lg:space-y-8 text-left">
            {/* Heritage Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-nool-sand/50 border border-nool-gold/40 text-xs sm:text-sm font-medium text-nool-burgundy tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-nool-gold-dark" />
              <span>Timeless Handloom Masterpieces</span>
              <span className="w-1.5 h-1.5 rounded-full bg-nool-burgundy" />
              <span className="text-nool-muted font-serif italic lowercase tracking-normal">est. 1974</span>
            </div>

            {/* Main Brand Headline */}
            <div className="space-y-3">
              <p className="text-sm sm:text-base font-serif italic text-nool-gold-dark tracking-wide">
                "Wear a story, cherish a legacy"
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif text-nool-charcoal font-normal tracking-tight leading-[1.08]">
                Handwoven Heritage <br />
                <span className="font-italic italic text-nool-burgundy">Meets Modern Grace</span>
              </h1>
            </div>

            {/* Brand Narrative Paragraph */}
            <p className="text-base sm:text-lg text-nool-charcoal/80 max-w-xl font-light leading-relaxed">
              Every saree in our collection is born on ancestral wooden pit looms across India’s legendary weaving clusters. Hand-spun silk, pure combed cotton, and pure silver-gilt zari—crafted over weeks of meticulous human devotion.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4 sm:gap-6">
              <button
                onClick={() => navigateTo('collections')}
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-nool-burgundy hover:bg-nool-burgundy-dark text-nool-cream text-sm font-medium tracking-wider uppercase rounded-lg shadow-nool-md hover:shadow-nool-lg transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <span>Explore Collections</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                <div className="absolute inset-0 rounded-lg border border-nool-gold/30 pointer-events-none" />
              </button>

              <button
                onClick={() => navigateTo('about')}
                className="inline-flex items-center gap-2 px-6 py-4 border border-nool-sand-dark/70 hover:border-nool-burgundy text-nool-charcoal hover:text-nool-burgundy text-sm font-medium tracking-wider uppercase rounded-lg bg-nool-cream/60 backdrop-blur-sm transition-all duration-200"
              >
                <Compass className="w-4 h-4 text-nool-gold-dark" />
                <span>Discover Our Story</span>
              </button>
            </div>

            {/* Trust Proof Pillars */}
            <div className="pt-6 border-t border-nool-sand flex flex-wrap items-center gap-6 sm:gap-8 text-xs text-nool-muted">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600" />
                <span className="font-medium text-nool-charcoal">100% Certified Silk Mark & Handloom</span>
              </div>
              <div className="flex items-center gap-2">
                <Feather className="w-4 h-4 text-nool-gold-dark" />
                <span>Ethically Sourced Natural Fibers</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-nool-burgundy font-serif font-semibold text-sm">₹0</span>
                <span>Insured Global & Pan-India Shipping</span>
              </div>
            </div>
          </div>

          {/* Right Saree Interactive Showcase Card */}
          <div className="lg:col-span-5 xl:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md lg:max-w-lg aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/80 bg-nool-sand/30 group">
              {/* Product Background Image */}
              <img
                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=90"
                alt="Suryakanti Kanchipuram Handwoven Silk Saree"
                className="w-full h-full object-cover object-center transform transition-transform duration-1000 group-hover:scale-105"
              />

              {/* Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-nool-charcoal/90 via-nool-charcoal/20 to-transparent" />

              {/* Traditional Gold Corner Accents */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-nool-gold/80" />
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-nool-gold/80" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-nool-gold/80" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-nool-gold/80" />

              {/* Saree Detail Card Overlay at Bottom */}
              <div className="absolute bottom-6 left-6 right-6 text-nool-cream space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest text-nool-gold-light font-medium bg-nool-burgundy/80 px-2.5 py-1 rounded">
                    Signature Heirloom Edition
                  </span>
                  <span className="text-xs font-serif italic text-nool-sand">Korvai Pit Loom</span>
                </div>
                <h3 className="text-xl font-serif text-white tracking-wide">
                  Suryakanti Crimson Kanchipuram Silk
                </h3>
                <p className="text-xs text-nool-sand/90 line-clamp-1 font-light">
                  Hand-interlocked pure gold zari temple border • 22 days to weave
                </p>
                <div className="pt-2 flex items-center justify-between">
                  <span className="text-lg font-serif text-nool-gold-light font-semibold">₹18,450</span>
                  <button
                    onClick={() => navigateTo('product', 'suryakanti-crimson-kanchipuram-silk')}
                    className="text-xs font-medium text-white hover:text-nool-gold-light flex items-center gap-1.5 bg-white/10 hover:bg-white/20 backdrop-blur-md px-3 py-1.5 rounded transition-all"
                  >
                    <span>View Weave Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
