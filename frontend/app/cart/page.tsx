'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { FlowerChatbot } from '@/components/flower-chatbot';
import { Button } from '@/components/ui/button';
import { useCart, type CartItem } from '@/hooks/use-cart';
import { Trash2, Plus, Minus, ChevronLeft, Lock } from 'lucide-react';
import { useState } from 'react';
import { formatPrice } from '@/lib/currency';

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, getTotalPrice } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const total = getTotalPrice();
  const tax = Math.round(total * 0.1 * 100) / 100;
  const shipping = items.length > 0 ? 15 : 0;
  const grandTotal = total + tax + shipping;

  const handleCheckout = async () => {
    if (items.length === 0) {
      alert('Cart is empty');
      return;
    }

    setIsCheckingOut(true);

    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items, total, tax, shipping }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        alert('Error: ' + (data.error || 'Failed to create checkout session'));
      }
    } catch (error) {
      alert('Error: ' + (error as Error).message);
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <FlowerChatbot />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-6 bg-card rounded-full flex items-center justify-center border border-border">
              <span className="text-5xl">🌸</span>
            </div>
            <h1 className="text-4xl font-display font-bold mb-4">Your Cart is Empty</h1>
            <p className="text-lg text-muted-foreground mb-8">
              Start adding beautiful flowers to make someone smile!
            </p>
            <Link href="/products">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                <ChevronLeft size={20} className="mr-2" />
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <FlowerChatbot />

      {/* Header */}
      <div className="bg-card border-b border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-display font-bold text-foreground">Shopping Cart</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item: CartItem) => (
              <div
                key={item.id}
                className="bg-card border border-border rounded-lg p-6 hover:border-primary transition-colors"
              >
                <div className="flex gap-6">
                  {/* Image */}
                  <div className="flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden bg-muted">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      width={100}
                      height={100}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1">
                    <Link
                      href={`/products/${item.id}`}
                      className="text-lg font-display font-semibold text-foreground hover:text-primary transition-colors"
                    >
                      {item.name}
                    </Link>

                    {item.message && (
                      <p className="text-sm text-muted-foreground mt-2 italic">
                        Message: &quot;{item.message}&quot;
                      </p>
                    )}

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-border rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-1 hover:bg-muted transition-colors"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="px-4 py-1 font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-1 hover:bg-muted transition-colors"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Unit Price</p>
                        <p className="text-lg font-semibold text-primary">{formatPrice(item.price)}</p>
                      </div>
                    </div>
                  </div>

                  {/* Remove */}
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 text-destructive hover:bg-destructive/10 rounded transition-colors"
                    >
                      <Trash2 size={20} />
                    </button>
                    <p className="text-lg font-semibold text-primary">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Continue Shopping */}
            <Link href="/products">
              <Button variant="outline" className="w-full mt-6 bg-transparent">
                <ChevronLeft size={18} className="mr-2" />
                Continue Shopping
              </Button>
            </Link>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-lg p-6 sticky top-20">
              <h2 className="text-xl font-display font-bold mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6 pb-6 border-b border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-semibold text-foreground">{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-semibold text-foreground">{formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax (10%)</span>
                  <span className="font-semibold text-foreground">{formatPrice(tax)}</span>
                </div>
              </div>

              <div className="flex justify-between mb-6">
                <span className="text-lg font-display font-bold">Total</span>
                <span className="text-2xl font-display font-bold text-primary">
                  {formatPrice(grandTotal)}
                </span>
              </div>

              <Button
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground mb-3"
              >
                <Lock size={18} className="mr-2" />
                {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
              </Button>

              {/* Stripe Logo */}
              <div className="text-center mb-6 pt-6 border-t border-border">
                <p className="text-xs text-muted-foreground mb-2">Secure payment powered by</p>
                <div className="text-sm font-semibold text-foreground">🔒 Stripe Checkout</div>
              </div>

              {/* Benefits */}
              <div className="space-y-3">
                <div className="text-xs text-muted-foreground">
                  ✓ Secure SSL encryption
                </div>
                <div className="text-xs text-muted-foreground">
                  ✓ Same-day delivery available
                </div>
                <div className="text-xs text-muted-foreground">
                  ✓ Freshness guaranteed
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-foreground/5 border-t border-border py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 Blossom. Premium Flowers Delivered with Love.</p>
        </div>
      </footer>
    </main>
  );
}
