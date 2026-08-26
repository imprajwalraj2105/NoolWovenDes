import React, { useState } from 'react';
import { Mail, Sparkles, Check, ArrowRight, Gift } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const NewsletterSection: React.FC = () => {
  const { showToast } = useStore();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setIsSubscribed(true);
    showToast({
      title: 'Welcome to the NOOL Circle! ✨',
      description: 'Use code "LEGACY10" for 10% off your first heirloom purchase.',
      type: 'success',
    });
  };

  return (
    <section className="py-20 bg-nool-burgundy text-nool-cream relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-10 saree-weave-bg pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-nool-gold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
        
        {/* Brand Icon */}
        <div className="w-12 h-12 rounded-full bg-nool-gold/20 border border-nool-gold/40 flex items-center justify-center mx-auto text-nool-gold-light">
          <Sparkles className="w-6 h-6" />
        </div>

        {/* Headlines */}
        <div className="space-y-2 max-w-xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white font-normal">
            Join Our Story
          </h2>
          <p className="text-sm sm:text-base text-nool-sand/90 font-light leading-relaxed">
            Receive private preview invitations for limited loom releases, master artisan journals, and exclusive trousseau invitations.
          </p>
        </div>

        {/* Subscription Form or Success Voucher Box */}
        {!isSubscribed ? (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-3">
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Mail className="w-4 h-4 text-nool-sand/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="Enter your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-white/10 border border-nool-gold/30 text-white placeholder:text-nool-sand/60 text-sm focus:outline-none focus:border-nool-gold focus:bg-white/15 transition-all"
                />
              </div>
              <button
                type="submit"
                className="px-8 py-3.5 bg-nool-gold hover:bg-nool-gold-light text-nool-charcoal text-xs font-semibold uppercase tracking-wider rounded-xl shadow-lg transition-all duration-200 shrink-0 flex items-center justify-center gap-2"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[11px] text-nool-sand/70 font-light">
              We honor your privacy with reverence. Unsubscribe anytime with one click.
            </p>
          </form>
        ) : (
          <div className="max-w-md mx-auto p-6 bg-white/10 rounded-2xl border border-nool-gold/50 backdrop-blur-md space-y-2 animate-fade-in">
            <div className="flex items-center justify-center gap-2 text-nool-gold-light font-serif text-lg">
              <Gift className="w-5 h-5 text-nool-gold" />
              <span>Welcome to the Heirloom Circle</span>
            </div>
            <p className="text-xs text-nool-sand">
              Your 10% welcome coupon has been issued:
            </p>
            <div className="inline-block px-4 py-1.5 bg-nool-gold text-nool-charcoal font-mono font-bold text-sm tracking-wider rounded border border-white">
              LEGACY10
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
