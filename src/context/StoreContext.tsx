import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import { Product, CartItem, CurrencyCode, CurrencyRate, FilterState, ToastMessage } from '../types';
import { productsData } from '../data/productsData';

export const CURRENCY_RATES: Record<CurrencyCode, CurrencyRate> = {
  INR: { code: 'INR', symbol: '₹', rate: 1, label: 'INR (₹)' },
  USD: { code: 'USD', symbol: '$', rate: 0.012, label: 'USD ($)' },
  EUR: { code: 'EUR', symbol: '€', rate: 0.011, label: 'EUR (€)' },
  GBP: { code: 'GBP', symbol: '£', rate: 0.0095, label: 'GBP (£)' },
};

export const INITIAL_FILTERS: FilterState = {
  searchQuery: '',
  category: 'all',
  materials: [],
  occasions: [],
  weaves: [],
  colors: [],
  priceRange: [0, 35000],
  sortBy: 'featured',
  onlyInStock: false,
};

interface StoreContextType {
  // Navigation
  currentPage: string;
  currentProductSlug: string | null;
  navigateTo: (page: string, productSlug?: string) => void;
  
  // Cart
  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (product: Product, quantity?: number, blouseOption?: 'Unstitched (Standard)' | 'Custom Tailored Stitching (+₹1,200)') => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  couponCode: string;
  discountPercent: number;
  applyCoupon: (code: string) => boolean;
  giftWrap: boolean;
  setGiftWrap: (val: boolean) => void;
  cartTotal: number;
  
  // Wishlist
  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  wishlistProducts: Product[];
  
  // Currency
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  formatPrice: (amountInINR: number) => string;
  
  // Search & Filters
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  filterState: FilterState;
  setFilterState: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  
  // Modals
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  isDrapeGuideOpen: boolean;
  setIsDrapeGuideOpen: (open: boolean) => void;
  isAccountOpen: boolean;
  setIsAccountOpen: (open: boolean) => void;
  
  // Toasts
  toasts: ToastMessage[];
  showToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;

  // Products lookup helper
  getProductBySlug: (slug: string) => Product | undefined;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Navigation State
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [currentProductSlug, setCurrentProductSlug] = useState<string | null>(null);

