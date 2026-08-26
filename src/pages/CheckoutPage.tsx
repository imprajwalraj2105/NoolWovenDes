import React, { useState } from 'react';
import {
  ShieldCheck,
  Truck,
  CreditCard,
  CheckCircle,
  ArrowRight,
  ShoppingBag,
  Sparkles,
  Gift,
  Printer,
  ChevronLeft,
  Lock,
  Tag
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useStore } from '../context/StoreContext';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    cartTotal,
    discountPercent,
    couponCode,
    applyCoupon,
    giftWrap,
    setGiftWrap,
    formatPrice,
    clearCart,
    navigateTo,
  } = useStore();

  const [step, setStep] = useState<'shipping' | 'payment' | 'confirmed'>('shipping');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking' | 'cod'>('upi');
  const [couponInput, setCouponInput] = useState('');
  const [placedOrderId, setPlacedOrderId] = useState<string>('');

  // Shipping Form Data
  const [shippingData, setShippingData] = useState({
    firstName: 'Priyanka',
    lastName: 'Sundaram',
    email: 'priyanka.sundaram@heritage.in',
    phone: '+91 98401 54321',
    address: 'Apartment 4B, Heritage Palms, 18 Boat Club Road',
    landmark: 'Near Madras Club',
    city: 'Chennai',
    state: 'Tamil Nadu',
    pincode: '600028',
    giftMessage: 'Happy Wedding Anniversary, dearest Ma! Crafted with pure love.',
  });

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput) return;
    applyCoupon(couponInput);
    setCouponInput('');
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const orderId = `NW-ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    setPlacedOrderId(orderId);
    setStep('confirmed');

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#58111A', '#C5A059', '#E8D4A2', '#18301B'],
      });
    } catch (e) {
      console.log(e);
    }

    clearCart();
  };

  if (step === 'confirmed') {
    return (
      <div className="min-h-screen bg-nool-cream saree-weave-bg py-12 sm:py-20">
        <div className="max-w-2xl mx-auto px-4 text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-nool-sm">
            <CheckCircle className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest text-nool-gold-dark font-mono font-semibold">
              Order Confirmed & Sealed
            </span>
            <h1 className="text-3xl sm:text-4xl font-serif text-nool-charcoal font-normal">
              Thank You, {shippingData.firstName}!
            </h1>
            <p className="text-sm text-nool-muted font-light max-w-md mx-auto">
              Your handwoven heirloom is being carefully inspected, packed in our breathable pure muslin box, and prepared for dispatch.
            </p>
          </div>

          {/* Receipt Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-nool-sand shadow-nool-md text-left space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-nool-sand">
              <div>
                <p className="text-xs text-nool-muted font-mono uppercase">Order Reference</p>
                <p className="font-mono text-base font-bold text-nool-charcoal">{placedOrderId}</p>
              </div>
              <span className="px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-semibold rounded-full border border-emerald-200">
                Payment Verified ({paymentMethod.toUpperCase()})
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className="text-nool-muted">Estimated Delivery</p>
                <p className="font-semibold text-nool-charcoal">3 - 4 Business Days</p>
              </div>
              <div>
                <p className="text-nool-muted">Courier Partner</p>
                <p className="font-semibold text-nool-charcoal">BlueDart Insured Air Express</p>
              </div>
              <div className="col-span-2 pt-2 border-t border-nool-sand/50">
                <p className="text-nool-muted">Delivery Address</p>
                <p className="font-medium text-nool-charcoal">
                  {shippingData.address}, {shippingData.city}, {shippingData.state} - {shippingData.pincode}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-nool-sand/80 flex items-center justify-between text-xs text-nool-muted">
              <span>Order confirmation sent to {shippingData.email}</span>
              <button
                onClick={() => window.print()}
                className="flex items-center gap-1.5 text-nool-burgundy font-semibold hover:underline"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Receipt</span>
              </button>
            </div>
          </div>

          <div className="pt-4 flex justify-center gap-4">
            <button
              onClick={() => navigateTo('collections')}
              className="px-8 py-3.5 bg-nool-burgundy hover:bg-nool-burgundy-dark text-white text-xs font-semibold uppercase tracking-wider rounded-xl shadow transition-all"
            >
              Continue Exploring Sarees
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-nool-cream saree-weave-bg py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Steps Indicator */}
        <div className="mb-10 text-center max-w-xl mx-auto space-y-4">
          <h1 className="text-3xl sm:text-4xl font-serif text-nool-charcoal font-normal">
            Secure Heirloom Checkout
          </h1>
          <div className="flex items-center justify-center gap-4 text-xs font-mono font-semibold uppercase">
            <span
              className={`flex items-center gap-1.5 ${
                step === 'shipping' ? 'text-nool-burgundy' : 'text-emerald-700'
              }`}
            >
              <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center text-[10px]">
                1
              </span>
              <span>Shipping</span>
            </span>
            <span className="w-8 h-px bg-nool-sand-dark" />
            <span
              className={`flex items-center gap-1.5 ${
                step === 'payment' ? 'text-nool-burgundy' : 'text-nool-muted'
              }`}
            >
              <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center text-[10px]">
                2
              </span>
              <span>Payment</span>
            </span>
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-nool-sand max-w-md mx-auto p-8 space-y-4">
            <ShoppingBag className="w-12 h-12 text-nool-muted mx-auto" />
            <h3 className="font-serif text-xl text-nool-charcoal">Your bag is currently empty</h3>
            <button
              onClick={() => navigateTo('collections')}
              className="px-6 py-2.5 bg-nool-burgundy text-white text-xs font-semibold uppercase tracking-wider rounded-lg"
            >
              Explore Collections
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left 7 Columns: Form Area */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-nool-sand shadow-nool-sm">
              {step === 'shipping' ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setStep('payment');
                  }}
                  className="space-y-6 text-xs"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-nool-sand">
                    <h3 className="font-serif text-xl font-medium text-nool-charcoal">
                      Delivery Address
                    </h3>
                    <span className="text-nool-muted font-mono text-[11px]">* Required</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-nool-charcoal font-semibold uppercase">First Name *</label>
                      <input
                        type="text"
                        required
                        value={shippingData.firstName}
                        onChange={(e) => setShippingData({ ...shippingData, firstName: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-nool-cream/40 border border-nool-sand rounded-xl text-xs"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-nool-charcoal font-semibold uppercase">Last Name *</label>
                      <input
                        type="text"
                        required
                        value={shippingData.lastName}
                        onChange={(e) => setShippingData({ ...shippingData, lastName: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-nool-cream/40 border border-nool-sand rounded-xl text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-nool-charcoal font-semibold uppercase">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={shippingData.email}
                        onChange={(e) => setShippingData({ ...shippingData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-nool-cream/40 border border-nool-sand rounded-xl text-xs"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-nool-charcoal font-semibold uppercase">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={shippingData.phone}
                        onChange={(e) => setShippingData({ ...shippingData, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-nool-cream/40 border border-nool-sand rounded-xl text-xs"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-nool-charcoal font-semibold uppercase">Street Address / Apartment *</label>
                    <input
                      type="text"
                      required
                      value={shippingData.address}
                      onChange={(e) => setShippingData({ ...shippingData, address: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-nool-cream/40 border border-nool-sand rounded-xl text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-nool-charcoal font-semibold uppercase">City *</label>
                      <input
                        type="text"
                        required
                        value={shippingData.city}
                        onChange={(e) => setShippingData({ ...shippingData, city: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-nool-cream/40 border border-nool-sand rounded-xl text-xs"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-nool-charcoal font-semibold uppercase">State *</label>
                      <input
                        type="text"
                        required
                        value={shippingData.state}
                        onChange={(e) => setShippingData({ ...shippingData, state: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-nool-cream/40 border border-nool-sand rounded-xl text-xs"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-nool-charcoal font-semibold uppercase">PIN Code *</label>
                      <input
                        type="text"
                        required
                        value={shippingData.pincode}
                        onChange={(e) => setShippingData({ ...shippingData, pincode: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-nool-cream/40 border border-nool-sand rounded-xl text-xs"
                      />
                    </div>
                  </div>

                  {/* Gift message input */}
                  {giftWrap && (
                    <div className="space-y-1.5 pt-2">
                      <label className="text-nool-charcoal font-semibold uppercase flex items-center gap-1.5">
                        <Gift className="w-3.5 h-3.5 text-nool-gold-dark" />
                        <span>Handwritten Calligraphy Gift Message Card</span>
                      </label>
                      <textarea
                        rows={2}
                        value={shippingData.giftMessage}
                        onChange={(e) => setShippingData({ ...shippingData, giftMessage: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-nool-cream/40 border border-nool-sand rounded-xl text-xs"
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-4 bg-nool-burgundy hover:bg-nool-burgundy-dark text-white font-semibold uppercase tracking-wider rounded-xl shadow-nool-md transition-all flex items-center justify-center gap-2"
                  >
                    <span>Proceed to Payment Method</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <form onSubmit={handlePlaceOrder} className="space-y-6 text-xs">
                  <div className="flex items-center justify-between pb-3 border-b border-nool-sand">
                    <button
                      type="button"
                      onClick={() => setStep('shipping')}
                      className="flex items-center gap-1 text-nool-burgundy font-semibold hover:underline"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Back to Shipping</span>
                    </button>
                    <div className="flex items-center gap-1 text-emerald-700 font-mono text-[11px]">
                      <Lock className="w-3.5 h-3.5" />
                      <span>256-Bit SSL Secured</span>
                    </div>
                  </div>

                  <h3 className="font-serif text-xl font-medium text-nool-charcoal">
                    Select Payment Method
                  </h3>

                  {/* Payment Options */}
                  <div className="space-y-3">
                    <label
                      onClick={() => setPaymentMethod('upi')}
                      className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                        paymentMethod === 'upi'
                          ? 'border-nool-burgundy bg-nool-burgundy-subtle/50 ring-1 ring-nool-burgundy'
                          : 'border-nool-sand hover:bg-nool-cream/40'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input type="radio" checked={paymentMethod === 'upi'} onChange={() => {}} className="accent-nool-burgundy" />
                        <div>
                          <p className="font-semibold text-nool-charcoal">Instant UPI (GPay / PhonePe / Paytm / QR)</p>
                          <p className="text-[10px] text-nool-muted">Zero transaction surcharge</p>
                        </div>
                      </div>
                      <Sparkles className="w-4 h-4 text-nool-gold-dark" />
                    </label>

                    <label
                      onClick={() => setPaymentMethod('card')}
                      className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                        paymentMethod === 'card'
                          ? 'border-nool-burgundy bg-nool-burgundy-subtle/50 ring-1 ring-nool-burgundy'
                          : 'border-nool-sand hover:bg-nool-cream/40'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input type="radio" checked={paymentMethod === 'card'} onChange={() => {}} className="accent-nool-burgundy" />
                        <div>
                          <p className="font-semibold text-nool-charcoal">Credit / Debit Card (Visa, MasterCard, Amex)</p>
                          <p className="text-[10px] text-nool-muted">International cards supported</p>
                        </div>
                      </div>
                      <CreditCard className="w-4 h-4 text-nool-gold-dark" />
                    </label>

                    <label
                      onClick={() => setPaymentMethod('cod')}
                      className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                        paymentMethod === 'cod'
                          ? 'border-nool-burgundy bg-nool-burgundy-subtle/50 ring-1 ring-nool-burgundy'
                          : 'border-nool-sand hover:bg-nool-cream/40'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input type="radio" checked={paymentMethod === 'cod'} onChange={() => {}} className="accent-nool-burgundy" />
                        <div>
                          <p className="font-semibold text-nool-charcoal">Cash on Delivery (Pan-India)</p>
                          <p className="text-[10px] text-nool-muted">Verify pure silk mark before cash payment</p>
                        </div>
                      </div>
                      <Truck className="w-4 h-4 text-nool-gold-dark" />
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-nool-burgundy hover:bg-nool-burgundy-dark text-white font-semibold uppercase tracking-wider rounded-xl shadow-nool-md transition-all flex items-center justify-center gap-2"
                  >
                    <Lock className="w-4 h-4" />
                    <span>Authorize & Place Heirloom Order ({formatPrice(cartTotal)})</span>
                  </button>
                </form>
              )}
            </div>

            {/* Right 5 Columns: Summary */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-3xl p-6 border border-nool-sand shadow-nool-sm space-y-5">
                <h3 className="font-serif text-xl font-medium text-nool-charcoal pb-3 border-b border-nool-sand">
                  Order Summary ({cart.length} Saree{cart.length > 1 ? 's' : ''})
                </h3>

                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={`${item.product.id}-${item.selectedBlouseOption}`} className="flex gap-3 text-xs">
                      <img src={item.product.images[0]} alt="" className="w-14 h-16 object-cover rounded-lg shrink-0" />
                      <div className="flex-1">
                        <h4 className="font-serif font-medium text-nool-charcoal line-clamp-1">{item.product.name}</h4>
                        <p className="text-[10px] text-nool-muted">Qty: {item.quantity} • {item.product.color}</p>
                        <span className="font-serif font-semibold text-nool-burgundy">{formatPrice(item.product.price * item.quantity)}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Voucher Box */}
                <form onSubmit={handleApplyCoupon} className="flex gap-2 pt-2 border-t border-nool-sand/60">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-nool-muted absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Coupon (e.g. LEGACY10)"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 text-xs bg-nool-cream/40 border border-nool-sand rounded-lg uppercase"
                    />
                  </div>
                  <button type="submit" className="px-3 py-2 bg-nool-charcoal text-white text-xs font-semibold rounded-lg uppercase">
                    Apply
                  </button>
                </form>

                {couponCode && (
                  <div className="text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200 flex justify-between">
                    <span>Voucher {couponCode} applied</span>
                    <span>-{discountPercent}%</span>
                  </div>
                )}

                <div className="space-y-2 text-xs text-nool-muted pt-3 border-t border-nool-sand/60">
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
                      <span>Muslin Gift Box & Card</span>
                      <span>{formatPrice(250)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Insured Courier</span>
                    <span className="text-emerald-700 font-medium">FREE</span>
                  </div>
                  <div className="flex justify-between text-base font-serif font-bold text-nool-charcoal pt-3 border-t border-nool-sand">
                    <span>Total Amount</span>
                    <span className="text-nool-burgundy text-xl">{formatPrice(cartTotal)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
