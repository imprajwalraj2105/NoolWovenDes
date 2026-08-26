import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const FeaturedCollections: React.FC = () => {
  const { navigateTo, setFilterState } = useStore();

  const collections = [
    {
      id: 'silk-elegance',
      title: 'Pure Silk Elegance',
      subtitle: 'Kanchipuram & Banarasi Kadhwa',
      count: '18 Masterpieces',
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=85',
      materialFilter: 'Pure Silk',
      desc: 'Woven with 3-ply mulberry silk and tested 24K silver-gilt zari for generational celebrations.',
    },
    {
      id: 'cotton-classics',
      title: 'Cotton Classics',
      subtitle: 'Mangalagiri & Chettinad Handlooms',
      count: '24 Breezy Weaves',
      image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=85',
      materialFilter: 'Handloom Cotton',
      desc: 'Superfine 80s to 120s combed cottons with crisp zari borders for effortless all-day comfort.',
    },
    {
      id: 'festival-finest',
      title: 'Festival Finest',
      subtitle: 'Chanderi & Pochampally Ikkat',
      count: '16 Festive Drapes',
      image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=85',
      materialFilter: 'Silk Cotton',
      desc: 'Weightless gossamer weaves embellished with extra-weft gold foil buttis and geometric dye patterns.',
    },
    {
      id: 'everyday-stories',
      title: 'Everyday Stories & Jamdani',
      subtitle: 'UNESCO Heritage & Wild Tussar',
      count: '12 Curated Pieces',
      image: 'https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=800&q=85',
      materialFilter: 'Jamdani',
      desc: 'Ethereal thread-inlaid translucent cottons and wild forest silks for quiet artistic distinction.',
    },
  ];

  const handleSelectCollection = (material: string) => {
    setFilterState((prev) => ({
      ...prev,
      materials: [material as any],
    }));
    navigateTo('collections');
  };

  return (
    <section className="py-20 bg-nool-cream saree-weave-bg border-b border-nool-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-4 md:space-y-0">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-nool-gold-dark font-mono font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Curated Heritage Genres</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-nool-charcoal font-normal">
              Featured Collections
            </h2>
            <p className="text-sm sm:text-base text-nool-muted font-light max-w-lg">
              Explore authentic regional traditions, from the regal temple corridors of the South to the delicate looms of the East.
            </p>
          </div>

          <button
            onClick={() => navigateTo('collections')}
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-nool-burgundy hover:text-nool-burgundy-dark group pb-1 border-b border-nool-burgundy self-start md:self-auto"
          >
            <span>View All Weaves</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {collections.map((col) => (
            <div
              key={col.id}
              onClick={() => handleSelectCollection(col.materialFilter)}
              className="group relative rounded-2xl overflow-hidden shadow-nool-sm hover:shadow-nool-lg border border-nool-sand cursor-pointer bg-white transition-all duration-500 transform hover:-translate-y-1.5 flex flex-col justify-between"
            >
              {/* Image with zoom effect */}
              <div className="relative aspect-[4/5] overflow-hidden bg-nool-sand/30">
                <img
                  src={col.image}
                  alt={col.title}
                  className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-nool-charcoal/80 via-nool-charcoal/20 to-transparent" />

                {/* Saree Count Badge */}
                <div className="absolute top-3 right-3 px-2.5 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-semibold text-nool-charcoal uppercase tracking-wider shadow">
                  {col.count}
                </div>

                {/* Overlay Text */}
                <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                  <span className="text-[10px] uppercase tracking-widest text-nool-gold-light font-mono font-medium">
                    {col.subtitle}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-normal leading-snug group-hover:text-nool-gold-light transition-colors">
                    {col.title}
                  </h3>
                </div>
              </div>

              {/* Description & Action */}
              <div className="p-4 space-y-3 bg-white">
                <p className="text-xs text-nool-muted font-light line-clamp-2 leading-relaxed">
                  {col.desc}
                </p>
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-nool-burgundy pt-1">
                  <span>Explore Genre</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
