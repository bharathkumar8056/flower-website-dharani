'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingCart, Flower2 } from 'lucide-react';
import type { Product } from '@/lib/products';
import { useCart } from '@/hooks/use-cart';

interface PremiumProductCardProps {
  product: Product;
}

export default function PremiumProductCard({ product }: PremiumProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
  };

  return (
    <Link href={`/products/${product.id}`}>
      <div
        className="group bg-card hover:shadow-2xl transition-all duration-500 rounded-2xl overflow-hidden cursor-pointer border border-border/50 hover:border-primary/50"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className="relative w-full aspect-square overflow-hidden bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Gradient Overlay on Hover */}
          {isHovered && (
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
          )}

          {/* Quick Action Buttons - Show on Hover */}
          <div className="absolute top-3 right-3 flex gap-2">
            <button
              onClick={(e) => {
                e.preventDefault();
                setIsWishlisted(!isWishlisted);
              }}
              className={`p-2 rounded-full backdrop-blur-md transition-all duration-300 ${
                isWishlisted
                  ? 'bg-accent text-primary-foreground'
                  : 'bg-background/80 text-foreground hover:bg-accent hover:text-primary-foreground'
              }`}
            >
              <Heart className="w-5 h-5" fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>

          {/* Badge */}
          <div className="absolute top-3 left-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
            <Flower2 className="w-3 h-3" />
            Premium
          </div>

          {/* Add to Cart Button - Show on Hover */}
          {isHovered && (
            <button
              onClick={handleAddToCart}
              className="absolute bottom-4 left-4 right-4 bg-primary hover:bg-primary/90 text-primary-foreground py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 group/btn"
            >
              <ShoppingCart className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
              Add to Cart
            </button>
          )}
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          {/* Category & Stems */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-accent uppercase tracking-wider">
              {product.category}
            </span>
            <span className="text-xs text-muted-foreground">{product.stems} Stems</span>
          </div>

          {/* Name */}
          <div className="space-y-1">
            <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
              {product.name}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
          </div>

          {/* Freshness */}
          <div className="text-xs text-muted-foreground italic">{product.freshness}</div>

          {/* Color Dots */}
          <div className="flex gap-2 flex-wrap">
            {product.colors.slice(0, 4).map((color) => (
              <div
                key={color}
                className="w-3 h-3 rounded-full border border-border"
                title={color}
                style={{
                  backgroundColor: getColorCode(color),
                }}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-xs text-muted-foreground">+{product.colors.length - 4}</span>
            )}
          </div>

          {/* Price */}
          <div className="pt-2 border-t border-border/50 flex items-end justify-between">
            <span className="text-2xl font-display font-bold text-primary">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            <span className="text-xs text-muted-foreground">Per Bouquet</span>
          </div>
        </div>
      </div>
    </Link>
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
