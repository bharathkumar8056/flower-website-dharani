import { Navbar } from '@/components/navbar';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle, Package, Truck } from 'lucide-react';

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Success Animation */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-primary/10 rounded-full mb-6">
            <CheckCircle className="text-primary" size={48} />
          </div>
          <h1 className="text-5xl font-display font-bold text-foreground mb-4">
            Order Confirmed!
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Thank you for your order. We're preparing your beautiful flowers for delivery.
          </p>
        </div>

        {/* Order Details */}
        <div className="bg-card border border-border rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-display font-semibold text-foreground mb-6">
            What's Next?
          </h2>

          <div className="space-y-6">
            {[
              {
                icon: Package,
                title: 'Order Processing',
                desc: 'Your flowers are being carefully arranged by our expert florists.',
                time: 'Next 2 hours',
              },
              {
                icon: Truck,
                title: 'Delivery',
                desc: 'Your bouquet will be delivered to your recipient today if ordered before 2 PM.',
                time: 'Same-day delivery',
              },
              {
                icon: CheckCircle,
                title: 'Delivery Confirmation',
                desc: 'You\'ll receive an email confirmation once your flowers have been delivered.',
                time: 'When delivered',
              },
            ].map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="flex gap-6 p-6 bg-background rounded-lg border border-border">
                  <div className="flex-shrink-0 w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon className="text-primary" size={28} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-display font-semibold text-foreground mb-1">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground mb-2">{step.desc}</p>
                    <p className="text-sm text-accent font-medium">{step.time}</p>
                  </div>
                  <div className="flex items-center">
                    <div className="text-2xl">{idx + 1}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Information */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-card border border-border rounded-lg p-6 text-center">
            <h3 className="font-display font-semibold text-foreground mb-2">Order Number</h3>
            <p className="text-2xl font-mono font-bold text-primary">#BLM-2024-001</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6 text-center">
            <h3 className="font-display font-semibold text-foreground mb-2">Confirmation Email</h3>
            <p className="text-sm text-muted-foreground">Sent to your email</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6 text-center">
            <h3 className="font-display font-semibold text-foreground mb-2">Freshness Guarantee</h3>
            <p className="text-sm text-primary font-medium">7-14 Days</p>
          </div>
        </div>

        {/* Care Tips */}
        <div className="bg-accent/5 border border-accent/20 rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-display font-semibold text-foreground mb-4">
            Flower Care Tips
          </h2>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <span className="text-accent font-bold mt-0.5">✓</span>
              <span>Place flowers in cool water immediately after delivery</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent font-bold mt-0.5">✓</span>
              <span>Change water every 2-3 days for maximum freshness</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent font-bold mt-0.5">✓</span>
              <span>Keep flowers away from direct sunlight and heat sources</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent font-bold mt-0.5">✓</span>
              <span>Remove any leaves below the water line</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent font-bold mt-0.5">✓</span>
              <span>Trim stems at a 45-degree angle every few days</span>
            </li>
          </ul>
        </div>

        {/* CTA */}
        <div className="space-y-4">
          <div className="bg-primary text-primary-foreground rounded-lg p-8 text-center">
            <h3 className="text-2xl font-display font-semibold mb-2">
              Share the Joy!
            </h3>
            <p className="mb-4 opacity-90">
              Would you like to order more flowers for someone special?
            </p>
            <Link href="/products">
              <Button className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                Shop Again
              </Button>
            </Link>
          </div>

          <div className="flex gap-4 justify-center">
            <Link href="/">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent">
                Return to Home
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent">
                Contact Support
              </Button>
            </Link>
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
