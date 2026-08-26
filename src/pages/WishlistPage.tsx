import React from 'react';
import { Heart, ShoppingBag, ArrowRight, Trash2, Sparkles, Share2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/common/ProductCard';

export const WishlistPage: React.FC = () => {
  const { wishlistProducts, addToCart, toggleWishlist, navigateTo, showToast } = useStore();

  const handleMoveAllToCart = () => {
    wishlistProducts.forEach((product) => {
      addToCart(product);
    });
    showToast({
      title: 'Collection Added',
      description: 'All saved sarees added to your shopping bag.',
      type: 'success',
    });
  };

  const handleShareWishlist = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast({
      title: 'Wishlist Link Copied 📋',
      description: 'Share your curated handwoven collection with loved ones.',
      type: 'success',
    });
  };

  return (
    <div className="min-h-screen bg-nool-cream saree-weave-bg py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-nool-sand">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-nool-gold-dark font-mono font-semibold">
              <Heart className="w-3.5 h-3.5 fill-nool-burgundy text-nool-burgundy" />
              <span>Cherished Pieces</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif text-nool-charcoal font-normal">
              Your Saved Sarees ({wishlistProducts.length})
            </h1>
            <p className="text-xs sm:text-sm text-nool-muted font-light">
              Pieces you’ve earmarked for special celebrations or bridal trousseau planning.
            </p>
          </div>

          {wishlistProducts.length > 0 && (
            <div className="flex items-center gap-3">
              <button
                onClick={handleShareWishlist}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-nool-sand hover:border-nool-burgundy text-nool-charcoal text-xs font-semibold uppercase tracking-wider rounded-lg shadow-sm transition-all"
              >
                <Share2 className="w-3.5 h-3.5 text-nool-gold-dark" />
                <span>Share Collection</span>
              </button>

              <button
                onClick={handleMoveAllToCart}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-nool-burgundy hover:bg-nool-burgundy-dark text-white text-xs font-semibold uppercase tracking-wider rounded-lg shadow-nool-md transition-all"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Move All to Bag</span>
              </button>
            </div>
          )}
        </div>

        {/* Content */}
        {wishlistProducts.length === 0 ? (
          <div className="text-center py-24 bg-white/70 rounded-3xl border border-nool-sand max-w-md mx-auto p-8 space-y-4 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-nool-sand/50 flex items-center justify-center mx-auto text-nool-muted">
              <Heart className="w-8 h-8 opacity-40" />
            </div>
            <div className="space-y-1">
              <h3 className="font-serif text-2xl text-nool-charcoal">Your wishlist is empty</h3>
              <p className="text-xs text-nool-muted leading-relaxed">
                Click the heart icon on any saree to save it here for effortless comparison and trousseau planning.
              </p>
            </div>
            <button
              onClick={() => navigateTo('collections')}
              className="px-6 py-3 bg-nool-burgundy hover:bg-nool-burgundy-dark text-white text-xs font-semibold uppercase tracking-wider rounded-xl shadow transition-all"
            >
              Explore Handloom Collections
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {wishlistProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
