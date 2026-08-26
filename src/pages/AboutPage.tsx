import React from 'react';
import { Sparkles, Heart, Award, ShieldCheck, ArrowRight, Compass, Users } from 'lucide-react';
import { artisansData } from '../data/artisansData';
import { useStore } from '../context/StoreContext';

export const AboutPage: React.FC = () => {
  const { navigateTo } = useStore();

  const milestones = [
    {
      year: '1974',
      title: 'The First Pit Loom',
      desc: 'Founded in Chennai by textile revivalist Meenakshi Sundaram with just two ancestral pit looms in Kanchipuram.',
    },
    {
      year: '1992',
      title: 'Reviving Lost Mughal Boondi',
      desc: 'Partnered with master weavers in Chanderi to restore 14 archival royal motifs from museum textiles.',
    },
    {
      year: '2012',
      title: 'Direct Artisan Guild Federation',
      desc: 'Established our fair-trade cooperative network across 6 weaving clusters in Tamil Nadu, Bengal, and Madhya Pradesh.',
    },
    {
      year: '2026',
      title: 'NOOL-WOVEN STORIES Modern Legacy',
      desc: 'Bridging timeless Indian textile heritage with global patrons, ensuring artisan dignity and generational craft survival.',
    },
  ];

  return (
    <div className="min-h-screen bg-nool-cream saree-weave-bg py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Hero Narrative */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-nool-sand/60 text-nool-burgundy text-xs font-mono uppercase tracking-widest font-semibold">
            <Compass className="w-3.5 h-3.5" />
            <span>Our Founding Philosophy</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-nool-charcoal font-normal leading-tight">
            Every Thread Tells a Story. <br />
            <span className="italic text-nool-burgundy">Every Saree, a Legacy.</span>
          </h1>
          <p className="text-base sm:text-lg text-nool-muted font-light leading-relaxed">
            NOOL was born from a deep reverence for the sacred rhythm of the handloom—where geometry, mathematics, poetry, and devotion converge in six yards of timeless grace.
          </p>
        </div>

        {/* Brand Story Split Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
            <img
              src="https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=1000&q=85"
              alt="Traditional Handloom Weaver"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
              <span className="text-xs font-mono text-nool-gold-light uppercase tracking-wider">
                Kanchipuram, Tamil Nadu
              </span>
              <p className="font-serif text-lg">
                "We don't just weave fabric. We weave memory and prayers into every shuttle pass."
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-3xl font-serif text-nool-charcoal font-medium">
              The Dignity of Slow Craftsmanship
            </h2>
            <div className="space-y-4 text-sm text-nool-charcoal/80 font-light leading-relaxed">
              <p>
                In a world that celebrates instant gratification and synthetic speed, we deliberately choose the patient path of human hands. A single NOOL pure silk saree can take up to four weeks on a traditional throw-shuttle pit loom.
              </p>
              <p>
                Every motif is tied and counted by hand. Our colors are derived from pure botanical dyes—madder roots, wild turmeric, fermented indigo leaves, and pomegranate rinds—ensuring rich color saturation that ages with noble character.
              </p>
              <p>
                By cutting out all commercial intermediaries, we guarantee that 100% of weaving fees flow directly into the hands of our master artisan families, keeping this UNESCO-celebrated craft thriving for the next generation.
              </p>
            </div>

            <div className="pt-2 grid grid-cols-2 gap-4 text-xs font-medium text-nool-charcoal">
              <div className="p-4 bg-white rounded-xl border border-nool-sand shadow-sm space-y-1">
                <span className="text-2xl font-serif font-bold text-nool-burgundy">120+</span>
                <p className="text-nool-muted font-light">Artisan Weaving Families Supported</p>
              </div>
              <div className="p-4 bg-white rounded-xl border border-nool-sand shadow-sm space-y-1">
                <span className="text-2xl font-serif font-bold text-nool-burgundy">100%</span>
                <p className="text-nool-muted font-light">Pure Mulberry Silk & Organic Cotton</p>
              </div>
            </div>
          </div>
        </div>

        {/* Master Artisans Showcase */}
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs uppercase tracking-widest text-nool-gold-dark font-mono font-semibold">
              The Hands Behind The Weave
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif text-nool-charcoal font-normal">
              Meet Our Master Weavers
            </h2>
            <p className="text-sm text-nool-muted font-light">
              Generational custodians of India's most intricate handloom traditions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {artisansData.map((artisan) => (
              <div
                key={artisan.id}
                className="bg-white rounded-2xl p-6 border border-nool-sand shadow-nool-sm hover:shadow-nool-lg transition-all space-y-5 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="relative aspect-square rounded-xl overflow-hidden shadow-inner">
                    <img
                      src={artisan.photoUrl}
                      alt={artisan.name}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute bottom-3 left-3 bg-nool-charcoal/80 backdrop-blur-md px-2.5 py-1 rounded text-[10px] text-white font-mono">
                      {artisan.experienceYears} Years of Master Craft
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-serif text-xl font-medium text-nool-charcoal">
                      {artisan.name}
                    </h3>
                    <p className="text-xs text-nool-gold-dark font-mono font-semibold">
                      {artisan.specialty}
                    </p>
                    <p className="text-xs text-nool-muted">
                      {artisan.cluster} • {artisan.region}
                    </p>
                  </div>

                  <p className="text-xs text-nool-charcoal/80 font-light leading-relaxed">
                    {artisan.bio}
                  </p>

                  <div className="p-3 bg-nool-sand/30 rounded-lg border border-nool-sand text-xs font-serif italic text-nool-charcoal">
                    "{artisan.quote}"
                  </div>
                </div>

                <div className="pt-3 border-t border-nool-sand/60 text-[11px] text-nool-muted font-mono">
                  Loom: {artisan.handloomType}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Brand Milestones Timeline */}
        <div className="space-y-12 bg-nool-cream-light p-8 sm:p-12 rounded-3xl border border-nool-sand">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs uppercase tracking-widest text-nool-gold-dark font-mono font-semibold">
              Half A Century of Preservation
            </span>
            <h2 className="text-3xl font-serif text-nool-charcoal">
              Our Journey Over Five Decades
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {milestones.map((m, i) => (
              <div key={i} className="p-6 bg-white rounded-2xl border border-nool-sand space-y-2 relative">
                <span className="font-serif text-3xl font-bold text-nool-burgundy">
                  {m.year}
                </span>
                <h4 className="font-serif text-base font-semibold text-nool-charcoal">
                  {m.title}
                </h4>
                <p className="text-xs text-nool-muted font-light leading-relaxed">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center py-8 space-y-4">
          <h3 className="text-2xl font-serif text-nool-charcoal">
            Ready to Begin Your Heirloom Story?
          </h3>
          <button
            onClick={() => navigateTo('collections')}
            className="inline-flex items-center gap-2 px-8 py-4 bg-nool-burgundy hover:bg-nool-burgundy-dark text-white text-xs font-semibold uppercase tracking-wider rounded-xl shadow-nool-md hover:shadow-nool-lg transition-all"
          >
            <span>Explore Handcrafted Sarees</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
