import { Navbar } from '@/components/navbar';
import { StripeIntegrationGuide } from '@/components/stripe-integration-guide';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Check, AlertCircle, Package } from 'lucide-react';

export default function IntegrationStatusPage() {
  const features = [
    {
      name: 'Design System',
      status: 'complete',
      description: 'Flower-themed color palette with professional fonts',
    },
    {
      name: 'Homepage',
      status: 'complete',
      description: 'Hero section with featured products and occasions',
    },
    {
      name: 'Products Page',
      status: 'complete',
      description: 'Advanced filtering by category, occasion, and price',
    },
    {
      name: 'Product Details',
      status: 'complete',
      description: 'Individual pages with descriptions and features',
    },
    {
      name: 'Shopping Cart',
      status: 'complete',
      description: 'Full cart management with Zustand state',
    },
    {
      name: 'Chatbot',
      status: 'complete',
      description: '14 occasions with personalized suggestions',
    },
    {
      name: 'About Page',
      status: 'complete',
      description: 'Company story, values, and team information',
    },
    {
      name: 'Contact Page',
      status: 'complete',
      description: 'Contact form and FAQ section',
    },
    {
      name: 'Responsive Design',
      status: 'complete',
      description: 'Mobile-first design for all devices',
    },
    {
      name: 'Stripe Integration',
      status: 'in-progress',
      description: 'Frontend ready - Backend setup required',
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-display font-bold text-foreground mb-4">
            Integration Status
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Here's the current status of all Blossom features and what's ready to go live.
          </p>
        </div>

        {/* Status Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-display font-semibold text-foreground">
                Features Complete
              </h3>
              <Check className="text-primary" size={24} />
            </div>
            <p className="text-3xl font-bold text-primary">9/10</p>
            <p className="text-sm text-muted-foreground mt-2">Fully implemented</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-display font-semibold text-foreground">
                In Progress
              </h3>
              <AlertCircle className="text-accent" size={24} />
            </div>
            <p className="text-3xl font-bold text-accent">1/10</p>
            <p className="text-sm text-muted-foreground mt-2">Backend setup needed</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-display font-semibold text-foreground">
                Ready to Deploy
              </h3>
              <Package className="text-secondary" size={24} />
            </div>
            <p className="text-3xl font-bold text-secondary">Yes ✓</p>
            <p className="text-sm text-muted-foreground mt-2">Configure Stripe first</p>
          </div>
        </div>

        {/* Feature List */}
        <div className="mb-12">
          <h2 className="text-2xl font-display font-bold text-foreground mb-6">
            Feature Checklist
          </h2>

          <div className="space-y-3">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-lg border flex items-start gap-4 ${
                  feature.status === 'complete'
                    ? 'bg-primary/5 border-primary/20'
                    : 'bg-accent/5 border-accent/20'
                }`}
              >
                <div
                  className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5 font-bold text-sm ${
                    feature.status === 'complete'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-accent text-accent-foreground'
                  }`}
                >
                  {feature.status === 'complete' ? '✓' : '⚙'}
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-semibold text-foreground">
                    {feature.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold flex-shrink-0 ${
                    feature.status === 'complete'
                      ? 'bg-primary/10 text-primary'
                      : 'bg-accent/10 text-accent'
                  }`}
                >
                  {feature.status === 'complete' ? 'Complete' : 'In Progress'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="mb-12">
          <h2 className="text-2xl font-display font-bold text-foreground mb-6">
            Quick Navigation
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { href: '/', label: '🏠 Homepage', desc: 'View the main landing page' },
              { href: '/products', label: '🌸 Products', desc: 'Browse all flower collections' },
              { href: '/cart', label: '🛒 Cart', desc: 'View shopping cart' },
              { href: '/about', label: 'ℹ️ About', desc: 'Learn about Blossom' },
              { href: '/contact', label: '📧 Contact', desc: 'Get in touch with us' },
              { href: '/success', label: '✅ Success', desc: 'View order confirmation' },
            ].map((link, idx) => (
              <Link
                key={idx}
                href={link.href}
                className="p-4 bg-card border border-border rounded-lg hover:border-primary hover:shadow-md transition-all text-center"
              >
                <p className="text-2xl mb-2">{link.label}</p>
                <p className="text-xs text-muted-foreground">{link.desc}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Stripe Integration Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-display font-bold text-foreground mb-6">
            Stripe Payment Integration
          </h2>

          <div className="bg-accent/5 border border-accent/20 rounded-lg p-8 mb-6">
            <p className="text-lg text-muted-foreground mb-4">
              The shopping cart and checkout flow are fully implemented. To enable live Stripe
              payments, follow the integration guide below:
            </p>

            <div className="space-y-3">
              <p className="font-semibold text-foreground">What's Ready:</p>
              <ul className="space-y-2 text-muted-foreground">
                <li>✓ Frontend checkout interface</li>
                <li>✓ Cart management system</li>
                <li>✓ Order summary with tax and shipping</li>
                <li>✓ Personal message feature</li>
                <li>✓ Success confirmation page</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Integration Guide Component */}
      <StripeIntegrationGuide />

      {/* Deployment Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-primary text-primary-foreground rounded-lg p-8">
          <h2 className="text-3xl font-display font-bold mb-4">Ready to Launch?</h2>
          <p className="text-lg mb-6 opacity-90">
            Follow the Stripe integration guide above, then deploy your flower shop to production!
          </p>
          <div className="space-y-3">
            <p className="font-semibold">Deployment Steps:</p>
            <ol className="space-y-2 text-sm opacity-90">
              <li>1. Set up Stripe account and get API keys</li>
              <li>2. Follow the integration guide above</li>
              <li>3. Test with Stripe test keys locally</li>
              <li>4. Deploy to Vercel with production keys</li>
              <li>5. Test live payments with real card</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-foreground/5 border-t border-border py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="font-display font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="https://nextjs.org/docs" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                    Next.js Documentation
                  </a>
                </li>
                <li>
                  <a href="https://stripe.com/docs" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                    Stripe API Docs
                  </a>
                </li>
                <li>
                  <a href="https://ui.shadcn.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                    Shadcn/ui Components
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-display font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/SETUP.md" className="hover:text-primary">
                    Setup Guide (SETUP.md)
                  </Link>
                </li>
                <li>Check the component code for detailed comments</li>
                <li>Refer to /lib/products.ts for data structure</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Blossom. Premium Flowers Delivered with Love.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
