# AquaOman — Bottled Water Marketplace

A premium e-commerce marketplace for bottled water in Oman. Built with Next.js, TypeScript, Tailwind CSS, shadcn/ui, and Supabase.

## Features

- **Homepage** — Hero, offers, brands, featured products
- **Product catalog** — Advanced filters (company, size, price, offers, delivery area)
- **Product details** — Full product pages with related items
- **Shopping cart** — Persistent cart with Zustand
- **Checkout** — Oman governorates/wilayats, cash on delivery & online payment
- **Auth** — Login & register via Supabase Auth
- **Admin dashboard** — Products, companies, orders, sales reports

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui (Radix + custom) |
| Database | Supabase (PostgreSQL) |
| State | Zustand |
| Animations | Framer Motion |

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Environment variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

The app works out of the box with sample data. Connect Supabase for production:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Set up Supabase (optional)

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/schema.sql` in the SQL Editor
3. Run `supabase/seed.sql` to populate sample data
4. Set a user's role to `admin` in the `users` table for admin access

### 4. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── (shop)/              # Storefront pages
│   │   ├── page.tsx         # Homepage
│   │   ├── products/        # Product listing & detail
│   │   ├── cart/
│   │   ├── checkout/
│   │   └── auth/
│   ├── admin/               # Admin dashboard
│   │   ├── products/
│   │   ├── companies/
│   │   ├── orders/
│   │   └── reports/
│   ├── layout.tsx
│   └── providers.tsx
├── components/
│   ├── ui/                  # shadcn-style components
│   ├── layout/              # Header, footer, search
│   ├── home/                # Homepage sections
│   ├── products/            # Product cards, filters
│   └── admin/               # Admin components
├── lib/
│   ├── data/sample-data.ts  # Demo data (Oman brands)
│   ├── supabase/            # Supabase clients
│   ├── constants.ts         # Oman governorates, sizes
│   ├── types/database.ts    # TypeScript types
│   └── utils.ts
├── store/
│   └── cart-store.ts        # Cart state (Zustand)
└── middleware.ts
supabase/
├── schema.sql               # Database schema
└── seed.sql                 # Sample data
```

## Database Tables

- `users` — Customer & admin profiles
- `companies` — Water brands (Oman Oasis, Tanuf, etc.)
- `products` — Bottled water products
- `categories` — Still, sparkling, mineral, gallon
- `cart` — Shopping cart items
- `orders` / `order_items` — Order management
- `addresses` — Delivery addresses
- `payments` — Payment records

## Oman Context

- Currency: **OMR** (ر.ع.) with 3 decimal places
- Delivery areas across all 11 governorates
- Real Omani water brands: Oman Oasis, Tanuf, A'Saffa, Sohar Water, Dhofar Water
- Wilayat-level delivery filtering

## Scripts

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint
```

## License

Private — All rights reserved.
