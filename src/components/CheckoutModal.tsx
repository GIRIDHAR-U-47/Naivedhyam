import React, { useState } from 'react';
import {
  X,
  Calendar,
  AlertCircle,
  Banknote,
  CheckCircle2,
  Truck,
  AlertTriangle,
  Phone
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CheckoutFormData } from '../types';
import { brandConfig } from '../config/brand';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOrderSuccess: (orderRef: string, message: string, orderId?: string, paymentId?: string) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { cart, subtotal } = useCart();

  const [formData, setFormData] = useState<CheckoutFormData>({
    customerName: '',
    mobileNumber: '',
    orderType: 'delivery',
    address: '',
    area: 'Koustubham, Thiruvidaimaruthur',
    preferredDate: '2026-11-05',
    preferredTime: '',
    instructions: '',
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [errors, _setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  return (
    <>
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
              <h2 className="font-serif font-bold text-lg text-[#F2C45E] flex items-center space-x-2">
                <span>Checkout & Payment</span>
                <span className="text-xs bg-[#4B0808] text-[#D9A441] border border-[#D9A441]/40 px-2 py-0.5 rounded-full font-sans font-semibold">
                  Secure
                </span>
              </h2>
              <p className="text-[11px] text-[#D9A441]">Pay via Online UPI / Cards or Cash on Delivery</p>
            </div>
            <button
              onClick={onClose}
              aria-label="Close checkout"
              className="p-1 rounded-full text-[#F2C45E] hover:bg-[#4B0808] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">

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
                placeholder="e.g. Giridhar"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-sm outline-none transition-all ${errors.customerName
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
                Mobile / WhatsApp Number <span className="text-red-700">*</span>
              </label>
              <div className="relative">
                <input
                  type="tel"
                  required
                  placeholder="10-digit mobile number (e.g. 9444992139)"
                  value={formData.mobileNumber}
                  onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-sm outline-none transition-all ${errors.mobileNumber
                    ? 'border-red-500 focus:ring-1 focus:ring-red-500'
                    : 'border-[#D9A441]/50 focus:border-[#4B0808] focus:ring-1 focus:ring-[#4B0808]'
                    }`}
                />
              </div>
              {errors.mobileNumber && (
                <p className="text-[11px] text-red-600 mt-1">{errors.mobileNumber}</p>
              )}
            </div>

            {/* Address Fields */}
            <div className="space-y-3 pt-1 border-t border-[#D9A441]/20">
              <div>
                <label className="block text-xs font-semibold text-[#4B0808] uppercase tracking-wider mb-1">
                  Delivery Address / Flat No. <span className="text-red-700">*</span>
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder="e.g. A-4-F, Koustubham Complex or Chennai delivery street address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className={`w-full px-3.5 py-2 rounded-xl border bg-white text-sm outline-none transition-all ${errors.address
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
                  Area / Locality
                </label>
                <input
                  type="text"
                  placeholder="e.g. Koustubham, Thiruvidaimaruthur / Chennai"
                  value={formData.area}
                  onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D9A441]/50 bg-white text-sm outline-none focus:border-[#4B0808]"
                />
              </div>
            </div>

            {/* Preferred Date */}
            <div className="pt-1 border-t border-[#D9A441]/20">
              <label className="flex items-center space-x-1 text-xs font-semibold text-[#4B0808] uppercase tracking-wider mb-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>Preferred Delivery Date (Festival Batch)</span>
              </label>
              <input
                type="date"
                value={formData.preferredDate}
                onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#D9A441]/50 bg-white text-xs sm:text-sm outline-none focus:border-[#4B0808] font-mono"
              />
            </div>

            {/* Optional Instructions */}
            <div>
              <label className="block text-xs font-semibold text-[#4B0808] uppercase tracking-wider mb-1">
                Special Instructions (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Deliver before 11 AM, festive packaging"
                value={formData.instructions}
                onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D9A441]/50 bg-white text-xs sm:text-sm outline-none focus:border-[#4B0808]"
              />
            </div>

            {/* Itemized Order Preview */}
            <div className="bg-[#FFF7E8] p-3.5 rounded-xl border border-[#D9A441]/30 space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#4B0808]">
                Order Items ({cart.length}):
              </div>
              <div className="max-h-24 overflow-y-auto space-y-1 text-xs text-[#54221A] divide-y divide-[#D9A441]/15">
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
                <span>Total Amount:</span>
                <span className="font-sans font-extrabold text-xl text-[#4B0808]">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Delivery charge notice */}
              <div className="mt-2.5 pt-2.5 border-t border-[#D9A441]/20 flex items-start space-x-2 bg-amber-50/70 p-2.5 rounded-lg border border-amber-200/60">
                <Truck className="w-4 h-4 text-[#D9A441] shrink-0 mt-0.5" />
                <p className="text-[11px] text-[#54221A] leading-snug">
                  <span className="font-semibold text-[#4B0808]">Free doorstep delivery</span> within 2 km radius. Extra delivery charges will apply if distance is beyond 2 km.
                </p>
              </div>
            </div>

            {/* PAYMENT METHOD */}
            <div className="pt-2 border-t border-[#D9A441]/30 space-y-2">
              <label className="block text-xs font-bold text-[#350505] uppercase tracking-wider">
                Payment Mode
              </label>

              <div className="p-3 rounded-2xl border-2 border-[#4B0808] bg-[#4B0808]/5 shadow-sm flex items-start space-x-3">
                <div className="p-1.5 rounded-lg bg-[#4B0808]/10 text-[#4B0808] mt-0.5">
                  <Banknote className="w-4 h-4 text-emerald-700" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs sm:text-sm text-[#4B0808]">
                      Cash on Delivery (COD)
                    </span>
                    <span className="text-[9px] font-bold bg-amber-200 text-amber-900 px-2 py-0.5 rounded uppercase">
                      COD
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                    Pay in cash upon doorstep delivery. (Extra charges apply beyond 2 km)
                  </p>
                </div>
              </div>
            </div>

            {/* ACTION BUTTON - Orders paused */}
            <div className="pt-2 space-y-3">
              {/* Disabled confirm button */}
              <button
                type="button"
                disabled
                className="w-full bg-slate-200 text-slate-400 py-3.5 px-4 rounded-xl font-bold text-sm sm:text-base flex items-center justify-between shadow-sm border border-slate-300 cursor-not-allowed select-none"
              >
                <div className="flex items-center space-x-2.5 text-left">
                  <div className="w-7 h-7 rounded-lg bg-slate-300 flex items-center justify-center font-black text-slate-500 text-xs">
                    COD
                  </div>
                  <span className="text-slate-500">Confirm & Place Order</span>
                </div>
                <CheckCircle2 className="w-5 h-5 text-slate-400" />
              </button>

              {/* Not taking orders notice */}
              <div className="bg-amber-50 border border-amber-300/80 rounded-xl p-3 text-center space-y-1.5 shadow-xs">
                <div className="flex items-center justify-center space-x-1.5 text-xs font-bold text-amber-900">
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>We are currently not taking orders through the website.</span>
                </div>
                <p className="text-[11px] text-amber-800 leading-snug flex items-center justify-center gap-1.5 flex-wrap">
                  <span>For more info & inquiries, please contact:</span>
                  <a
                    href="tel:+919789527037"
                    className="font-bold text-[#4B0808] underline inline-flex items-center gap-1 hover:text-[#641010]"
                  >
                    <Phone className="w-3 h-3 inline" />
                    +91 97895 27037
                  </a>
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </>
  );
};