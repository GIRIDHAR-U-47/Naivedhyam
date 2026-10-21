import React, { useState } from 'react';
import { X, Check, Copy, MessageCircle, ExternalLink, ArrowRight } from 'lucide-react';
import { createWhatsAppChatUrl } from '../utils/whatsapp';
import { useCart } from '../context/CartContext';

interface OrderSuccessModalProps {
  isOpen: boolean;
  orderRef: string;
  orderMessage: string;
  onClose: () => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({
  isOpen,
  orderRef,
  orderMessage,
  onClose,
}) => {
  const { clearCart } = useCart();
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(orderMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleReopenWhatsApp = () => {
    const url = createWhatsAppChatUrl(orderMessage);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleFinish = () => {
    clearCart();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-xs transition-opacity animate-fadeIn"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-lg bg-[#FFFCF4] text-[#54221A] rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col animate-slideUp border border-[#D9A441]">
        
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-[#350505] to-[#4B0808] text-[#FFF7E8] flex items-center justify-between border-b border-[#D9A441]/40">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-pulse"></span>
            <h2 className="font-serif font-bold text-lg text-[#F2C45E]">
              Order Request Created
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1 rounded-full text-[#F2C45E] hover:bg-[#641010] transition-colors"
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
            <div className="font-serif font-bold text-2xl sm:text-3xl text-[#4B0808] tracking-wider">
              {orderRef}
            </div>
            <p className="text-xs text-[#54221A]/80 mt-1">
              Please quote this reference in your WhatsApp conversation.
            </p>
          </div>

          {/* 3 Step Process Guide */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#4B0808]">
              What Happens Next:
            </h4>

            <div className="space-y-2.5 text-xs text-[#54221A]">
              <div className="flex items-start space-x-3 p-2.5 rounded-xl bg-white border border-[#D9A441]/25">
                <div className="w-6 h-6 rounded-full bg-[#25D366] text-white flex items-center justify-center font-bold shrink-0 text-xs mt-0.5">
                  1
                </div>
                <div>
                  <span className="font-semibold text-[#350505]">Send message on WhatsApp</span>
                  <p className="text-[#54221A]/75 text-[11px] mt-0.5">
                    If WhatsApp didn't open automatically, use the green button below to send your pre-formatted order request.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-2.5 rounded-xl bg-white border border-[#D9A441]/25">
                <div className="w-6 h-6 rounded-full bg-[#4B0808] text-[#F2C45E] flex items-center justify-center font-bold shrink-0 text-xs mt-0.5">
                  2
                </div>
                <div>
                  <span className="font-semibold text-[#350505]">Stock & Availability Verification</span>
                  <p className="text-[#54221A]/75 text-[11px] mt-0.5">
                    Our kitchen team checks today's freshly prepared batches and confirms delivery or pickup timing.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-2.5 rounded-xl bg-white border border-[#D9A441]/25">
                <div className="w-6 h-6 rounded-full bg-[#D9A441] text-[#350505] flex items-center justify-center font-bold shrink-0 text-xs mt-0.5">
                  3
                </div>
                <div>
                  <span className="font-semibold text-[#350505]">Payment QR sent via WhatsApp</span>
                  <p className="text-[#54221A]/75 text-[11px] mt-0.5">
                    Once verified, our team will send you our official UPI payment QR code directly in the WhatsApp chat.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2.5 pt-2">
            <button
              onClick={handleReopenWhatsApp}
              className="w-full bg-[#25D366] hover:bg-[#20BD5A] text-white py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center space-x-2 shadow-sm transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Open WhatsApp Chat</span>
              <ExternalLink className="w-4 h-4" />
            </button>

            <button
              onClick={handleCopy}
              className="w-full bg-white hover:bg-[#FFF7E8] text-[#4B0808] py-2.5 px-4 rounded-xl font-medium text-xs sm:text-sm border border-[#D9A441] flex items-center justify-center space-x-2 transition-all"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-green-700" />
                  <span className="text-green-700 font-semibold">Order Text Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#D9A441]" />
                  <span>Copy Order Message (Fallback)</span>
                </>
              )}
            </button>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-[#FFF7E8] border-t border-[#D9A441]/30 flex items-center justify-between">
          <button
            onClick={onClose}
            className="text-xs text-[#54221A]/70 hover:text-[#4B0808]"
          >
            Keep cart & close
          </button>

          <button
            onClick={handleFinish}
            className="inline-flex items-center space-x-1.5 bg-[#4B0808] hover:bg-[#641010] text-[#F2C45E] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors"
          >
            <span>Clear Cart & Finish</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
