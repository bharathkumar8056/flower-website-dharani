# Blossom - Premium Flower E-Commerce Platform

## Project Overview

Blossom is a luxurious, modern flower e-commerce website built with Next.js, featuring a premium design system, interactive chatbot, shopping cart, and Stripe payment integration.

## Features

✨ **Design & UX**
- Beautiful flower-themed color palette (rose, coral, green, cream)
- Responsive design for mobile and desktop
- Professional typography (Playfair Display + Inter)
- Smooth animations and transitions

🌸 **Products**
- 6 premium flower collections with detailed descriptions
- Individual product pages with features and specifications
- Category and occasion-based filtering
- Product recommendations

🛒 **Shopping**
- Fully functional shopping cart with Zustand state management
- Add personal messages to bouquets
- Quantity management
- Order summary with tax and shipping calculation

💬 **Chatbot**
- AI-powered flower suggestion assistant
- 14 different occasions with personalized messages
- Quick action buttons for browsing
- Floating chat interface

🏪 **Pages**
- Homepage with hero section and featured products
- Products catalog with advanced filtering
- Individual product detail pages
- About page with company story and team
- Contact page with form and FAQ
- Shopping cart with checkout
- Order success confirmation page

💳 **Payment Integration**
- Stripe Checkout integration ready
- Secure payment processing
- Demo checkout flow
- Clear integration guide

## Tech Stack

- **Framework**: Next.js 16+ with App Router
- **UI Components**: Shadcn/ui
- **Styling**: Tailwind CSS v4 with custom design tokens
- **State Management**: Zustand
- **Fonts**: Playfair Display (headings) + Inter (body)
- **Icons**: Lucide React
- **Image Generation**: Dynamic flower images
- **Payment**: Stripe (Frontend ready, Backend setup required)

## Getting Started

### Installation

1. **Download & Install**
   ```bash
   # Clone or download the project
   npm install
   # or
   yarn install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

3. **Open in Browser**
   Visit [http://localhost:3000](http://localhost:3000)

## Setup Guide

### 1. Design System & Styling

The project uses custom design tokens defined in `/app/globals.css`:

**Color Palette:**
- Primary: Deep rose/burgundy (brand color)
- Secondary: Soft green (accent)
- Accent: Coral/peach (highlights)
- Background: Soft cream/ivory
- Foreground: Dark charcoal

**Typography:**
- Display Font: Playfair Display (headings)
- Body Font: Inter (paragraphs)

All colors and fonts are configured via CSS variables for easy theming.

### 2. Project Structure

```
/app
  ├── page.tsx (Homepage)
  ├── layout.tsx (Root layout with fonts)
  ├── globals.css (Design tokens)
  ├── products/
  │   ├── page.tsx (Products listing)
  │   └── [id]/page.tsx (Product details)
  ├── cart/page.tsx (Shopping cart)
  ├── about/page.tsx (About page)
  ├── contact/page.tsx (Contact page)
  └── success/page.tsx (Order success)

/components
  ├── navbar.tsx (Navigation)
  ├── product-card.tsx (Product display)
  ├── flower-chatbot.tsx (AI assistant)
  └── stripe-integration-guide.tsx (Payment setup)

/hooks
  ├── use-cart.ts (Cart state management)
  └── use-mobile.tsx (Responsive hooks)

/lib
  ├── products.ts (Product data & occasions)
  └── utils.ts (Utility functions)
```

### 3. Setting Up Stripe Integration

#### Frontend Setup (Already Configured)

The cart system is ready for Stripe integration. Follow these steps to enable production payments:

**Step 1: Create Stripe Account**
- Sign up at [stripe.com](https://stripe.com)
- Complete verification and onboarding
- Navigate to Dashboard > API Keys
- Copy your keys (publishable & secret)

**Step 2: Install Dependencies**
```bash
npm install stripe @stripe/react-stripe-js
```

**Step 3: Add Environment Variables**

In your project settings (or `.env.local`), add:
```
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
STRIPE_SECRET_KEY=sk_test_your_key_here
```

**Step 4: Create API Route**

Create `/app/api/checkout/route.ts`:

```typescript
import Stripe from 'stripe';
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
}
```

**Step 5: Update Cart Checkout Handler**

In `/app/cart/page.tsx`, replace the `handleCheckout` function with the actual Stripe integration.

**Step 6: Testing**

Use these test card numbers:
- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`
- Any future date for expiry, any 3-digit CVC

### 4. Customization

#### Update Products
Edit `/lib/products.ts` to modify flower collections, prices, and occasions.

#### Customize Colors
Update the CSS variables in `/app/globals.css`:
```css
:root {
  --primary: oklch(0.45 0.15 15); /* Change rose color */
  --secondary: oklch(0.55 0.08 130); /* Change green accent */
  --accent: oklch(0.6 0.12 35); /* Change coral highlight */
}
```

#### Add New Pages
Create new folders in `/app` following Next.js routing conventions.

#### Modify Navigation
Edit `/components/navbar.tsx` to add/remove navigation links.

### 5. Image Management

Flower images are generated dynamically in `/public`:
- `/public/hero-flowers.jpg` - Main hero banner
- `/public/roses.jpg` - Rose collection
- `/public/tulips.jpg` - Tulip collection
- `/public/sunflowers.jpg` - Sunflower collection
- `/public/lilies.jpg` - Lily collection
- `/public/orchids.jpg` - Orchid collection

To replace images:
1. Upload new images to `/public`
2. Update image paths in `/lib/products.ts`

### 6. Cart & State Management

The cart uses Zustand for state management. Cart data is stored in memory during the session.

To add persistence:
```typescript
// In use-cart.ts, add localStorage persistence
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCart = create(
  persist(
    (set, get) => ({
      // ... cart implementation
    }),
    { name: 'blossom-cart' }
  )
);
```

### 7. Chatbot Customization

Edit `/components/flower-chatbot.tsx` to:
- Change occasion messages in `/lib/products.ts`
- Modify chatbot styling
- Add new occasion types
- Customize quick action buttons

## Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables:
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - `STRIPE_SECRET_KEY`
4. Deploy with one click!

### Environment Variables Required

For production Stripe integration:
```
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
```

## Features to Add

Potential enhancements:
- [ ] User authentication & accounts
- [ ] Order history and tracking
- [ ] Email notifications
- [ ] Admin dashboard for inventory
- [ ] Reviews and ratings
- [ ] Subscription service for regular deliveries
- [ ] Gift wrapping options
- [ ] SMS reminders
- [ ] Seasonal collections
- [ ] Wishlist functionality
- [ ] Social media integration

## Troubleshooting

### Images not loading?
- Check image paths in components
- Ensure images exist in `/public`
- Check browser console for errors

### Cart not working?
- Check browser console for errors
- Verify Zustand is installed
- Check cart hook imports

### Styles not applying?
- Clear `.next` folder and rebuild: `rm -rf .next && npm run dev`
- Check CSS variable names in globals.css
- Verify Tailwind CSS is properly configured

### Stripe integration issues?
- Verify API keys are correct
- Check that environment variables are loaded
- Test with Stripe test keys first
- Review Stripe documentation

## Support

For issues or questions:
1. Check the [Stripe documentation](https://stripe.com/docs)
2. Review [Next.js docs](https://nextjs.org/docs)
3. Check [Shadcn/ui components](https://ui.shadcn.com)
4. Review component code comments

## License

This project is open for customization and commercial use.

---

**Happy coding! 🌸**

Made with love for flower enthusiasts and e-commerce builders.
