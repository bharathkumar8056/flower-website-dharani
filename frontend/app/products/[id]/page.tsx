'use client';

import { useState, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import PremiumProductCard from '@/components/premium-product-card';
import { FlowerChatbot } from '@/components/flower-chatbot';
import { Button } from '@/components/ui/button';
import { products } from '@/lib/products';
import { useCart } from '@/hooks/use-cart';
import {
  ShoppingCart,
  Heart,
  Check,
  Truck,
  RefreshCw,
  Shield,
  ChevronLeft,
  Sparkles,
  Flower2,
  Info,
} from 'lucide-react';

interface ProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  const { id } = use(params);
  const product = products.find((p) => p.id === id);
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  if (!product) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="text-3xl font-display font-bold mb-4">Product Not Found</h1>
          <Link href="/products" className="text-primary hover:underline">
            Back to Products
          </Link>
        </div>
      </main>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
      });
    }
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <FlowerChatbot />

      {/* Breadcrumb */}
      <div className="bg-card border-b border-border sticky top-32 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 text-sm">
          <Link href="/products" className="text-primary hover:underline flex items-center gap-1">
            <ChevronLeft className="w-4 h-4" />
            All Products
          </Link>
          <span className="text-muted-foreground">/</span>
          <span className="text-muted-foreground">{product.category}</span>
          <span className="text-muted-foreground">/</span>
          <span className="font-semibold text-foreground">{product.name}</span>
        </div>
      </div>

      {/* Product Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="space-y-4">
              <div className="relative w-full aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-primary/10 via-accent/10 to-primary/10 border border-border shadow-2xl group">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Premium
                </div>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Flower2, label: 'Stems', value: `${product.stems}` },
                  { icon: Info, label: 'Freshness', value: product.freshness },
                ].map((spec, i) => (
                  <div key={i} className="bg-card border border-border rounded-2xl p-4 space-y-2">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <spec.icon className="w-5 h-5 text-accent" />
                      <span className="text-xs font-semibold uppercase">{spec.label}</span>
                    </div>
                    <p className="font-semibold text-foreground">{spec.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-8">
              {/* Header */}
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-accent font-semibold uppercase tracking-wider text-xs">
                  <Flower2 className="w-4 h-4" />
                  {product.category}
                </div>
                <h1 className="font-display text-5xl font-bold text-foreground text-balance leading-tight">
                  {product.name}
                </h1>
                <p className="text-xl text-muted-foreground">{product.description}</p>
              </div>

              {/* Price */}
              <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/20 rounded-2xl p-6 space-y-2">
                <span className="text-sm text-muted-foreground font-medium">Premium Price</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-display font-bold text-primary">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-lg text-muted-foreground">per bouquet</span>
                </div>
              </div>

              {/* Long Description */}
              <div className="space-y-4 text-lg leading-relaxed">
                <p className="text-foreground text-justify">{product.longDescription}</p>
              </div>

              {/* Colors */}
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">Available Colors</h3>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <div key={color} className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border hover:border-primary transition-colors cursor-pointer">
                      <div className="w-4 h-4 rounded-full border border-border" style={{ backgroundColor: getColorCode(color) }} />
                      <span className="text-sm font-medium text-foreground">{color}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="space-y-3">
                <h3 className="font-semibold text-foreground">Premium Features</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Occasions */}
              <div className="space-y-3">
                <h3 className="font-semibold text-foreground">Perfect For</h3>
                <div className="flex flex-wrap gap-2">
                  {product.occasions.map((occasion) => (
                    <span
                      key={occasion}
                      className="px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium border border-accent/20"
                    >
                      {occasion}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quantity & Actions */}
              <div className="space-y-4 pt-4 border-t border-border">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-foreground">Quantity:</span>
                  <div className="flex items-center gap-2 bg-card border border-border rounded-xl p-1">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 flex items-center justify-center hover:bg-muted rounded-lg transition-colors"
                    >
                      −
                    </button>
                    <span className="w-12 text-center font-semibold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 flex items-center justify-center hover:bg-muted rounded-lg transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={handleAddToCart}
                    className={`flex-1 py-4 px-6 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
                      addedToCart
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-primary hover:bg-primary/90 text-primary-foreground'
                    }`}
                  >
                    {addedToCart ? (
                      <>
                        <Check className="w-5 h-5" />
                        Added to Cart!
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-5 h-5" />
                        Add to Cart
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className={`py-4 px-6 rounded-xl font-semibold flex items-center justify-center transition-all ${
                      isWishlisted
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-card border-2 border-border hover:border-primary text-foreground'
                    }`}
                  >
                    <Heart className="w-5 h-5" fill={isWishlisted ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-1 gap-3 pt-4 border-t border-border">
                {[
                  { icon: Truck, title: 'Same-Day Delivery', desc: 'Available in major cities' },
                  { icon: RefreshCw, title: '7-Day Freshness', desc: 'Guaranteed longevity' },
                  { icon: Shield, title: 'Quality Guarantee', desc: '100% satisfaction promise' },
                ].map((indicator, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-card hover:bg-card border border-border hover:border-primary transition-all">
                    <indicator.icon className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground text-sm">{indicator.title}</p>
                      <p className="text-xs text-muted-foreground">{indicator.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-gradient-to-b from-background via-primary/5 to-background border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="font-display text-3xl font-bold text-foreground mb-2">
                Similar Products
              </h2>
              <p className="text-muted-foreground">
                You might also love these from the {product.category} collection
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((p) => (
                <PremiumProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-display text-3xl font-bold text-foreground">Ready to Celebrate?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Express your emotions with this beautiful arrangement. Order now and make someone's day special.
          </p>
          <button
            onClick={handleAddToCart}
            className="inline-block px-10 py-4 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl transition-all"
          >
            Add {quantity} to Cart Now
          </button>
        </div>
      </section>
    </main>
  );
}

function getColorCode(colorName: string): string {
  const colorMap: Record<string, string> = {
    Red: '#ef4444',
    Pink: '#ec4899',
    White: '#f5f5f4',
    Cream: '#fef3c7',
    Green: '#22c55e',
    Yellow: '#eab308',
    Orange: '#f97316',
    Purple: '#a855f7',
    Burgundy: '#991b1b',
    Coral: '#ff7f50',
    Lavender: '#d8b4fe',
    Gold: '#fbbf24',
    Peach: '#fdba74',
    'Deep Red': '#7f1d1d',
    'Soft Pink': '#fbcfe8',
    Blush: '#fce7f3',
    Champagne: '#fef3c7',
    Ivory: '#fffff0',
  };

  return colorMap[colorName] || '#d1d5db';
}
