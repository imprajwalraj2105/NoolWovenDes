import React from 'react';
import { Sparkles, ShieldCheck, Heart, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const Footer: React.FC = () => {
  const { navigateTo } = useStore();

  return (
    <footer className="bg-nool-burgundy-dark text-nool-cream border-t-2 border-nool-gold/40 relative overflow-hidden">
      {/* Background Motifs */}
      <div className="absolute inset-0 opacity-5 pointer-events-none saree-weave-bg" />

      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        
        {/* Top Heritage Seal & Mantra */}
        <div className="border-b border-nool-burgundy-light/60 pb-12 mb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-nool-gold animate-pulse" />
              <span className="text-2xl font-serif tracking-[0.25em] text-white">NOOL</span>
            </div>
            <p className="text-xs uppercase tracking-[0.3em] text-nool-gold-light font-medium">
              WOVEN STORIES • EST. 1974
            </p>
            <p className="text-sm font-serif italic text-nool-sand/90 max-w-md">
              "Every thread tells a story. Every saree, a legacy." Handwoven with pure natural fibers by generational master weavers across India.
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-wrap items-center justify-start lg:justify-end gap-6 text-xs text-nool-sand">
            <div className="flex items-center gap-3 bg-nool-burgundy/60 border border-nool-gold/30 px-4 py-2.5 rounded-lg">
              <ShieldCheck className="w-5 h-5 text-nool-gold" />
              <div>
                <p className="font-semibold text-white">100% Handloom Certified</p>
                <p className="text-[10px] text-nool-sand/80">Direct Silk Mark & Artisan Fair Trade</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-nool-burgundy/60 border border-nool-gold/30 px-4 py-2.5 rounded-lg">
              <Sparkles className="w-5 h-5 text-nool-gold" />
              <div>
                <p className="font-semibold text-white">Ethical Artisan Dignity</p>
                <p className="text-[10px] text-nool-sand/80">100% of weaving proceeds directly to families</p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Column Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          
          {/* Column 1: Collections */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-nool-gold font-mono font-semibold">
              Heritage Weaves
            </h4>
            <ul className="space-y-2.5 text-sm text-nool-sand/90">
              <li>
                <button
                  onClick={() => navigateTo('collections')}
                  className="hover:text-nool-gold-light transition-colors flex items-center gap-1 group"
                >
                  <span>Kanchipuram Pure Silk</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('collections')}
                  className="hover:text-nool-gold-light transition-colors flex items-center gap-1 group"
                >
                  <span>Chanderi Gossamer Silk Cotton</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('collections')}
                  className="hover:text-nool-gold-light transition-colors flex items-center gap-1 group"
                >
                  <span>UNESCO Heritage Jamdani</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('collections')}
                  className="hover:text-nool-gold-light transition-colors flex items-center gap-1 group"
                >
                  <span>Mangalagiri Nizam Cotton</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('collections')}
                  className="hover:text-nool-gold-light transition-colors flex items-center gap-1 group"
                >
                  <span>Wild Forest Tussar & Ghicha</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: The House of NOOL */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-nool-gold font-mono font-semibold">
              The House of NOOL
            </h4>
            <ul className="space-y-2.5 text-sm text-nool-sand/90">
              <li>
                <button onClick={() => navigateTo('about')} className="hover:text-nool-gold-light transition-colors">
                  Our Founding Story
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('about')} className="hover:text-nool-gold-light transition-colors">
                  Master Weavers & Clusters
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('about')} className="hover:text-nool-gold-light transition-colors">
                  The Pit Loom Process
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('about')} className="hover:text-nool-gold-light transition-colors">
                  Natural Dyes & Sustainability
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('contact')} className="hover:text-nool-gold-light transition-colors">
                  Book Virtual Saree Concierge
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Care & Services */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-nool-gold font-mono font-semibold">
              Bespoke Services
            </h4>
            <ul className="space-y-2.5 text-sm text-nool-sand/90">
              <li>
                <button onClick={() => navigateTo('contact')} className="hover:text-nool-gold-light transition-colors">
                  Custom Blouse Stitching & Fall Piko
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('contact')} className="hover:text-nool-gold-light transition-colors">
                  Heirloom Saree Preservation Guide
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('contact')} className="hover:text-nool-gold-light transition-colors">
                  Worldwide Insured Courier Tracking
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('contact')} className="hover:text-nool-gold-light transition-colors">
                  Bridal Trousseau Consultation
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('contact')} className="hover:text-nool-gold-light transition-colors">
                  Returns & Exchange Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Saree Concierge & Studio */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-nool-gold font-mono font-semibold">
              Heritage Studios
            </h4>
            <div className="space-y-3 text-xs text-nool-sand/90 leading-relaxed">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-nool-gold shrink-0 mt-0.5" />
                <span>NOOL Pavilion, 42 Kasturi Rangan Road, Alwarpet, Chennai 600018</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-nool-gold shrink-0" />
                <span>+91 (044) 2811-9876 / +91 98401 23456</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-nool-gold shrink-0" />
                <span>stories@noolwoven.com</span>
              </div>
              <div className="pt-2 flex items-center gap-3 text-nool-gold-light">
                <a
                  href="#instagram"
                  aria-label="Instagram"
                  className="p-2 bg-nool-burgundy/80 rounded-full hover:bg-nool-gold hover:text-nool-burgundy transition-all"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a
                  href="#facebook"
                  aria-label="Facebook"
                  className="p-2 bg-nool-burgundy/80 rounded-full hover:bg-nool-gold hover:text-nool-burgundy transition-all"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a
                  href="mailto:stories@noolwoven.com"
                  aria-label="Email"
                  className="p-2 bg-nool-burgundy/80 rounded-full hover:bg-nool-gold hover:text-nool-burgundy transition-all"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Handloom Love */}
        <div className="pt-8 border-t border-nool-burgundy-light/40 flex flex-col sm:flex-row items-center justify-between text-xs text-nool-sand/70 gap-4">
          <p>© {new Date().getFullYear()} NOOL-WOVEN STORIES. All handloom patterns copyright protected.</p>
          <div className="flex items-center gap-1">
            <span>Handcrafted with reverence for India’s weavers</span>
            <Heart className="w-3 h-3 text-nool-gold fill-nool-gold" />
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <a href="#privacy" className="hover:text-white">Privacy Policy</a>
            <span>•</span>
            <a href="#terms" className="hover:text-white">Terms of Heritage</a>
            <span>•</span>
            <a href="#shipping" className="hover:text-white">Shipping & Customs</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
