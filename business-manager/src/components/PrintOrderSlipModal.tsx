import React from 'react';
import { Printer, X, CheckCircle2, AlertTriangle, Phone, MapPin, Sparkles, ExternalLink } from 'lucide-react';
import { ManagedOrder, ManagedOrderItem } from '../data/initialBusinessData';
import { brandConfig } from '../config/brand';
import { openPrintWindow, buildOrderSlipHtml } from '../utils/printUtils';

interface PrintOrderSlipModalProps {
  order: ManagedOrder;
  items: ManagedOrderItem[];
  onClose: () => void;
}

export const PrintOrderSlipModal: React.FC<PrintOrderSlipModalProps> = ({
  order,
  items,
  onClose,
}) => {
  const isPaid = order.paymentStatus === 'Paid';
  const totalKg = items.reduce((sum, it) => sum + (it.totalKg || (it.packSize * it.packCount)), 0);

  const handlePrint = () => {
    openPrintWindow(`Naivedhyam_Bill_${order.id}`, buildOrderSlipHtml(order, items));
  };

  const handleInPagePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/70 backdrop-blur-xs print-portal-backdrop animate-fadeIn overflow-y-auto">
      
      {/* Floating Action Controls - Hidden on print */}
      <div className="fixed top-4 right-4 z-50 flex items-center space-x-2 no-print">
        <button
          onClick={handlePrint}
          className="px-4 py-2.5 bg-[#D9A441] hover:bg-[#F2C45E] text-[#350505] font-bold text-xs sm:text-sm rounded-xl shadow-lg transition-all flex items-center space-x-2 active:scale-95 cursor-pointer"
          title="Opens a clean, error-free print dialog formatted for Windows & PDF"
        >
          <Printer className="w-4 h-4 stroke-[2.5]" />
          <span>Print Slip Now</span>
        </button>
        <button
          onClick={handleInPagePrint}
          className="hidden sm:flex px-3 py-2.5 bg-white/90 hover:bg-white text-slate-800 text-xs font-semibold rounded-xl shadow-lg transition-all items-center space-x-1 cursor-pointer"
          title="Direct print fallback"
        >
          <span>Direct Print</span>
        </button>
        <button
          onClick={onClose}
          className="p-2.5 bg-white/90 hover:bg-white text-slate-700 hover:text-slate-900 rounded-xl shadow-lg transition-all cursor-pointer"
          title="Close Preview"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* The Printable Slip Document */}
      <div className="bg-[#FFFDF9] rounded-2xl max-w-2xl w-full shadow-2xl p-6 sm:p-8 space-y-5 border-2 border-[#D9A441] text-[#350505] print-document my-auto">
        
        {/* Top Decorative Border */}
        <div className="w-full h-1.5 bg-gradient-to-r from-[#350505] via-[#D9A441] to-[#350505] rounded-full"></div>

        {/* Header with Official Logo & Heritage Typography */}
        <div className="flex flex-col sm:flex-row items-center justify-between pb-4 border-b-2 border-[#D9A441]/40 gap-4">
          <div className="flex items-center space-x-4">
            <div className="relative shrink-0">
              <img
                src="/assets/logo.png"
                alt="Naivedhyam Logo"
                className="w-16 h-16 sm:w-20 sm:h-20 object-contain rounded-full shadow-md border-2 border-[#D9A441] p-0.5 bg-white"
                onError={(e) => {
                  // Fallback to logo1.png if logo.png is unavailable
                  (e.target as HTMLImageElement).src = '/assets/logo1.png';
                }}
              />
              <span className="absolute -bottom-1 -right-1 text-base select-none">🪔</span>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="font-serif font-black text-2xl sm:text-3xl text-[#350505] tracking-wide">
                  NAIVEDHYAM
                </h2>
                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-[#350505] text-[#F2C45E]">
                  Official Slip
                </span>
              </div>
              <p className="text-xs font-serif italic text-[#7A1D1D] font-bold tracking-wider mt-0.5">
                {brandConfig.tagline || 'Beyond Taste, A Tradition'}
              </p>
              <p className="text-[10px] text-slate-600 mt-1">
                Handcrafted Heritage Sweets & Savouries • Thiruvidaimaruthur & Chennai
              </p>
              <p className="text-[10px] text-slate-500 font-mono">
                Phone / WhatsApp: {brandConfig.displayPhone}
              </p>
            </div>
          </div>

          {/* Slip & Batch Identifiers */}
          <div className="text-right sm:text-right w-full sm:w-auto bg-[#FAF7F0] p-3 rounded-xl border border-[#D9A441]/30">
            <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
              Order Reference
            </div>
            <div className="font-mono font-black text-xl text-[#350505]">
              #{order.id}
            </div>
            <div className="text-[11px] text-slate-600 mt-1">
              Date: <span className="font-medium">{order.orderDate || '05-Nov-2026'}</span>
            </div>
            <div className="text-[11px] text-slate-700 font-semibold">
              Delivery Batch: <span className="text-[#350505] font-bold">{order.deliveryDate || '05-Nov-2026'}</span>
            </div>
          </div>
        </div>

        {/* Customer & Delivery Information Card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-xl bg-white border border-slate-200">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
              Customer Details
            </span>
            <div className="font-serif font-bold text-slate-900 text-sm">
              {order.customerName}
            </div>
            {order.phone && (
              <div className="flex items-center space-x-1.5 text-xs text-slate-700 font-mono">
                <Phone className="w-3 h-3 text-[#D9A441]" />
                <span>{order.phone}</span>
              </div>
            )}
            <div className="text-[11px] text-slate-500">
              Channel: <strong>{order.channel || 'Direct Order'}</strong>
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
              Handover & Delivery Destination
            </span>
            <div className="flex items-start space-x-1.5 text-xs text-slate-800 font-semibold leading-snug">
              <MapPin className="w-3.5 h-3.5 text-[#D9A441] shrink-0 mt-0.5" />
              <span>{order.deliveryAddress || 'Direct Store Pickup'}</span>
            </div>
            <div className="text-[11px] text-slate-600 pt-0.5">
              Status: <span className="font-bold text-emerald-800">{order.deliveryStatus || 'Pending'}</span>
            </div>
          </div>
        </div>

        {/* Itemized Products Ordered Table */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-xs font-bold text-[#350505]">
            <span className="uppercase tracking-wider text-[11px]">Itemized Products</span>
            <span className="text-slate-500 font-normal text-[11px]">({items.length} items verified)</span>
          </div>

          <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF7F0] border-b border-slate-200 text-[#350505] font-bold">
                <tr>
                  <th className="py-2.5 px-3">#</th>
                  <th className="py-2.5 px-3">Product Name</th>
                  <th className="py-2.5 px-3 text-center">Pack Size</th>
                  <th className="py-2.5 px-3 text-center">Packs</th>
                  <th className="py-2.5 px-3 text-center">Net Weight</th>
                  <th className="py-2.5 px-3 text-right">Price/Pack</th>
                  <th className="py-2.5 px-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-sans">
                {items.map((item, idx) => (
                  <tr key={item.id} className="hover:bg-amber-50/30">
                    <td className="py-2 px-3 text-slate-400 font-mono text-[11px]">
                      {idx + 1}
                    </td>
                    <td className="py-2 px-3 font-semibold text-slate-900">
                      {item.productName}
                    </td>
                    <td className="py-2 px-3 text-center text-slate-600">
                      {item.packSize >= 1 ? `${item.packSize} kg` : `${item.packSize * 1000} g`}
                    </td>
                    <td className="py-2 px-3 text-center font-bold text-slate-800 font-mono">
                      {item.packCount}
                    </td>
                    <td className="py-2 px-3 text-center font-mono text-slate-700">
                      {item.totalKg.toFixed(2)} kg
                    </td>
                    <td className="py-2 px-3 text-right text-slate-600 font-mono">
                      ₹{item.pricePerPack}
                    </td>
                    <td className="py-2 px-3 text-right font-bold text-[#350505] font-mono">
                      ₹{item.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Order Financials & Status Stamp Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center pt-2">
          
          {/* Official Verification Stamp */}
          <div className="p-3.5 rounded-xl border-2 border-dashed flex items-center space-x-3 bg-white ${
            isPaid ? 'border-emerald-500 bg-emerald-50/40' : 'border-amber-500 bg-amber-50/40'
          }">
            {isPaid ? (
              <>
                <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0" />
                <div>
                  <div className="font-serif font-black text-xs uppercase tracking-wider text-emerald-900">
                    ✓ PAID IN FULL
                  </div>
                  <div className="text-[11px] text-emerald-700 font-medium">
                    Payment verified via {order.paymentMethod || 'UPI / Online'}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">
                    No cash to collect on delivery.
                  </div>
                </div>
              </>
            ) : (
              <>
                <AlertTriangle className="w-8 h-8 text-amber-600 shrink-0" />
                <div>
                  <div className="font-serif font-black text-xs uppercase tracking-wider text-amber-900">
                    ⚠️ CASH ON DELIVERY (COD)
                  </div>
                  <div className="text-xs text-red-700 font-black">
                    COLLECT ₹{order.balance} ON DELIVERY
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">
                    Collect via Cash or UPI QR scan.
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Financial Totals Box */}
          <div className="bg-[#FAF7F0] p-3.5 rounded-xl border border-[#D9A441]/40 space-y-1.5 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Total Net Weight:</span>
              <span className="font-mono font-bold text-slate-900">{totalKg.toFixed(2)} kg</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Total Items:</span>
              <span className="font-bold text-slate-900">{items.length} Products</span>
            </div>
            <div className="flex justify-between text-sm font-black text-[#350505] pt-1 border-t border-slate-200">
              <span>Total Amount:</span>
              <span className="font-mono">₹{order.totalAmount}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Amount Paid:</span>
              <span className="font-mono font-semibold text-emerald-700">₹{order.amountPaid}</span>
            </div>
            {order.balance > 0 ? (
              <div className="flex justify-between text-xs font-black text-red-700 pt-1 border-t border-slate-200">
                <span>Balance Due on Delivery:</span>
                <span className="font-mono">₹{order.balance}</span>
              </div>
            ) : (
              <div className="flex justify-between text-xs font-bold text-emerald-700 pt-1 border-t border-slate-200">
                <span>Balance:</span>
                <span>Nil (Paid in Full)</span>
              </div>
            )}
          </div>

        </div>

        {/* Quality Seal & Signatures */}
        <div className="pt-2 border-t border-slate-200 space-y-3">
          <div className="text-[10px] text-center text-slate-600 leading-relaxed font-serif italic">
            🪔 Prepared with Pure Ghee, Traditional Ingredients & Zero Preservatives. Sealed for Freshness & Tradition.
          </div>

          <div className="grid grid-cols-2 gap-6 pt-4 text-[10px] text-slate-500">
            <div className="border-t border-slate-300 pt-1 text-center">
              Packed & Quality Inspected By
            </div>
            <div className="border-t border-slate-300 pt-1 text-center">
              Customer Receiver Signature / Timestamp
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-2 text-center text-[10px] text-slate-400 no-print">
          Click <strong className="text-[#350505]">Print Slip Now</strong> to generate a printout or save as PDF.
        </div>

      </div>

    </div>
  );
};

