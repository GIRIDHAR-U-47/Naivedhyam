import React from 'react';
import { X, ShieldAlert, FileText, Truck } from 'lucide-react';

export type PolicyType = 'ordering' | 'delivery' | 'privacy';

interface PolicyModalProps {
  policyType: PolicyType | null;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ policyType, onClose }) => {
  if (!policyType) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-fadeIn"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-lg bg-[#FFFCF4] text-[#54221A] rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[85vh] flex flex-col animate-slideUp border border-[#D9A441]">
        
        {/* Header */}
        <div className="p-4 bg-[#350505] text-[#FFF7E8] flex items-center justify-between border-b border-[#D9A441]/40">
          <div className="flex items-center space-x-2">
            {policyType === 'ordering' && <FileText className="w-5 h-5 text-[#F2C45E]" />}
            {policyType === 'delivery' && <Truck className="w-5 h-5 text-[#F2C45E]" />}
            {policyType === 'privacy' && <ShieldAlert className="w-5 h-5 text-[#F2C45E]" />}
            <h2 className="font-serif font-bold text-lg text-[#F2C45E]">
              {policyType === 'ordering' && 'Ordering & Cancellation Policy'}
              {policyType === 'delivery' && 'Delivery & Dispatch Terms'}
              {policyType === 'privacy' && 'Customer Privacy & Data Protection'}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close policy"
            className="p-1 rounded-full text-[#F2C45E] hover:bg-[#4B0808] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-3.5 text-xs sm:text-sm text-[#54221A]/85 leading-relaxed">
          {policyType === 'ordering' && (
            <>
              <p>
                <strong>1. Order Request Model:</strong> Orders submitted on this website generate a structured request forwarded directly to our team via official WhatsApp. An order is confirmed only after our kitchen checks batch availability and confirms the delivery slot with you.
              </p>
              <p>
                <strong>2. Manual UPI Payment:</strong> Naivedhyam does not collect payments through third-party web gateways. Once your order availability is verified, an official payment QR code / UPI ID will be shared in WhatsApp.
              </p>
              <p>
                <strong>3. Cancellations:</strong> Because our sweets and savouries are prepared fresh in small batches without artificial preservatives, cancellations must be requested via WhatsApp at least 4 hours before the agreed dispatch time.
              </p>
              <p>
                <strong>4. Custom & Bulk Orders:</strong> For wedding hampers, corporate gifting, and special celebrations, please contact us 3–5 days in advance for custom packaging and tastings.
              </p>
            </>
          )}

          {policyType === 'delivery' && (
            <>
              <p>
                <strong>1. Service Area:</strong> Delivery is available only at Koustubham, Thiruvidaimaruthur. Shop pickup is available directly at our cloud kitchen in Kumbakonam.
              </p>
              <p>
                <strong>2. Fresh Dispatch:</strong> All sweets are packed in moisture-protected food-grade liners inside our signature maroon-and-gold boxes to maintain peak freshness.
              </p>
              <p>
                <strong>3. Delivery Charges:</strong> Delivery charges depend on exact distance and courier partner rates. The final delivery fee will be confirmed with you on WhatsApp prior to payment.
              </p>
            </>
          )}

          {policyType === 'privacy' && (
            <>
              <p>
                <strong>1. Data Minimization:</strong> We only collect customer name, WhatsApp contact number, and delivery address to facilitate direct order processing and delivery coordination.
              </p>
              <p>
                <strong>2. No Commercial Sale of Data:</strong> Your contact information is never sold, shared, or distributed to advertising networks or external third parties.
              </p>
              <p>
                <strong>3. Local Storage:</strong> Shopping cart data is stored strictly in your local device browser (localStorage) to preserve your items across page reloads.
              </p>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-[#FFF7E8] border-t border-[#D9A441]/30 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#4B0808] hover:bg-[#641010] text-[#F2C45E] rounded-xl text-xs font-semibold transition-colors"
          >
            I Understand
          </button>
        </div>

      </div>
    </div>
  );
};
