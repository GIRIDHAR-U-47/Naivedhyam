![Project screenshot](banner.png)

# Naivedhyam — Traditional Indian Sweets & Karam

> **"Beyond Taste, A Tradition"**  
> A premium, mobile-first e-commerce web application for handcrafted South Indian sweets and savoury karam, with seamless direct WhatsApp order submission.

---

## 🪔 Brand Visual Identity

- **Deep Maroon**: `#4B0808`
- **Dark Burgundy**: `#350505`
- **Antique Gold**: `#D9A441`
- **Festive Gold**: `#F2C45E`
- **Warm Ivory**: `#FFF7E8`
- **White Cream**: `#FFFCF4`
- **Dark Brown Typography**: `#54221A`

### Typography
- **Headings**: *Cormorant Garamond* (Traditional serif elegance)
- **Body & Controls**: *Google Sans Flex* (`font-variation-settings: "slnt" 0, "wdth" 100, "ROND" 0; font-optical-sizing: auto;`)

---

## 📱 Mobile-First Features

- **Exact Official Logo**: Uses the provided Naivedhyam temple arch diya insignia without redrawing, distortion, or artificial alteration.
- **Genuine Product Photography**: Features Naivedhyam's signature 7 Cup Cake festive still life photograph and royal maroon-and-gold packaging artwork.
- **Touchscreen Circular Categories**: Horizontally scrollable row (All Items, Signature, Traditional Sweets, Karam & Savouries, Gift Boxes) with active indicators.
- **2-Column Mobile Product Grid**: High-density, mobile-first product cards with INR pricing, pack size indicators, and instant Add-to-Cart.
- **Interactive Product Bottom Sheet**: Dynamic pack-size selection (e.g., 250g, 500g, 1kg) that instantly recalculates prices, with custom quantity controls.
- **Persistent Shopping Cart**: Maintained in `localStorage` across page reloads. Includes live header badge count, pack-size switcher, and line item totals.
- **One-Handed Mobile Checkout**: Delivery and Store Pickup toggle with conditional address fields, preferred date/time, and festive instructions.
- **Official WhatsApp Click-to-Chat**: Generates a formatted order summary, creates the official `https://wa.me/` link, and provides a one-tap copy button fallback.
- **Zero Online Payment / Manual Verification Model**: Transparent 3-step order request model where kitchen stock is verified before sending the payment QR code via WhatsApp.
- **No Unwanted Clutter**: Built without a fixed bottom navigation bar, floating chatbots, fake countdown timers, or invented ratings.

---

## 📂 Project Architecture

```
d:/Naivedhyam/
├── public/
│   └── assets/
│       ├── logo.png                          # Official Naivedhyam temple arch diya logo
│       ├── 7-cup-cake-hero.png               # Official 7 Cup Cake festive still life photo
│       ├── packaging-heritage.png            # Official Maroon-Gold packaging artwork
│       ├── mysore-pak.jpg                    # Royal Ghee Mysore Pak
│       ├── laddu.jpg                         # Ghee Boondi Laddu
│       ├── murukku.jpg                       # Traditional Butter Murukku
│       ├── mixture.jpg                       # Royal Spicy Karam Mixture
│       └── gift-box.jpg                      # Heritage Festive Sweet Gift Box
├── src/
│   ├── config/
│   │   └── brand.ts                          # WhatsApp number, hours, announcement, notice
│   ├── context/
│   │   └── CartContext.tsx                   # Shopping cart state & localStorage persistence
│   ├── data/
│   │   └── products.ts                       # Product catalogue, pack sizes, and prices
│   ├── types/
│   │   └── index.ts                          # TypeScript interfaces for products, cart, forms
│   ├── utils/
│   │   └── whatsapp.ts                       # Order reference & WhatsApp message generation
│   ├── components/
│   │   ├── Header.tsx                        # Announcement strip, logo, search & cart triggers
│   │   ├── MobileMenu.tsx                    # Slide-out navigation drawer with contact details
│   │   ├── Hero.tsx                          # Festive mobile hero with 7 Cup Cake photo & CTAs
│   │   ├── BrandPillars.tsx                  # 4 pillars (Pure Ingredients, No Maida, etc.)
│   │   ├── CategoryScroll.tsx                # Horizontally scrollable circular categories
│   │   ├── PromoBanner.tsx                   # Reusable festive maroon-and-gold gifting banner
│   │   ├── ProductCard.tsx                   # 2-column mobile grid card with quick add
│   │   ├── ProductDetailModal.tsx            # Bottom sheet modal with dynamic pack pricing
│   │   ├── SearchDrawer.tsx                  # Full-width mobile instant search
│   │   ├── CartDrawer.tsx                    # Slide-out cart with item controls & totals
│   │   ├── CheckoutModal.tsx                 # Mobile checkout form with validation
│   │   ├── OrderSuccessModal.tsx             # 3-step WhatsApp guide, order ref & copy fallback
│   │   ├── OurStoryModal.tsx                 # Heritage kitchen story & devotional roots
│   │   ├── PolicyModal.tsx                   # Ordering, cancellation, delivery & privacy policies
│   │   └── Footer.tsx                        # Brand footer, policies, hours & Instagram
│   ├── App.tsx                               # Application orchestrator
│   ├── index.css                             # Tailwind directives & South Indian styling
│   └── main.tsx                              # React DOM root render
├── index.html                                # HTML5 boilerplate, Google fonts, meta tags
├── package.json                              # Dependencies & scripts
├── tailwind.config.js                        # Brand color tokens & typography
├── tsconfig.json                             # TypeScript configuration
└── vite.config.ts                            # Vite build setup
```

