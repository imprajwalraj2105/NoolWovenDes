export type SareeMaterial = 'Pure Silk' | 'Silk Cotton' | 'Handloom Cotton' | 'Tussar Silk' | 'Linen Handloom' | 'Kanchipuram Silk' | 'Chanderi' | 'Jamdani';
export type SareeOccasion = 'Bridal & Wedding' | 'Festive & Celebration' | 'Everyday Elegance' | 'Formal & Cultural';
export type SareeWeave = 'Zari Jacquard' | 'Kaddi Border' | 'Extra Weft Butta' | 'Temple Border' | 'Ikkat & Pochampally' | 'Block Print & Hand-painted';

export interface Product {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  story: string;
  artisanStory: string;
  price: number; // Base in INR
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  macroImage: string;
  material: SareeMaterial;
  weave: SareeWeave;
  occasion: SareeOccasion;
  color: string;
  colorHex: string;
  category: 'cotton-classics' | 'silk-elegance' | 'festival-finest' | 'everyday-stories';
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isFeatured?: boolean;
  sku: string;
  inStock: boolean;
  stockCount: number;
  fabricDetails: {
    warp: string;
    weft: string;
    zariType: string;
    length: string; // e.g. "6.3 meters (with blouse piece)"
    blouseIncluded: boolean;
    blouseDescription: string;
    weight: string;
    origin: string;
  };
  careInstructions: string[];
}

export interface Artisan {
  id: string;
  name: string;
  cluster: string;
  region: string;
  experienceYears: number;
  specialty: string;
  photoUrl: string;
  quote: string;
  bio: string;
  heritageStory: string;
  awards?: string[];
  handloomType: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedBlouseOption?: 'Unstitched (Standard)' | 'Custom Tailored Stitching (+₹1,200)';
}

export interface WishlistItem {
  product: Product;
  addedAt: string;
}

export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP';

export interface CurrencyRate {
  code: CurrencyCode;
  symbol: string;
  rate: number; // 1 INR to X
  label: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  sareeWorn: string;
  title: string;
  comment: string;
  avatarUrl?: string;
  verifiedBuyer: boolean;
}

export interface FilterState {
  searchQuery: string;
  category: string;
  materials: SareeMaterial[];
  occasions: SareeOccasion[];
  weaves: SareeWeave[];
  colors: string[];
  priceRange: [number, number];
  sortBy: 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating';
  onlyInStock: boolean;
}

export interface ToastMessage {
  id: string;
  title: string;
  description: string;
  type: 'success' | 'info' | 'warning';
  image?: string;
  actionText?: string;
  onAction?: () => void;
}
