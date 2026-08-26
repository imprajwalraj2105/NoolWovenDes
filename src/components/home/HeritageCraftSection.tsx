import React, { useState } from 'react';
import { Sparkles, ArrowRight, Clock, Award, Compass, Play } from 'lucide-react';
import { weavingStepsData, artisansData } from '../../data/artisansData';
import { useStore } from '../../context/StoreContext';

export const HeritageCraftSection: React.FC = () => {
  const { navigateTo } = useStore();
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStep = weavingStepsData[activeStepIndex];
  const featuredArtisan = artisansData[0];

  return (
    <section className="py-24 bg-nool-charcoal text-nool-cream relative overflow-hidden border-b border-nool-sand/30">
      {/* Background Texture & Ambient Glow */}
      <div className="absolute inset-0 opacity-10 saree-weave-bg pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-nool-gold/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-nool-burgundy/30 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-nool-gold/20 text-nool-gold-light text-xs font-mono uppercase tracking-widest font-semibold border border-nool-gold/30">
            <Compass className="w-3.5 h-3.5" />
            <span>Loom Anatomy & Craftsmanship</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white font-normal leading-tight">
            The Journey of 4,800 Threads: <br />
            <span className="italic text-nool-gold-light">From Cocoon to Heirloom</span>
          </h2>
          <p className="text-sm sm:text-base text-nool-sand/80 font-light max-w-xl">
            A single NOOL pure silk saree takes up to 24 days of continuous rhythmic pedal work. Explore the timeless 6-stage alchemy of traditional pit loom handweaving.
          </p>
        </div>

        {/* Step Progress Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3 mb-10">
          {weavingStepsData.map((step, idx) => (
            <button
              key={step.step}
              onClick={() => setActiveStepIndex(idx)}
              className={`p-3 rounded-xl border text-left transition-all ${
                activeStepIndex === idx
                  ? 'bg-nool-burgundy border-nool-gold text-white shadow-lg scale-102'
                  : 'bg-nool-charcoal-light/60 border-white/10 text-nool-sand/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="font-mono text-xs text-nool-gold-light font-bold">
                  {step.step}
                </span>
                <span className="text-[10px] opacity-70 flex items-center gap-0.5">
                  <Clock className="w-2.5 h-2.5" />
                  {step.duration}
                </span>
              </div>
              <p className="font-serif text-xs sm:text-sm font-medium line-clamp-1">
                {step.title}
              </p>
            </button>
          ))}
        </div>

        {/* Active Stage Interactive Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-nool-charcoal-light/80 rounded-2xl p-6 sm:p-10 border border-white/10 shadow-2xl backdrop-blur-md">
          
          {/* Visual Canvas */}
          <div className="lg:col-span-6 relative aspect-[16/10] sm:aspect-[4/3] rounded-xl overflow-hidden shadow-2xl border border-white/20 group">
            <img
              src={activeStep.image}
              alt={activeStep.title}
              className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <span className="px-3 py-1 bg-nool-burgundy/90 backdrop-blur-sm text-xs font-mono uppercase tracking-widest text-nool-gold-light rounded">
                Stage {activeStep.step} of 06
              </span>
              <span className="text-xs text-nool-sand font-mono flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-nool-gold" />
                <span>Takes {activeStep.duration}</span>
              </span>
            </div>
          </div>

          {/* Text Details & Artisan Insight */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-nool-gold-light">
                Stage {activeStep.step} Details
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif text-white font-medium">
                {activeStep.title}
              </h3>
              <p className="text-sm text-nool-sand font-light leading-relaxed pt-2">
                {activeStep.desc}
              </p>
            </div>

            {/* Master Weaver Quote Card */}
            <div className="p-4 rounded-xl bg-nool-burgundy/40 border border-nool-gold/30 space-y-2">
              <div className="flex items-center gap-3">
                <img
                  src={featuredArtisan.photoUrl}
                  alt={featuredArtisan.name}
                  className="w-10 h-10 rounded-full object-cover border border-nool-gold"
                />
                <div>
                  <h4 className="font-serif text-sm font-semibold text-white">
                    {featuredArtisan.name}
                  </h4>
                  <p className="text-[10px] text-nool-gold-light font-mono">
                    {featuredArtisan.specialty} • {featuredArtisan.region}
                  </p>
                </div>
              </div>
              <p className="text-xs font-serif italic text-nool-sand/90">
                "{featuredArtisan.quote}"
              </p>
            </div>

            {/* Action buttons */}
            <div className="pt-2 flex flex-wrap gap-4">
              <button
                onClick={() => navigateTo('about')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-nool-gold hover:bg-nool-gold-dark text-nool-charcoal text-xs font-semibold uppercase tracking-wider rounded-lg shadow transition-all"
              >
                <span>Read Master Weaver Stories</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => navigateTo('collections')}
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 hover:border-nool-gold text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-all"
              >
                <span>Explore Finished Sarees</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
