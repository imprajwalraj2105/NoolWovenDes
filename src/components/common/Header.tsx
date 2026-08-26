import React, { useState, useEffect } from 'react';
import { Search, Heart, ShoppingBag, User, Menu, X, Globe, Sparkles, BookOpen } from 'lucide-react';
import { useStore, CURRENCY_RATES } from '../../context/StoreContext';
import { CurrencyCode } from '../../types';

export const Header: React.FC = () => {
  const {
    currentPage,
    navigateTo,
    cartCount,
    setIsCartOpen,
    wishlistIds,
    currency,
    setCurrency,
    setIsSearchOpen,
    setIsDrapeGuideOpen,
    setIsAccountOpen,
  } = useStore();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: 'home' },
    { name: 'Collections', path: 'collections' },
    { name: 'About & Artisans', path: 'about' },
    { name: 'Why NOOL', path: 'home#why-nool' },
    { name: 'Saree Concierge', path: 'contact' },
  ];

  const handleNavClick = (path: string) => {
    setMobileMenuOpen(false);
    if (path.includes('#why-nool')) {
      navigateTo('home');
      setTimeout(() => {
        const el = document.getElementById('why-nool');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      navigateTo(path);
    }
  };

  return (
    <>
      {/* Top Heritage Notice Bar */}
      <div className="bg-nool-burgundy text-nool-cream text-[11px] sm:text-xs py-1.5 px-4 font-light tracking-wider uppercase border-b border-nool-gold/20">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="hidden sm:flex items-center gap-2 text-nool-gold-light">
            <Sparkles className="w-3 h-3 text-nool-gold" />
            <span>Handloom Certified Heritage • 100% Pure Natural Fibers</span>
          </div>
          <div className="mx-auto sm:mx-0 text-center text-nool-sand">
            Complimentary Insured Shipping Pan-India & Worldwide on orders above ₹15,000
          </div>
          <div className="hidden lg:flex items-center gap-4 text-nool-cream/80">
            <button
              onClick={() => setIsDrapeGuideOpen(true)}
              className="hover:text-nool-gold-light flex items-center gap-1 text-[11px] transition-colors"
            >
              <BookOpen className="w-3 h-3 text-nool-gold" />
              <span>Draping Guide</span>
            </button>
            <div className="flex items-center gap-1">
              <Globe className="w-3 h-3 text-nool-gold" />
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="bg-transparent text-nool-cream border-none text-[11px] cursor-pointer focus:outline-none pr-1"
              >
                {Object.keys(CURRENCY_RATES).map((c) => (
                  <option key={c} value={c} className="bg-nool-charcoal text-white">
                    {c} ({CURRENCY_RATES[c as CurrencyCode].symbol})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-nool-cream/95 backdrop-blur-md shadow-nool-sm py-3.5 border-b border-nool-sand'
            : 'bg-nool-cream/90 backdrop-blur-sm py-5 border-b border-nool-sand/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            
            {/* Mobile Menu Button */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 -ml-2 text-nool-charcoal hover:text-nool-burgundy focus:outline-none"
                aria-label="Toggle navigation"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            {/* Brand Logo & Wordmark */}
            <div className="flex items-center">
              <button
                onClick={() => navigateTo('home')}
                className="group flex flex-col items-start text-left focus:outline-none"
              >
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-nool-burgundy group-hover:bg-nool-gold transition-colors duration-300" />
                  <span className="text-xl sm:text-2xl lg:text-2xl font-serif tracking-[0.25em] font-medium text-nool-charcoal group-hover:text-nool-burgundy transition-colors">
                    NOOL
                  </span>
                </div>
                <span className="text-[9px] sm:text-[10px] tracking-[0.35em] text-nool-gold-dark font-sans uppercase font-medium pl-4 -mt-1">
                  WOVEN STORIES
                </span>
              </button>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
              {navLinks.map((link) => {
                const isActive = currentPage === link.path;
                return (
                  <button
                    key={link.name}
                    onClick={() => handleNavClick(link.path)}
                    className={`relative py-1 text-sm font-medium tracking-wider uppercase transition-colors duration-200 ${
                      isActive
                        ? 'text-nool-burgundy font-semibold'
                        : 'text-nool-charcoal/80 hover:text-nool-burgundy'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-nool-burgundy rounded-full animate-fade-in" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Header Right Action Icons */}
            <div className="flex items-center gap-2 sm:gap-4">
              {/* Search Icon */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-nool-charcoal hover:text-nool-burgundy hover:bg-nool-sand/40 rounded-full transition-all duration-200"
                title="Search handwoven sarees (Ctrl+K)"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Wishlist Icon */}
              <button
                onClick={() => navigateTo('wishlist')}
                className="relative p-2 text-nool-charcoal hover:text-nool-burgundy hover:bg-nool-sand/40 rounded-full transition-all duration-200"
                title="Saved Wishlist"
                aria-label="Wishlist"
              >
                <Heart className={`w-5 h-5 ${wishlistIds.length > 0 ? 'text-nool-burgundy fill-nool-burgundy/20' : ''}`} />
                {wishlistIds.length > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-nool-burgundy text-nool-cream text-[10px] font-bold rounded-full flex items-center justify-center shadow">
                    {wishlistIds.length}
                  </span>
                )}
              </button>

              {/* Cart Drawer Trigger */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-nool-charcoal hover:text-nool-burgundy hover:bg-nool-sand/40 rounded-full transition-all duration-200"
                title="Shopping Bag"
                aria-label="Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-nool-gold text-nool-charcoal text-[10px] font-bold rounded-full flex items-center justify-center shadow animate-bounce">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Account / Profile Icon */}
              <button
                onClick={() => setIsAccountOpen(true)}
                className="hidden sm:flex p-2 text-nool-charcoal hover:text-nool-burgundy hover:bg-nool-sand/40 rounded-full transition-all duration-200"
                title="Account & Orders"
                aria-label="User Account"
              >
                <User className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-nool-cream border-t border-nool-sand px-6 py-6 space-y-4 animate-fade-in shadow-xl">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.path)}
                  className="text-left text-base font-serif font-medium text-nool-charcoal hover:text-nool-burgundy py-1.5 border-b border-nool-sand/40"
                >
                  {link.name}
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-nool-sand flex items-center justify-between text-xs text-nool-muted">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsDrapeGuideOpen(true);
                }}
                className="flex items-center gap-1.5 text-nool-burgundy font-medium"
              >
                <BookOpen className="w-4 h-4" />
                <span>Illustrated Drape Guide</span>
              </button>

              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-nool-gold" />
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  className="bg-nool-sand/40 rounded px-2 py-1 text-xs"
                >
                  {Object.keys(CURRENCY_RATES).map((c) => (
                    <option key={c} value={c}>
                      {c} ({CURRENCY_RATES[c as CurrencyCode].symbol})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
