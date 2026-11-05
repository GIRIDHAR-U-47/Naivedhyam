import React, { useState } from 'react';
import {
  X,
  CreditCard,
  Smartphone,
  Building2,
  Wallet,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  AlertCircle
} from 'lucide-react';
import { CartItem, CheckoutFormData } from '../types';
import { brandConfig } from '../config/brand';

interface RazorpayModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  subtotal: number;
  formData: CheckoutFormData;
  onPaymentSuccess: (paymentId: string, orderRef: string) => void;
}

export const RazorpayModal: React.FC<RazorpayModalProps> = ({
  isOpen,
  onClose,
  cart,
  subtotal,
  formData,
  onPaymentSuccess,
}) => {
  const [activeTab, setActiveTab] = useState<'upi' | 'card' | 'netbanking' | 'wallet'>('upi');
  const [upiId, setUpiId] = useState('testuser@okaxis');
  const [cardNumber, setCardNumber] = useState('4111 •••• •••• 1111');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('888');
  const [cardHolder, setCardHolder] = useState(formData.customerName || 'Naivedhyam Customer');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState<string>('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSimulatePayment = () => {
    setIsProcessing(true);
    setProcessingStep('Connecting to Razorpay gateway...');

    setTimeout(() => {
      setProcessingStep('Verifying payment credentials with bank...');
    }, 900);

    setTimeout(() => {
      setProcessingStep('Authorizing ₹' + subtotal.toLocaleString('en-IN') + '...');
    }, 1800);

    setTimeout(() => {
      const generatedPayId = 'pay_test_' + Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 6);
      const generatedOrderRef = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
      setIsProcessing(false);
      setIsSuccess(true);

      setTimeout(() => {
        onPaymentSuccess(generatedPayId, generatedOrderRef);
      }, 1200);
    }, 2800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      {/* Razorpay Checkout Container */}
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 text-slate-800">
        
        {/* Razorpay Brand Header */}
        <div className="bg-[#0C2340] text-white p-4 relative">
          {/* Top subtle bar */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 rounded bg-[#3395FF] flex items-center justify-center text-white font-black text-xs shadow-xs">
                R
              </div>
              <span className="text-xs font-semibold tracking-wide text-slate-300 uppercase">
                Razorpay Trusted Checkout
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold bg-[#F2C45E] text-[#350505] px-2 py-0.5 rounded-full uppercase tracking-wider">
                Test Mode
              </span>
              <button
                onClick={onClose}
                disabled={isProcessing}
                className="p-1 text-slate-400 hover:text-white rounded-lg transition-colors"
                aria-label="Close Razorpay checkout"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Business & Amount Info */}
          <div className="mt-3 flex items-center justify-between">
            <div>
              <h3 className="font-serif font-bold text-base text-[#F2C45E] flex items-center space-x-1.5">
                <span>{brandConfig.brandName}</span>
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
              </h3>
              <p className="text-xs text-slate-300">
                {cart.length} item{cart.length > 1 ? 's' : ''} • Handcrafted Traditional Sweets
              </p>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-400 block uppercase font-medium">Total Amount</span>
              <span className="text-xl font-extrabold text-white tracking-tight">
                ₹{subtotal.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>

        {/* Processing State Overlay */}
        {isProcessing && (
          <div className="p-8 text-center flex flex-col items-center justify-center space-y-4 min-h-[340px]">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-slate-200 border-t-[#3395FF] rounded-full animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Lock className="w-6 h-6 text-[#0C2340]" />
              </div>
            </div>
            <h4 className="text-base font-bold text-[#0C2340]">Securing Payment</h4>
            <p className="text-xs text-slate-500 animate-pulse">{processingStep}</p>
            <div className="text-[11px] text-slate-400 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200">
              Simulating standard 256-bit bank encryption...
            </div>
          </div>
        )}

        {/* Success State Overlay */}
        {isSuccess && (
          <div className="p-8 text-center flex flex-col items-center justify-center space-y-3 min-h-[340px]">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h4 className="text-lg font-bold text-slate-900">Payment Successful!</h4>
            <p className="text-xs text-slate-600">
              ₹{subtotal.toLocaleString('en-IN')} received. Syncing with Naivedhyam Business Manager...
            </p>
          </div>
        )}

        {/* Main Payment Options */}
        {!isProcessing && !isSuccess && (
          <div>
            {/* Quick Demo Helper Banner */}
            <div className="bg-amber-50 px-4 py-2 border-b border-amber-200 text-amber-900 text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
              <span className="leading-tight">
                <strong>Test Gateway Active:</strong> Click <em>&quot;Pay ₹{subtotal}&quot;</em> to instantly simulate a completed transaction and sync order to management software.
              </span>
            </div>

            {/* Navigation Tabs */}
            <div className="grid grid-cols-4 border-b border-slate-200 bg-slate-50 text-xs font-semibold">
              <button
                onClick={() => setActiveTab('upi')}
                className={`py-2.5 flex flex-col items-center space-y-1 transition-colors border-b-2 ${
                  activeTab === 'upi'
                    ? 'border-[#3395FF] text-[#0C2340] bg-white font-bold'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Smartphone className="w-4 h-4" />
                <span>UPI / QR</span>
              </button>
              <button
                onClick={() => setActiveTab('card')}
                className={`py-2.5 flex flex-col items-center space-y-1 transition-colors border-b-2 ${
                  activeTab === 'card'
                    ? 'border-[#3395FF] text-[#0C2340] bg-white font-bold'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                <span>Cards</span>
              </button>
              <button
                onClick={() => setActiveTab('netbanking')}
                className={`py-2.5 flex flex-col items-center space-y-1 transition-colors border-b-2 ${
                  activeTab === 'netbanking'
                    ? 'border-[#3395FF] text-[#0C2340] bg-white font-bold'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>NetBanking</span>
              </button>
              <button
                onClick={() => setActiveTab('wallet')}
                className={`py-2.5 flex flex-col items-center space-y-1 transition-colors border-b-2 ${
                  activeTab === 'wallet'
                    ? 'border-[#3395FF] text-[#0C2340] bg-white font-bold'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Wallet className="w-4 h-4" />
                <span>Wallets</span>
              </button>
            </div>

            {/* Tab Body */}
            <div className="p-4 space-y-4">

              {/* UPI TAB */}
              {activeTab === 'upi' && (
                <div className="space-y-3">
                  {/* UPI Apps Grid */}
                  <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                    {[
                      { name: 'Google Pay', handle: 'okaxis', color: 'bg-blue-600', short: 'GPay' },
                      { name: 'PhonePe', handle: 'ybl', color: 'bg-purple-600', short: 'PhonePe' },
                      { name: 'Paytm', handle: 'paytm', color: 'bg-sky-500', short: 'Paytm' },
                      { name: 'BHIM UPI', handle: 'upi', color: 'bg-emerald-600', short: 'BHIM' },
                    ].map((app) => (
                      <button
                        key={app.name}
                        type="button"
                        onClick={() => setUpiId(`customer@${app.handle}`)}
                        className={`p-2 text-center rounded-xl border transition-all flex flex-col items-center space-y-1 cursor-pointer ${
                          upiId.includes(app.handle)
                            ? 'border-[#3395FF] bg-blue-50/60 ring-1 ring-[#3395FF]'
                            : 'border-slate-200 hover:border-slate-400 bg-white'
                        }`}
                      >
                        <div className={`w-7 h-7 rounded-full ${app.color} flex items-center justify-center text-xs font-black text-white shadow-xs`}>
                          {app.short[0]}
                        </div>
                        <span className="text-[11px] font-bold text-slate-700 truncate w-full">{app.short}</span>
                      </button>
                    ))}
                  </div>

                  {/* Dynamic UPI QR Code Scan simulation */}
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center space-x-3">
                    <div className="w-16 h-16 bg-white p-1 rounded-lg border border-slate-300 shrink-0 flex items-center justify-center">
                      {/* Stylized QR Code SVG */}
                      <svg viewBox="0 0 100 100" className="w-full h-full text-slate-800">
                        <rect x="0" y="0" width="30" height="30" fill="currentColor" />
                        <rect x="5" y="5" width="20" height="20" fill="white" />
                        <rect x="10" y="10" width="10" height="10" fill="currentColor" />
                        
                        <rect x="70" y="0" width="30" height="30" fill="currentColor" />
                        <rect x="75" y="5" width="20" height="20" fill="white" />
                        <rect x="80" y="10" width="10" height="10" fill="currentColor" />
                        
                        <rect x="0" y="70" width="30" height="30" fill="currentColor" />
                        <rect x="5" y="75" width="20" height="20" fill="white" />
                        <rect x="10" y="80" width="10" height="10" fill="currentColor" />
                        
                        <rect x="40" y="10" width="8" height="8" fill="currentColor" />
                        <rect x="52" y="10" width="8" height="8" fill="currentColor" />
                        <rect x="40" y="24" width="20" height="8" fill="currentColor" />
                        <rect x="40" y="40" width="12" height="12" fill="currentColor" />
                        <rect x="60" y="40" width="10" height="10" fill="currentColor" />
                        <rect x="75" y="40" width="15" height="8" fill="currentColor" />
                        <rect x="15" y="40" width="15" height="15" fill="currentColor" />
                        <rect x="40" y="60" width="10" height="25" fill="currentColor" />
                        <rect x="60" y="60" width="25" height="10" fill="currentColor" />
                        <rect x="75" y="75" width="15" height="15" fill="currentColor" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-1.5">
                        <span className="text-xs font-bold text-slate-800">Scan UPI QR Code</span>
                        <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded">
                          Live
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-tight mt-0.5">
                        Scan from any UPI App to pay <strong>₹{subtotal.toLocaleString('en-IN')}</strong> directly.
                      </p>
                    </div>
                  </div>

                  {/* VPA / UPI ID Input */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Or Enter UPI ID / VPA
                    </label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="username@okhdfcbank"
                      className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3395FF] bg-white font-mono"
                    />
                    <p className="text-[11px] text-slate-400 mt-1">A payment notification will be simulated on this handle</p>
                  </div>
                </div>
              )}

              {/* CARDS TAB */}
              {activeTab === 'card' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Card Number</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3395FF] pr-10 font-mono"
                      />
                      <CreditCard className="w-4 h-4 text-slate-400 absolute right-3 top-2.5" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Expiry</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/YY"
                        className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3395FF] font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">CVV</label>
                      <input
                        type="password"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        maxLength={4}
                        placeholder="123"
                        className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3395FF] font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Cardholder Name</label>
                    <input
                      type="text"
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                      className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3395FF]"
                    />
                  </div>
                </div>
              )}

              {/* NETBANKING TAB */}
              {activeTab === 'netbanking' && (
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-600">Select Bank</label>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Bank', 'Punjab National Bank'].map((bank) => (
                      <button
                        key={bank}
                        onClick={() => setSelectedBank(bank)}
                        className={`p-2.5 text-left rounded-lg border transition-all ${
                          selectedBank === bank
                            ? 'border-[#3395FF] bg-blue-50 text-[#0C2340] font-bold'
                            : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {bank}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* WALLETS TAB */}
              {activeTab === 'wallet' && (
                <div className="space-y-2 text-xs">
                  {['Paytm Wallet', 'Amazon Pay', 'Mobikwik', 'Freecharge'].map((w) => (
                    <label key={w} className="flex items-center space-x-2.5 p-2 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
                      <input type="radio" name="wallet" defaultChecked={w.includes('Paytm')} className="accent-[#3395FF]" />
                      <span className="font-semibold text-slate-800">{w}</span>
                    </label>
                  ))}
                </div>
              )}

              {/* Customer details verification pill */}
              <div className="bg-slate-50 rounded-xl p-2.5 border border-slate-200 text-[11px] text-slate-600 flex items-center justify-between">
                <div>
                  <span className="font-semibold text-slate-800">{formData.customerName}</span>
                  <span className="text-slate-400 mx-1.5">•</span>
                  <span>{formData.mobileNumber}</span>
                </div>
                <span className="text-[#3395FF] font-medium">{formData.orderType === 'delivery' ? 'Delivery' : 'Pickup'}</span>
              </div>

              {/* Submit Button */}
              <button
                type="button"
                onClick={handleSimulatePayment}
                className="w-full py-3 px-4 rounded-xl font-bold text-sm text-white bg-[#3395FF] hover:bg-[#2080eb] active:scale-[0.99] transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Pay ₹{subtotal.toLocaleString('en-IN')} (Test Mode)</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center space-x-2 text-[10px] text-slate-400">
                <Lock className="w-3 h-3 text-slate-400" />
                <span>Secured by Razorpay • PCI-DSS Level 1 Certified</span>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};

