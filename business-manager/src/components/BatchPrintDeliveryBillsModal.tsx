import React from 'react';
import {
  Printer,
  X,
  Truck,
  CheckCircle2,
  AlertTriangle,
  Phone,
  MapPin,
  FileText,
  DollarSign,
  Scale,
  Package
} from 'lucide-react';
import { ManagedOrder, ManagedOrderItem } from '../data/initialBusinessData';
import { brandConfig } from '../config/brand';
import { openPrintWindow, buildBatchDeliveryRunHtml } from '../utils/printUtils';

interface BatchPrintDeliveryBillsModalProps {
  orders: ManagedOrder[];
  allOrderItems: ManagedOrderItem[];
  onClose: () => void;
  onDispatchRemainingReady?: () => void;
  fullyReadyCount?: number;
}

export const BatchPrintDeliveryBillsModal: React.FC<BatchPrintDeliveryBillsModalProps> = ({
  orders,
  allOrderItems,
  onClose,
  onDispatchRemainingReady,
  fullyReadyCount = 0,
}) => {
  const handlePrint = () => {
    openPrintWindow(
      `Naivedhyam_Out_For_Delivery_Manifest_${orders.length}_Bills`,
      buildBatchDeliveryRunHtml(orders, allOrderItems)
    );
  };

  const handleInPagePrint = () => {
    window.print();
  };

  // Aggregate metrics across all delivery orders
  const totalAmount = orders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);
  const totalBalanceToCollect = orders.reduce((sum, o) => sum + (Number(o.balance) || 0), 0);
  const totalPaid = orders.reduce((sum, o) => sum + (Number(o.amountPaid) || 0), 0);
  
  // Calculate total weight
  const totalKg = orders.reduce((sum, o) => {
    const items = allOrderItems.filter((it) => it.orderId === o.id);
    const orderKg = items.reduce((iSum, it) => iSum + (it.totalKg || (it.packSize * it.packCount)), 0);
    return sum + orderKg;
  }, 0);

  const unpaidOrdersCount = orders.filter((o) => (Number(o.balance) || 0) > 0).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/75 backdrop-blur-xs print-portal-backdrop animate-fadeIn overflow-y-auto">
      
      {/* Top Floating Control Bar - Hidden on Print */}
      <div className="fixed top-3 left-1/2 -translate-x-1/2 z-50 flex items-center space-x-2 sm:space-x-3 bg-[#350505] text-[#FFF7E8] px-4 py-2.5 rounded-2xl shadow-2xl border border-[#D9A441] no-print max-w-[95vw]">
        <div className="flex items-center space-x-2">
          <Truck className="w-5 h-5 text-[#F2C45E]" />
          <span className="font-serif font-bold text-xs sm:text-sm">
            Out for Delivery Run ({orders.length} {orders.length === 1 ? 'Bill' : 'Bills'})
          </span>
        </div>

        <div className="h-5 w-[1px] bg-[#D9A441]/40 hidden sm:block"></div>

        <div className="hidden sm:flex items-center space-x-3 text-xs font-mono">
          <span className="text-slate-300">
            Total Wt: <strong className="text-white">{totalKg.toFixed(2)} kg</strong>
          </span>
          <span className="text-slate-300">
            COD Cash to Collect: <strong className="text-red-300 font-bold">₹{totalBalanceToCollect}</strong>
          </span>
        </div>

        <button
          onClick={handlePrint}
          disabled={orders.length === 0}
          className={`px-4 py-2 font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center space-x-1.5 active:scale-95 ${
            orders.length > 0
              ? 'bg-[#D9A441] hover:bg-[#F2C45E] text-[#350505] cursor-pointer'
              : 'bg-slate-600 text-slate-400 cursor-not-allowed'
          }`}
          title="Opens an error-free isolated print window formatted for Windows & PDF"
        >
          <Printer className="w-4 h-4 stroke-[2.5]" />
          <span>Print All Bills Now</span>
        </button>

        <button
          type="button"
          onClick={handleInPagePrint}
          disabled={orders.length === 0}
          className="hidden sm:flex px-3 py-2 bg-[#4B0808] hover:bg-[#641010] text-[#F2C45E] text-xs font-semibold rounded-xl border border-[#D9A441]/40 transition-all items-center space-x-1 cursor-pointer"
          title="Direct print fallback"
        >
          <span>Direct Print</span>
        </button>

        <button
          onClick={onClose}
          className="p-1.5 rounded-xl hover:bg-[#4B0808] text-slate-300 hover:text-white transition-colors cursor-pointer"
          title="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Container */}
      <div className="w-full max-w-3xl my-auto pt-16 sm:pt-20 pb-10 space-y-8">
        
        {/* If no orders are currently Out for Delivery */}
        {orders.length === 0 ? (
          <div className="bg-[#FFFDF9] rounded-2xl p-8 border-2 border-amber-400 shadow-2xl text-center space-y-4 max-w-lg mx-auto no-print">
            <div className="w-16 h-16 rounded-full bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-700 mx-auto">
              <Truck className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-[#350505]">
                No Orders Currently Marked "Out for Delivery"
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                To generate delivery bills, mark your packed orders as <strong>"Out for Delivery"</strong> in the Operations Hub or Dispatch Readiness list.
              </p>
            </div>

            {fullyReadyCount > 0 && onDispatchRemainingReady && (
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-900 space-y-2.5">
                <p className="font-semibold">
                  You have <strong>{fullyReadyCount} Fully Ready orders</strong> verified in the kitchen ready to dispatch today!
                </p>
                <button
                  type="button"
                  onClick={onDispatchRemainingReady}
                  className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl shadow-sm transition-all flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Dispatch All {fullyReadyCount} Ready Orders & Generate Bills</span>
                </button>
              </div>
            )}

            <button
              onClick={onClose}
              className="px-5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl cursor-pointer"
            >
              Go Back to Dashboard
            </button>
          </div>
        ) : (
          <>
            {/* ============================================================== */}
            {/* SHEET 1: MASTER DELIVERY AGENT RUN MANIFEST & CASH SHEET       */}
            {/* ============================================================== */}
            <div className="bg-[#FFFDF9] rounded-2xl shadow-2xl p-6 sm:p-8 space-y-5 border-2 border-[#D9A441] text-[#350505] print-document page-break-after">
              
              {/* Top Banner */}
              <div className="flex flex-col sm:flex-row items-center justify-between pb-4 border-b-2 border-[#350505] gap-4">
                <div className="flex items-center space-x-3.5">
                  <img
                    src="/assets/logo.png"
                    alt="Naivedhyam Logo"
                    className="w-14 h-14 object-contain rounded-full border border-[#D9A441] p-0.5 bg-white shadow-xs"
                    onError={(e) => { (e.target as HTMLImageElement).src = '/assets/logo1.png'; }}
                  />
                  <div>
                    <h2 className="font-serif font-black text-xl sm:text-2xl text-[#350505] tracking-wide">
                      NAIVEDHYAM DISPATCH MANIFEST
                    </h2>
                    <p className="text-xs font-serif italic text-[#7A1D1D] font-bold">
                      Delivery Agent Run & Cash Collection Sheet • Thiruvidaimaruthur & Chennai
                    </p>
                    <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                      Batch Date: {orders[0]?.deliveryDate || '05-Nov-2026'} • Total Deliveries: {orders.length} Orders
                    </p>
                  </div>
                </div>

                <div className="text-right bg-[#FAF7F0] p-3 rounded-xl border border-[#D9A441]/40 shrink-0">
                  <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                    Total Cash to Collect (COD)
                  </div>
                  <div className="font-mono font-black text-xl text-red-700">
                    ₹{totalBalanceToCollect}
                  </div>
                  <div className="text-[10px] text-slate-600 mt-0.5">
                    ({unpaidOrdersCount} orders with balance)
                  </div>
                </div>
              </div>

              {/* Manifest Key Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
                <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Deliveries</span>
                  <span className="font-bold text-sm text-[#350505]">{orders.length} Stops</span>
                </div>
                <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Weight</span>
                  <span className="font-mono font-bold text-sm text-[#350505]">{totalKg.toFixed(2)} kg</span>
                </div>
                <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Value</span>
                  <span className="font-mono font-bold text-sm text-[#350505]">₹{totalAmount}</span>
                </div>
                <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Prepaid (Online)</span>
                  <span className="font-mono font-bold text-sm text-emerald-700">₹{totalPaid}</span>
                </div>
              </div>

              {/* Delivery Routing Table */}
              <div className="border border-slate-200 rounded-xl overflow-hidden bg-white text-xs">
                <table className="w-full text-left">
                  <thead className="bg-[#FAF7F0] border-b border-slate-200 text-[#350505] font-bold">
                    <tr>
                      <th className="py-2 px-2.5 text-center">#</th>
                      <th className="py-2 px-2.5">Order ID</th>
                      <th className="py-2 px-2.5">Customer & Phone</th>
                      <th className="py-2 px-2.5">Delivery Flat / Address</th>
                      <th className="py-2 px-2.5 text-center">Wt (kg)</th>
                      <th className="py-2 px-2.5 text-right">Collect COD</th>
                      <th className="py-2 px-3 text-center">Received Sign</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-sans">
                    {orders.map((ord, idx) => {
                      const items = allOrderItems.filter((it) => it.orderId === ord.id);
                      const orderKg = items.reduce((sum, it) => sum + (it.totalKg || (it.packSize * it.packCount)), 0);
                      const isCod = ord.balance > 0;

                      return (
                        <tr key={ord.id} className="hover:bg-amber-50/20">
                          <td className="py-2 px-2.5 text-center font-mono text-slate-400 text-[11px]">
                            {idx + 1}
                          </td>
                          <td className="py-2 px-2.5 font-mono font-black text-[#4B0808]">
                            {ord.id}
                          </td>
                          <td className="py-2 px-2.5">
                            <div className="font-bold text-slate-900">{ord.customerName}</div>
                            {ord.phone && (
                              <div className="text-[10px] text-slate-500 font-mono">{ord.phone}</div>
                            )}
                          </td>
                          <td className="py-2 px-2.5 text-slate-700 text-[11px]">
                            {ord.deliveryAddress || 'Store Pickup'}
                          </td>
                          <td className="py-2 px-2.5 text-center font-mono font-semibold text-slate-700">
                            {orderKg.toFixed(2)}
                          </td>
                          <td className="py-2 px-2.5 text-right font-mono font-bold">
                            {isCod ? (
                              <span className="text-red-700 font-black">₹{ord.balance}</span>
                            ) : (
                              <span className="text-emerald-700 text-[10px] font-bold">✓ PAID</span>
                            )}
                          </td>
                          <td className="py-2 px-3 text-center">
                            <div className="w-20 h-6 border-b border-dashed border-slate-300 mx-auto"></div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Delivery Agent Handover Signatures */}
              <div className="grid grid-cols-2 gap-6 pt-4 text-[10px] text-slate-500">
                <div className="border-t border-slate-300 pt-1 text-center">
                  Kitchen Manager Handover Sign: ___________________
                </div>
                <div className="border-t border-slate-300 pt-1 text-center">
                  Delivery Driver / Partner Sign: ___________________
                </div>
              </div>

            </div>

            {/* ============================================================== */}
            {/* SHEETS 2...N: INDIVIDUAL CUSTOMER DELIVERY BILLS & SLIPS        */}
            {/* ============================================================== */}
            {orders.map((order, orderIdx) => {
              const items = allOrderItems.filter((it) => it.orderId === order.id);
              const orderKg = items.reduce((sum, it) => sum + (it.totalKg || (it.packSize * it.packCount)), 0);
              const isPaid = order.paymentStatus === 'Paid';

              return (
                <div
                  key={order.id}
                  className={`bg-[#FFFDF9] rounded-2xl shadow-2xl p-6 sm:p-8 space-y-4 border-2 border-[#D9A441] text-[#350505] print-document avoid-page-break ${
                    orderIdx < orders.length - 1 ? 'page-break-after' : ''
                  }`}
                >
                  {/* Top Decorative Border */}
                  <div className="w-full h-1.5 bg-gradient-to-r from-[#350505] via-[#D9A441] to-[#350505] rounded-full"></div>

                  {/* Header with Official Logo */}
                  <div className="flex flex-col sm:flex-row items-center justify-between pb-3 border-b-2 border-[#D9A441]/40 gap-3">
                    <div className="flex items-center space-x-3.5">
                      <img
                        src="/assets/logo.png"
                        alt="Naivedhyam Logo"
                        className="w-14 h-14 sm:w-16 sm:h-16 object-contain rounded-full shadow-md border-2 border-[#D9A441] p-0.5 bg-white shrink-0"
                        onError={(e) => { (e.target as HTMLImageElement).src = '/assets/logo1.png'; }}
                      />
                      <div>
                        <div className="flex items-center space-x-2">
                          <h2 className="font-serif font-black text-xl sm:text-2xl text-[#350505] tracking-wide">
                            NAIVEDHYAM
                          </h2>
                          <span className="text-[9px] uppercase font-bold tracking-widest px-2 py-0.2 rounded bg-[#350505] text-[#F2C45E]">
                            Delivery Bill
                          </span>
                        </div>
                        <p className="text-xs font-serif italic text-[#7A1D1D] font-bold">
                          {brandConfig.tagline || 'Beyond Taste, A Tradition'}
                        </p>
                        <p className="text-[10px] text-slate-600">
                          Thiruvidaimaruthur & Chennai Deliveries • Phone: {brandConfig.displayPhone}
                        </p>
                      </div>
                    </div>

                    <div className="text-right sm:text-right bg-[#FAF7F0] p-2.5 rounded-xl border border-[#D9A441]/30 shrink-0">
                      <div className="text-[9px] uppercase font-bold text-slate-500">Order ID</div>
                      <div className="font-mono font-black text-lg text-[#350505]">
                        #{order.id}
                      </div>
                      <div className="text-[10px] text-slate-600 font-medium">
                        Delivery: <strong>{order.deliveryDate || '05-Nov-2026'}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Customer Information Card */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-3 rounded-xl bg-white border border-slate-200 text-xs">
                    <div className="space-y-0.5">
                      <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider">
                        Customer
                      </span>
                      <div className="font-serif font-bold text-slate-900 text-sm">
                        {order.customerName}
                      </div>
                      {order.phone && (
                        <div className="flex items-center space-x-1 text-slate-700 font-mono text-[11px]">
                          <Phone className="w-3 h-3 text-[#D9A441]" />
                          <span>{order.phone}</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-0.5">
                      <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider">
                        Delivery Destination
                      </span>
                      <div className="flex items-start space-x-1 font-semibold text-slate-800 leading-snug">
                        <MapPin className="w-3.5 h-3.5 text-[#D9A441] shrink-0 mt-0.5" />
                        <span>{order.deliveryAddress || 'Direct Store Pickup'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Itemized Table */}
                  <div className="border border-slate-200 rounded-xl overflow-hidden bg-white text-xs">
                    <table className="w-full text-left">
                      <thead className="bg-[#FAF7F0] border-b border-slate-200 text-[#350505] font-bold">
                        <tr>
                          <th className="py-2 px-2.5">#</th>
                          <th className="py-2 px-2.5">Product Name</th>
                          <th className="py-2 px-2.5 text-center">Pack Size</th>
                          <th className="py-2 px-2.5 text-center">Packs</th>
                          <th className="py-2 px-2.5 text-center">Weight</th>
                          <th className="py-2 px-2.5 text-right">Price</th>
                          <th className="py-2 px-2.5 text-right">Total</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-sans">
                        {items.map((it, itIdx) => (
                          <tr key={it.id} className="hover:bg-amber-50/20">
                            <td className="py-1.5 px-2.5 text-slate-400 font-mono text-[10px]">
                              {itIdx + 1}
                            </td>
                            <td className="py-1.5 px-2.5 font-semibold text-slate-900">
                              {it.productName}
                            </td>
                            <td className="py-1.5 px-2.5 text-center text-slate-600">
                              {it.packSize >= 1 ? `${it.packSize} kg` : `${it.packSize * 1000} g`}
                            </td>
                            <td className="py-1.5 px-2.5 text-center font-bold text-slate-800">
                              {it.packCount}
                            </td>
                            <td className="py-1.5 px-2.5 text-center font-mono text-slate-700">
                              {it.totalKg.toFixed(2)} kg
                            </td>
                            <td className="py-1.5 px-2.5 text-right text-slate-600 font-mono">
                              ₹{it.pricePerPack}
                            </td>
                            <td className="py-1.5 px-2.5 text-right font-bold text-[#350505] font-mono">
                              ₹{it.amount}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Financials & Payment Stamp */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                    
                    {/* Official Stamp */}
                    <div className="p-3 rounded-xl border-2 border-dashed flex items-center space-x-2.5 bg-white">
                      {isPaid ? (
                        <>
                          <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0" />
                          <div>
                            <div className="font-serif font-black text-xs uppercase tracking-wider text-emerald-900">
                              ✓ PAID IN FULL
                            </div>
                            <div className="text-[10px] text-emerald-700 font-medium">
                              Paid online. Do not collect cash.
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="w-7 h-7 text-amber-600 shrink-0" />
                          <div>
                            <div className="font-serif font-black text-xs uppercase tracking-wider text-amber-900">
                              ⚠️ CASH ON DELIVERY
                            </div>
                            <div className="text-xs text-red-700 font-black">
                              COLLECT ₹{order.balance} ON HANDOVER
                            </div>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Summary Totals */}
                    <div className="bg-[#FAF7F0] p-3 rounded-xl border border-[#D9A441]/40 space-y-1 text-xs">
                      <div className="flex justify-between text-slate-600">
                        <span>Total Net Weight:</span>
                        <span className="font-mono font-bold text-slate-900">{orderKg.toFixed(2)} kg</span>
                      </div>
                      <div className="flex justify-between font-black text-sm text-[#350505] pt-0.5 border-t border-slate-200">
                        <span>Total Amount:</span>
                        <span className="font-mono">₹{order.totalAmount}</span>
                      </div>
                      {order.balance > 0 ? (
                        <div className="flex justify-between font-black text-xs text-red-700">
                          <span>Balance Due:</span>
                          <span className="font-mono">₹{order.balance}</span>
                        </div>
                      ) : (
                        <div className="flex justify-between font-bold text-[11px] text-emerald-700">
                          <span>Balance:</span>
                          <span>Nil (Paid)</span>
                        </div>
                      )}
                    </div>

                  </div>

                  {/* Signatures & Seal */}
                  <div className="pt-2 border-t border-slate-200 flex justify-between text-[10px] text-slate-500">
                    <span className="italic font-serif">
                      🪔 Pure Ghee & Traditional Ingredients • Naivedhyam Sweets
                    </span>
                    <span>
                      Customer Signature: __________________________
                    </span>
                  </div>

                </div>
              );
            })}
          </>
        )}

      </div>

    </div>
  );
};

