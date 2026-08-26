import React, { useState } from 'react';
import { Heart, Eye, ShoppingBag, Star, Sparkles } from 'lucide-react';
import { Product } from '../../types';
import { useStore } from '../../context/StoreContext';

interface ProductCardProps {
  product: Product;
  viewMode?: 'grid-3' | 'grid-4' | 'grid-2' | 'list';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, viewMode = 'grid-3' }) => {
  const { navigateTo, addToCart, isInWishlist, toggleWishlist, formatPrice, setQuickViewProduct } = useStore();
  const [imageIndex, setImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const inWishlist = isInWishlist(product.id);

  const handleCardClick = () => {
    navigateTo('product', product.slug);
  };

  return (
    <div
      onMouseEnter={() => {
        setIsHovered(true);
        if (product.images.length > 1) setImageIndex(1);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        setImageIndex(0);
      }}
      className={`group bg-nool-cream rounded-xl border border-nool-sand hover:border-nool-gold/50 shadow-nool-sm hover:shadow-nool-lg transition-all duration-300 flex flex-col overflow-hidden relative ${
        viewMode === 'list' ? 'sm:flex-row items-center gap-6 p-4' : ''
      }`}
    >
      {/* Product Image Container */}
      <div
        onClick={handleCardClick}
        className={`relative cursor-pointer overflow-hidden bg-nool-sand/20 ${
          viewMode === 'list'
            ? 'w-full sm:w-64 h-64 shrink-0 rounded-lg'
            : 'w-full aspect-[3/4]'
        }`}
      >
        <img
          src={product.images[imageIndex] || product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Subtle Vignette Gradient on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Material & Special Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
          {product.isNewArrival && (
            <span className="px-2.5 py-1 bg-nool-burgundy text-white text-[10px] font-semibold uppercase tracking-wider rounded shadow">
              New Arrival
            </span>
          )}
          {product.isBestSeller && !product.isNewArrival && (
            <span className="px-2.5 py-1 bg-nool-gold text-nool-charcoal text-[10px] font-bold uppercase tracking-wider rounded shadow">
              Bestseller
            </span>
          )}
          <span className="px-2 py-0.5 bg-white/90 backdrop-blur-sm text-nool-charcoal text-[10px] font-medium tracking-wide rounded border border-nool-sand">
            {product.material}
          </span>
        </div>

        {/* Floating Quick Action Buttons (Wishlist & Quick View) */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className={`p-2 rounded-full backdrop-blur-md transition-all duration-200 shadow-md ${
              inWishlist
                ? 'bg-nool-burgundy text-white'
                : 'bg-white/80 hover:bg-white text-nool-charcoal hover:text-nool-burgundy'
            }`}
            title={inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
            aria-label="Wishlist"
          >
            <Heart className={`w-4 h-4 ${inWishlist ? 'fill-white' : ''}`} />
          </button>

          {/* Quick View Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            className="p-2 rounded-full bg-white/80 hover:bg-white text-nool-charcoal hover:text-nool-burgundy backdrop-blur-md transition-all duration-200 shadow-md opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0"
            title="Quick View Saree"
            aria-label="Quick View"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Add Overlay on bottom of image for desktop */}
        <div className="absolute bottom-3 left-3 right-3 z-10 hidden sm:block opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            className="w-full py-2.5 px-4 bg-nool-cream/95 hover:bg-nool-burgundy hover:text-white text-nool-charcoal text-xs font-semibold uppercase tracking-wider rounded-lg shadow-lg border border-nool-sand flex items-center justify-center gap-2 transition-colors duration-200 backdrop-blur-md"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Quick Add to Bag</span>
          </button>
        </div>
      </div>

      {/* Product Details Section */}
      <div className={`p-4 flex-1 flex flex-col justify-between ${viewMode === 'list' ? 'p-0 sm:py-2' : ''}`}>
        <div className="space-y-2">
          {/* Weave Technique & Color Pill */}
          <div className="flex items-center justify-between text-xs text-nool-muted font-light">
            <span className="flex items-center gap-1">
              <span
                className="w-2.5 h-2.5 rounded-full border border-black/10 shrink-0"
                style={{ backgroundColor: product.colorHex }}
                title={product.color}
              />
              <span className="line-clamp-1">{product.color}</span>
            </span>
            <span className="font-serif italic text-nool-gold-dark">{product.weave}</span>
          </div>

          {/* Saree Title */}
          <h3
            onClick={handleCardClick}
            className="font-serif text-base sm:text-lg font-medium text-nool-charcoal hover:text-nool-burgundy transition-colors line-clamp-1 cursor-pointer"
            title={product.name}
          >
            {product.name}
          </h3>

          {/* Micro Story Snippet */}
          <p className="text-xs text-nool-muted line-clamp-2 font-light leading-relaxed">
            {product.tagline}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-1.5 pt-1">
            <div className="flex items-center text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < Math.floor(product.rating)
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] font-medium text-nool-charcoal">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-[11px] text-nool-muted">({product.reviewCount})</span>
          </div>
        </div>

        {/* Price & Mobile Add Action */}
        <div className="pt-4 mt-2 border-t border-nool-sand/60 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-lg sm:text-xl font-bold text-nool-burgundy">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-nool-muted line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Mobile direct add button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            className="sm:hidden p-2 rounded-lg bg-nool-sand/50 text-nool-burgundy hover:bg-nool-burgundy hover:text-white transition-colors"
            title="Add to Bag"
            aria-label="Add to Bag"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
