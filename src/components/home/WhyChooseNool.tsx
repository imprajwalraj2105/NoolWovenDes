import React from 'react';
import { Sparkles, Leaf, Award, BookOpen, ShieldCheck, HeartHandshake } from 'lucide-react';

export const WhyChooseNool: React.FC = () => {
  const pillars = [
    {
      icon: Award,
      title: 'Authentic Handwoven Craft',
      tagline: '100% Certified Pit & Frame Looms',
      description: 'Zero powerloom compromises. Every piece carries the genuine imperfections, soul, and rhythm of hand-thrown wooden shuttles.',
      badge: 'Heritage Verified',
    },
    {
      icon: Leaf,
      title: 'Sustainable & Ethical',
      tagline: 'Direct Artisan Fair Trade',
      description: 'Zero middlemen. 100% of our weaving remuneration reaches weaver guilds, preserving generational crafts and natural botanical dyeing.',
      badge: 'Eco-Botanical',
    },
    {
      icon: Sparkles,
      title: 'Premium Natural Fibers',
      tagline: 'Pure Mulberry Silk & 100s Cotton',
      description: 'Only 3-ply high-twist mulberry silk, certified silver-gilt zari, and long-staple mallow cottons that soften gracefully with each drape.',
      badge: 'Silk Mark Certified',
    },
    {
      icon: BookOpen,
      title: 'Legacy Stories',
      tagline: 'Wear a Story, Cherish a Legacy',
      description: 'Each saree includes a signed provenance certificate detailing the weaver’s name, days spent on loom, and the mythological motif narrative.',
      badge: 'Signed Provenance',
    },
  ];

  return (
    <section id="why-nool" className="py-20 bg-nool-cream-light border-b border-nool-sand relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-nool-sand/50 text-nool-burgundy text-xs font-mono uppercase tracking-widest font-semibold">
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>The NOOL Distinction</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-nool-charcoal font-normal">
            Why Choose NOOL
          </h2>
          <p className="text-sm sm:text-base text-nool-muted font-light">
            In an era of mass-produced synthetic fast fashion, we champion the slow, sacred art of Indian handloom weaving.
          </p>
        </div>

        {/* 4 Columns Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div
                key={index}
                className="group relative bg-nool-cream rounded-2xl p-8 border border-nool-sand hover:border-nool-gold/60 shadow-nool-sm hover:shadow-nool-lg transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between"
              >
                {/* Subtle corner flourish */}
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-[10px] font-mono font-bold text-nool-gold-dark px-2 py-0.5 bg-nool-gold-subtle rounded border border-nool-gold/30">
                    {pillar.badge}
                  </span>
                </div>

                <div className="space-y-4">
                  {/* Icon Box */}
                  <div className="w-14 h-14 rounded-xl bg-nool-burgundy/10 text-nool-burgundy group-hover:bg-nool-burgundy group-hover:text-nool-cream flex items-center justify-center transition-colors duration-300 shadow-sm">
                    <Icon className="w-7 h-7" />
                  </div>

                  {/* Title & Tagline */}
                  <div className="space-y-1">
                    <h3 className="font-serif text-xl font-medium text-nool-charcoal group-hover:text-nool-burgundy transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-xs font-serif italic text-nool-gold-dark font-medium">
                      {pillar.tagline}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-nool-muted font-light leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                {/* Bottom line decor */}
                <div className="pt-6 mt-4 border-t border-nool-sand/50 flex items-center gap-2 text-[11px] text-nool-charcoal/70">
                  <ShieldCheck className="w-3.5 h-3.5 text-nool-gold" />
                  <span>Guaranteed Authenticity</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
