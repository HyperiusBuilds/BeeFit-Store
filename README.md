# Beefit - Premium Activewear E-commerce Store

A modern, high-performance e-commerce store for activewear and supplements built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- **Modern Stack**: React 19 + TypeScript + Vite + Tailwind CSS
- **E-commerce Ready**: Shopping cart with Stripe Checkout integration
- **Responsive Design**: Mobile-first, fully responsive layout
- **Smooth Animations**: GSAP-powered scroll animations
- **SEO Optimized**: Meta tags, Open Graph, Schema.org structured data
- **PWA Ready**: Service worker and manifest configured
- **API Backend**: Serverless functions for products, cart, and checkout

## Tech Stack

| Category | Technology |
|----------|------------|
| Frontend | React 19, TypeScript, Vite |
| Styling | Tailwind CSS, Radix UI |
| Animations | GSAP |
| Backend | Vercel Serverless Functions |
| Payments | Stripe Checkout |
| Database | Prisma (PostgreSQL ready) |

## Quick Start

### Prerequisites

- Node.js 20+
- npm or yarn
- Stripe account (for payments)

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/beefit.git
cd beefit

# Install dependencies
npm install --legacy-peer-deps

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

## Deployment to Vercel

### Step 1: Push to GitHub

```bash
# Create a new repository on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/beefit.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy via Vercel Dashboard

1. Go to [vercel.com/new](https://vercel.com/new)
2. Sign in with GitHub
3. Import the `beefit` repository
4. Vercel will auto-detect the Vite framework
5. Click **Deploy**

### Step 3: Configure Environment Variables

After deployment, go to **Project Settings > Environment Variables**:

| Variable | Value | Required |
|----------|-------|----------|
| `STRIPE_SECRET_KEY` | `sk_live_...` or `sk_test_...` | Yes |
| `VITE_STRIPE_PUBLISHABLE_KEY` | `pk_live_...` or `pk_test_...` | Yes |
| `DATABASE_URL` | `postgresql://...` | Optional |

### Step 4: Redeploy

After adding environment variables, redeploy:
- Dashboard: Click "Redeploy" in the deployments tab
- Or push a new commit to trigger automatic redeploy

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/products` | GET | List all products |
| `/api/products?id={id}` | GET | Get single product |
| `/api/cart` | GET/POST | Cart operations |
| `/api/checkout` | POST | Create Stripe session |
| `/api/order/session` | GET | Get order details |

## Product Images

Add your product images to `public/images/`:

- `product_tee_01.jpg` - Base Tee
- `product_shorts_01.jpg` - Shorts
- `product_socks_01.jpg` - Crew Socks
- `product_joggers_02.jpg` - Joggers
- `product_hoodie_02.jpg` - Hoodie
- `product_cap_02.jpg` - Cap
- `collection_tee_hero.jpg` - Performance Tee
- `supplement_tub_01.jpg` - Whey Protein
- `hero_gym_bg.jpg` - Hero background

## Stripe Testing

Use these test card numbers:

| Card Number | Scenario |
|-------------|----------|
| `4242 4242 4242 4242` | Successful payment |
| `4000 0000 0000 0002` | Declined payment |

- Use any future expiry date
- Use any 3-digit CVC
- Use any ZIP code

## Theme Colors

Current theme uses:
- **Primary**: Yellow/Gold (`#FFD700`)
- **Background**: Black (`#0B0B0C`)
- **Text**: White (`#F6F6F6`)
- **Accent**: Heath Grey (`#B9B9B9`)

## Project Structure

```
beefit/
├── api/                    # Serverless functions
│   ├── products.ts
│   ├── cart.ts
│   ├── checkout.ts
│   └── order/session.ts
├── src/
│   ├── components/ui/      # Radix UI components
│   ├── context/            # React contexts
│   ├── data/               # Product data
│   ├── types/              # TypeScript types
│   └── App.tsx             # Main app
├── public/images/          # Product images
├── prisma/                 # Database schema
├── vercel.json             # Vercel config
└── package.json
```

## Scripts

```bash
npm run dev       # Start dev server
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

## License

MIT License - feel free to use for your own projects.

## Support

For issues or questions:
- Check Stripe Dashboard for payment issues
- Review Vercel Functions logs for API errors
- Ensure all environment variables are set correctly