  // Cart State (Persisted)
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('nool_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [giftWrap, setGiftWrap] = useState(false);

  // Wishlist State (Persisted)
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('nool_wishlist');
      return saved ? JSON.parse(saved) : ['nool-101', 'nool-104'];
    } catch {
      return ['nool-101', 'nool-104'];
    }
  });

  // Currency State
  const [currency, setCurrency] = useState<CurrencyCode>('INR');

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [filterState, setFilterState] = useState<FilterState>(INITIAL_FILTERS);

  // Modals
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isDrapeGuideOpen, setIsDrapeGuideOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem('nool_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('nool_wishlist', JSON.stringify(wishlistIds));
    } catch (e) {
      console.error(e);
    }
  }, [wishlistIds]);

  // Handle URL hash navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash.startsWith('product/')) {
        const slug = hash.replace('product/', '');
        setCurrentPage('product');
        setCurrentProductSlug(slug);
      } else if (hash) {
        setCurrentPage(hash);
      } else {
        setCurrentPage('home');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: string, productSlug?: string) => {
    if (page === 'product' && productSlug) {
      window.location.hash = `product/${productSlug}`;
      setCurrentPage('product');
      setCurrentProductSlug(productSlug);
    } else {
      window.location.hash = page;
      setCurrentPage(page);
      setCurrentProductSlug(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = Math.random().toString(36).substring(2, 9);
    const newToast: ToastMessage = { ...toast, id };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addToCart = (
    product: Product,
    quantity = 1,
    blouseOption: 'Unstitched (Standard)' | 'Custom Tailored Stitching (+₹1,200)' = 'Unstitched (Standard)'
  ) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id && item.selectedBlouseOption === blouseOption);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.selectedBlouseOption === blouseOption
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity, selectedBlouseOption: blouseOption }];
    });

    showToast({
      title: 'Added to Saree Bag',
      description: `${product.name} has been added to your collection.`,
      type: 'success',
      image: product.images[0],
      actionText: 'View Bag',
      onAction: () => setIsCartOpen(true),
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    showToast({
      title: 'Item Removed',
      description: 'The piece was removed from your bag.',
      type: 'info',
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    setCouponCode('');
    setDiscountPercent(0);
    setGiftWrap(false);
  };

  const applyCoupon = (code: string): boolean => {
    const clean = code.trim().toUpperCase();
    if (clean === 'LEGACY10' || clean === 'NOOL10') {
      setCouponCode(clean);
      setDiscountPercent(10);
      showToast({
        title: 'Voucher Applied! 🎉',
        description: '10% Heirloom discount applied to your order.',
        type: 'success',
      });
      return true;
    } else if (clean === 'SILK15' || clean === 'HANDLOOM15') {
      setCouponCode(clean);
      setDiscountPercent(15);
      showToast({
        title: 'Special Weave Discount! 🎉',
        description: '15% artisanal savings applied.',
        type: 'success',
      });
      return true;
    } else {
      showToast({
        title: 'Invalid Voucher',
        description: 'Please try code "LEGACY10" for 10% off your heirloom.',
        type: 'warning',
      });
      return false;
    }
  };

  const toggleWishlist = (productId: string) => {
    const product = productsData.find((p) => p.id === productId);
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast({
          title: 'Removed from Wishlist',
          description: `${product?.name || 'Saree'} removed from saved collection.`,
          type: 'info',
        });
        return prev.filter((id) => id !== productId);
      } else {
        showToast({
          title: 'Saved to Wishlist ❤️',
          description: `${product?.name || 'Saree'} added to your cherished pieces.`,
          type: 'success',
          image: product?.images[0],
        });
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => wishlistIds.includes(productId);

  const wishlistProducts = useMemo(() => {
    return productsData.filter((p) => wishlistIds.includes(p.id));
  }, [wishlistIds]);

  const cartCount = useMemo(() => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }, [cart]);

  const cartSubtotal = useMemo(() => {
    return cart.reduce((total, item) => {
      const extra = item.selectedBlouseOption?.includes('+₹1,200') ? 1200 : 0;
      return total + (item.product.price + extra) * item.quantity;
    }, 0);
  }, [cart]);

  const cartTotal = useMemo(() => {
    const discount = (cartSubtotal * discountPercent) / 100;
    const wrapFee = giftWrap ? 250 : 0;
    return Math.max(0, cartSubtotal - discount + wrapFee);
  }, [cartSubtotal, discountPercent, giftWrap]);

  const formatPrice = (amountInINR: number): string => {
    const rateInfo = CURRENCY_RATES[currency];
    const converted = amountInINR * rateInfo.rate;
    if (currency === 'INR') {
      return `₹${Math.round(converted).toLocaleString('en-IN')}`;
    }
    return `${rateInfo.symbol}${converted.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
  };

  const resetFilters = () => {
    setFilterState(INITIAL_FILTERS);
  };

  const getProductBySlug = (slug: string) => {
    return productsData.find((p) => p.slug === slug || p.id === slug);
  };

  return (
    <StoreContext.Provider
      value={{
        currentPage,
        currentProductSlug,
        navigateTo,
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartCount,
        cartSubtotal,
        couponCode,
        discountPercent,
        applyCoupon,
        giftWrap,
        setGiftWrap,
        cartTotal,
        wishlistIds,
        toggleWishlist,
        isInWishlist,
        wishlistProducts,
        currency,
        setCurrency,
        formatPrice,
        searchQuery,
        setSearchQuery,
        isSearchOpen,
        setIsSearchOpen,
        filterState,
        setFilterState,
        resetFilters,
        quickViewProduct,
        setQuickViewProduct,
        isDrapeGuideOpen,
        setIsDrapeGuideOpen,
        isAccountOpen,
        setIsAccountOpen,
        toasts,
        showToast,
        removeToast,
        getProductBySlug,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
