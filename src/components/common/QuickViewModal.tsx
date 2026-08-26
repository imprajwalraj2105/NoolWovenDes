import React, { useState } from 'react';
import { X, Star, Heart, ShoppingBag, ArrowRight, ShieldCheck, Feather } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isInWishlist,
    formatPrice,
    navigateTo,
  } = useStore();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [blouseOption, setBlouseOption] = useState<'Unstitched (Standard)' | 'Custom Tailored Stitching (+₹1,200)'>('Unstitched (Standard)');

  if (!quickViewProduct) return null;

  const inWishlist = isInWishlist(quickViewProduct.id);

  const handleAddToCart = () => {
    addToCart(quickViewProduct, quantity, blouseOption);
    setQuickViewProduct(null);
  };

  const handleGoToFullPage = () => {
    const slug = quickViewProduct.slug;
    setQuickViewProduct(null);
    navigateTo('product', slug);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        onClick={() => setQuickViewProduct(null)}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-fade-in"
      />

      <div className="flex min-h-full items-center justify-center p-4 sm:p-6 text-center">
        <div className="relative transform overflow-hidden rounded-2xl bg-nool-cream text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-4xl border border-nool-sand">
          
          {/* Close button */}
          <button
            onClick={() => setQuickViewProduct(null)}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 hover:bg-white text-nool-charcoal hover:text-nool-burgundy shadow-md transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* Gallery Column */}
            <div className="p-6 bg-nool-sand/20 flex flex-col justify-between">
              <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden shadow-inner bg-white">
                <img
                  src={quickViewProduct.images[selectedImageIndex] || quickViewProduct.images[0]}
                  alt={quickViewProduct.name}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-black/60 backdrop-blur-md rounded text-[11px] text-white font-mono">
                  {quickViewProduct.material}
                </div>
              </div>

              {/* Thumbnails */}
              <div className="flex gap-3 mt-4 overflow-x-auto pb-1">
                {quickViewProduct.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`w-16 h-20 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                      selectedImageIndex === idx ? 'border-nool-burgundy scale-105 shadow' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Content Column */}
            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                {/* Badge & Rating */}
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest font-mono text-nool-gold-dark font-semibold">
                    {quickViewProduct.weave} • {quickViewProduct.occasion}
                  </span>
                  <div className="flex items-center gap-1 text-amber-500 text-xs">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span className="font-semibold text-nool-charcoal">{quickViewProduct.rating.toFixed(1)}</span>
                    <span className="text-nool-muted">({quickViewProduct.reviewCount} reviews)</span>
                  </div>
                </div>

                {/* Saree Name & Tagline */}
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-nool-charcoal leading-tight">
                    {quickViewProduct.name}
                  </h2>
                  <p className="text-xs font-serif italic text-nool-gold-dark mt-1">
                    "{quickViewProduct.tagline}"
                  </p>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-nool-burgundy">
                    {formatPrice(quickViewProduct.price)}
                  </span>
                  {quickViewProduct.originalPrice && (
                    <span className="text-sm text-nool-muted line-through">
                      {formatPrice(quickViewProduct.originalPrice)}
                    </span>
                  )}
                  <span className="text-[11px] text-emerald-700 font-medium bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Includes Taxes & Blouse Piece
                  </span>
                </div>

                {/* Story Excerpt */}
                <p className="text-xs text-nool-charcoal/80 font-light leading-relaxed line-clamp-3">
                  {quickViewProduct.story}
                </p>

                {/* Blouse Option Selector */}
                <div className="space-y-2 pt-2 border-t border-nool-sand/60">
                  <label className="text-xs font-semibold text-nool-charcoal uppercase tracking-wider">
                    Blouse Customization:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      onClick={() => setBlouseOption('Unstitched (Standard)')}
                      className={`p-2.5 rounded-lg text-xs font-medium text-left border transition-all ${
                        blouseOption === 'Unstitched (Standard)'
                          ? 'border-nool-burgundy bg-nool-burgundy-subtle text-nool-burgundy font-semibold'
                          : 'border-nool-sand bg-white text-nool-charcoal'
                      }`}
                    >
                      <div>Unstitched Fabric</div>
                      <div className="text-[10px] text-nool-muted">Standard 0.8m piece included</div>
                    </button>

                    <button
                      onClick={() => setBlouseOption('Custom Tailored Stitching (+₹1,200)')}
                      className={`p-2.5 rounded-lg text-xs font-medium text-left border transition-all ${
                        blouseOption === 'Custom Tailored Stitching (+₹1,200)'
                          ? 'border-nool-burgundy bg-nool-burgundy-subtle text-nool-burgundy font-semibold'
                          : 'border-nool-sand bg-white text-nool-charcoal'
                      }`}
                    >
                      <div>Custom Tailored</div>
                      <div className="text-[10px] text-nool-muted">+₹1,200 (Form sent after order)</div>
                    </button>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3 pt-4 border-t border-nool-sand/60">
                <div className="flex gap-3">
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 py-3.5 bg-nool-burgundy hover:bg-nool-burgundy-dark text-white text-xs font-semibold uppercase tracking-wider rounded-lg shadow-nool-md hover:shadow-nool-lg flex items-center justify-center gap-2 transition-all"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag</span>
                  </button>

                  <button
                    onClick={() => toggleWishlist(quickViewProduct.id)}
                    className={`p-3.5 rounded-lg border transition-all ${
                      inWishlist
                        ? 'border-nool-burgundy bg-nool-burgundy text-white'
                        : 'border-nool-sand bg-white text-nool-charcoal hover:border-nool-burgundy'
                    }`}
                    title="Wishlist"
                  >
                    <Heart className={`w-4 h-4 ${inWishlist ? 'fill-white' : ''}`} />
                  </button>
                </div>

                <button
                  onClick={handleGoToFullPage}
                  className="w-full py-2.5 text-xs font-medium text-nool-burgundy hover:text-nool-burgundy-dark hover:underline flex items-center justify-center gap-1.5 transition-all"
                >
                  <span>View Full Weave Story & Care Specifications</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
