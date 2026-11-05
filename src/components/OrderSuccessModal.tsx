import React from 'react';
import {
  X,
  MessageCircle,
  ShieldCheck,
  Calendar,
  CheckCircle2
} from 'lucide-react';
import { createWhatsAppChatUrl } from '../utils/whatsapp';
import { useCart } from '../context/CartContext';

interface OrderSuccessModalProps {
  isOpen: boolean;
  orderRef: string;
  orderMessage: string;
  onClose: () => void;
  orderId?: string;
  paymentId?: string;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({
  isOpen,
  orderRef,
  orderMessage,
  onClose,
  orderId,
  paymentId,
}) => {
  const { clearCart } = useCart();

  React.useEffect(() => {
    if (isOpen) {
      clearCart();
    }
  }, [isOpen, clearCart]);

  if (!isOpen) return null;

  const handleReopenWhatsApp = () => {
    const url = createWhatsAppChatUrl(orderMessage);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleFinish = () => {
    clearCart();
    onClose();
  };

  const isRazorpayOrder = Boolean(paymentId) || orderMessage.includes('Razorpay');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-xs transition-opacity animate-fadeIn"
        onClick={handleFinish}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-lg bg-[#FFFCF4] text-[#54221A] rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col animate-slideUp border border-[#D9A441]">
        
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-[#350505] to-[#4B0808] text-[#FFF7E8] flex items-center justify-between border-b border-[#D9A441]/40">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <h2 className="font-serif font-bold text-lg text-[#F2C45E]">
              {isRazorpayOrder ? 'Order Confirmed & Paid!' : 'Order Request Received'}
            </h2>
          </div>
          <button
            onClick={handleFinish}
            aria-label="Close dialog"
            className="p-1 rounded-full text-[#F2C45E] hover:bg-[#641010] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-4">
          
          {/* Reference badge */}
          <div className="text-center bg-[#FFF7E8] p-4 rounded-xl border border-[#D9A441]/40">
            <div className="text-[11px] uppercase tracking-wider text-[#54221A]/70 font-semibold mb-1">
              Order Reference Number
            </div>
            <div className="font-serif font-bold text-2xl sm:text-3xl text-[#4B0808] tracking-wider font-mono">
              {orderId || orderRef}
            </div>

            {isRazorpayOrder ? (
              <div className="mt-2 inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-300">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Payment Verified Online (Test Mode)</span>
              </div>
            ) : (
              <div className="mt-2 inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold border border-amber-300">
                <span>Cash on Delivery / UPI on Delivery</span>
              </div>
            )}

            {paymentId && (
              <p className="text-[11px] font-mono text-slate-500 mt-2">
                Transaction ID: {paymentId}
              </p>
            )}
          </div>

          {/* Delivery Target Timeline */}
          <div className="p-3.5 bg-white border border-[#D9A441]/40 rounded-xl space-y-2">
            <div className="flex items-center space-x-2 text-xs font-bold text-[#4B0808]">
              <Calendar className="w-4 h-4 text-[#D9A441]" />
              <span>Fresh Batch Preparation & Delivery</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Namaskaram! Your order has been placed successfully. Handcrafted fresh with pure desi ghee at our cloud kitchen and scheduled for delivery on <strong>05-Nov-2026</strong>.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2 pt-2">
            {!isRazorpayOrder && (
              <button
                onClick={handleReopenWhatsApp}
                className="w-full py-3 px-4 rounded-xl font-bold text-sm text-white bg-[#25D366] hover:bg-[#20BD5A] transition-colors flex items-center justify-center space-x-2 shadow-md cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Re-send Order via WhatsApp</span>
              </button>
            )}

            <button
              onClick={handleFinish}
              className="w-full py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#350505] hover:bg-[#4B0808] transition-colors cursor-pointer shadow-sm"
            >
              Continue Shopping
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
