import React, { useState } from 'react';
import { Sparkles, ArrowRight, Flame } from 'lucide-react';
import { productsData } from '../../data/productsData';
import { ProductCard } from '../common/ProductCard';
import { useStore } from '../../context/StoreContext';

export const TrendingSection: React.FC = () => {
  const { navigateTo } = useStore();
  const [activeTab, setActiveTab] = useState<'all' | 'pure-silk' | 'silk-cotton' | 'cotton' | 'jamdani'>('all');

  const filterProducts = () => {
    switch (activeTab) {
      case 'pure-silk':
        return productsData.filter((p) => p.material === 'Pure Silk' || p.material === 'Kanchipuram Silk');
      case 'silk-cotton':
        return productsData.filter((p) => p.material === 'Silk Cotton');
      case 'cotton':
        return productsData.filter((p) => p.material === 'Handloom Cotton');
      case 'jamdani':
        return productsData.filter((p) => p.material === 'Jamdani' || p.material === 'Tussar Silk');
      default:
        return productsData;
    }
  };

  const displayedProducts = filterProducts().slice(0, 8);

  return (
    <section className="py-20 bg-nool-cream saree-weave-bg border-b border-nool-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Title & Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 space-y-6 lg:space-y-0">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-nool-gold-dark font-mono font-semibold">
              <Flame className="w-3.5 h-3.5 text-nool-burgundy" />
              <span>Artisan New Arrivals & Most Cherished</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-nool-charcoal font-normal">
              Trending Heirloom Sarees
            </h2>
            <p className="text-sm text-nool-muted font-light max-w-lg">
              Freshly cut from master pit looms and ready to grace your life’s most memorable milestones.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
            {[
              { id: 'all', label: 'All Weaves' },
              { id: 'pure-silk', label: 'Pure Silk' },
              { id: 'silk-cotton', label: 'Silk Cotton' },
              { id: 'cotton', label: 'Handloom Cotton' },
              { id: 'jamdani', label: 'Jamdani & Tussar' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-nool-burgundy text-white shadow-nool-sm'
                    : 'bg-white/80 hover:bg-white text-nool-charcoal border border-nool-sand'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Bottom CTA to Full Catalog */}
        <div className="mt-14 text-center">
          <button
            onClick={() => navigateTo('collections')}
            className="inline-flex items-center gap-3 px-8 py-4 bg-nool-sand/50 hover:bg-nool-burgundy hover:text-white text-nool-burgundy text-xs font-semibold uppercase tracking-wider rounded-xl border border-nool-sand-dark transition-all duration-300 shadow-sm hover:shadow-lg"
          >
            <span>Explore All 24+ Handloom Sarees In Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
