# NexusCommerce Pro — Full-Stack Brand Storefront & Admin CMS

> A production-ready, single-brand e-commerce storefront and CMS (demo store: **Neev — Everyday Things for the Home**) built with **Laravel 13**, **Inertia 3**, **React 19**, **Tailwind CSS 4**, **shadcn/ui**, and **Laravel Fortify**. Requires zero paid third-party APIs.

[![Laravel 13](https://img.shields.io/badge/Laravel-13-FF2D20?style=flat-square&logo=laravel&logoColor=white)](https://laravel.com)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![Inertia 3](https://img.shields.io/badge/Inertia-3-9553E9?style=flat-square)](https://inertiajs.com)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](#license)

---

## Screenshots

### Storefront Hero (Desktop Screen)
![NexusCommerce Pro Hero Screen](docs/screenshots/home-screen.png)

### Product Catalog & Multi-Filter Search (Desktop Screen)
![NexusCommerce Pro Catalog Screen](docs/screenshots/catalog-screen.png)

### Admin Dashboard (`/admin`)
![NexusCommerce Pro Admin Dashboard](docs/screenshots/admin-dashboard.png)

### Full-Page Previews

<details>
<summary><strong>Click to view full-page Home, Catalog (37 items), Product Detail & Collections screenshots</strong></summary>

#### Full Home Page (Hero, Category Strip, Bestsellers, Festive Edit, New Arrivals, Reviews)
![NexusCommerce Pro Full Home](docs/screenshots/home-full.png)

#### Full Catalog (`/products`)
![NexusCommerce Pro Full Catalog](docs/screenshots/catalog-full.png)

#### Product Detail Page (`/product/amber-glass-tumblers`)
![NexusCommerce Pro Product Detail](docs/screenshots/product-detail.png)

#### Room Collections (`/collections`)
![NexusCommerce Pro Collections](docs/screenshots/collections-full.png)

</details>

---

## Key Features

- **Brand-Level Merchandising:** Hero slider banners, circular department shortcuts, curated room collections, festive highlight sections, video reels, and customer testimonials.
- **Full E-Commerce Flow:**
  - Department/brand filtering, keyword search, price range (`Min ₹` / `Max ₹`), sorting, and stock availability filter
  - Product gallery with lightbox view, variants, stock badges, reviews, and related/similar product carousels
  - Persistent cart, coupon validation, checkout (COD / UPI / bank transfer), signed order confirmation, customer order history, saved addresses, and wishlist
- **Complete Admin CMS (`/admin`):**
  - Manage products, variants, categories, brands, collections, orders, customers, coupons, reviews, banners, reels, bulk inquiries, messages, CMS pages, and homepage sections.
  - Strict role separation between `admin`, `staff`, and `customer`.
- **Customizable from Admin:** Change store name, logo, palette, banners, copy, and catalog directly from `/admin` without touching code.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Backend** | PHP 8.3+, Laravel 13, Laravel Fortify, Wayfinder |
| **Frontend** | React 19, TypeScript, Inertia.js v3, Tailwind CSS v4, shadcn/ui + Radix UI |
| **Database** | MySQL 8+ / MariaDB |
| **Testing & QA** | Pest 5, Laravel Pint, Larastan, TypeScript |

---

## Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/imuzax/nexuscommerce-pro.git
cd nexuscommerce-pro

# 2. Install PHP & Node dependencies
composer install
npm install

# 3. Configure environment
cp .env.example .env
php artisan key:generate
```

Update `.env` with your MySQL database (`DB_DATABASE=nexuscommerce_pro`), then run:

```bash
# 4. Migrate & seed demo data
php artisan migrate --seed

# 5. Build assets & start server
npm run build
php artisan serve --host=127.0.0.1 --port=8000
```

> **PHP Extensions Required:** `iconv`, `intl`, `bcmath`, `pdo_mysql`.  
> *(For Hostinger or production PHP deployments, PHP 8.3+ is required.)*

---

## Demo Credentials & Coupons

| Role | Email | Password |
| --- | --- | --- |
| **Admin** | `admin@nexus.test` | `password` |
| **Staff** | `staff@nexus.test` | `password` |
| **Customer** | `customer@nexus.test` | `password` |

**Demo Coupon Codes:**
- `WELCOME10` — 10% off (max ₹500)
- `FESTIVE500` — ₹500 off orders over ₹3,000

---

## Project Structure

```text
├── app/
│   ├── Http/Controllers/
│   │   ├── Admin/          # Catalog, Products, Sales, Content & Settings CMS
│   │   └── Store/          # Home, Catalog, Cart, Checkout, Account, Sitemap
│   ├── Models/             # Product, ProductVariant, Order, Banner, Reel, Coupon...
│   └── Enums/
├── database/               # Migrations, factories & seeded catalog
├── resources/js/           # React 19 + Inertia 3 + TypeScript storefront & admin
├── routes/
│   ├── store.php           # Storefront & authenticated customer routes
│   ├── admin.php           # Role-protected admin routes
│   └── web.php             # Dashboard routing
└── docs/screenshots/       # Real rendered storefront & admin screenshots
```

---

## License

Open-sourced under the [MIT License](https://opensource.org/licenses/MIT).
