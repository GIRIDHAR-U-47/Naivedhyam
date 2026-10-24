import { BrandConfig } from '../types';

/**
 * =====================================================================
 * NAIVEDHYAM BRAND & BUSINESS CONFIGURATION
 * =====================================================================
 * Edit this file to update the official WhatsApp number, business hours,
 * delivery details, and announcements.
 * 
 * NOTE FOR BUSINESS:
 * - Enter your WhatsApp number in international digits-only format
 *   without '+' or dashes (e.g. '919876543210' for India).
 * =====================================================================
 */
export const brandConfig: BrandConfig = {
  brandName: 'Naivedhyam',
  tagline: 'Beyond Taste, A Tradition',
  
  // Official Business WhatsApp Number (digits only, including country code 91)
  whatsappNumber: '919789527037',
  displayPhone: '+91 97895 27037',
  
  announcementText: 'Discover Traditional Sweets & Karam — Made for Every Celebration',
  businessHours: '9:00 AM – 9:00 PM IST (Daily)',
  serviceArea: 'Shop at: Kumbakonam (Cloud Kitchen) • Delivery: Koustubham, Thiruvidaimaruthur Only',
  instagramUrl: 'https://instagram.com/naivedhyam.sweets',
  
  deliveryFeeText: 'Calculated upon order verification (or free store pickup)',
  
  orderNotice: 'Your order is a request and is not confirmed until Naivedhyam verifies availability and contacts you.',
  disclaimer: 'Naivedhyam prepares sweets and karam in artisanal batches using pure ghee and traditional recipes. No online payments are collected on this website; payment QR code / UPI is provided directly via WhatsApp once availability is verified.',
};

export const brandPillars = [
  {
    title: 'Pure Ingredients',
    subtitle: 'Pure Ghee & Wholesome Nuts',
    icon: 'Sparkles',
  },
  {
    title: 'No Maida',
    subtitle: 'Traditional Heritage Recipes',
    icon: 'ShieldCheck',
  },
  {
    title: 'Handmade with Love',
    subtitle: 'Small Fresh Artisanal Batches',
    icon: 'Heart',
  },
  {
    title: 'Traditional Recipe',
    subtitle: 'Passed Down Generations',
    icon: 'Award',
  },
];
