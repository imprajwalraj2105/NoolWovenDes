import React, { useState } from 'react';
import { X, User, Package, MapPin, Sparkles, Heart, Shield, LogOut, Check } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const AccountModal: React.FC = () => {
  const { isAccountOpen, setIsAccountOpen, wishlistProducts, formatPrice, navigateTo, showToast } = useStore();
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'addresses'>('profile');
  const [isSaved, setIsSaved] = useState(false);

  const [profile, setProfile] = useState({
    name: 'Priyanka Sundaram',
    email: 'priyanka.sundaram@heritage.in',
    phone: '+91 98401 54321',
    favoriteMaterial: 'Pure Kanchipuram Silk',
    blouseBustSize: '36 inches',
  });

  if (!isAccountOpen) return null;

  const mockOrders = [
    {
      id: 'NW-ORD-88291',
      date: '14 Feb 2026',
      status: 'Handcrafted & Delivered',
      sareeName: 'Suryakanti Crimson Kanchipuram Pure Silk',
      amount: 18450,
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=400&q=80',
      tracking: 'BLUEDART #IN982710189',
    },
    {
      id: 'NW-ORD-77104',
      date: '02 Jan 2026',
      status: 'Delivered in Muslin Box',
      sareeName: 'Mangalagiri Mustard & Maroon Nizam Border Cotton',
      amount: 4950,
      image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=400&q=80',
      tracking: 'DELHIVERY #DL772091',
    },
  ];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    showToast({
      title: 'Profile Updated',
      description: 'Your tailoring measurements and preferences have been saved.',
      type: 'success',
    });
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        onClick={() => setIsAccountOpen(false)}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity animate-fade-in"
      />

      <div className="flex min-h-full items-center justify-center p-4 sm:p-6 text-center">
        <div className="relative transform overflow-hidden rounded-2xl bg-nool-cream text-left shadow-2xl transition-all sm:my-8 w-full max-w-2xl border border-nool-sand">
          
          {/* Header */}
          <div className="p-6 border-b border-nool-sand bg-nool-cream-light flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-nool-burgundy text-white flex items-center justify-center font-serif text-lg font-bold">
                PS
              </div>
              <div>
                <h3 className="font-serif text-xl font-medium text-nool-charcoal">Priyanka Sundaram</h3>
                <p className="text-xs text-nool-gold-dark font-mono">NOOL Heritage Circle Patron • Level II</p>
              </div>
            </div>
            <button
              onClick={() => setIsAccountOpen(false)}
              className="p-2 text-nool-muted hover:text-nool-burgundy rounded-full hover:bg-nool-sand/50"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-nool-sand bg-white text-xs font-semibold uppercase tracking-wider">
            <button
              onClick={() => setActiveTab('profile')}
              className={`flex-1 py-3 px-4 text-center transition-colors border-b-2 flex items-center justify-center gap-2 ${
                activeTab === 'profile'
                  ? 'border-nool-burgundy text-nool-burgundy bg-nool-burgundy-subtle/30'
                  : 'border-transparent text-nool-muted hover:text-nool-charcoal'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Patron Profile</span>
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`flex-1 py-3 px-4 text-center transition-colors border-b-2 flex items-center justify-center gap-2 ${
                activeTab === 'orders'
                  ? 'border-nool-burgundy text-nool-burgundy bg-nool-burgundy-subtle/30'
                  : 'border-transparent text-nool-muted hover:text-nool-charcoal'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>Heirloom Orders (2)</span>
            </button>
            <button
              onClick={() => setActiveTab('addresses')}
              className={`flex-1 py-3 px-4 text-center transition-colors border-b-2 flex items-center justify-center gap-2 ${
                activeTab === 'addresses'
                  ? 'border-nool-burgundy text-nool-burgundy bg-nool-burgundy-subtle/30'
                  : 'border-transparent text-nool-muted hover:text-nool-charcoal'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Saved Addresses</span>
            </button>
          </div>

          {/* Body */}
          <div className="p-6 max-h-[60vh] overflow-y-auto">
            {activeTab === 'profile' && (
              <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-nool-charcoal font-semibold uppercase">Full Name</label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-nool-sand rounded-lg focus:outline-none focus:border-nool-burgundy text-xs"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-nool-charcoal font-semibold uppercase">Email Address</label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-nool-sand rounded-lg focus:outline-none focus:border-nool-burgundy text-xs"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-nool-charcoal font-semibold uppercase">Mobile / WhatsApp</label>
                    <input
                      type="text"
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-nool-sand rounded-lg focus:outline-none focus:border-nool-burgundy text-xs"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-nool-charcoal font-semibold uppercase">Preferred Fabric</label>
                    <input
                      type="text"
                      value={profile.favoriteMaterial}
                      onChange={(e) => setProfile({ ...profile, favoriteMaterial: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-nool-sand rounded-lg focus:outline-none focus:border-nool-burgundy text-xs"
                    />
                  </div>
                </div>

                <div className="p-3 bg-nool-sand/30 rounded-lg border border-nool-sand space-y-1 text-xs">
                  <div className="flex items-center gap-1.5 font-semibold text-nool-burgundy">
                    <Sparkles className="w-3.5 h-3.5 text-nool-gold-dark" />
                    <span>Saved Tailoring Dimensions (For Custom Blouses)</span>
                  </div>
                  <p className="text-[11px] text-nool-muted">
                    Bust: 36" • Waist: 30" • Shoulder: 14.5" • Sleeve Length: 11" (Elbow length)
                  </p>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-nool-burgundy hover:bg-nool-burgundy-dark text-white font-semibold uppercase tracking-wider rounded-lg transition-all flex items-center gap-2"
                  >
                    {isSaved ? <Check className="w-4 h-4" /> : null}
                    <span>{isSaved ? 'Saved' : 'Update Preferences'}</span>
                  </button>
                </div>
              </form>
            )}

            {activeTab === 'orders' && (
              <div className="space-y-3">
                {mockOrders.map((ord) => (
                  <div key={ord.id} className="p-4 bg-white rounded-xl border border-nool-sand/70 flex gap-4 items-center">
                    <img src={ord.image} alt={ord.sareeName} className="w-16 h-20 object-cover rounded-lg shrink-0" />
                    <div className="flex-1 text-xs space-y-1">
                      <div className="flex justify-between items-start">
                        <span className="font-mono text-nool-muted text-[10px]">{ord.id}</span>
                        <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                          {ord.status}
                        </span>
                      </div>
                      <h4 className="font-serif text-sm font-medium text-nool-charcoal">{ord.sareeName}</h4>
                      <div className="flex justify-between items-center text-nool-muted text-[11px]">
                        <span>Ordered on {ord.date}</span>
                        <span className="font-serif font-bold text-nool-burgundy text-sm">{formatPrice(ord.amount)}</span>
                      </div>
                      <p className="text-[10px] text-nool-gold-dark font-mono">{ord.tracking}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'addresses' && (
              <div className="space-y-3 text-xs">
                <div className="p-4 bg-white rounded-xl border-2 border-nool-burgundy/40 relative">
                  <span className="absolute top-3 right-3 px-2 py-0.5 bg-nool-burgundy text-white text-[10px] font-bold rounded uppercase">
                    Default
                  </span>
                  <p className="font-semibold text-nool-charcoal text-sm">Priyanka Sundaram</p>
                  <p className="text-nool-charcoal/80 mt-1">
                    Apartment 4B, Heritage Palms, 18 Boat Club Road, RA Puram, Chennai - 600028
                  </p>
                  <p className="text-nool-muted mt-1">Phone: +91 98401 54321</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
