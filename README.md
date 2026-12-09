# NexusCommerce Pro — Full-Stack Brand Storefront & Admin CMS

> A production-ready, single-brand e-commerce storefront and CMS (demo store: **Neev — Everyday Things for the Home**) built with **Laravel 13**, **Inertia 3**, **React 19**, **Tailwind CSS 4**, **shadcn/ui**, and **Laravel Fortify**. Requires zero paid third-party APIs.

[![Laravel 13](https://img.shields.io/badge/Laravel-13-FF2D20?style=flat-square&logo=laravel&logoColor=white)](https://laravel.com)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![Inertia 3](https://img.shields.io/badge/Inertia-3-9553E9?style=flat-square)](https://inertiajs.com)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](#license)

---

## Page-by-Page Visual Walkthrough (Full Page + Screen Size)

Every page below shows the **Full-Page Capture** first (complete vertical scroll from header to footer), followed by the **Desktop Screen-Size Capture (`1440×900`)**.

### 1. Storefront Home (`/`)
Full-bleed hero slider with coupon callout, circular department shortcuts, *What people are buying* grid, room spotlights, festive collection section, video reels showcase, new arrivals, discounted picks, and verified buyer testimonials.

**Full Page (`1440×6713`):**
![NexusCommerce Pro Home Full Page](docs/screenshots/home-full.png)

**Screen Size (`1440×900`):**
![NexusCommerce Pro Home Screen Size](docs/screenshots/home-screen.png)

---

### 2. All Products Catalog (`/products`)
Complete 37-item catalog with keyword search, department & house filters, sort dropdown, `Min ₹` / `Max ₹` price range, and stock filter.

**Full Page (`1440×5927`):**
![NexusCommerce Pro Catalog Full Page](docs/screenshots/catalog-full.png)

**Screen Size (`1440×900`):**
![NexusCommerce Pro Catalog Screen Size](docs/screenshots/catalog-screen.png)

---

### 3. Product Detail Page (`/product/amber-glass-tumblers`)
Multi-photo carousel with large zoom view, quantity & wishlist controls, *Add to bag* / *Buy now* actions, embedded room video section, 30-day return policy card, buyer reviews, and cross-sell grids.

**Full Page (`1440×4919`):**
![NexusCommerce Pro Product Detail Full Page](docs/screenshots/product-detail.png)

**Screen Size (`1440×900`):**
![NexusCommerce Pro Product Detail Screen Size](docs/screenshots/product-detail-screen.png)

---

### 4. Room Collections (`/collections`)
Room-by-room curated collections (*The Bedroom*, *The Table*, *The Bath*, *The Garden*, etc.) connecting lifestyle editorial photography directly to collection catalogs.

**Full Page (`1440×2280`):**
![NexusCommerce Pro Collections Full Page](docs/screenshots/collections-full.png)

**Screen Size (`1440×900`):**
![NexusCommerce Pro Collections Screen Size](docs/screenshots/collections-screen.png)

---

### 5. Admin Dashboard (`/admin`)
Real-time revenue summary, order counts, customer totals, inquiry/review queues, recent order tracking, and low-stock monitoring.

**Screen Size (`1440×900`):**
![NexusCommerce Pro Admin Dashboard](docs/screenshots/admin-dashboard.png)

---

### 6. Admin Product Management (`/admin/products`)
Centralized catalog editor for managing inventory, pricing, SKU metadata, categories, and product visibility.

**Full Page (`1440×1171`):**
![NexusCommerce Pro Admin Products Full Page](docs/screenshots/admin-products-full.png)

**Screen Size (`1440×900`):**
![NexusCommerce Pro Admin Products Screen Size](docs/screenshots/admin-products-screen.png)

---

## Key Features

- **Brand-Level Merchandising:** Hero slider banners, circular department shortcuts, curated room collections, festive highlight sections, video reels, and customer testimonials.
- **Full E-Commerce Flow:** Department/brand filtering, keyword search, price range, persistent cart, coupon validation, checkout (COD / UPI / bank transfer), signed order confirmation, order history, saved addresses, and wishlist.
- **Complete Admin CMS (`/admin`):** Manage products, variants, categories, brands, collections, orders, customers, coupons, reviews, banners, reels, bulk inquiries, messages, CMS pages, and homepage sections with strict `admin`, `staff`, and `customer` roles.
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
└── docs/screenshots/       # Real full-page & screen-size screenshots
```

---

## License

Open-sourced under the [MIT License](https://opensource.org/licenses/MIT).
