'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import PremiumProductCard from '@/components/premium-product-card';
import { FlowerChatbot } from '@/components/flower-chatbot';
import { Button } from '@/components/ui/button';
import { products, occasions } from '@/lib/products';
import { ChevronRight, Sparkles, Truck, Award, Clock, Leaf } from 'lucide-react';

export default function Home() {
  const featuredProducts = products.slice(0, 6);
  const bestsellerProducts = products.slice(6, 12);
  const premiumProducts = products.filter((p) => p.category === 'Premium Luxury').slice(0, 3);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <FlowerChatbot />

      {/* Hero Section - Premium Design */}
      <section className="relative min-h-screen md:h-[650px] overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="absolute inset-0">
          <Image
            src="/hero-flowers.jpg"
            alt="Premium flower arrangements"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
        </div>

        <div className="relative h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-3xl space-y-8">
              <div className="inline-flex items-center space-x-2 bg-accent/30 backdrop-blur-md px-5 py-3 rounded-full border border-accent/40 hover:bg-accent/40 transition-all">
                <Sparkles size={18} className="text-accent animate-pulse" />
                <span className="text-sm font-semibold text-accent">✨ Luxury Flower Delivery</span>
              </div>

              <h1 className="font-display text-5xl md:text-7xl font-bold text-white leading-tight text-balance">
                Celebrate Every{' '}
                <span className="bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent">
                  Moment
                </span>{' '}
                with Premium Flowers
              </h1>

              <p className="text-xl text-gray-200 font-light max-w-2xl leading-relaxed text-pretty">
                Discover our exquisite collection of hand-picked, luxury flowers for every occasion. From intimate romantic gestures to grand celebrations, express your deepest emotions with nature\'s most beautiful blooms arranged by award-winning florists.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <Link href="/products">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6 rounded-xl group">
                    Explore Collections
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform ml-2" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-6 rounded-xl border-2 border-white text-white hover:bg-white/10 bg-transparent"
                >
                  View Occasions
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
                <div className="flex items-center gap-3 text-white">
                  <Truck className="w-6 h-6 text-accent flex-shrink-0" />
                  <span className="font-medium">Same Day Delivery</span>
                </div>
                <div className="flex items-center gap-3 text-white">
                  <Award className="w-6 h-6 text-accent flex-shrink-0" />
                  <span className="font-medium">Award-Winning Florists</span>
                </div>
                <div className="flex items-center gap-3 text-white">
                  <Leaf className="w-6 h-6 text-accent flex-shrink-0" />
                  <span className="font-medium">100% Fresh & Premium</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections - Premium Showcase */}
      <section className="py-20 bg-gradient-to-b from-background via-background to-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center space-y-4">
            <div className="inline-flex items-center gap-2 text-accent font-semibold uppercase tracking-wider text-sm">
              <Sparkles className="w-4 h-4" />
              Featured Collections
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground text-balance">
              Curated Collections for Every Occasion
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hand-selected arrangements created by our master florists. Each collection tells a story of love, celebration, and connection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <PremiumProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/products">
              <Button size="lg" variant="outline" className="rounded-xl border-2 px-8 py-6 bg-transparent">
                View All Collections
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Bestsellers Section */}
      <section className="py-20 bg-gradient-to-b from-primary/5 via-background to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center space-y-4">
            <div className="inline-flex items-center gap-2 text-primary font-semibold uppercase tracking-wider text-sm">
              <Award className="w-4 h-4" />
              Most Loved
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground text-balance">
              Bestselling Arrangements
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover why thousands of customers love these exquisite arrangements. Premium quality, exceptional design, and authentic beauty.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {bestsellerProducts.map((product) => (
              <PremiumProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Occasions Section - Interactive Grid */}
      <section className="py-20 bg-gradient-to-b from-background via-accent/5 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center space-y-4">
            <div className="inline-flex items-center gap-2 text-accent font-semibold uppercase tracking-wider text-sm">
              <Sparkles className="w-4 h-4" />
              Perfect for Every Moment
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground text-balance">
              Find Flowers for Every Occasion
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Whether it\'s a milestone celebration, a heartfelt apology, or simply spreading joy, we have the perfect arrangement for you.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {occasions.map((occasion) => (
              <Link
                key={occasion.id}
                href={`/products?occasion=${occasion.id}`}
                className="group relative p-6 bg-card border border-border hover:border-primary rounded-2xl text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="text-4xl mb-3 group-hover:scale-125 transition-transform">{occasion.icon}</div>
                <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                  {occasion.label}
                </p>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-primary/5 rounded-2xl transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Luxury Section */}
      {premiumProducts.length > 0 && (
        <section className="py-20 bg-gradient-to-b from-primary/10 via-background to-primary/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16 text-center space-y-4">
              <div className="inline-flex items-center gap-2 text-primary font-semibold uppercase tracking-wider text-sm">
                <Sparkles className="w-4 h-4" />
                Ultimate Luxury
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground text-balance">
                Supreme Collections for Special Moments
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                For those who demand perfection. Our ultimate luxury collections feature the rarest, most exquisite flowers in bespoke arrangements.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {premiumProducts.map((product) => (
                <PremiumProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
                  Experience the Blossom Difference
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  At Blossom, we believe that flowers are more than just beautiful blooms. They\'re expressions of your deepest emotions, thoughtful gestures that speak volumes, and precious moments captured in nature\'s most exquisite forms. Every arrangement we create is a masterpiece.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  { title: 'Premium Quality', desc: 'Handpicked flowers from the finest growers worldwide' },
                  { title: 'Master Florists', desc: 'Award-winning artisans with decades of experience' },
                  { title: 'Same Day Delivery', desc: 'Quick, reliable delivery across major cities' },
                  { title: 'Custom Arrangements', desc: 'Personalized bouquets tailored to your preferences' },
                  { title: 'Freshness Guarantee', desc: 'Guaranteed freshness for 7-21 days' },
                  { title: 'Easy Returns', desc: '100% satisfaction guarantee with hassle-free returns' },
                ].map((feature, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/30 transition-colors">
                      <Sparkles className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{feature.title}</h3>
                      <p className="text-muted-foreground text-sm">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative h-96 md:h-full rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/garden-mix.jpg"
                alt="Why choose us"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 border-y border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground text-balance">
            Ready to Spread Joy?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Browse our complete collection and find the perfect arrangement for your special someone. Every flower tells a story.
          </p>
          <div className="flex flex-wrap gap-4 justify-center pt-4">
            <Link href="/products">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-10 py-6 rounded-xl group">
                Explore All Products
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform ml-2" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="text-lg px-10 py-6 rounded-xl border-2 bg-transparent">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground/95 text-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <h3 className="font-display text-xl font-bold">Blossom</h3>
              <p className="text-sm text-background/80">
                Premium flower delivery for every occasion. Celebrate life\'s beautiful moments with Blossom.
              </p>
            </div>
            {[
              { title: 'Shop', links: ['All Flowers', 'Occasions', 'Collections', 'Premium'] },
              { title: 'Company', links: ['About Us', 'Contact', 'Careers', 'Blog'] },
              { title: 'Support', links: ['FAQ', 'Shipping', 'Returns', 'Care Guide'] },
            ].map((col, i) => (
              <div key={i} className="space-y-4">
                <h4 className="font-semibold">{col.title}</h4>
                <ul className="space-y-2 text-sm">
                  {col.links.map((link) => (
                    <li key={link}>
                      <Link href="#" className="text-background/80 hover:text-background transition-colors">
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-background/20 pt-8 text-center text-sm text-background/70">
            <p>&copy; 2025 Blossom Flowers. All rights reserved. Made with ❤️ for flower lovers.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
