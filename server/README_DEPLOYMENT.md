# Naivedhyam Sweets & Savouries - Industry-Grade Architecture & Deployment Guide

This guide explains the architecture of the Naivedhyam platform, why static JSON is replaced with an ACID relational database, and how to host the storefront, manager dashboard, and backend server in production.

---

## 1. Why JSON vs. Relational Database?

### Why was JSON used initially?
During initial local frontend prototyping:
- Customer orders and Excel data were bundled into TypeScript/JSON mocks (`initialBusinessData.ts`) and cached in the browser's `localStorage`.
- **Limitation**: `localStorage` and bundled JSON files **only exist on that specific user's browser**. If a customer places an order on their smartphone at `naivedhyam.in`, their browser **cannot** write to the files on your hosting server (e.g. Vercel or Netlify) because static hosting is **strictly read-only**.

### The Industry-Grade Solution (3-Tier Architecture)
In a production web application:
1. **Frontend Client (Storefront & Manager SPA)**: Runs in the browser. Never directly mutates storage files.
2. **Backend API Server (`/server`)**: A centralized Express.js service that runs 24/7 on a cloud server. It receives requests, validates payments, enforces business rules, and writes to the database.
3. **Relational Database (`schema.sql`)**: PostgreSQL or SQLite with ACID transactions, foreign keys, and indexes. All devices (customer phones, kitchen tablets, manager laptops) read and write to this single source of truth.

```
[ Customer Phone / Browser ]
           │
           ▼ (HTTPS POST /api/orders with Razorpay / COD)
┌─────────────────────────────────────────────────────────┐
│              Naivedhyam API Server (Node/Express)       │
│                Port 4000 / Cloud Container              │
└──────────────────────────┬──────────────────────────────┘
                           │ (Atomic Transaction)
                           ▼
┌─────────────────────────────────────────────────────────┐
│              Relational Database (SQL)                  │
│   • customers         • orders        • order_items     │
│   • products          • availability  • expenses        │
└──────────────────────────┬──────────────────────────────┘
                           │ (Live Query / Webhook)
                           ▼
[ Manager Dashboard (Operations Hub & Kitchen Readiness) ]
```

---

## 2. Database Schema Overview (`server/schema.sql`)

The database consists of 7 normalized relational tables:
- **`customers`**: CRM storing customer name, phone, flat/block, community, and address.
- **`orders`**: Master order record (order ID, date, delivery batch, total amount, paid amount, balance, payment method, delivery status, dispatch protection logs).
- **`order_items`**: Foreign key to `orders(id)`. Stores exact pack sizes (0.25kg, 0.5kg, 1kg), pack count, total kg, price, and line amount.
- **`product_availability`**: Daily readiness flags (`is_ready`) for the kitchen batch.
- **`products`**: Catalog with retail pricing and recipe cost margins.
- **`expenses`**: Raw material and operational costs.
- **`raw_materials`**: Inventory tracking and reorder thresholds.

---

## 3. How New Orders Are Stored & Flow in Production

1. **Customer Places Order**:
   - Customer adds sweets and savouries to the cart on `https://naivedhyam.in`.
   - On checkout, chooses **Online UPI (Razorpay)** or **Cash on Delivery (COD)**.
   - The storefront calls `POST https://api.naivedhyam.in/api/orders`.
2. **Backend Validation & Storage**:
   - The backend validates phone number, calculates line items server-side to prevent tampering, and assigns order ID `O015`.
   - Inserts the customer and line items in an atomic database transaction.
3. **Manager Dashboard Real-Time Reflection**:
   - The manager dashboard at `https://manager.naivedhyam.in` fetches the latest orders.
   - Evaluates product availability:
     - If all ordered items are marked **Ready** in the kitchen $\rightarrow$ **100% Fully Ready** (green).
     - If any item is pending $\rightarrow$ **Partially Ready** (orange).
     - If no items are ready $\rightarrow$ **Not Ready** (red).
4. **Dispatch Protection Handover**:
   - Manager clicks the customer row in **Fully Ready Orders**.
   - An itemized packing verification modal appears.
   - Once confirmed, status changes to **Out for Delivery** and updates the database via `PATCH /api/orders/:id/dispatch`.

---

## 4. Production Hosting Options

### Option A: Modern Serverless / PaaS (Recommended - Fast & Free/Low Cost)
| Component | Service | Recommended Provider |
|---|---|---|
| **Storefront** | Static Web App | **Vercel** or **Cloudflare Pages** |
| **Business Manager** | Static Web App (Protected) | **Vercel** or **Netlify** (Subdomain: `manager.naivedhyam.in`) |
| **Backend API** | Node.js Server | **Render.com** or **Railway.app** |
| **Database** | Managed PostgreSQL | **Neon.tech** or **Supabase** (Free Tier PostgreSQL) |

### Option B: Single VPS (DigitalOcean / Linode / AWS EC2)
- Deploy using Docker or PM2 (`pm2 start server/server.js`).
- Use Nginx reverse proxy to route:
  - `naivedhyam.in` $\rightarrow$ Storefront build (`dist`)
  - `manager.naivedhyam.in` $\rightarrow$ Business Manager build (`business-manager/dist`)
  - `api.naivedhyam.in` $\rightarrow$ Express backend (`localhost:4000`)

---

## 5. Quick Start (Running Locally)

### 1. Start the Backend API Server:
```bash
cd d:\Naivedhyam\server
npm install
node server.js
```
API runs on `http://localhost:4000`.

### 2. Start the Storefront:
```bash
cd d:\Naivedhyam
npm run dev
```
Storefront runs on `http://localhost:5173`.

### 3. Start the Business Manager:
```bash
cd d:\Naivedhyam\business-manager
npm run dev
```
Business Manager runs on `http://localhost:5174`.

