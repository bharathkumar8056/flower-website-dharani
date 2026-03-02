'use client';

import { useState, useMemo } from 'react';
import { Navbar } from '@/components/navbar';
import PremiumProductCard from '@/components/premium-product-card';
import { FlowerChatbot } from '@/components/flower-chatbot';
import { Button } from '@/components/ui/button';
import { products, occasions } from '@/lib/products';
import { useSearchParams } from 'next/navigation';
import { Filter, X, Sparkles, ChevronDown } from 'lucide-react';

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    searchParams.get('category')
  );
  const [selectedOccasion, setSelectedOccasion] = useState<string | null>(
    searchParams.get('occasion')
  );
  const [searchQuery, setSearchQuery] = useState<string>(
    searchParams.get('search') || ''
  );
  const [priceRange, setPriceRange] = useState<[number, number]>([
    parseInt(searchParams.get('minPrice') || '0'),
    parseInt(searchParams.get('maxPrice') || '3000'),
  ]);
  const [showFilters, setShowFilters] = useState(true);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'newest'>('featured');

  const categories = Array.from(new Set(products.map((p) => p.category)));

  const filteredProducts = useMemo(() => {
    let filtered = products.filter((product) => {
      const matchesCategory = !selectedCategory || product.category === selectedCategory;
      const matchesOccasion = !selectedOccasion || product.occasions.some(occ => occ.toLowerCase().includes(selectedOccasion.toLowerCase()));
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      const matchesSearch = !searchQuery || 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.longDescription.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesOccasion && matchesPrice && matchesSearch;
    });

    // Sort products
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  }, [selectedCategory, selectedOccasion, priceRange, sortBy, searchQuery]);

  const handleResetFilters = () => {
    setSelectedCategory(null);
    setSelectedOccasion(null);
    setSearchQuery('');
    setPriceRange([0, 3000]);
  };

  const hasActiveFilters = selectedCategory || selectedOccasion || searchQuery || priceRange[0] > 0 || priceRange[1] < 3000;

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <FlowerChatbot />

      {/* Page Header */}
      <section className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border-b border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-6 h-6 text-accent" />
            <span className="text-sm font-semibold text-accent uppercase tracking-wider">Premium Collections</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground text-balance mb-4">
            Our Complete Flower Collection
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Browse our extensive collection of premium flowers and arrangements. Each bouquet is carefully crafted by our award-winning florists to bring beauty and emotion to your special moments.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <aside
            className={`${
              showFilters ? 'block' : 'hidden'
            } lg:block lg:col-span-1 bg-card border border-border rounded-2xl p-6 h-fit sticky top-20 space-y-6`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg">Filters</h3>
              <button
                onClick={() => setShowFilters(false)}
                className="lg:hidden p-1 hover:bg-muted rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                className="w-full py-2 px-3 text-sm bg-accent/10 hover:bg-accent/20 text-accent font-medium rounded-lg transition-colors"
              >
                Clear All Filters
              </button>
            )}

            {/* Categories Filter */}
            <div className="space-y-3">
              <h4 className="font-semibold text-foreground">Category</h4>
              <div className="space-y-2">
                {categories.map((category) => (
                  <label key={category} className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === category}
                      onChange={() => setSelectedCategory(category === selectedCategory ? null : category)}
                      className="w-4 h-4 accent-primary cursor-pointer"
                    />
                    <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                      {category}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Occasions Filter */}
            <div className="space-y-3">
              <h4 className="font-semibold text-foreground">Occasion</h4>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {occasions.map((occasion) => (
                  <label key={occasion.id} className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={selectedOccasion === occasion.id}
                      onChange={() =>
                        setSelectedOccasion(
                          selectedOccasion === occasion.id ? null : occasion.id
                        )
                      }
                      className="w-4 h-4 accent-primary cursor-pointer"
                    />
                    <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                      {occasion.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range Filter */}
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Price Range</h4>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-muted-foreground">Min: ₹{priceRange[0]}</label>
                  <input
                    type="range"
                    min="0"
                    max="3000"
                    value={priceRange[0]}
                    onChange={(e) => {
                      const newMin = Math.min(Number(e.target.value), priceRange[1]);
                      setPriceRange([newMin, priceRange[1]]);
                    }}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Max: ₹{priceRange[1]}</label>
                  <input
                    type="range"
                    min="0"
                    max="3000"
                    value={priceRange[1]}
                    onChange={(e) => {
                      const newMax = Math.max(Number(e.target.value), priceRange[0]);
                      setPriceRange([priceRange[0], newMax]);
                    }}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="lg:col-span-3 space-y-8">
            {/* Header with Sort */}
            <div className="flex items-center justify-between bg-card border border-border rounded-xl p-4">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg font-medium transition-colors"
                >
                  <Filter className="w-4 h-4" />
                  Filters
                </button>
                <span className="text-sm font-medium text-muted-foreground">
                  Showing {filteredProducts.length} of {products.length} products
                </span>
              </div>

              <div className="flex items-center gap-2">
                <label className="text-sm text-muted-foreground">Sort:</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-4 py-2 rounded-lg border border-border bg-background text-sm font-medium hover:border-primary transition-colors appearance-none cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredProducts.map((product) => (
                  <PremiumProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-card border-2 border-dashed border-border rounded-2xl p-12 text-center space-y-4">
                <Filter className="w-12 h-12 text-muted-foreground mx-auto opacity-50" />
                <h3 className="font-display text-xl font-semibold text-foreground">No products found</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Try adjusting your filters or browse our complete collection. We have flowers for every occasion!
                </p>
                <button
                  onClick={handleResetFilters}
                  className="inline-block mt-4 px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Why Choose Section */}
      <section className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border-t border-border py-16 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-foreground mb-12 text-center">Our Commitment to Excellence</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Handpicked Quality', desc: 'Every flower is personally selected for perfection and freshness by our expert florists.' },
              { title: 'Custom Arrangements', desc: 'Create personalized bouquets tailored to your specific preferences and budget.' },
              { title: 'Same-Day Delivery', desc: 'Fast, reliable delivery across all major cities. Your flowers arrive fresh and beautiful.' },
            ].map((feature, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-6 space-y-3">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
