import React, { useState } from 'react';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight, Sparkles, Gift, ShieldCheck, Tag } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    removeFromCart,
    updateCartQuantity,
    cartSubtotal,
    cartTotal,
    discountPercent,
    couponCode,
    applyCoupon,
    giftWrap,
    setGiftWrap,
    formatPrice,
    navigateTo,
  } = useStore();

  const [inputCoupon, setInputCoupon] = useState('');
  const FREE_SHIPPING_THRESHOLD = 15000;
  const progressPercent = Math.min(100, (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCoupon) return;
    applyCoupon(inputCoupon);
    setInputCoupon('');
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    navigateTo('checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Dimmed Overlay */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 animate-fade-in"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-nool-cream shadow-2xl flex flex-col border-l border-nool-sand transform transition-transform duration-300 ease-in-out">
          
          {/* Drawer Header */}
          <div className="p-5 border-b border-nool-sand bg-nool-cream-light flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-nool-burgundy" />
              <h2 className="font-serif text-xl font-medium text-nool-charcoal">
                Your Saree Collection ({cart.length})
              </h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-nool-muted hover:text-nool-burgundy rounded-full hover:bg-nool-sand/50 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="px-5 py-3 bg-nool-sand/30 border-b border-nool-sand/60 text-xs">
            <div className="flex items-center justify-between mb-1.5 font-medium">
              {remainingForFreeShipping > 0 ? (
                <span className="text-nool-charcoal">
                  Add <span className="font-bold text-nool-burgundy">{formatPrice(remainingForFreeShipping)}</span> for Free Worldwide Shipping
                </span>
              ) : (
                <span className="text-emerald-700 flex items-center gap-1 font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  Unlocked Complimentary Insured Shipping!
                </span>
              )}
              <span className="text-nool-muted">{Math.round(progressPercent)}%</span>
            </div>
            <div className="w-full h-1.5 bg-nool-sand rounded-full overflow-hidden">
              <div
                className="h-full bg-nool-burgundy transition-all duration-500 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-nool-sand/40 flex items-center justify-center mx-auto text-nool-muted">
                  <ShoppingBag className="w-8 h-8 opacity-60" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-lg text-nool-charcoal">Your bag is empty</h3>
                  <p className="text-xs text-nool-muted max-w-xs mx-auto">
                    Explore our handwoven pure silk and fine cotton collections to begin your story.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    navigateTo('collections');
                  }}
                  className="px-6 py-2.5 bg-nool-burgundy hover:bg-nool-burgundy-dark text-nool-cream text-xs font-semibold uppercase tracking-wider rounded-lg shadow transition-all"
                >
                  Browse Handwoven Sarees
                </button>
              </div>
            ) : (
              cart.map((item) => {
                const itemBlouseExtra = item.selectedBlouseOption?.includes('+₹1,200') ? 1200 : 0;
                const unitPrice = item.product.price + itemBlouseExtra;

                return (
                  <div
                    key={`${item.product.id}-${item.selectedBlouseOption}`}
                    className="flex gap-4 p-3 bg-white rounded-xl border border-nool-sand/70 shadow-sm"
                  >
                    {/* Thumbnail */}
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-20 h-24 object-cover rounded-lg shrink-0 cursor-pointer bg-nool-sand/30"
                      onClick={() => {
                        setIsCartOpen(false);
                        navigateTo('product', item.product.slug);
                      }}
                    />

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="space-y-1">
                        <div className="flex justify-between items-start">
                          <h4
                            onClick={() => {
                              setIsCartOpen(false);
                              navigateTo('product', item.product.slug);
                            }}
                            className="font-serif text-sm font-medium text-nool-charcoal hover:text-nool-burgundy line-clamp-1 cursor-pointer"
                          >
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-nool-muted hover:text-red-700 transition-colors p-1"
                            title="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        
                        <p className="text-[11px] text-nool-muted">
                          {item.product.material} • {item.product.color}
                        </p>

                        {item.selectedBlouseOption && (
                          <p className="text-[10px] text-nool-burgundy font-medium bg-nool-sand/30 px-1.5 py-0.5 rounded inline-block">
                            {item.selectedBlouseOption}
                          </p>
                        )}
                      </div>

                      {/* Quantity & Unit Price */}
                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center border border-nool-sand rounded-lg overflow-hidden bg-nool-cream/50">
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                            className="p-1.5 hover:bg-nool-sand text-nool-charcoal"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold text-nool-charcoal">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                            className="p-1.5 hover:bg-nool-sand text-nool-charcoal"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-serif font-semibold text-sm text-nool-charcoal">
                          {formatPrice(unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Drawer Footer Summary (Only if cart not empty) */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-nool-sand bg-nool-cream-light space-y-4">
              
              {/* Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-nool-muted absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Enter Voucher (try LEGACY10)"
                    value={inputCoupon}
                    onChange={(e) => setInputCoupon(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-nool-sand rounded-lg focus:outline-none focus:border-nool-burgundy uppercase"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-nool-charcoal hover:bg-nool-burgundy text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors"
                >
                  Apply
                </button>
              </form>

              {couponCode && (
                <div className="flex items-center justify-between text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
                  <span>Voucher <strong>{couponCode}</strong> applied ({discountPercent}%)</span>
                  <span className="font-bold">
                    -{formatPrice((cartSubtotal * discountPercent) / 100)}
                  </span>
                </div>
              )}

              {/* Gift Wrap Toggle */}
              <label className="flex items-center justify-between text-xs text-nool-charcoal cursor-pointer p-2 bg-white rounded-lg border border-nool-sand/60">
                <div className="flex items-center gap-2">
                  <Gift className="w-4 h-4 text-nool-gold-dark" />
                  <span>Heirloom Silk Muslin Gift Box & Card (+₹250)</span>
                </div>
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                  className="accent-nool-burgundy w-4 h-4"
                />
              </label>

              {/* Cost Breakdown */}
              <div className="space-y-1.5 text-xs text-nool-muted border-t border-nool-sand/60 pt-3">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-nool-charcoal">{formatPrice(cartSubtotal)}</span>
                </div>
                {discountPercent > 0 && (
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>Heirloom Discount ({discountPercent}%)</span>
                    <span>-{formatPrice((cartSubtotal * discountPercent) / 100)}</span>
                  </div>
                )}
                {giftWrap && (
                  <div className="flex justify-between">
                    <span>Gift Box & Card</span>
                    <span className="text-nool-charcoal">{formatPrice(250)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Insured Shipping</span>
                  <span className="text-emerald-700 font-medium">
                    {cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 'FREE' : formatPrice(350)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-serif font-bold text-nool-charcoal pt-2 border-t border-nool-sand">
                  <span>Total Due</span>
                  <span className="text-nool-burgundy">{formatPrice(cartTotal)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleProceedToCheckout}
                className="w-full py-3.5 bg-nool-burgundy hover:bg-nool-burgundy-dark text-white text-sm font-semibold uppercase tracking-wider rounded-lg shadow-nool-md hover:shadow-nool-lg flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-nool-muted">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span>256-Bit Encrypted & 100% Guaranteed Silk Mark Certified</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
