import React, { useState } from 'react';
import {
  Star,
  Heart,
  ShoppingBag,
  ShieldCheck,
  Truck,
  Sparkles,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  MapPin,
  CheckCircle,
  Share2,
  ZoomIn,
  Feather,
  Info,
  Calendar
} from 'lucide-react';
import { productsData } from '../data/productsData';
import { artisansData, reviewsData } from '../data/artisansData';
import { ProductCard } from '../components/common/ProductCard';
import { useStore } from '../context/StoreContext';

interface ProductDetailPageProps {
  slug?: string;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug }) => {
  const {
    currentProductSlug,
    addToCart,
    toggleWishlist,
    isInWishlist,
    formatPrice,
    navigateTo,
    setIsDrapeGuideOpen,
    showToast,
  } = useStore();

  const activeSlug = slug || currentProductSlug || 'suryakanti-crimson-kanchipuram-silk';
  const product = productsData.find((p) => p.slug === activeSlug || p.id === activeSlug) || productsData[0];
  const artisan = artisansData.find((a) => a.cluster.toLowerCase().includes(product.fabricDetails.origin.split(',')[0].toLowerCase())) || artisansData[0];

  const [selectedImage, setSelectedImage] = useState(0);
  const [isMacroMode, setIsMacroMode] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [blouseOption, setBlouseOption] = useState<'Unstitched (Standard)' | 'Custom Tailored Stitching (+₹1,200)'>('Unstitched (Standard)');
  const [pincode, setPincode] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState<string | null>(null);

  // Accordion open states
  const [openAccordion, setOpenAccordion] = useState<'story' | 'specs' | 'care' | 'artisan' | null>('story');

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity, blouseOption);
  };

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pincode || pincode.length < 6) {
      setPincodeStatus('Please enter a valid 6-digit PIN code');
      return;
    }
    const days = 3;
    const date = new Date();
    date.setDate(date.getDate() + days);
    const dateStr = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    setPincodeStatus(`✨ Express Delivery guaranteed by ${dateStr} • Free Insured Courier`);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast({
      title: 'Link Copied',
      description: 'Saree heirloom link copied to clipboard.',
      type: 'success',
    });
  };

  const relatedProducts = productsData
    .filter((p) => p.id !== product.id && (p.material === product.material || p.category === product.category))
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-nool-cream saree-weave-bg py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-nool-muted mb-8 overflow-x-auto">
          <button onClick={() => navigateTo('home')} className="hover:text-nool-burgundy">Home</button>
          <span>/</span>
          <button onClick={() => navigateTo('collections')} className="hover:text-nool-burgundy">Collections</button>
          <span>/</span>
          <span className="text-nool-charcoal font-medium line-clamp-1">{product.name}</span>
        </nav>

        {/* Top Product Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
          
          {/* Left Column: Gallery & Macro View Switch */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-nool-sand/20 border border-nool-sand shadow-nool-md group">
              <img
                src={isMacroMode ? product.macroImage : (product.images[selectedImage] || product.images[0])}
                alt={product.name}
                className="w-full h-full object-cover object-center transform transition-transform duration-500 group-hover:scale-105"
              />

              {/* Macro Texture Mode Switch Badge */}
              <div className="absolute top-4 left-4 z-10 flex gap-2">
                <button
                  onClick={() => setIsMacroMode(!isMacroMode)}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono font-medium backdrop-blur-md transition-all flex items-center gap-1.5 shadow ${
                    isMacroMode
                      ? 'bg-nool-burgundy text-white'
                      : 'bg-white/80 hover:bg-white text-nool-charcoal'
                  }`}
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>{isMacroMode ? 'Macro Weave View (Active)' : 'Inspect Macro Thread Texture'}</span>
                </button>
              </div>

              {/* Handloom Authenticity Watermark */}
              <div className="absolute bottom-4 right-4 bg-nool-charcoal/80 backdrop-blur-md px-3 py-1 rounded text-[11px] text-nool-gold-light font-mono">
                {product.fabricDetails.origin}
              </div>
            </div>

            {/* Thumbnail Carousel */}
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedImage(idx);
                    setIsMacroMode(false);
                  }}
                  className={`w-20 h-24 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                    selectedImage === idx && !isMacroMode
                      ? 'border-nool-burgundy scale-105 shadow-md'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}

              {/* Macro thumbnail button */}
              <button
                onClick={() => setIsMacroMode(true)}
                className={`w-20 h-24 rounded-xl overflow-hidden border-2 shrink-0 relative transition-all ${
                  isMacroMode
                    ? 'border-nool-burgundy scale-105 shadow-md'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img src={product.macroImage} alt="Macro Weave" className="w-full h-full object-cover" />
                <span className="absolute inset-0 bg-black/40 flex items-center justify-center text-[10px] text-white font-bold uppercase">
                  Macro
                </span>
              </button>
            </div>
          </div>

          {/* Right Column: Product Purchasing Details */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Header / Badges / Title */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest font-mono text-nool-gold-dark font-semibold">
                  {product.material} • {product.weave}
                </span>
                <button
                  onClick={handleShare}
                  className="p-2 text-nool-muted hover:text-nool-burgundy rounded-full hover:bg-nool-sand/50"
                  title="Share Saree"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-medium text-nool-charcoal leading-tight">
                {product.name}
              </h1>

              <p className="text-sm font-serif italic text-nool-gold-dark">
                "{product.tagline}"
              </p>

              {/* Ratings */}
              <div className="flex items-center gap-2 pt-1">
                <div className="flex items-center text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-nool-charcoal">{product.rating.toFixed(1)}</span>
                <span className="text-xs text-nool-muted">({product.reviewCount} Verified Patron Reviews)</span>
              </div>
            </div>

            {/* Price Block */}
            <div className="p-4 rounded-xl bg-white border border-nool-sand shadow-sm space-y-1">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-3xl sm:text-4xl font-bold text-nool-burgundy">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-nool-muted line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                  All Taxes & Free Shipping Included
                </span>
              </div>
              <p className="text-[11px] text-nool-muted font-mono">
                SKU: {product.sku} • Handloom Batch #04
              </p>
            </div>

            {/* Color & Texture Spec */}
            <div className="flex items-center gap-3 text-xs">
              <span className="text-nool-muted">Color Palette:</span>
              <span className="flex items-center gap-1.5 font-medium text-nool-charcoal">
                <span
                  className="w-3.5 h-3.5 rounded-full border border-black/10 shadow-sm"
                  style={{ backgroundColor: product.colorHex }}
                />
                <span>{product.color}</span>
              </span>
            </div>

            {/* Blouse Customization Option */}
            <div className="space-y-2 pt-2 border-t border-nool-sand/60">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-nool-charcoal uppercase tracking-wider">
                  Blouse Piece Configuration:
                </span>
                <button
                  onClick={() => setIsDrapeGuideOpen(true)}
                  className="text-nool-burgundy hover:underline flex items-center gap-1"
                >
                  <Info className="w-3 h-3" />
                  <span>Drape & Blouse Guide</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  onClick={() => setBlouseOption('Unstitched (Standard)')}
                  className={`p-3 rounded-xl text-xs text-left border transition-all ${
                    blouseOption === 'Unstitched (Standard)'
                      ? 'border-nool-burgundy bg-nool-burgundy-subtle text-nool-burgundy font-semibold shadow-sm'
                      : 'border-nool-sand bg-white text-nool-charcoal'
                  }`}
                >
                  <div className="font-medium">Unstitched Blouse Piece</div>
                  <div className="text-[10px] text-nool-muted mt-0.5">0.8m running fabric included</div>
                </button>

                <button
                  onClick={() => setBlouseOption('Custom Tailored Stitching (+₹1,200)')}
                  className={`p-3 rounded-xl text-xs text-left border transition-all ${
                    blouseOption === 'Custom Tailored Stitching (+₹1,200)'
                      ? 'border-nool-burgundy bg-nool-burgundy-subtle text-nool-burgundy font-semibold shadow-sm'
                      : 'border-nool-sand bg-white text-nool-charcoal'
                  }`}
                >
                  <div className="font-medium">Custom Tailored (+₹1,200)</div>
                  <div className="text-[10px] text-nool-muted mt-0.5">Custom measurement form sent on order</div>
                </button>
              </div>
            </div>

            {/* Quantity and Add to Cart Action */}
            <div className="space-y-3 pt-2">
              <div className="flex gap-3">
                {/* Quantity */}
                <div className="flex items-center border border-nool-sand rounded-xl bg-white px-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 text-nool-charcoal hover:text-nool-burgundy font-bold text-sm"
                  >
                    -
                  </button>
                  <span className="px-3 text-sm font-bold text-nool-charcoal">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 text-nool-charcoal hover:text-nool-burgundy font-bold text-sm"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-4 bg-nool-burgundy hover:bg-nool-burgundy-dark text-white text-xs font-semibold uppercase tracking-wider rounded-xl shadow-nool-md hover:shadow-nool-lg flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Saree Bag</span>
                </button>

                {/* Wishlist */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-4 rounded-xl border transition-all ${
                    inWishlist
                      ? 'border-nool-burgundy bg-nool-burgundy text-white'
                      : 'border-nool-sand bg-white text-nool-charcoal hover:border-nool-burgundy'
                  }`}
                  title="Wishlist"
                >
                  <Heart className={`w-4 h-4 ${inWishlist ? 'fill-white' : ''}`} />
                </button>
              </div>
            </div>

            {/* Pincode Delivery Estimator */}
            <div className="p-4 rounded-xl bg-nool-sand/30 border border-nool-sand space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-nool-charcoal uppercase tracking-wider">
                <Truck className="w-4 h-4 text-nool-gold-dark" />
                <span>Check Delivery Availability</span>
              </div>
              <form onSubmit={handleCheckPincode} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter 6-digit Pincode"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="flex-1 px-3 py-2 text-xs bg-white border border-nool-sand rounded-lg focus:outline-none focus:border-nool-burgundy font-mono"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-nool-charcoal hover:bg-nool-burgundy text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors"
                >
                  Check
                </button>
              </form>
              {pincodeStatus && (
                <p className="text-xs text-emerald-800 font-medium animate-fade-in">
                  {pincodeStatus}
                </p>
              )}
            </div>

            {/* Trust Assurances */}
            <div className="grid grid-cols-2 gap-3 text-[11px] text-nool-charcoal/80 pt-2">
              <div className="flex items-center gap-2 p-2 bg-white rounded-lg border border-nool-sand/60">
                <ShieldCheck className="w-4 h-4 text-nool-gold-dark shrink-0" />
                <span>100% Certified Silk Mark</span>
              </div>
              <div className="flex items-center gap-2 p-2 bg-white rounded-lg border border-nool-sand/60">
                <RefreshCw className="w-4 h-4 text-nool-gold-dark shrink-0" />
                <span>7-Day Hassle-Free Exchange</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Information Accordions */}
        <div className="max-w-4xl mx-auto mb-20 space-y-4">
          
          {/* 1. Saree Story & Inspiration */}
          <div className="rounded-2xl bg-white border border-nool-sand shadow-sm overflow-hidden">
            <button
              onClick={() => setOpenAccordion(openAccordion === 'story' ? null : 'story')}
              className="w-full p-5 text-left flex justify-between items-center font-serif text-xl font-medium text-nool-charcoal hover:bg-nool-sand/20 transition-colors"
            >
              <span>The Weave Story & Mythological Inspiration</span>
              {openAccordion === 'story' ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </button>
            {openAccordion === 'story' && (
              <div className="p-6 pt-0 border-t border-nool-sand/40 text-sm text-nool-charcoal/90 space-y-3 font-light leading-relaxed animate-fade-in">
                <p>{product.story}</p>
                <div className="p-4 bg-nool-sand/30 rounded-xl border border-nool-sand flex gap-3 items-start text-xs">
                  <Sparkles className="w-4 h-4 text-nool-gold-dark shrink-0 mt-0.5" />
                  <p>
                    <strong>Artisan Note:</strong> {product.artisanStory}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* 2. Fabric Specifications & Measurements */}
          <div className="rounded-2xl bg-white border border-nool-sand shadow-sm overflow-hidden">
            <button
              onClick={() => setOpenAccordion(openAccordion === 'specs' ? null : 'specs')}
              className="w-full p-5 text-left flex justify-between items-center font-serif text-xl font-medium text-nool-charcoal hover:bg-nool-sand/20 transition-colors"
            >
              <span>Fabric Specifications & Technical Details</span>
              {openAccordion === 'specs' ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </button>
            {openAccordion === 'specs' && (
              <div className="p-6 pt-0 border-t border-nool-sand/40 text-xs space-y-3 animate-fade-in">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3 bg-nool-cream/60 rounded-lg">
                    <span className="text-nool-muted uppercase font-mono text-[10px] block">Warp Yarn</span>
                    <span className="font-semibold text-nool-charcoal">{product.fabricDetails.warp}</span>
                  </div>
                  <div className="p-3 bg-nool-cream/60 rounded-lg">
                    <span className="text-nool-muted uppercase font-mono text-[10px] block">Weft Yarn</span>
                    <span className="font-semibold text-nool-charcoal">{product.fabricDetails.weft}</span>
                  </div>
                  <div className="p-3 bg-nool-cream/60 rounded-lg">
                    <span className="text-nool-muted uppercase font-mono text-[10px] block">Zari Type</span>
                    <span className="font-semibold text-nool-charcoal">{product.fabricDetails.zariType}</span>
                  </div>
                  <div className="p-3 bg-nool-cream/60 rounded-lg">
                    <span className="text-nool-muted uppercase font-mono text-[10px] block">Dimensions</span>
                    <span className="font-semibold text-nool-charcoal">{product.fabricDetails.length}</span>
                  </div>
                  <div className="p-3 bg-nool-cream/60 rounded-lg">
                    <span className="text-nool-muted uppercase font-mono text-[10px] block">Approximate Weight</span>
                    <span className="font-semibold text-nool-charcoal">{product.fabricDetails.weight}</span>
                  </div>
                  <div className="p-3 bg-nool-cream/60 rounded-lg">
                    <span className="text-nool-muted uppercase font-mono text-[10px] block">Geographical Origin</span>
                    <span className="font-semibold text-nool-charcoal">{product.fabricDetails.origin}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 3. Care & Preservation Guide */}
          <div className="rounded-2xl bg-white border border-nool-sand shadow-sm overflow-hidden">
            <button
              onClick={() => setOpenAccordion(openAccordion === 'care' ? null : 'care')}
              className="w-full p-5 text-left flex justify-between items-center font-serif text-xl font-medium text-nool-charcoal hover:bg-nool-sand/20 transition-colors"
            >
              <span>Wash & Heirloom Preservation Instructions</span>
              {openAccordion === 'care' ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </button>
            {openAccordion === 'care' && (
              <div className="p-6 pt-0 border-t border-nool-sand/40 text-xs space-y-2.5 animate-fade-in">
                {product.careInstructions.map((instruction, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-nool-charcoal">
                    <CheckCircle className="w-4 h-4 text-nool-gold shrink-0 mt-0.5" />
                    <span>{instruction}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related Handloom Sarees */}
        <div className="pt-12 border-t border-nool-sand">
          <div className="flex justify-between items-end mb-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-nool-gold-dark font-semibold">
                Harmonious Weaves
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif text-nool-charcoal font-medium">
                You May Also Cherish
              </h3>
            </div>
            <button
              onClick={() => navigateTo('collections')}
              className="text-xs font-semibold uppercase tracking-wider text-nool-burgundy hover:underline"
            >
              View Full Treasury
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
