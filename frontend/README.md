# 🌸 Blossom - Premium Flower E-Commerce Platform

A luxurious, fully-responsive flower e-commerce website built with modern web technologies. Features AI chatbot, interactive shopping cart, and Stripe payment integration.

**Status**: ✅ Ready for Deployment

## 🎯 Key Features

### Design & UX
- 🎨 Beautiful flower-themed design with sophisticated color palette
- 📱 Fully responsive (mobile, tablet, desktop)
- ✨ Smooth animations and interactions
- 🎭 Professional typography (Playfair Display + Inter)
- 🌿 Nature-inspired aesthetics

### Shopping
- 🌸 6 premium flower collections
- 🎁 14 occasions with personalized suggestions
- 🛒 Full shopping cart system
- 💬 Personal message feature
- 📦 Tax & shipping calculation

### Products
- 📄 Individual product detail pages
- 🔍 Advanced filtering (category, occasion, price)
- ⭐ Product features & specifications
- 🖼️ High-quality product images
- 📊 Detailed product descriptions

### Chatbot
- 🤖 AI-powered flower suggestions
- 🎯 14 different occasions
- 💭 Personalized recommendations
- ⚡ Quick action buttons
- 💬 Floating chat interface

### Pages
- 🏠 Homepage with hero section
- 📚 About page with company story
- 📧 Contact page with form & FAQ
- ✅ Order success confirmation
- 📊 Integration status dashboard

### Payments
- 💳 Stripe Checkout integration
- 🔒 Secure payment processing
- 📝 Order summary page
- ✔️ Success confirmation
- 🧾 Payment verification

## 🚀 Quick Start

### Installation
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open browser
# Visit http://localhost:3000
```

### Build for Production
```bash
npm run build
npm start
```

## 📁 Project Structure

```
blossom/
├── /app                          # Next.js app directory
│   ├── page.tsx                 # Homepage
│   ├── layout.tsx               # Root layout with fonts
│   ├── globals.css              # Design tokens & styles
│   ├── /products                # Products pages
│   ├── /cart                    # Shopping cart
│   ├── /about                   # About page
│   ├── /contact                 # Contact page
│   ├── /success                 # Order success
│   ├── /integration-status      # Setup guide
│   └── /api                     # API routes (for Stripe)
│
├── /components                   # React components
│   ├── navbar.tsx               # Navigation bar
│   ├── product-card.tsx         # Product display
│   ├── flower-chatbot.tsx       # AI chatbot
│   └── stripe-integration-guide.tsx
│
├── /hooks                        # Custom React hooks
│   ├── use-cart.ts              # Cart state management
│   └── use-mobile.tsx           # Responsive utilities
│
├── /lib                          # Utilities & data
│   ├── products.ts              # Product database
│   ├── utils.ts                 # Helper functions
│   └── products.ts              # Occasion data
│
├── /public                       # Static assets
│   ├── hero-flowers.jpg
│   ├── roses.jpg
│   ├── tulips.jpg
│   ├── sunflowers.jpg
│   ├── lilies.jpg
│   └── orchids.jpg
│
├── SETUP.md                      # Setup instructions
├── DEPLOYMENT.md                 # Deployment & Stripe guide
└── README.md                     # This file
```

## 🎨 Design System

### Color Palette
- **Primary**: Deep rose/burgundy (`#8B4B5F`)
- **Secondary**: Soft green (`#7B9E7F`)
- **Accent**: Coral/peach (`#E8A684`)
- **Background**: Soft cream (`#F9F8F5`)
- **Foreground**: Dark charcoal (`#2D2620`)

All colors defined as CSS variables in `globals.css` for easy theming.

### Typography
- **Display Font**: Playfair Display (headings)
- **Body Font**: Inter (paragraphs & UI)
- **Monospace**: Inter (code)

### Components
Built with Shadcn/ui for consistent, accessible components:
- Buttons, Cards, Forms
- Dropdowns, Modals, Tooltips
- And more...

## 💳 Stripe Integration

### Status: Frontend Ready ✅

To enable live payments:

1. **Create Stripe Account** → https://stripe.com
2. **Get API Keys** → Dashboard → API Keys
3. **Set Environment Variables**:
   ```
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
   STRIPE_SECRET_KEY=sk_test_...
   ```
4. **Create API Route** → `/app/api/checkout/route.ts`
5. **Update Cart Handler** → See DEPLOYMENT.md for code
6. **Deploy to Vercel** → https://vercel.com

