'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/products';
import { Heart, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ProductCardProps {
  product: Product;
  onAddToCart?: () => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div className="group h-full bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-border hover:border-primary">
      {/* Image Container */}
      <Link href={`/products/${product.id}`}>
        <div className="relative overflow-hidden bg-muted h-64">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            width={400}
            height={400}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </Link>

      {/* Content */}
      <div className="p-5 flex flex-col h-full">
        <div className="flex-1">
          <Link href={`/products/${product.id}`}>
            <h3 className="text-lg font-display font-semibold text-foreground mb-2 hover:text-primary transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
            {product.description}
          </p>
          <div className="flex items-center space-x-2 mb-3">
            <span className="inline-block px-2 py-1 bg-accent/10 text-accent text-xs font-semibold rounded">
              {product.stems} Stems
            </span>
            <span className="inline-block px-2 py-1 bg-secondary/10 text-secondary text-xs font-semibold rounded">
              {product.category}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="space-y-3 border-t border-border pt-3">
          <div className="flex items-center justify-between">
            <span className="text-2xl font-display font-bold text-primary">
              ${product.price}
            </span>
            <button className="p-2 rounded-full bg-muted hover:bg-accent/10 text-muted-foreground hover:text-accent transition-colors">
              <Heart size={18} />
            </button>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 bg-transparent"
              asChild
            >
              <Link href={`/products/${product.id}`}>View Details</Link>
            </Button>
            <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90" onClick={onAddToCart}>
              <ShoppingCart size={16} className="mr-1" />
              Add
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
