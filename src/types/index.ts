export type CategoryId = 'all' | 'deals' | 'sweets' | 'snacks' | 'karam' | 'gift-boxes' | 'gift-store' | 'signature' | 'merch';

export interface Category {
  id: CategoryId;
  name: string;
  image: string;
  shortLabel: string;
}

export interface ProductPackSize {
  size: string;
  price: number;
  originalPrice?: number;
  inStock: boolean;
  weightLabel?: string;
}

export interface ProductMedia {
  type: 'image' | 'video';
  url: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  media?: ProductMedia[];
  video?: string;
  packSizes: ProductPackSize[];
  defaultPackIndex: number;
  availability: 'Freshly Prepared' | 'In Stock' | 'Limited Festive Batch' | 'Out of Stock';
  isFeatured: boolean;
  isSignature?: boolean;
  badge?: string;
  isDemoData?: boolean;
  isOutOfStock?: boolean;
}

export interface CartItem {
  id: string; // unique item id composed of productId-packSize
  productId: string;
  productName: string;
  productImage: string;
  selectedPackSize: string;
  unitPrice: number;
  quantity: number;
}

export interface CheckoutFormData {
  customerName: string;
  mobileNumber: string;
  orderType: 'delivery' | 'pickup';
  address: string;
  area: string;
  preferredDate: string;
  preferredTime: string;
  instructions: string;
}

export interface BrandConfig {
  brandName: string;
  tagline: string;
  whatsappNumber: string; // international digits only, e.g. '919876543210'
  displayPhone: string;
  announcementText: string;
  businessHours: string;
  serviceArea: string;
  instagramUrl: string;
  deliveryFeeText: string;
  orderNotice: string;
  disclaimer: string;
  ordersClosedTemporarily?: boolean;
  ordersClosedMessage?: string;
}