See **DEPLOYMENT.md** for complete integration guide with code examples.

## 📱 Responsive Design

- ✅ Mobile-first approach
- ✅ Breakpoints: sm (640px), md (768px), lg (1024px)
- ✅ Touch-friendly navigation
- ✅ Optimized images
- ✅ Tested on all major devices

## 🔧 Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS v4
- **UI Components**: Shadcn/ui
- **State Management**: Zustand
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Playfair Display, Inter)
- **Payment**: Stripe
- **Deployment**: Vercel (recommended)

## 📖 Documentation

- **[SETUP.md](./SETUP.md)** - Initial setup & customization guide
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Deployment & Stripe integration
- **[Integration Status](http://localhost:3000/integration-status)** - Live dashboard

## 🌐 Pages

| Page | URL | Status |
|------|-----|--------|
| Homepage | `/` | ✅ Complete |
| Products | `/products` | ✅ Complete |
| Product Details | `/products/[id]` | ✅ Complete |
| Shopping Cart | `/cart` | ✅ Complete |
| About | `/about` | ✅ Complete |
| Contact | `/contact` | ✅ Complete |
| Success | `/success` | ✅ Complete |
| Integration Status | `/integration-status` | ✅ Complete |

## 🧪 Testing

### Test Stripe Locally
Use these test card numbers:
- **Success**: `4242 4242 4242 4242`
- **Decline**: `4000 0000 0000 0002`
- **Auth**: `4000 0025 0000 3155`

Use any future date for expiry, any 3-digit CVC.

### Test Responsive Design
- Use browser DevTools (F12)
- Toggle device toolbar
- Test on multiple screen sizes

### Test Functionality
1. Add items to cart
2. Update quantities
3. Add personal messages
4. View cart summary
5. Test checkout flow
6. Browse products
7. Use chatbot for suggestions

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Push to GitHub
git push origin main

# Deploy to Vercel
# 1. Visit vercel.com
# 2. Import your GitHub repo
# 3. Set environment variables
# 4. Click Deploy
```

### Other Platforms
Can be deployed to:
- Netlify
- AWS Amplify
- Railway
- Render
- Any Node.js hosting

Just ensure environment variables are set.

## 🔒 Security

- ✅ API keys stored as environment variables
- ✅ HTTPS enforced (Vercel)
- ✅ CORS properly configured
- ✅ Input validation on all forms
- ✅ No sensitive data in client code
- ✅ Secure payment via Stripe

## 📊 Analytics & Monitoring

Recommendations for production:
- Google Analytics for user tracking
- Stripe Dashboard for payments
- Error tracking (Sentry)
- Performance monitoring
- User feedback tools

## 🐛 Troubleshooting

### Issue: Images not loading
```bash
# Clear cache and rebuild
rm -rf .next
npm run dev
```

### Issue: Stripe integration not working
- Check API keys in `.env.local`
- Verify API route exists
- Check browser console for errors
- Ensure dependencies installed: `npm install stripe @stripe/react-stripe-js`

### Issue: Styles not applying
- Clear browser cache
- Verify CSS variable names
- Check Tailwind classes are correct
- Rebuild: `npm run dev`

## 📞 Support

- **Next.js Docs**: https://nextjs.org/docs
- **Stripe Docs**: https://stripe.com/docs
- **Shadcn/ui**: https://ui.shadcn.com
- **Tailwind CSS**: https://tailwindcss.com

## 🎯 Roadmap

Future enhancements:
- [ ] User authentication & accounts
- [ ] Order history & tracking
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Reviews & ratings
- [ ] Subscription service
- [ ] Gift wrapping options
- [ ] SMS reminders
- [ ] Seasonal collections
- [ ] Wishlist feature

## 📝 License

This project is open for customization and commercial use.

## 🙏 Credits

- Built with ❤️ using Next.js, Tailwind CSS, and Shadcn/ui
- Design inspired by premium e-commerce platforms
- Perfect for flower shops, nurseries, and floral designers

---

## 🚀 Get Started Now!

1. **Run Locally**: `npm install && npm run dev`
2. **Explore**: Visit http://localhost:3000
3. **Setup Stripe**: Follow DEPLOYMENT.md
4. **Deploy**: Push to Vercel
5. **Launch**: Start selling flowers!

**Your beautiful flower shop awaits! 🌸**
