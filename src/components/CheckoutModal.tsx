import React, { useState } from 'react';
import { X, MessageCircle, Truck, Store, Calendar, Clock, AlertCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CheckoutFormData } from '../types';
import { brandConfig } from '../config/brand';
import {
  generateOrderReference,
  generateWhatsAppMessage,
  createWhatsAppChatUrl,
} from '../utils/whatsapp';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOrderSuccess: (orderRef: string, message: string) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  onOrderSuccess,
}) => {
  const { cart, subtotal } = useCart();

  const [formData, setFormData] = useState<CheckoutFormData>({
    customerName: '',
    mobileNumber: '',
    orderType: 'delivery',
    address: '',
    area: '',
    preferredDate: '',
    preferredTime: '',
    instructions: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName = 'Please enter your name.';
    }

    const cleanMobile = formData.mobileNumber.replace(/\D/g, '');
    if (!cleanMobile || cleanMobile.length < 10) {
      newErrors.mobileNumber = 'Please enter a valid 10-digit mobile number.';
    }

    if (formData.orderType === 'delivery') {
      if (!formData.address.trim()) {
        newErrors.address = 'Please enter your delivery street address.';
      }
      if (!formData.area.trim()) {
        newErrors.area = 'Please specify your area/locality (e.g., Jubilee Hills, Banjara Hills).';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (cart.length === 0) return;

    setIsSubmitting(true);

    try {
      const orderRef = generateOrderReference();
      const message = generateWhatsAppMessage({
        cart,
        subtotal,
        formData,
        orderRef,
      });

      const whatsappUrl = createWhatsAppChatUrl(message);

      // Open WhatsApp click-to-chat
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

      // Trigger order success flow
      onOrderSuccess(orderRef, message);
    } catch (err) {
      console.error('Error generating WhatsApp order', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-fadeIn"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Sheet / Modal */}
      <div className="relative w-full sm:max-w-lg bg-[#FFFCF4] text-[#54221A] rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col animate-slideUp border border-[#D9A441]/40">
        
        {/* Header */}
        <div className="p-4 bg-[#350505] text-[#FFF7E8] flex items-center justify-between border-b border-[#D9A441]/40">
          <div>
            <h2 className="font-serif font-bold text-lg text-[#F2C45E]">
              Order Request Checkout
            </h2>
            <p className="text-[11px] text-[#D9A441]">Direct WhatsApp Order Submission</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close checkout"
            className="p-1 rounded-full text-[#F2C45E] hover:bg-[#4B0808] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          
          {/* Important Notice Banner */}
          <div className="p-3 rounded-xl bg-[#FFF7E8] border border-[#D9A441]/40 flex items-start space-x-2.5 text-xs text-[#54221A]">
            <AlertCircle className="w-4 h-4 text-[#B87E1C] shrink-0 mt-0.5" />
            <div className="leading-snug">
              <span className="font-semibold text-[#4B0808]">Notice: </span>
              {brandConfig.orderNotice}
            </div>
          </div>

          {/* Customer Name */}
          <div>
            <label className="block text-xs font-semibold text-[#4B0808] uppercase tracking-wider mb-1">
              Customer Name <span className="text-red-700">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Smt. Lakshmi Rao"
              value={formData.customerName}
              onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
              className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-sm outline-none transition-all ${
                errors.customerName
                  ? 'border-red-500 focus:ring-1 focus:ring-red-500'
                  : 'border-[#D9A441]/50 focus:border-[#4B0808] focus:ring-1 focus:ring-[#4B0808]'
              }`}
            />
            {errors.customerName && (
              <p className="text-[11px] text-red-600 mt-1">{errors.customerName}</p>
            )}
          </div>

          {/* WhatsApp / Mobile Number */}
          <div>
            <label className="block text-xs font-semibold text-[#4B0808] uppercase tracking-wider mb-1">
              WhatsApp / Mobile Number <span className="text-red-700">*</span>
            </label>
            <div className="relative">
              <input
                type="tel"
                required
                placeholder="10-digit mobile number"
                value={formData.mobileNumber}
                onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-sm outline-none transition-all ${
                  errors.mobileNumber
                    ? 'border-red-500 focus:ring-1 focus:ring-red-500'
                    : 'border-[#D9A441]/50 focus:border-[#4B0808] focus:ring-1 focus:ring-[#4B0808]'
                }`}
              />
            </div>
            {errors.mobileNumber && (
              <p className="text-[11px] text-red-600 mt-1">{errors.mobileNumber}</p>
            )}
          </div>

          {/* Delivery or Pickup Toggle */}
          <div>
            <label className="block text-xs font-semibold text-[#4B0808] uppercase tracking-wider mb-2">
              Order Type <span className="text-red-700">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, orderType: 'delivery' })}
                className={`flex items-center justify-center space-x-2 py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-medium transition-all ${
                  formData.orderType === 'delivery'
                    ? 'bg-[#4B0808] text-[#F2C45E] border-[#4B0808] shadow-xs'
                    : 'bg-white text-[#54221A] border-[#D9A441]/50 hover:border-[#D9A441]'
                }`}
              >
                <Truck className="w-4 h-4" />
                <span>Delivery (All over Tamil Nadu)</span>
              </button>

              <button
                type="button"
                onClick={() => setFormData({ ...formData, orderType: 'pickup' })}
                className={`flex items-center justify-center space-x-2 py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-medium transition-all ${
                  formData.orderType === 'pickup'
                    ? 'bg-[#4B0808] text-[#F2C45E] border-[#4B0808] shadow-xs'
                    : 'bg-white text-[#54221A] border-[#D9A441]/50 hover:border-[#D9A441]'
                }`}
              >
                <Store className="w-4 h-4" />
                <span>Shop at: Kumbakonam</span>
              </button>
            </div>
            {formData.orderType === 'pickup' && (
              <div className="mt-2.5 p-3 bg-white rounded-xl border border-[#D9A441]/40 text-xs text-[#54221A] flex items-center space-x-2 animate-fadeIn">
                <Store className="w-4 h-4 text-[#4B0808] shrink-0" />
                <div>
                  <span className="font-bold text-[#350505]">Shop at: Kumbakonam (Cloud Kitchen)</span>
                  <p className="text-[11px] text-[#54221A]/80">Pickup freshly prepared sweets directly from our cloud kitchen.</p>
                </div>
              </div>
            )}
          </div>

          {/* Address Fields for Delivery */}
          {formData.orderType === 'delivery' && (
            <div className="space-y-3 pt-1 border-t border-[#D9A441]/20 animate-fadeIn">
              <div>
                <label className="block text-xs font-semibold text-[#4B0808] uppercase tracking-wider mb-1">
                  Delivery Address <span className="text-red-700">*</span>
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder="House/Flat No, Apartment, Street name"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className={`w-full px-3.5 py-2 rounded-xl border bg-white text-sm outline-none transition-all ${
                    errors.address
                      ? 'border-red-500 focus:ring-1 focus:ring-red-500'
                      : 'border-[#D9A441]/50 focus:border-[#4B0808]'
                  }`}
                />
                {errors.address && (
                  <p className="text-[11px] text-red-600 mt-1">{errors.address}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B0808] uppercase tracking-wider mb-1">
                  Area / Locality / Landmark <span className="text-red-700">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kumbakonam, Thanjavur, Chennai, Coimbatore, Trichy"
                  value={formData.area}
                  onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-sm outline-none transition-all ${
                    errors.area
                      ? 'border-red-500 focus:ring-1 focus:ring-red-500'
                      : 'border-[#D9A441]/50 focus:border-[#4B0808]'
                  }`}
                />
                {errors.area && (
                  <p className="text-[11px] text-red-600 mt-1">{errors.area}</p>
                )}
              </div>
            </div>
          )}

          {/* Optional Fields: Date & Time */}
          <div className="grid grid-cols-2 gap-3 pt-1 border-t border-[#D9A441]/20">
            <div>
              <label className="flex items-center space-x-1 text-xs font-semibold text-[#4B0808] uppercase tracking-wider mb-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>Preferred Date</span>
              </label>
              <input
                type="date"
                value={formData.preferredDate}
                onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#D9A441]/50 bg-white text-xs sm:text-sm outline-none focus:border-[#4B0808]"
              />
            </div>

            <div>
              <label className="flex items-center space-x-1 text-xs font-semibold text-[#4B0808] uppercase tracking-wider mb-1">
                <Clock className="w-3.5 h-3.5" />
                <span>Preferred Time</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Morning / 4 PM"
                value={formData.preferredTime}
                onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#D9A441]/50 bg-white text-xs sm:text-sm outline-none focus:border-[#4B0808]"
              />
            </div>
          </div>

          {/* Optional Instructions */}
          <div>
            <label className="block text-xs font-semibold text-[#4B0808] uppercase tracking-wider mb-1">
              Special Festive Instructions (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Festive gift wrapping, less spice in mixture, etc."
              value={formData.instructions}
              onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D9A441]/50 bg-white text-xs sm:text-sm outline-none focus:border-[#4B0808]"
            />
          </div>

          {/* Itemized Order Preview */}
          <div className="bg-[#FFF7E8] p-3.5 rounded-xl border border-[#D9A441]/30 space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#4B0808]">
              Order Summary:
            </div>
            <div className="max-h-28 overflow-y-auto space-y-1 text-xs text-[#54221A] divide-y divide-[#D9A441]/15">
              {cart.map((item) => (
                <div key={item.id} className="pt-1 first:pt-0 flex justify-between">
                  <span className="truncate pr-2">
                    {item.productName} ({item.selectedPackSize}) × {item.quantity}
                  </span>
                  <span className="font-sans font-bold shrink-0">
                    ₹{item.unitPrice * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-[#D9A441]/30 flex justify-between items-center text-sm font-bold text-[#350505]">
              <span>Estimated Items Subtotal:</span>
              <span className="font-sans font-extrabold text-lg text-[#4B0808]">₹{subtotal}</span>
            </div>
          </div>

          {/* Submit CTA */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#25D366] hover:bg-[#20BD5A] text-white py-3.5 px-4 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center space-x-2 shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-[#25D366]"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>Send Order on WhatsApp</span>
            </button>
            <p className="text-[11px] text-[#54221A]/70 text-center mt-2 leading-tight">
              Tapping will open WhatsApp with your pre-formatted order summary. You can review and press send.
            </p>
          </div>

        </form>

      </div>
    </div>
  );
};
