'use client';

import { Code, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function StripeIntegrationGuide() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-card border border-border rounded-lg p-8">
        <div className="flex items-start gap-4 mb-6">
          <AlertCircle className="text-accent flex-shrink-0 mt-1" size={24} />
          <div>
            <h3 className="text-lg font-display font-bold text-foreground">
              Stripe Integration Guide
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              To enable production Stripe payments, follow these steps:
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Step 1 */}
          <div className="bg-background rounded-lg p-6 border border-border">
            <h4 className="font-display font-semibold text-foreground mb-3">Step 1: Setup Stripe Account</h4>
            <ol className="space-y-2 text-sm text-muted-foreground list-decimal list-inside">
              <li>Create an account at stripe.com</li>
              <li>Verify your email and complete onboarding</li>
              <li>Navigate to Dashboard &gt; API Keys</li>
              <li>Copy your publishable and secret keys</li>
            </ol>
          </div>

          {/* Step 2 */}
          <div className="bg-background rounded-lg p-6 border border-border">
            <h4 className="font-display font-semibold text-foreground mb-3">Step 2: Install Dependencies</h4>
            <pre className="bg-foreground/5 p-4 rounded text-xs overflow-x-auto mb-3 text-foreground">
              <code>{`npm install stripe @stripe/react-stripe-js`}</code>
            </pre>
            <p className="text-xs text-muted-foreground">
              Or use your preferred package manager (yarn, pnpm, etc.)
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-background rounded-lg p-6 border border-border">
            <h4 className="font-display font-semibold text-foreground mb-3">Step 3: Set Environment Variables</h4>
            <p className="text-sm text-muted-foreground mb-3">In your project settings, add:</p>
            <pre className="bg-foreground/5 p-4 rounded text-xs overflow-x-auto text-foreground">
              <code>{`NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...`}</code>
            </pre>
          </div>

          {/* Step 4 */}
          <div className="bg-background rounded-lg p-6 border border-border">
            <h4 className="font-display font-semibold text-foreground mb-3">Step 4: Create API Route</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Create <code className="bg-muted px-2 py-1 rounded text-xs">/app/api/checkout/route.ts</code>
            </p>
            <pre className="bg-foreground/5 p-4 rounded text-xs overflow-x-auto mb-3 text-foreground max-h-64 overflow-y-auto">
              <code>{`import Stripe from 'stripe';
import { NextRequest, NextResponse } from 'next/server';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { lineItems, successUrl, cancelUrl } = body;

    const session = await stripe.checkout.sessions.create({
      line_items: lineItems,
      mode: 'payment',
      success_url: successUrl,
      cancel_url: cancelUrl,
      payment_method_types: ['card'],
    });

    return NextResponse.json({ sessionId: session.id });
  } catch (err) {
    console.error('Stripe error:', err);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}`}</code>
            </pre>
          </div>

          {/* Step 5 */}
          <div className="bg-background rounded-lg p-6 border border-border">
            <h4 className="font-display font-semibold text-foreground mb-3">Step 5: Update Cart Component</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Replace the checkout handler in cart/page.tsx with:
            </p>
            <pre className="bg-foreground/5 p-4 rounded text-xs overflow-x-auto mb-3 text-foreground max-h-64 overflow-y-auto">
              <code>{`import { loadStripe } from '@stripe/stripe-js';

const handleCheckout = async () => {
  try {
    const response = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        lineItems: items.map(item => ({
          price_data: {
            currency: 'usd',
            product_data: {
              name: item.name,
              images: [item.image],
            },
            unit_amount: Math.round(item.price * 100),
          },
          quantity: item.quantity,
        })),
        successUrl: \`\${window.location.origin}/success\`,
        cancelUrl: \`\${window.location.origin}/cart\`,
      }),
    });

    const { sessionId } = await response.json();
    const stripe = await loadStripe(
      process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
    );
    
    await stripe?.redirectToCheckout({ sessionId });
  } catch (error) {
    console.error('Error:', error);
  }
};`}</code>
            </pre>
          </div>

          {/* Step 6 */}
          <div className="bg-background rounded-lg p-6 border border-border">
            <h4 className="font-display font-semibold text-foreground mb-3">Step 6: Create Success Page</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Create <code className="bg-muted px-2 py-1 rounded text-xs">/app/success/page.tsx</code> for the success redirect
            </p>
          </div>

          {/* Testing */}
          <div className="bg-accent/10 border border-accent/30 rounded-lg p-6">
            <h4 className="font-display font-semibold text-accent mb-3">Testing with Stripe Test Keys</h4>
            <div className="space-y-2 text-sm">
              <p className="text-muted-foreground">Use these test card numbers:</p>
              <ul className="space-y-1 text-muted-foreground">
                <li>• <code className="bg-muted px-2 py-0.5 rounded text-xs">4242 4242 4242 4242</code> - Success</li>
                <li>• <code className="bg-muted px-2 py-0.5 rounded text-xs">4000 0000 0000 0002</code> - Decline</li>
                <li>• Any future date for expiry, any 3-digit CVC</li>
              </ul>
            </div>
          </div>

          {/* Resources */}
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
            <h4 className="font-display font-semibold text-foreground mb-3">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://stripe.com/docs/checkout"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  → Stripe Checkout Documentation
                </a>
              </li>
              <li>
                <a
                  href="https://stripe.com/docs/api"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  → Stripe API Reference
                </a>
              </li>
              <li>
                <a
                  href="https://stripe.com/docs/testing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  → Stripe Testing Guide
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 p-6 bg-background border border-border rounded-lg">
          <p className="text-sm text-muted-foreground mb-4">
            Once you've completed these steps, your checkout will be fully functional with Stripe payments!
          </p>
          <Button asChild className="bg-primary hover:bg-primary/90">
            <a href="https://stripe.com" target="_blank" rel="noopener noreferrer">
              Go to Stripe Dashboard
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
