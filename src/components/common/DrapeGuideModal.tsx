import React, { useState } from 'react';
import { X, BookOpen, CheckCircle, Sparkles, Scissors, Info } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const DrapeGuideModal: React.FC = () => {
  const { isDrapeGuideOpen, setIsDrapeGuideOpen } = useStore();
  const [activeTab, setActiveTab] = useState<'nivi' | 'bengali' | 'care'>('nivi');

  if (!isDrapeGuideOpen) return null;

  const niviSteps = [
    {
      step: 1,
      title: 'Tuck & Anchor (The Foundation)',
      desc: 'Tuck the plain inner end of the saree securely into your petticoat waistband at the navel, turning clockwise one complete circle until you return to the front.',
      tip: 'Ensure the lower hem just grazes the floor while wearing your preferred heel height.'
    },
    {
      step: 2,
      title: 'Measuring the Pallu',
      desc: 'Take the decorated outer end (Pallu / Aanchal) and drape it over your left shoulder from front to back, measuring knee to mid-calf length.',
      tip: 'A longer pallu creates a regal, statuesque silhouette.'
    },
    {
      step: 3,
      title: 'The Graceful Front Pleats',
      desc: 'Gather the remaining middle fabric between your thumb and index finger into 6 to 8 even pleats (approx 5 inches wide each).',
      tip: 'Shake the pleats gently so they fall straight and align with the bottom hem.'
    },
    {
      step: 4,
      title: 'Tucking and Centering',
      desc: 'Tuck the pleated bundle neatly into the waistband just slightly to the left of your navel so the pleats fan out towards the right.',
      tip: 'Secure the inner top fold of the pleats with a safety pin to the petticoat for zero slippage.'
    },
    {
      step: 5,
      title: 'Pallu Pinning or Floating',
      desc: 'Gather the pallu at the shoulder into crisp pleats or let it float loosely across your arm for evening receptions.',
      tip: 'Pin from underneath the shoulder seam of your blouse so the safety pin stays invisible.'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        onClick={() => setIsDrapeGuideOpen(false)}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity animate-fade-in"
      />

      <div className="flex min-h-full items-center justify-center p-4 sm:p-6 text-center">
        <div className="relative transform overflow-hidden rounded-2xl bg-nool-cream text-left shadow-2xl transition-all sm:my-8 w-full max-w-3xl border border-nool-sand">
          
          {/* Header */}
          <div className="p-6 border-b border-nool-sand bg-nool-cream-light flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-nool-burgundy text-nool-cream">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-medium text-nool-charcoal">
                  The Art of Draping Handloom
                </h2>
                <p className="text-xs text-nool-gold-dark font-mono uppercase tracking-wider">
                  Heritage styling & care secrets by NOOL
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsDrapeGuideOpen(false)}
              className="p-2 text-nool-muted hover:text-nool-burgundy rounded-full hover:bg-nool-sand/50"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-nool-sand bg-white text-xs font-semibold uppercase tracking-wider">
            <button
              onClick={() => setActiveTab('nivi')}
              className={`flex-1 py-3 px-4 text-center transition-colors border-b-2 ${
                activeTab === 'nivi'
                  ? 'border-nool-burgundy text-nool-burgundy bg-nool-burgundy-subtle/40'
                  : 'border-transparent text-nool-muted hover:text-nool-charcoal'
              }`}
            >
              Classic Nivi Drape (5 Steps)
            </button>
            <button
              onClick={() => setActiveTab('care')}
              className={`flex-1 py-3 px-4 text-center transition-colors border-b-2 ${
                activeTab === 'care'
                  ? 'border-nool-burgundy text-nool-burgundy bg-nool-burgundy-subtle/40'
                  : 'border-transparent text-nool-muted hover:text-nool-charcoal'
              }`}
            >
              Pure Silk & Zari Care
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-6 sm:p-8 max-h-[65vh] overflow-y-auto space-y-6">
            {activeTab === 'nivi' ? (
              <div className="space-y-6">
                <div className="p-4 rounded-xl bg-nool-sand/30 border border-nool-sand flex items-center gap-3 text-xs text-nool-charcoal">
                  <Sparkles className="w-5 h-5 text-nool-gold-dark shrink-0" />
                  <p>
                    <strong>Handloom Drape Secret:</strong> Pure silk and silk-cotton have natural fiber memory. Run your fingers down the pleats once to set their drape without pressing iron creases.
                  </p>
                </div>

                <div className="space-y-4">
                  {niviSteps.map((step) => (
                    <div key={step.step} className="flex gap-4 p-4 rounded-xl bg-white border border-nool-sand/60 shadow-sm">
                      <div className="w-8 h-8 rounded-full bg-nool-burgundy text-nool-cream flex items-center justify-center font-serif text-sm font-bold shrink-0">
                        {step.step}
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-serif text-base font-semibold text-nool-charcoal">{step.title}</h4>
                        <p className="text-xs text-nool-charcoal/80 font-light leading-relaxed">{step.desc}</p>
                        <div className="flex items-center gap-1.5 text-[11px] text-nool-burgundy font-medium pt-1">
                          <Info className="w-3.5 h-3.5" />
                          <span>Pro Tip: {step.tip}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6 text-xs text-nool-charcoal/90">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-white rounded-xl border border-nool-sand space-y-2">
                    <h4 className="font-serif text-base font-semibold text-nool-burgundy">Folding & Storage</h4>
                    <p className="font-light leading-relaxed">
                      Always fold handwoven silk with the zari face inward. Wrap in unbleached pure cotton or malmal muslin cloth. Avoid plastic airtight covers that trap moisture and tarnish silver zari.
                    </p>
                  </div>

                  <div className="p-4 bg-white rounded-xl border border-nool-sand space-y-2">
                    <h4 className="font-serif text-base font-semibold text-nool-burgundy">Airing Out</h4>
                    <p className="font-light leading-relaxed">
                      Every 3 to 4 months, take your heirloom sarees out and air them in a shaded, well-ventilated room for a few hours. Change the crease lines to prevent thread stress along folds.
                    </p>
                  </div>

                  <div className="p-4 bg-white rounded-xl border border-nool-sand space-y-2">
                    <h4 className="font-serif text-base font-semibold text-nool-burgundy">Dry Cleaning & Stains</h4>
                    <p className="font-light leading-relaxed">
                      For pure Kanchipuram and Banarasi silks, use specialized heritage dry cleaners. Never spray perfume directly onto zari or body silk as alcohol stains the natural dyes.
                    </p>
                  </div>

                  <div className="p-4 bg-white rounded-xl border border-nool-sand space-y-2">
                    <h4 className="font-serif text-base font-semibold text-nool-burgundy">Ironing Technique</h4>
                    <p className="font-light leading-relaxed">
                      Always iron on the reverse side using medium-low silk heat settings. Place a clean muslin cloth between the iron and the saree to protect the gold thread sheen.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