---

## 🚀 Setup and Run Commands

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
Open [http://localhost:5174](http://localhost:5174) in your mobile browser or browser mobile responsive mode (e.g., iPhone 14/15 390×844).

### 3. Build for Production
```bash
npm run build
```
Generates an optimized bundle in the `dist/` directory.

### 4. Preview Production Build
```bash
npm run preview
```

---

## ⚙️ Business Configuration Guide

### Configuring the WhatsApp Business Number
Open [src/config/brand.ts](src/config/brand.ts) and edit the `whatsappNumber` field:

```typescript
export const brandConfig: BrandConfig = {
  brandName: 'Naivedhyam',
  tagline: 'Beyond Taste, A Tradition',
  
  // Enter digits only (with country code, e.g. 91 for India):
  whatsappNumber: '919789527037', 
  displayPhone: '+91 97895 27037',
  
  announcementText: 'Discover Traditional Sweets & Karam — Made for Every Celebration',
  businessHours: '9:00 AM – 9:00 PM IST (Daily)',
  serviceArea: 'Shop at: Kumbakonam (Cloud Kitchen) • Delivery: Koustubham, Thiruvidaimaruthur Only',
  instagramUrl: 'https://instagram.com/naivedhyam.sweets',
};
```

---

## Adding Products and Updating Prices

Open [src/data/products.ts](src/data/products.ts). Each product entry follows this structure:

```typescript
{
  id: 'nav-7cup-cake',
  name: 'Naivedhyam 7 Cup Cake',
  category: 'signature', // 'signature' | 'sweets' | 'karam' | 'gift-boxes'
  categoryLabel: 'Signature Special',
  shortDescription: 'Our iconic traditional sweet made with seven wholesome measures...',
  fullDescription: 'Prepared strictly according to age-old South Indian proportions...',
  image: '/assets/7-cup-cake-hero.png',
  defaultPackIndex: 1, // Points to default selected pack size (e.g. 500g)
  packSizes: [
    { size: '250g Box', price: 220, inStock: true },
    { size: '500g Box', price: 420, inStock: true },
    { size: '1kg Festive Box', price: 800, inStock: true },
  ],
  availability: 'Freshly Prepared',
  isFeatured: true,
  isSignature: true,
  badge: 'Heritage Recipe',
}
```

---

## 📸 Replacing Images

All images reside in the `public/assets/` directory:
- **Logo**: Replace `public/assets/logo.png` with your updated logo file (keep the same name).
- **Hero / 7 Cup Cake**: Replace `public/assets/7-cup-cake-hero.png`.
- **Packaging Artwork**: Replace `public/assets/packaging-heritage.png`.
- **Products**: Add any new square image (1:1 aspect ratio recommended) to `public/assets/` and reference its path in `src/data/products.ts` (e.g. `image: '/assets/new-sweet.jpg'`).

---

## 💬 WhatsApp Ordering Flow Example

When a customer checks out, the application generates a structured message sent via the official click-to-chat API:

```text
Namaskaram! I would like to place an order with Naivedhyam.

Order reference: NAV-84920

Items:
• Naivedhyam 7 Cup Cake — 500g Box × 2
  Item total: ₹840

• Royal Ghee Mysore Pak — 250g Box × 1
  Item total: ₹240

Subtotal: ₹1080
Delivery charge: To be confirmed based on location
Estimated total: ₹1080

Customer name: Smt. Lakshmi Rao
Mobile: 9876543210
Order type: Home Delivery
Address: 12-4 Temple Road, Jubilee Hills
Area: Hyderabad
Preferred date: 2026-10-25
Preferred time: Evening (5 PM)
Instructions: Festive packaging, handle with care

Please check availability and confirm my order and final amount.
Thank you!
```

---

## 📲 Mobile-Testing Checklist

- [x] **Viewport 360px** (Compact Android devices): No horizontal page scroll, 2-column grid intact.
- [x] **Viewport 375px** (iPhone SE / standard): Touch targets comfortable (minimum 44×44px), fonts readable.
- [x] **Viewport 390px** (iPhone 13/14/15/16): Balanced hero image, crisp Cormorant Garamond headings.
- [x] **Viewport 430px** (iPhone Pro Max): Clean layout with elegant spacing.
- [x] **Category Scroll**: Smooth horizontal swiping for touchscreens.
- [x] **Pack Size Switching**: Dynamically recalculates item price on selection.
- [x] **Cart Persistence**: Cart items survive page reload via `localStorage`.
- [x] **Checkout Validation**: Requires Name, 10-digit Mobile, and Address (for Delivery).
- [x] **WhatsApp Link**: URL properly encoded with `https://wa.me/` and order reference.
- [x] **Clipboard Fallback**: One-tap copy button for devices without WhatsApp web handler.

---

## 🌐 Deployment Instructions

### Vercel
1. Push code to your GitHub/GitLab repository.
2. Import project in Vercel.
3. Framework Preset: **Vite**.
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Click **Deploy**.

### Netlify
1. Connect repository in Netlify.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Click **Deploy Site**.

### Static Hosting / Cloudflare Pages
- Run `npm run build` and upload the contents of the `dist/` directory directly to any static web server or S3 bucket.
