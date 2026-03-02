# 🌸 Blossom - Quick Start Guide

Get your flower shop running in 5 minutes!

## ⚡ Super Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

Done! Your site is running locally. 🎉

---

## 🗺️ Navigate the Site

| Page | URL |
|------|-----|
| 🏠 Homepage | http://localhost:3000 |
| 🌸 Products | http://localhost:3000/products |
| 🛒 Cart | http://localhost:3000/cart |
| ℹ️ About | http://localhost:3000/about |
| 📧 Contact | http://localhost:3000/contact |
| ✅ Success | http://localhost:3000/success |
| 📊 Status | http://localhost:3000/integration-status |

---

## 🔑 Key Features

### Chat with the Chatbot
1. Click the 💬 button (bottom right)
2. Choose an occasion
3. Get flower suggestions

### Add to Cart
1. Browse products at `/products`
2. Click "Add to Cart"
3. Go to `/cart` to checkout

### Filter Products
1. Use sidebar filters on `/products`
2. Filter by: Category, Occasion, Price
3. See results update in real-time

### Add Personal Messages
1. View product details
2. Add personal message
3. Message includes with delivery

---

## 💳 Test Stripe (Before Deployment)

Use these test cards (locally):
```
Success:   4242 4242 4242 4242
Decline:   4000 0000 0000 0002
Auth:      4000 0025 0000 3155
```

**Expiry**: Any future date
**CVC**: Any 3 digits

---

## 📱 Test Responsive Design

### Option 1: Browser DevTools
1. Press `F12` to open DevTools
2. Click device toggle icon
3. Select different devices

### Option 2: Resize Browser
- Shrink window to test mobile layout
- Expand to test desktop layout

---

## 🚀 Deploy to Vercel

### Quick Deploy (5 minutes)
1. Push code to GitHub
2. Go to https://vercel.com
3. Click "Import Project"
4. Select your repo
5. Click "Deploy"

### After Deployment
1. Add environment variables in Vercel
2. Set up Stripe integration (see DEPLOYMENT.md)
3. Test live payments
4. Go live! 🎉

---

## 🎨 Customize

### Change Flower Prices
Edit `/lib/products.ts`:
```typescript
price: 129,  // Change this number
```

### Change Brand Colors
Edit `/app/globals.css`:
```css
--primary: oklch(0.45 0.15 15);  /* Change this */
```

### Change Product Images
1. Replace images in `/public/`
2. Update paths in `/lib/products.ts`

### Add New Page
1. Create `/app/new-page/page.tsx`
2. Add navigation link in `/components/navbar.tsx`

---

## 📋 Documentation

- 📖 [README.md](./README.md) - Full overview
- 📚 [SETUP.md](./SETUP.md) - Detailed setup
- 🚀 [DEPLOYMENT.md](./DEPLOYMENT.md) - Stripe & deploy
- 📊 [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) - What's built

---

## 🆘 Quick Troubleshooting

### Issue: Images not showing
```bash
rm -rf .next && npm run dev
```

### Issue: Styles look wrong
- Hard refresh: `Ctrl+Shift+R` (Chrome)
- Clear browser cache

### Issue: Cart not working
- Check browser console for errors
- Verify Zustand is installed

### Issue: Form not submitting
- Check console for validation errors
- Fill all required fields

---

## 🔗 Important Links

- **Site**: http://localhost:3000
- **Admin Status**: http://localhost:3000/integration-status
- **Vercel**: https://vercel.com
- **Stripe**: https://stripe.com/docs
- **Next.js**: https://nextjs.org/docs

---

## ✅ Pre-Launch Checklist

- [ ] Run locally: `npm run dev`
- [ ] Test all pages
- [ ] Test chatbot
- [ ] Test cart system
- [ ] Test responsive design
- [ ] Test forms
- [ ] Review colors
- [ ] Check spelling
- [ ] Deploy to Vercel
- [ ] Set up Stripe
- [ ] Test live payment
- [ ] Go live! 🎉

---

## 💡 Pro Tips

1. **Use ChatGPT**: Ask it to help customize the code
2. **Read Comments**: Code has comments explaining logic
3. **Test First**: Always test locally before deploying
4. **Use GitHub**: Keep track of changes
5. **Monitor Stats**: Watch Stripe dashboard for orders

---

## 🎯 Success = 3 Steps

1. ✅ **Run Locally**
   ```bash
   npm install && npm run dev
   ```

2. ✅ **Set Up Stripe**
   - Get API keys at stripe.com
   - Follow DEPLOYMENT.md
   - Test with test cards

3. ✅ **Deploy to Vercel**
   - Push to GitHub
   - Deploy on Vercel
   - Add Stripe keys
   - Test live

---

## 🌸 That's It!

Your flower shop is ready to launch. Have fun selling beautiful flowers! 

**Questions?** Check the documentation files or reach out to Stripe/Next.js support.

---

*Made with love. Ready to bloom! 🌹🌷🌻🌺🌸💐*
