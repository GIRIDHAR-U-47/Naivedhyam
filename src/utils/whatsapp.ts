import { CartItem, CheckoutFormData } from '../types';
import { brandConfig } from '../config/brand';

/**
 * Generates an authentic human-readable order reference code
 * e.g. NAV-73921
 */
export const generateOrderReference = (): string => {
  const randomNum = Math.floor(10000 + Math.random() * 90000);
  return `NAV-${randomNum}`;
};

export interface OrderMessagePayload {
  cart: CartItem[];
  subtotal: number;
  formData: CheckoutFormData;
  orderRef: string;
}

/**
 * Builds the exact structured text message requested for WhatsApp
 */
export const generateWhatsAppMessage = ({
  cart,
  subtotal,
  formData,
  orderRef,
}: OrderMessagePayload): string => {
  const itemsText = cart
    .map(
      (item) =>
        `• ${item.productName} — ${item.selectedPackSize} × ${item.quantity}\n  Item total: ₹${item.unitPrice * item.quantity}`
    )
    .join('\n\n');

  const deliveryChargeText =
    formData.orderType === 'pickup'
      ? '₹0 (Shop Pickup: Kumbakonam Cloud Kitchen)'
      : 'To be confirmed (Delivery: Koustubham, Thiruvidaimaruthur Only)';

  const orderTypeLabel =
    formData.orderType === 'pickup'
      ? 'Shop Pickup — Kumbakonam (Cloud Kitchen)'
      : 'Home Delivery — Koustubham, Thiruvidaimaruthur Only';

  const addressDetails =
    formData.orderType === 'delivery'
      ? `Address: ${formData.address.trim()}\nArea/District: ${formData.area.trim()}`
      : `Pickup Location: Shop at Kumbakonam (Cloud Kitchen)`;

  const dateLine = formData.preferredDate
    ? `\nPreferred date: ${formData.preferredDate}`
    : '';

  const timeLine = formData.preferredTime
    ? `\nPreferred time: ${formData.preferredTime}`
    : '';

  const instructionsLine = formData.instructions.trim()
    ? `\nInstructions: ${formData.instructions.trim()}`
    : '';

  return `Namaskaram! I would like to place an order with Naivedhyam.

Order reference: ${orderRef}

Items:
${itemsText}

Subtotal: ₹${subtotal}
Delivery charge: ${deliveryChargeText}
Estimated total: ₹${subtotal}

Customer name: ${formData.customerName.trim()}
Mobile: ${formData.mobileNumber.trim()}
Order type: ${orderTypeLabel}
${addressDetails}${dateLine}${timeLine}${instructionsLine}

Please check availability and confirm my order and final amount.
Thank you!`;
};

/**
 * Generates the official WhatsApp click-to-chat URL
 */
export const createWhatsAppChatUrl = (message: string): string => {
  const encodedText = encodeURIComponent(message);
  const cleanNumber = brandConfig.whatsappNumber.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodedText}`;
};
