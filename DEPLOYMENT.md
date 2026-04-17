# Beefit Deployment Guide

## Overview
Beefit is a full-stack e-commerce application for activewear and supplements, built with:
- **Frontend**: React + TypeScript + Vite + Tailwind CSS
- **Backend**: Vercel Serverless Functions (Node.js/TypeScript)
- **Payment**: Stripe Checkout
- **Database**: Prisma + PostgreSQL (optional for order tracking)

## Pre-Deployment Checklist

### 1. Environment Variables
Create a `.env` file in the root with the following:

```env
# Stripe (Required)
STRIPE_SECRET_KEY=sk_live_your_stripe_secret_key
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_your_stripe_publishable_key

# Database (Optional - for order persistence)
DATABASE_URL=postgresql://user:password@host:5432/beefit

# App URL
VITE_API_URL=https://your-domain.vercel.app
```

### 2. Stripe Setup
1. Create a Stripe account at https://stripe.com
2. Get your API keys from the Stripe Dashboard
3. Set up webhook endpoints for order confirmation
4. Configure shipping rates in Stripe Dashboard

### 3. Product Images
Add your product images to `public/images/`:
- `product_tee_01.jpg`
- `product_shorts_01.jpg`
- `product_socks_01.jpg`
- `product_joggers_02.jpg`
- `product_hoodie_02.jpg`
- `product_cap_02.jpg`
- `collection_tee_hero.jpg`
- `supplement_tub_01.jpg`
- `hero_gym_bg.jpg`
- `athlete_train_hard.jpg`
- `light_break_runner.jpg`
- `athlete_limit_you.jpg`
- `community_01.jpg`
- `community_02.jpg`
- `community_03.jpg`

### 4. Vercel Deployment

#### Option A: Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

#### Option B: Git Integration
1. Push code to GitHub
2. Connect repo to Vercel
3. Configure environment variables in Vercel Dashboard
4. Deploy

## API Endpoints

- `GET /api/products` - List all products
- `GET /api/products?id={id}` - Get single product
- `GET /api/cart` - Get cart (session-based)
- `POST /api/cart` - Save cart
- `POST /api/checkout` - Create Stripe checkout session
- `GET /api/order/session?session_id={id}` - Get order details

## Post-Deployment

1. **Test the checkout flow** with Stripe test cards:
   - Card: `4242 4242 4242 4242`
   - Any future expiry date
   - Any CVC
   - Any ZIP

2. **Configure Stripe webhooks** (optional):
   - Endpoint: `https://your-domain.vercel.app/api/webhooks/stripe`
   - Events: `checkout.session.completed`

3. **Enable analytics** in Vercel Dashboard

4. **Set up custom domain** (if applicable)

## Features

- ✅ Product catalog with 8 products
- ✅ Shopping cart with persistence
- ✅ Stripe Checkout integration
- ✅ Responsive design
- ✅ Smooth scroll animations (GSAP)
- ✅ SEO optimized
- ✅ PWA ready

## Support

For issues or questions:
- Check Stripe Dashboard for payment issues
- Review Vercel Functions logs for API errors
- Ensure all environment variables are set correctly
