# NexusCommerce Pro — Full-Stack Brand Storefront & Admin CMS

> A production-ready, single-brand e-commerce storefront and CMS (demo store: **Neev — Everyday Things for the Home**) built with **Laravel 13**, **Inertia 3**, **React 19**, **Tailwind CSS 4**, **shadcn/ui**, and **Laravel Fortify**. Requires zero paid third-party APIs.

[![Laravel 13](https://img.shields.io/badge/Laravel-13-FF2D20?style=flat-square&logo=laravel&logoColor=white)](https://laravel.com)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![Inertia 3](https://img.shields.io/badge/Inertia-3-9553E9?style=flat-square)](https://inertiajs.com)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](#license)

---

## Page-by-Page Visual Walkthrough (Full Page & Screen Size — Side by Side)

> Click any preview below to view the full-resolution `1440px` PNG.

### 1. Storefront Home (`/`)
Full-bleed hero slider with coupon callout, circular department shortcuts, *What people are buying* grid, room spotlights, festive collection section, video reels showcase, new arrivals, discounted picks, and verified buyer testimonials.

<table>
  <tr>
    <th align="center">Full Page (1440×6713)</th>
    <th align="center">Screen Size (1440×900)</th>
  </tr>
  <tr>
    <td align="center" valign="top"><img src="docs/screenshots/home-full.png" alt="NexusCommerce Pro Home Full Page" width="220" /></td>
    <td align="center" valign="top"><img src="docs/screenshots/home-screen.png" alt="NexusCommerce Pro Home Screen Size" width="420" /></td>
  </tr>
</table>

---

### 2. All Products Catalog (`/products`)
Complete 37-item catalog with keyword search, department & house filters, sort dropdown, `Min ₹` / `Max ₹` price range, and stock filter.

<table>
  <tr>
    <th align="center">Full Page (1440×5927)</th>
    <th align="center">Screen Size (1440×900)</th>
  </tr>
  <tr>
    <td align="center" valign="top"><img src="docs/screenshots/catalog-full.png" alt="NexusCommerce Pro Catalog Full Page" width="220" /></td>
    <td align="center" valign="top"><img src="docs/screenshots/catalog-screen.png" alt="NexusCommerce Pro Catalog Screen Size" width="420" /></td>
  </tr>
</table>

---

### 3. Product Detail Page (`/product/amber-glass-tumblers`)
Multi-photo carousel with large zoom view, quantity & wishlist controls, *Add to bag* / *Buy now* actions, embedded room video section, 30-day return policy card, buyer reviews, and cross-sell grids.

<table>
  <tr>
    <th align="center">Full Page (1440×4919)</th>
    <th align="center">Screen Size (1440×900)</th>
  </tr>
  <tr>
    <td align="center" valign="top"><img src="docs/screenshots/product-detail.png" alt="NexusCommerce Pro Product Detail Full Page" width="220" /></td>
    <td align="center" valign="top"><img src="docs/screenshots/product-detail-screen.png" alt="NexusCommerce Pro Product Detail Screen Size" width="420" /></td>
  </tr>
</table>

---

### 4. Room Collections (`/collections`)
Room-by-room curated collections (*The Bedroom*, *The Table*, *The Bath*, *The Garden*, etc.) connecting lifestyle editorial photography directly to collection catalogs.

<table>
  <tr>
    <th align="center">Full Page (1440×2280)</th>
    <th align="center">Screen Size (1440×900)</th>
  </tr>
  <tr>
    <td align="center" valign="top"><img src="docs/screenshots/collections-full.png" alt="NexusCommerce Pro Collections Full Page" width="260" /></td>
    <td align="center" valign="top"><img src="docs/screenshots/collections-screen.png" alt="NexusCommerce Pro Collections Screen Size" width="420" /></td>
  </tr>
</table>

---

### 5. Admin Panel (`/admin` & `/admin/products`)
Real-time revenue summary, order counts, customer totals, inquiry/review queues, low-stock monitoring, and centralized product catalog management.

<table>
  <tr>
    <th align="center">Admin Dashboard (1440×900)</th>
    <th align="center">Admin Products Full (1440×1171)</th>
    <th align="center">Admin Products Screen (1440×900)</th>
  </tr>
  <tr>
    <td align="center" valign="top"><img src="docs/screenshots/admin-dashboard.png" alt="NexusCommerce Pro Admin Dashboard" width="280" /></td>
    <td align="center" valign="top"><img src="docs/screenshots/admin-products-full.png" alt="NexusCommerce Pro Admin Products Full" width="240" /></td>
    <td align="center" valign="top"><img src="docs/screenshots/admin-products-screen.png" alt="NexusCommerce Pro Admin Products Screen" width="280" /></td>
  </tr>
</table>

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
