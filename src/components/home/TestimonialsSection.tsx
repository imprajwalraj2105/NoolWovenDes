import React, { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle, Sparkles } from 'lucide-react';
import { reviewsData } from '../../data/artisansData';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviewsData.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + reviewsData.length) % reviewsData.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviewsData.length);
  };

  const currentReview = reviewsData[currentIndex];

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="py-20 bg-nool-cream-light border-b border-nool-sand relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-nool-sand/60 text-nool-burgundy text-xs font-mono uppercase tracking-widest font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Patron Experiences & Stories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-nool-charcoal font-normal">
            Cherished by Connoisseurs
          </h2>
          <p className="text-sm text-nool-muted font-light">
            Real stories from women around the globe who wear NOOL to celebrate their life’s most treasured chapters.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="max-w-4xl mx-auto relative">
          <div className="bg-nool-cream rounded-3xl p-8 sm:p-12 border border-nool-sand shadow-nool-md relative">
            
            {/* Background Big Quote Watermark */}
            <Quote className="absolute top-6 right-8 w-20 h-20 text-nool-sand/40 -z-0 pointer-events-none" />

            <div className="relative z-10 space-y-6">
              
              {/* Rating Stars */}
              <div className="flex items-center gap-1.5 text-amber-500">
                {[...Array(currentReview.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
                <span className="text-xs font-bold text-nool-charcoal ml-2 font-mono">5.0 / 5.0 Rating</span>
              </div>

              {/* Review Headline & Quote */}
              <div className="space-y-3">
                <h3 className="font-serif text-xl sm:text-2xl font-medium text-nool-charcoal leading-snug">
                  "{currentReview.title}"
                </h3>
                <p className="text-sm sm:text-base text-nool-charcoal/80 font-light leading-relaxed">
                  {currentReview.comment}
                </p>
              </div>

              {/* Author Bio & Saree Worn Pill */}
              <div className="pt-6 border-t border-nool-sand/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={currentReview.avatarUrl}
                    alt={currentReview.author}
                    className="w-12 h-12 rounded-full object-cover border-2 border-nool-gold"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-serif text-base font-semibold text-nool-charcoal">
                        {currentReview.author}
                      </h4>
                      {currentReview.verifiedBuyer && (
                        <span className="flex items-center gap-0.5 text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-mono font-medium">
                          <CheckCircle className="w-3 h-3" />
                          <span>Verified Patron</span>
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-nool-muted">{currentReview.location} • {currentReview.date}</p>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-nool-muted block">
                    Handloom Saree Worn:
                  </span>
                  <span className="font-serif text-xs sm:text-sm font-medium text-nool-burgundy">
                    {currentReview.sareeWorn}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full bg-white hover:bg-nool-burgundy hover:text-white text-nool-charcoal border border-nool-sand shadow-sm transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Indicator Dots */}
            <div className="flex items-center gap-2">
              {reviewsData.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    currentIndex === idx ? 'w-8 bg-nool-burgundy' : 'w-2 bg-nool-sand-dark'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-3 rounded-full bg-white hover:bg-nool-burgundy hover:text-white text-nool-charcoal border border-nool-sand shadow-sm transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
