import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, Sparkles, Star } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { productsData } from '../../data/productsData';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, navigateTo, formatPrice } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setSearchTerm('');
    }
  }, [isSearchOpen]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) return [];
    const term = searchTerm.toLowerCase();
    return productsData.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.material.toLowerCase().includes(term) ||
        p.weave.toLowerCase().includes(term) ||
        p.color.toLowerCase().includes(term) ||
        p.occasion.toLowerCase().includes(term) ||
        p.story.toLowerCase().includes(term)
    );
  }, [searchTerm]);

  const handleSelectProduct = (slug: string) => {
    setIsSearchOpen(false);
    navigateTo('product', slug);
  };

  const handleQuickTag = (tag: string) => {
    setSearchTerm(tag);
  };

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        onClick={() => setIsSearchOpen(false)}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity animate-fade-in"
      />

      <div className="flex min-h-full items-start justify-center p-4 sm:p-6 pt-16 sm:pt-24 text-center">
        <div className="relative transform overflow-hidden rounded-2xl bg-nool-cream text-left shadow-2xl transition-all w-full max-w-2xl border border-nool-sand">
          
          {/* Search Header Input */}
          <div className="p-4 sm:p-5 border-b border-nool-sand bg-white flex items-center gap-3">
            <Search className="w-5 h-5 text-nool-burgundy shrink-0" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search by weave, fabric (e.g. Kanchipuram, Chanderi, Cotton, Jamdani)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-base sm:text-lg font-serif bg-transparent text-nool-charcoal placeholder:text-nool-muted placeholder:font-sans placeholder:text-sm focus:outline-none"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="p-1 text-nool-muted hover:text-nool-charcoal text-xs bg-nool-sand/50 rounded-full"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              onClick={() => setIsSearchOpen(false)}
              className="p-1 text-nool-muted hover:text-nool-burgundy"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Tag Pills */}
          <div className="px-5 py-3 bg-nool-sand/20 border-b border-nool-sand/50 flex items-center gap-2 overflow-x-auto text-xs">
            <span className="text-nool-muted text-[11px] uppercase tracking-wider font-semibold shrink-0">
              Popular Weaves:
            </span>
            {['Kanchipuram', 'Silk Cotton', 'Jamdani', 'Mangalagiri', 'Tussar Silk', 'Pure Gold Zari'].map((tag) => (
              <button
                key={tag}
                onClick={() => handleQuickTag(tag)}
                className="px-2.5 py-1 rounded-full bg-white hover:bg-nool-burgundy hover:text-white border border-nool-sand text-nool-charcoal text-xs shrink-0 transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Results Area */}
          <div className="p-5 max-h-[60vh] overflow-y-auto space-y-3">
            {searchTerm.trim() === '' ? (
              <div className="py-8 text-center space-y-2 text-nool-muted">
                <Sparkles className="w-8 h-8 text-nool-gold mx-auto" />
                <p className="text-sm font-serif">Discover handcrafted sarees by master artisans</p>
                <p className="text-xs">Type a fabric name, color, or motif to find your match</p>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="py-12 text-center space-y-3">
                <p className="font-serif text-lg text-nool-charcoal">No sarees found for "{searchTerm}"</p>
                <p className="text-xs text-nool-muted max-w-sm mx-auto">
                  Try searching for general terms like "Silk", "Cotton", "Bridal", "Emerald", or explore our entire collection.
                </p>
                <button
                  onClick={() => {
                    setIsSearchOpen(false);
                    navigateTo('collections');
                  }}
                  className="px-5 py-2 bg-nool-burgundy text-white text-xs font-semibold uppercase tracking-wider rounded-lg"
                >
                  View All Collections
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-xs text-nool-muted font-medium pb-1">
                  Found {filteredProducts.length} handwoven piece{filteredProducts.length > 1 ? 's' : ''}:
                </p>
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => handleSelectProduct(product.slug)}
                    className="flex items-center justify-between p-3 rounded-xl bg-white hover:bg-nool-sand/40 border border-nool-sand/60 hover:border-nool-burgundy/40 cursor-pointer transition-all group"
                  >
                    <div className="flex items-center gap-3.5">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-14 h-16 object-cover rounded-lg shrink-0 bg-nool-sand/30"
                      />
                      <div className="space-y-0.5 text-left">
                        <span className="text-[10px] uppercase font-mono tracking-wider text-nool-gold-dark font-semibold">
                          {product.material} • {product.weave}
                        </span>
                        <h4 className="font-serif text-base font-medium text-nool-charcoal group-hover:text-nool-burgundy transition-colors">
                          {product.name}
                        </h4>
                        <div className="flex items-center gap-2 text-xs text-nool-muted">
                          <span className="flex items-center gap-1">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                            {product.rating.toFixed(1)}
                          </span>
                          <span>•</span>
                          <span>{product.color}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right flex items-center gap-3">
                      <span className="font-serif font-bold text-nool-burgundy text-base">
                        {formatPrice(product.price)}
                      </span>
                      <ArrowRight className="w-4 h-4 text-nool-muted group-hover:text-nool-burgundy transform group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
