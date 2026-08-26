import React, { useState, useMemo } from 'react';
import { Filter, SlidersHorizontal, Grid3X3, Grid2X2, LayoutGrid, List, X, RotateCcw, Sparkles } from 'lucide-react';
import { productsData } from '../data/productsData';
import { ProductCard } from '../components/common/ProductCard';
import { useStore } from '../context/StoreContext';
import { SareeMaterial, SareeOccasion, SareeWeave } from '../types';

export const CollectionsPage: React.FC = () => {
  const { filterState, setFilterState, resetFilters, formatPrice } = useStore();
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid-3' | 'grid-4' | 'grid-2' | 'list'>('grid-3');

  // Available filter options
  const materials: SareeMaterial[] = ['Pure Silk', 'Silk Cotton', 'Handloom Cotton', 'Tussar Silk', 'Jamdani'];
  const occasions: SareeOccasion[] = ['Bridal & Wedding', 'Festive & Celebration', 'Everyday Elegance', 'Formal & Cultural'];
  const weaves: SareeWeave[] = ['Temple Border', 'Extra Weft Butta', 'Zari Jacquard', 'Kaddi Border', 'Ikkat & Pochampally', 'Block Print & Hand-painted'];
  
  const colors = [
    { name: 'Crimson / Maroon', hex: '#6E1A24' },
    { name: 'Forest Emerald', hex: '#18301B' },
    { name: 'Mustard Gold', hex: '#C5A059' },
    { name: 'Midnight Indigo', hex: '#182538' },
    { name: 'Terracotta', hex: '#B8683D' },
    { name: 'Plum Purple', hex: '#4A1525' },
    { name: 'Mint Green', hex: '#3A6B5C' },
    { name: 'Ochre Rust', hex: '#B57434' },
  ];

  // Filtering logic
  const filteredProducts = useMemo(() => {
    return productsData.filter((product) => {
      // Search query
      if (
        filterState.searchQuery &&
        !product.name.toLowerCase().includes(filterState.searchQuery.toLowerCase()) &&
        !product.material.toLowerCase().includes(filterState.searchQuery.toLowerCase())
      ) {
        return false;
      }

      // Material filter
      if (
        filterState.materials.length > 0 &&
        !filterState.materials.includes(product.material)
      ) {
        return false;
      }

      // Occasion filter
      if (
        filterState.occasions.length > 0 &&
        !filterState.occasions.includes(product.occasion)
      ) {
        return false;
      }

      // Weave filter
      if (
        filterState.weaves.length > 0 &&
        !filterState.weaves.includes(product.weave)
      ) {
        return false;
      }

      // Color filter
      if (filterState.colors.length > 0) {
        const matchesColor = filterState.colors.some((c) =>
          product.color.toLowerCase().includes(c.toLowerCase())
        );
        if (!matchesColor) return false;
      }

      // Price filter
      if (
        product.price < filterState.priceRange[0] ||
        product.price > filterState.priceRange[1]
      ) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      switch (filterState.sortBy) {
        case 'newest':
          return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        default:
          return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      }
    });
  }, [filterState]);

  const handleMaterialToggle = (material: SareeMaterial) => {
    setFilterState((prev) => ({
      ...prev,
      materials: prev.materials.includes(material)
        ? prev.materials.filter((m) => m !== material)
        : [...prev.materials, material],
    }));
  };

  const handleOccasionToggle = (occ: SareeOccasion) => {
    setFilterState((prev) => ({
      ...prev,
      occasions: prev.occasions.includes(occ)
        ? prev.occasions.filter((o) => o !== occ)
        : [...prev.occasions, occ],
    }));
  };

  const handleWeaveToggle = (weave: SareeWeave) => {
    setFilterState((prev) => ({
      ...prev,
      weaves: prev.weaves.includes(weave)
        ? prev.weaves.filter((w) => w !== weave)
        : [...prev.weaves, weave],
    }));
  };

  const handleColorToggle = (colorName: string) => {
    setFilterState((prev) => ({
      ...prev,
      colors: prev.colors.includes(colorName)
        ? prev.colors.filter((c) => c !== colorName)
        : [...prev.colors, colorName],
    }));
  };

  const activeFiltersCount =
    filterState.materials.length +
    filterState.occasions.length +
    filterState.weaves.length +
    filterState.colors.length +
    (filterState.priceRange[1] < 35000 ? 1 : 0);

  return (
    <div className="min-h-screen bg-nool-cream py-10 sm:py-14 saree-weave-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Banner Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs uppercase tracking-widest text-nool-gold-dark font-mono font-semibold">
            Handcrafted Catalog
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif text-nool-charcoal font-normal">
            Heirloom Handloom Collections
          </h1>
          <p className="text-sm text-nool-muted font-light">
            Filter through authentic regional weaves, certified pure silks, and breezy artisanal cottons.
          </p>
        </div>

        {/* Action Bar (Filter trigger, Active count, Sorting & Grid layout switches) */}
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 border border-nool-sand shadow-nool-sm mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Left: Mobile filter button & Count */}
          <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2 bg-nool-burgundy text-white text-xs font-semibold uppercase tracking-wider rounded-lg shadow"
            >
              <Filter className="w-4 h-4" />
              <span>Filters ({activeFiltersCount})</span>
            </button>

            <span className="text-xs font-medium text-nool-charcoal font-mono">
              Showing <strong>{filteredProducts.length}</strong> of <strong>{productsData.length}</strong> Heirloom Sarees
            </span>
          </div>

          {/* Right: Sort & Grid Switches */}
          <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
            
            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 text-xs">
              <span className="text-nool-muted hidden sm:inline">Sort:</span>
              <select
                value={filterState.sortBy}
                onChange={(e) =>
                  setFilterState((prev) => ({ ...prev, sortBy: e.target.value as any }))
                }
                className="bg-nool-sand/30 border border-nool-sand rounded-lg px-3 py-2 text-xs text-nool-charcoal font-medium focus:outline-none focus:border-nool-burgundy"
              >
                <option value="featured">Featured Curations</option>
                <option value="newest">Newest Loom Cuts</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Patron Rating</option>
              </select>
            </div>

            {/* View Grid Switchers */}
            <div className="hidden md:flex items-center gap-1 border border-nool-sand rounded-lg p-1 bg-nool-cream/60">
              <button
                onClick={() => setViewMode('grid-3')}
                className={`p-1.5 rounded transition-all ${
                  viewMode === 'grid-3' ? 'bg-nool-burgundy text-white' : 'text-nool-muted hover:text-nool-charcoal'
                }`}
                title="3 Columns"
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('grid-4')}
                className={`p-1.5 rounded transition-all ${
                  viewMode === 'grid-4' ? 'bg-nool-burgundy text-white' : 'text-nool-muted hover:text-nool-charcoal'
                }`}
                title="4 Columns"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded transition-all ${
                  viewMode === 'list' ? 'bg-nool-burgundy text-white' : 'text-nool-muted hover:text-nool-charcoal'
                }`}
                title="List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Active Filter Badges */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-8 animate-fade-in">
            <span className="text-xs text-nool-muted">Active Filters:</span>
            {filterState.materials.map((m) => (
              <button
                key={m}
                onClick={() => handleMaterialToggle(m)}
                className="inline-flex items-center gap-1 px-3 py-1 bg-nool-burgundy text-white rounded-full text-xs"
              >
                <span>{m}</span>
                <X className="w-3 h-3" />
              </button>
            ))}
            {filterState.occasions.map((o) => (
              <button
                key={o}
                onClick={() => handleOccasionToggle(o)}
                className="inline-flex items-center gap-1 px-3 py-1 bg-nool-burgundy text-white rounded-full text-xs"
              >
                <span>{o}</span>
                <X className="w-3 h-3" />
              </button>
            ))}
            {filterState.weaves.map((w) => (
              <button
                key={w}
                onClick={() => handleWeaveToggle(w)}
                className="inline-flex items-center gap-1 px-3 py-1 bg-nool-burgundy text-white rounded-full text-xs"
              >
                <span>{w}</span>
                <X className="w-3 h-3" />
              </button>
            ))}
            {filterState.colors.map((c) => (
              <button
                key={c}
                onClick={() => handleColorToggle(c)}
                className="inline-flex items-center gap-1 px-3 py-1 bg-nool-burgundy text-white rounded-full text-xs"
              >
                <span>{c}</span>
                <X className="w-3 h-3" />
              </button>
            ))}
            {filterState.priceRange[1] < 35000 && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-nool-sand-dark text-nool-charcoal rounded-full text-xs font-mono">
                Under {formatPrice(filterState.priceRange[1])}
              </span>
            )}
            <button
              onClick={resetFilters}
              className="text-xs text-nool-burgundy font-semibold hover:underline flex items-center gap-1 ml-2"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset All</span>
            </button>
          </div>
        )}

        {/* Main Grid with Sidebar Filter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 space-y-6">
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-nool-sand shadow-nool-sm space-y-6 sticky top-28">
              
              <div className="flex items-center justify-between pb-4 border-b border-nool-sand">
                <div className="flex items-center gap-2 font-serif text-lg font-medium text-nool-charcoal">
                  <SlidersHorizontal className="w-4 h-4 text-nool-burgundy" />
                  <span>Refine Saree Weave</span>
                </div>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={resetFilters}
                    className="text-xs text-nool-burgundy hover:underline font-mono"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Fabric / Material Filter */}
              <div className="space-y-3">
                <h4 className="text-xs uppercase tracking-widest font-mono text-nool-charcoal font-semibold">
                  Fabric Composition
                </h4>
                <div className="space-y-2 text-xs">
                  {materials.map((mat) => (
                    <label key={mat} className="flex items-center gap-2.5 cursor-pointer hover:text-nool-burgundy">
                      <input
                        type="checkbox"
                        checked={filterState.materials.includes(mat)}
                        onChange={() => handleMaterialToggle(mat)}
                        className="accent-nool-burgundy rounded w-4 h-4"
                      />
                      <span>{mat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Occasion Filter */}
              <div className="space-y-3 pt-4 border-t border-nool-sand/60">
                <h4 className="text-xs uppercase tracking-widest font-mono text-nool-charcoal font-semibold">
                  Occasion & Mood
                </h4>
                <div className="space-y-2 text-xs">
                  {occasions.map((occ) => (
                    <label key={occ} className="flex items-center gap-2.5 cursor-pointer hover:text-nool-burgundy">
                      <input
                        type="checkbox"
                        checked={filterState.occasions.includes(occ)}
                        onChange={() => handleOccasionToggle(occ)}
                        className="accent-nool-burgundy rounded w-4 h-4"
                      />
                      <span>{occ}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Weaving Technique Filter */}
              <div className="space-y-3 pt-4 border-t border-nool-sand/60">
                <h4 className="text-xs uppercase tracking-widest font-mono text-nool-charcoal font-semibold">
                  Weaving Technique
                </h4>
                <div className="space-y-2 text-xs">
                  {weaves.map((weave) => (
                    <label key={weave} className="flex items-center gap-2.5 cursor-pointer hover:text-nool-burgundy">
                      <input
                        type="checkbox"
                        checked={filterState.weaves.includes(weave)}
                        onChange={() => handleWeaveToggle(weave)}
                        className="accent-nool-burgundy rounded w-4 h-4"
                      />
                      <span>{weave}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Color Swatches */}
              <div className="space-y-3 pt-4 border-t border-nool-sand/60">
                <h4 className="text-xs uppercase tracking-widest font-mono text-nool-charcoal font-semibold">
                  Color Harmony
                </h4>
                <div className="grid grid-cols-4 gap-2">
                  {colors.map((c) => {
                    const isSelected = filterState.colors.includes(c.name);
                    return (
                      <button
                        key={c.name}
                        onClick={() => handleColorToggle(c.name)}
                        className={`w-9 h-9 rounded-full border-2 transition-all flex items-center justify-center ${
                          isSelected ? 'border-nool-burgundy scale-110 shadow-md ring-2 ring-nool-burgundy/30' : 'border-white hover:scale-105'
                        }`}
                        style={{ backgroundColor: c.hex }}
                        title={c.name}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Price Range Slider */}
              <div className="space-y-3 pt-4 border-t border-nool-sand/60">
                <div className="flex justify-between items-center text-xs">
                  <h4 className="uppercase tracking-widest font-mono text-nool-charcoal font-semibold">
                    Price Range
                  </h4>
                  <span className="font-mono text-nool-burgundy font-bold">
                    Up to {formatPrice(filterState.priceRange[1])}
                  </span>
                </div>
                <input
                  type="range"
                  min="3000"
                  max="35000"
                  step="500"
                  value={filterState.priceRange[1]}
                  onChange={(e) =>
                    setFilterState((prev) => ({
                      ...prev,
                      priceRange: [prev.priceRange[0], parseInt(e.target.value)],
                    }))
                  }
                  className="w-full accent-nool-burgundy cursor-pointer"
                />
              </div>
            </div>
          </aside>

          {/* Products Content Area */}
          <main className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 bg-white/70 rounded-2xl border border-nool-sand p-8 space-y-4">
                <Sparkles className="w-12 h-12 text-nool-gold mx-auto" />
                <h3 className="font-serif text-2xl text-nool-charcoal font-medium">
                  No Heirloom Sarees Match Your Current Selection
                </h3>
                <p className="text-xs text-nool-muted max-w-md mx-auto">
                  Try clearing some filter criteria to discover our full treasury of handwoven sarees.
                </p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-2.5 bg-nool-burgundy text-white text-xs font-semibold uppercase tracking-wider rounded-lg shadow"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div
                className={`grid gap-6 ${
                  viewMode === 'grid-4'
                    ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
                    : viewMode === 'grid-2'
                    ? 'grid-cols-1 sm:grid-cols-2'
                    : viewMode === 'list'
                    ? 'grid-cols-1'
                    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} viewMode={viewMode} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filters Drawer Modal */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden lg:hidden">
          <div
            onClick={() => setIsMobileFilterOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
          />
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-xs bg-nool-cream p-6 overflow-y-auto space-y-6 border-l border-nool-sand shadow-2xl">
              <div className="flex justify-between items-center pb-4 border-b border-nool-sand">
                <h3 className="font-serif text-lg font-medium text-nool-charcoal">Refine Sarees</h3>
                <button onClick={() => setIsMobileFilterOpen(false)}>
                  <X className="w-5 h-5 text-nool-muted" />
                </button>
              </div>

              {/* Mobile Materials */}
              <div className="space-y-2 text-xs">
                <h4 className="font-mono uppercase font-semibold text-nool-charcoal">Fabric</h4>
                {materials.map((mat) => (
                  <label key={mat} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={filterState.materials.includes(mat)}
                      onChange={() => handleMaterialToggle(mat)}
                      className="accent-nool-burgundy"
                    />
                    <span>{mat}</span>
                  </label>
                ))}
              </div>

              <div className="pt-4 border-t border-nool-sand flex gap-3">
                <button
                  onClick={resetFilters}
                  className="flex-1 py-2 text-xs border border-nool-sand rounded-lg"
                >
                  Reset
                </button>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="flex-1 py-2 bg-nool-burgundy text-white text-xs font-semibold rounded-lg"
                >
                  Apply
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
