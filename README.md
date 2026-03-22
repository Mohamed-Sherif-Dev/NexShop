# NexShop 🛍️

> Next-Generation AI-Powered E-commerce Store

A full-stack e-commerce SaaS built with Next.js 15, PostgreSQL, Stripe, and AI. Modern dark design with smooth animations, admin dashboard, and AI-generated product descriptions.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-5-2D3748?style=for-the-badge&logo=prisma)
![Stripe](https://img.shields.io/badge/Stripe-Payment-635BFF?style=for-the-badge&logo=stripe)
![AI](https://img.shields.io/badge/AI-LLaMA_3.1-purple?style=for-the-badge)

---

## ✨ Features

### 🛒 Customer Features
- **Browse Products** — Filter by category, search by name
- **Product Details** — Image gallery, reviews, stock status
- **Shopping Cart** — Persistent cart with Zustand
- **Secure Checkout** — Stripe payment integration
- **Order History** — Track all past orders
- **Deals Page** — All discounted products in one place

### 🤖 AI Features
- **AI Product Descriptions** — Generate compelling descriptions instantly
- **Smart Search** — Full-text search across all products

### 🔧 Admin Features
- **Admin Dashboard** — Revenue, orders, customers stats
- **Product Management** — Add, edit, delete products
- **Order Management** — Track and update order status
- **Category Management** — Organize products by category

### 🎨 Design
- Dark luxury theme with Amber/Gold accents
- Smooth animations with Framer Motion
- Fully responsive — mobile, tablet, desktop
- Loading skeletons for better UX

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + Framer Motion |
| Database | PostgreSQL (Supabase) |
| ORM | Prisma 5 |
| Auth | NextAuth.js (Google OAuth) |
| Payments | Stripe Checkout |
| State | Zustand (Cart) |
| AI | LLaMA 3.1 via OpenRouter |
| Deployment | Vercel |

---

## 🚀 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/YOUR-USERNAME/nexshop.git
cd nexshop



src/
├── app/
│   ├── admin/              # Admin dashboard
│   │   ├── products/       # Product management
│   │   └── orders/         # Order management
│   ├── api/
│   │   ├── auth/           # NextAuth handler
│   │   ├── ai/             # AI description generator
│   │   ├── categories/     # Categories API
│   │   ├── checkout/       # Stripe checkout
│   │   ├── orders/         # Orders API
│   │   ├── products/       # Products CRUD
│   │   └── search/         # Search API
│   ├── cart/               # Shopping cart
│   ├── categories/         # Browse by category
│   ├── checkout/           # Checkout + success
│   ├── deals/              # Sale products
│   ├── orders/             # Order history
│   ├── products/           # Product listing + details
│   ├── search/             # Search results
│   └── page.tsx            # Homepage
├── components/
│   └── Navbar.tsx
├── lib/
│   ├── auth.ts             # NextAuth config
│   └── prisma.ts           # Prisma client
├── store/
│   └── cartStore.ts        # Zustand cart store
└── types/
    └── next-auth.d.ts