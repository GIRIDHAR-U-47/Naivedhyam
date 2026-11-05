import React, { useState } from 'react';
import {
  TrendingUp,
  CreditCard,
  AlertTriangle,
  Scale,
  ChefHat,
  MapPin,
  CheckCircle2,
  ChevronRight,
  Plus,
  Phone,
  MessageCircle,
  Truck,
  Clock,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  XCircle,
  X,
  PackageCheck,
  Eye,
  FileText,
  Printer
} from 'lucide-react';
import { useBusiness, OrderReadinessDetail } from '../context/BusinessContext';
import { ManagedOrder, ManagedOrderItem } from '../data/initialBusinessData';
import { PrintOrderSlipModal } from './PrintOrderSlipModal';
import { BatchPrintDeliveryBillsModal } from './BatchPrintDeliveryBillsModal';

interface DashboardViewProps {
  onNavigateToTab: (tab: string) => void;
  onOpenNewOrder: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onNavigateToTab,
  onOpenNewOrder,
}) => {
  const {
    totalOrders,
    totalRevenue,
    totalCollected,
    totalOutstanding,
    totalKgSold,
    averageOrderValue,
    rawMaterialSpend,
    totalExpenses,
    netProfit,
    marginPercent,
    pendingDeliveries,
    productionPlan,
    salesByBlock,
    orders,
    updateOrderStatus,
    fullyReadyOrders,
    partiallyReadyOrders,
    notReadyOrders,
    readyToDispatchRevenue,
    productsYetToBePreparedCount,
    markOrderDispatched,
    orderItems,
  } = useBusiness();

  // Tab filter for Dispatch Readiness Section
  const [readinessFilter, setReadinessFilter] = useState<'all' | 'ready' | 'partial' | 'not_ready'>('all');

  // Quick order filter on live orders section
  const [orderFilter, setOrderFilter] = useState<'all' | 'unpaid' | 'pending'>('all');

  // Customer Order Detail Modal (Request 1: Click customer to show customer ordered list)
  const [viewCustomerOrder, setViewCustomerOrder] = useState<OrderReadinessDetail | null>(null);

  // Print Official Slip State (with Naivedhyam Logo & Heritage Layout)
  const [printOrder, setPrintOrder] = useState<{ order: ManagedOrder; items: ManagedOrderItem[] } | null>(null);

  // Batch Print All Out for Delivery Bills Modal State
  const [isBatchPrintOpen, setIsBatchPrintOpen] = useState(false);

  // Orders currently Out for Delivery
  const outForDeliveryOrders = orders.filter((o) => o.deliveryStatus === 'Out for Delivery');

  // Helper to dispatch all ready orders in one action if manager approves
  const handleDispatchAllReady = () => {
    fullyReadyOrders.forEach((detail) => {
      if (detail.order.deliveryStatus !== 'Out for Delivery' && detail.order.deliveryStatus !== 'Delivered') {
        markOrderDispatched(detail.order.id, false);
      }
    });
  };

  // Dispatch Protection Modals State
  const [selectedDispatchOrder, setSelectedDispatchOrder] = useState<OrderReadinessDetail | null>(null);
  const [isPackingVerified, setIsPackingVerified] = useState(false);

  // Partial Dispatch Approval Modal State
  const [selectedPartialOrder, setSelectedPartialOrder] = useState<OrderReadinessDetail | null>(null);
  const [partialManagerNote, setPartialManagerNote] = useState('');

  const collectedPct = totalRevenue > 0 ? Math.round((totalCollected / totalRevenue) * 100) : 0;
  
  // Filtered orders for live orders list
  const displayOrders = orders.filter((o) => {
    if (orderFilter === 'unpaid') return o.paymentStatus !== 'Paid';
    if (orderFilter === 'pending') return o.deliveryStatus === 'Pending';
    return true;
  }).slice(0, 6);

  // Delivery status counts
  const pendingCount = orders.filter((o) => o.deliveryStatus === 'Pending').length;
  const outCount = orders.filter((o) => o.deliveryStatus === 'Out for Delivery').length;
  const deliveredCount = orders.filter((o) => o.deliveryStatus === 'Delivered').length;
  const unpaidCount = orders.filter((o) => o.paymentStatus !== 'Paid').length;

  const handleOpenWhatsApp = (phone: string, customerName: string, orderId: string, amount: number, balance: number) => {
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    const phoneWithCountry = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
    const text = encodeURIComponent(
      `Namaskaram ${customerName}! 🙏\nThis is from *Naivedhyam Sweets & Savouries* regarding your Order #${orderId}.\nTotal: ₹${amount}${balance > 0 ? ` (Balance Due: ₹${balance})` : ' (PAID)'}.\nThank you for choosing tradition! 🪔`
    );
    window.open(`https://wa.me/${phoneWithCountry}?text=${text}`, '_blank');
  };

  // Dispatch Confirmation Handler
  const handleConfirmDispatch = () => {
    if (!selectedDispatchOrder || !isPackingVerified) return;
    markOrderDispatched(selectedDispatchOrder.order.id, false);
    setSelectedDispatchOrder(null);
    setIsPackingVerified(false);
  };

  // Partial Dispatch Confirmation Handler
  const handleConfirmPartialDispatch = () => {
    if (!selectedPartialOrder) return;
    markOrderDispatched(
      selectedPartialOrder.order.id,
      true,
      partialManagerNote || 'Partial delivery requested and approved by manager'
    );
    setSelectedPartialOrder(null);
    setPartialManagerNote('');
  };

  return (
    <div className="space-y-5 sm:space-y-6">

      {/* Top Banner & Quick Action */}
      <div className="bg-gradient-to-r from-[#350505] via-[#4B0808] to-[#2B0303] rounded-2xl p-4 sm:p-5 text-white border border-[#D9A441]/40 shadow-sm relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10">
          <div>
            <div className="inline-flex items-center space-x-1.5 bg-[#F2C45E]/15 border border-[#F2C45E]/30 px-2.5 py-0.5 rounded-full text-[11px] text-[#F2C45E] mb-1 font-medium">
              <span>🪔</span>
              <span>Next Delivery Batch: 05-Nov-2026</span>
            </div>
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#FFFDF9] leading-snug">
              Naivedhyam Operations Hub
            </h2>
            <p className="text-xs text-[#F2C45E]/80">
              Smart order-readiness, dispatch protection & apartment deliveries.
            </p>
          </div>

          <div className="flex items-center space-x-2 shrink-0 pt-1 sm:pt-0">
            <button
              onClick={() => setIsBatchPrintOpen(true)}
              className="w-full sm:w-auto bg-[#F2C45E]/20 hover:bg-[#F2C45E]/30 text-[#FFFDF9] border border-[#F2C45E]/60 font-bold text-xs sm:text-sm px-3.5 py-2.5 rounded-xl shadow-xs transition-all flex items-center justify-center space-x-1.5 active:scale-95 cursor-pointer"
              title="Print all delivery bills for orders marked Out for Delivery"
            >
              <Printer className="w-4 h-4 text-[#F2C45E]" />
              <span>Print Out for Delivery Bills ({outForDeliveryOrders.length})</span>
            </button>

            <button
              onClick={onOpenNewOrder}
              className="w-full sm:w-auto bg-[#D9A441] hover:bg-[#F2C45E] text-[#350505] font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-md transition-all flex items-center justify-center space-x-1.5 active:scale-95 cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>+ Take New Order</span>
            </button>
            <button
              onClick={() => onNavigateToTab('production')}
              className="hidden sm:flex items-center space-x-1.5 bg-[#4B0808] hover:bg-[#641010] border border-[#D9A441]/40 text-[#F2C45E] text-xs font-semibold px-3 py-2.5 rounded-xl transition-colors cursor-pointer"
            >
              <ChefHat className="w-4 h-4 text-[#D9A441]" />
              <span>Today's Kitchen Availability</span>
            </button>
          </div>
        </div>
      </div>

      {/* Primary KPI Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        
        {/* Total Sales */}
        <div className="bg-white border border-[#D9A441]/30 rounded-2xl p-3.5 sm:p-4 shadow-xs">
          <div className="flex items-center justify-between text-[11px] text-[#54221A]/70 mb-1 font-semibold uppercase tracking-wider">
            <span>Total Sales</span>
            <div className="w-7 h-7 rounded-lg bg-amber-50 flex items-center justify-center text-[#4B0808]">
              <TrendingUp className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-serif font-black text-[#350505]">
            ₹{totalRevenue.toLocaleString('en-IN')}
          </div>
          <div className="mt-1 text-[11px] text-[#54221A]/70 flex items-center justify-between">
            <span>{totalOrders} orders</span>
            <span className="font-semibold text-[#4B0808]">₹{averageOrderValue} avg</span>
          </div>
        </div>

        {/* Collected Revenue */}
        <div className="bg-white border border-emerald-200/80 rounded-2xl p-3.5 sm:p-4 shadow-xs">
          <div className="flex items-center justify-between text-[11px] text-emerald-800 mb-1 font-semibold uppercase tracking-wider">
            <span>Collected</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-700">
              <CreditCard className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-serif font-black text-emerald-800">
            ₹{totalCollected.toLocaleString('en-IN')}
          </div>
          <div className="mt-1 text-[11px] text-emerald-700 flex items-center justify-between">
            <span>{collectedPct}% received</span>
            <span className="text-slate-400">Cash / UPI</span>
          </div>
        </div>

        {/* Outstanding Payment */}
        <div
          onClick={() => setOrderFilter('unpaid')}
          className={`border rounded-2xl p-3.5 sm:p-4 shadow-xs cursor-pointer transition-all ${
            orderFilter === 'unpaid' ? 'bg-red-50/80 border-red-300 ring-2 ring-red-400' : 'bg-white border-red-200/80 hover:border-red-400'
          }`}
        >
          <div className="flex items-center justify-between text-[11px] text-red-800 mb-1 font-semibold uppercase tracking-wider">
            <span>Pending Dues</span>
            <div className="w-7 h-7 rounded-lg bg-red-100 flex items-center justify-center text-red-700">
              <AlertTriangle className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-serif font-black text-red-800">
            ₹{totalOutstanding.toLocaleString('en-IN')}
          </div>
          <div className="mt-1 text-[11px] text-red-700 flex items-center justify-between">
            <span>{unpaidCount} unpaid orders</span>
            <span className="underline font-semibold text-[10px]">Filter dues</span>
          </div>
        </div>

        {/* Kitchen Volume Sold */}
        <div
          onClick={() => onNavigateToTab('production')}
          className="bg-white border border-[#D9A441]/30 rounded-2xl p-3.5 sm:p-4 shadow-xs hover:border-[#D9A441] transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between text-[11px] text-[#54221A]/70 mb-1 font-semibold uppercase tracking-wider">
            <span>Kitchen Batch</span>
            <div className="w-7 h-7 rounded-lg bg-orange-50 flex items-center justify-center text-orange-800">
              <Scale className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-serif font-black text-[#350505]">
            {totalKgSold} <span className="text-xs font-normal text-[#54221A]/70">kg</span>
          </div>
          <div className="mt-1 text-[11px] text-[#54221A]/70 flex items-center justify-between">
            <span>{pendingDeliveries} dispatches</span>
            <span className="font-semibold text-[#4B0808]">See plan →</span>
          </div>
        </div>

      </div>

      {/* ============================================================== */}
      {/* SECTION 6: SMART ORDER READINESS & DISPATCH STATISTICS          */}
      {/* ============================================================== */}
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-[#D9A441]" />
            <h3 className="font-serif font-bold text-sm sm:text-base text-[#350505]">
              Order Readiness & Kitchen Fulfillment Statistics
            </h3>
          </div>
          <span className="text-[11px] text-slate-500">Live updated from kitchen</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
          
          {/* 1. Fully Ready Orders */}
          <div
            onClick={() => setReadinessFilter('ready')}
            className={`p-3.5 rounded-2xl border transition-all cursor-pointer shadow-xs ${
              readinessFilter === 'ready'
                ? 'bg-emerald-100/80 border-emerald-500 ring-2 ring-emerald-400'
                : 'bg-emerald-50/70 border-emerald-300 hover:border-emerald-500'
            }`}
          >
            <div className="flex items-center justify-between text-[10px] font-bold text-emerald-800 uppercase tracking-wider">
              <span>Fully Ready</span>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <div className="mt-1 font-serif font-black text-2xl text-emerald-900">
              {fullyReadyOrders.length}
            </div>
            <div className="text-[11px] text-emerald-700 font-medium mt-0.5">
              100% packed & verifiable
            </div>
          </div>

          {/* 2. Partially Ready Orders */}
          <div
            onClick={() => setReadinessFilter('partial')}
            className={`p-3.5 rounded-2xl border transition-all cursor-pointer shadow-xs ${
              readinessFilter === 'partial'
                ? 'bg-amber-100/80 border-amber-500 ring-2 ring-amber-400'
                : 'bg-amber-50/70 border-amber-300 hover:border-amber-500'
            }`}
          >
            <div className="flex items-center justify-between text-[10px] font-bold text-amber-800 uppercase tracking-wider">
              <span>Partially Ready</span>
              <Clock className="w-3.5 h-3.5 text-amber-700" />
            </div>
            <div className="mt-1 font-serif font-black text-2xl text-amber-900">
              {partiallyReadyOrders.length}
            </div>
            <div className="text-[11px] text-amber-700 font-medium mt-0.5">
              Waiting for some items
            </div>
          </div>

          {/* 3. Not Ready Orders */}
          <div
            onClick={() => setReadinessFilter('not_ready')}
            className={`p-3.5 rounded-2xl border transition-all cursor-pointer shadow-xs ${
              readinessFilter === 'not_ready'
                ? 'bg-red-100/80 border-red-500 ring-2 ring-red-400'
                : 'bg-red-50/60 border-red-300 hover:border-red-500'
            }`}
          >
            <div className="flex items-center justify-between text-[10px] font-bold text-red-800 uppercase tracking-wider">
              <span>Not Ready</span>
              <XCircle className="w-3.5 h-3.5 text-red-600" />
            </div>
            <div className="mt-1 font-serif font-black text-2xl text-red-900">
              {notReadyOrders.length}
            </div>
            <div className="text-[11px] text-red-700 font-medium mt-0.5">
              Pending kitchen cooking
            </div>
          </div>

          {/* 4. Ready to Dispatch Revenue */}
          <div className="p-3.5 rounded-2xl border border-[#D9A441]/40 bg-[#FFF7E8]/70 shadow-xs">
            <div className="flex items-center justify-between text-[10px] font-bold text-[#4B0808] uppercase tracking-wider">
              <span>Ready Revenue</span>
              <Sparkles className="w-3.5 h-3.5 text-[#D9A441]" />
            </div>
            <div className="mt-1 font-serif font-black text-2xl text-[#350505]">
              ₹{readyToDispatchRevenue.toLocaleString('en-IN')}
            </div>
            <div className="text-[11px] text-[#4B0808] font-medium mt-0.5">
              Eligible for today's delivery
            </div>
          </div>

          {/* 5. Products Yet to Be Prepared */}
          <div
            onClick={() => onNavigateToTab('production')}
            className="p-3.5 rounded-2xl border border-slate-300 bg-white shadow-xs cursor-pointer hover:border-[#D9A441] transition-all"
          >
            <div className="flex items-center justify-between text-[10px] font-bold text-slate-600 uppercase tracking-wider">
              <span>Pending Items</span>
              <ChefHat className="w-3.5 h-3.5 text-[#D9A441]" />
            </div>
            <div className="mt-1 font-serif font-black text-2xl text-slate-800">
              {productsYetToBePreparedCount} <span className="text-xs font-normal text-slate-500">items</span>
            </div>
            <div className="text-[11px] text-slate-600 font-medium mt-0.5">
              Open Kitchen tab →
            </div>
          </div>

        </div>
      </div>

      {/* ============================================================== */}
      {/* SECTION 3 & 4: DISPATCH READINESS & DISPATCH PROTECTION BOARD    */}
      {/* ============================================================== */}
      <section className="bg-white border-2 border-[#D9A441]/50 rounded-2xl p-4 sm:p-5 shadow-sm space-y-4">
        
        {/* Header & Category Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#D9A441]/20">
          <div>
            <h3 className="font-serif font-bold text-base sm:text-lg text-[#350505] flex items-center space-x-2">
              <Truck className="w-5 h-5 text-[#4B0808]" />
              <span>Dispatch Readiness Board</span>
            </h3>
            <p className="text-xs text-slate-500">
              Strict full-order validation • Prevents accidental handover of incomplete deliveries
            </p>
          </div>

          {/* Tab Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
            <button
              onClick={() => setReadinessFilter('all')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer whitespace-nowrap ${
                readinessFilter === 'all'
                  ? 'bg-[#350505] text-[#F2C45E] shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All ({orders.length})
            </button>
            <button
              onClick={() => setReadinessFilter('ready')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer whitespace-nowrap flex items-center space-x-1 ${
                readinessFilter === 'ready'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Fully Ready ({fullyReadyOrders.length})</span>
            </button>
            <button
              onClick={() => setReadinessFilter('partial')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer whitespace-nowrap flex items-center space-x-1 ${
                readinessFilter === 'partial'
                  ? 'bg-amber-700 text-white shadow-xs'
                  : 'bg-amber-50 text-amber-900 hover:bg-amber-100 border border-amber-200'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Partially Ready ({partiallyReadyOrders.length})</span>
            </button>
            <button
              onClick={() => setReadinessFilter('not_ready')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer whitespace-nowrap flex items-center space-x-1 ${
                readinessFilter === 'not_ready'
                  ? 'bg-red-700 text-white shadow-xs'
                  : 'bg-red-50 text-red-900 hover:bg-red-100 border border-red-200'
              }`}
            >
              <XCircle className="w-3.5 h-3.5" />
              <span>Not Ready ({notReadyOrders.length})</span>
            </button>

            <div className="h-5 w-[1px] bg-slate-200 hidden md:block"></div>

            <button
              type="button"
              onClick={() => setIsBatchPrintOpen(true)}
              className="px-3.5 py-1.5 bg-[#D9A441] hover:bg-[#F2C45E] text-[#350505] font-bold rounded-xl shadow-xs transition-all cursor-pointer whitespace-nowrap flex items-center space-x-1.5 active:scale-95 shrink-0"
              title="Print all delivery bills for orders marked Out for Delivery"
            >
              <Printer className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Print Out for Delivery Bills ({outForDeliveryOrders.length})</span>
            </button>
          </div>
        </div>

        {/* 3 Categories Display */}
        <div className="space-y-4">
          
          {/* CATEGORY A: FULLY READY ORDERS (Green) */}
          {(readinessFilter === 'all' || readinessFilter === 'ready') && (
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 px-1">
                <div>
                  <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider flex items-center space-x-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse" />
                    <span>Category A: Fully Ready Customer Orders ({fullyReadyOrders.length})</span>
                  </span>
                  <p className="text-[11px] text-slate-500">
                    Click any customer in the list below to view their complete ordered items & packing slip
                  </p>
                </div>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100/70 px-2.5 py-0.5 rounded-full border border-emerald-300 w-fit">
                  ✓ 100% Items Available in Kitchen
                </span>
              </div>

              {fullyReadyOrders.length === 0 ? (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500">
                  No orders currently fully ready. Check Kitchen & Packing availability.
                </div>
              ) : (
                <>
                  {/* Desktop Customer List Table */}
                  <div className="hidden lg:block bg-white rounded-2xl border-2 border-emerald-200 shadow-xs overflow-hidden">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-emerald-50/80 text-emerald-950 uppercase text-[10px] font-bold tracking-wider border-b border-emerald-200">
                        <tr>
                          <th className="py-2.5 px-3.5">Customer & Phone</th>
                          <th className="py-2.5 px-3">Order ID</th>
                          <th className="py-2.5 px-3">Delivery Address / Flat</th>
                          <th className="py-2.5 px-3">Ordered Items Preview</th>
                          <th className="py-2.5 px-3 text-center">Weight</th>
                          <th className="py-2.5 px-3 text-right">Order Total</th>
                          <th className="py-2.5 px-3 text-center">Status</th>
                          <th className="py-2.5 px-3.5 text-right">Customer Ordered List</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-emerald-100 font-sans">
                        {fullyReadyOrders.map((detail) => {
                          const isOut = detail.order.deliveryStatus === 'Out for Delivery';
                          const isDelivered = detail.order.deliveryStatus === 'Delivered';

                          return (
                            <tr
                              key={detail.order.id}
                              onClick={() => setViewCustomerOrder(detail)}
                              className="hover:bg-emerald-50/60 transition-colors cursor-pointer group"
                            >
                              <td className="py-3 px-3.5 font-bold text-[#350505]">
                                <div className="group-hover:text-emerald-800 transition-colors flex items-center space-x-1.5">
                                  <span>{detail.order.customerName}</span>
                                  <span className="opacity-0 group-hover:opacity-100 text-emerald-600 transition-opacity">
                                    <Eye className="w-3.5 h-3.5" />
                                  </span>
                                </div>
                                {detail.order.phone && (
                                  <div className="text-[10px] text-slate-500 font-mono font-normal">
                                    {detail.order.phone}
                                  </div>
                                )}
                              </td>

                              <td className="py-3 px-3 font-mono font-bold text-[#4B0808]">
                                {detail.order.id}
                              </td>

                              <td className="py-3 px-3 text-slate-700">
                                <div className="flex items-center space-x-1">
                                  <MapPin className="w-3 h-3 text-[#D9A441] shrink-0" />
                                  <span className="truncate max-w-[150px]">{detail.order.deliveryAddress || 'Store Pickup'}</span>
                                </div>
                              </td>

                              <td className="py-3 px-3">
                                <div className="text-slate-600 text-[11px] truncate max-w-[200px]" title={detail.items.map(i => i.productName).join(', ')}>
                                  {detail.items.map(i => `${i.productName} (${i.packCount})`).join(', ')}
                                </div>
                                <span className="text-[10px] text-emerald-700 font-semibold">
                                  {detail.items.length} items verified
                                </span>
                              </td>

                              <td className="py-3 px-3 text-center font-mono font-bold text-slate-700">
                                {detail.totalWeightKg} kg
                              </td>

                              <td className="py-3 px-3 text-right font-black text-sm text-[#350505]">
                                ₹{detail.order.totalAmount}
                              </td>

                              <td className="py-3 px-3 text-center">
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                    isDelivered
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : isOut
                                      ? 'bg-blue-100 text-blue-800'
                                      : 'bg-emerald-600 text-white'
                                  }`}
                                >
                                  {isDelivered ? 'Delivered' : isOut ? 'Out for Delivery' : 'Ready'}
                                </span>
                              </td>

                              <td className="py-3 px-3.5 text-right">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setViewCustomerOrder(detail);
                                  }}
                                  className="px-3 py-1.5 rounded-xl text-xs font-bold text-emerald-800 bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 transition-all flex items-center space-x-1 ml-auto cursor-pointer"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                  <span>View Ordered List</span>
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Customer Cards View */}
                  <div className="lg:hidden space-y-2.5">
                    {fullyReadyOrders.map((detail) => {
                      const isOut = detail.order.deliveryStatus === 'Out for Delivery';
                      const isDelivered = detail.order.deliveryStatus === 'Delivered';

                      return (
                        <div
                          key={detail.order.id}
                          onClick={() => setViewCustomerOrder(detail)}
                          className="rounded-2xl border-2 border-emerald-300 bg-gradient-to-b from-emerald-50/70 to-white p-3.5 space-y-2.5 shadow-xs cursor-pointer hover:border-emerald-500 transition-all"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="font-mono font-black text-xs text-[#4B0808]">
                                  {detail.order.id}
                                </span>
                                <span className="px-2 py-0.2 rounded-full text-[9px] font-extrabold bg-emerald-600 text-white">
                                  100% READY
                                </span>
                              </div>
                              <h4 className="font-bold text-sm text-[#350505] mt-1">
                                {detail.order.customerName}
                              </h4>
                              <div className="text-[11px] text-slate-500 flex items-center space-x-1 mt-0.5">
                                <MapPin className="w-3 h-3 text-[#D9A441]" />
                                <span>{detail.order.deliveryAddress || 'Store Pickup'}</span>
                              </div>
                            </div>

                            <div className="text-right shrink-0">
                              <div className="font-serif font-black text-base text-[#350505]">
                                ₹{detail.order.totalAmount}
                              </div>
                              <div className="text-[10px] text-slate-500 font-mono">
                                {detail.totalWeightKg} kg • {detail.items.length} items
                              </div>
                            </div>
                          </div>

                          <div className="bg-white rounded-xl p-2 border border-emerald-200 text-xs">
                            <span className="text-[10px] font-bold text-emerald-800 uppercase block mb-1">
                              Tap to inspect customer items:
                            </span>
                            <div className="text-slate-700 text-[11px] truncate">
                              {detail.items.map(i => `${i.productName} (${i.packCount})`).join(', ')}
                            </div>
                          </div>

                          <div className="pt-2 border-t border-emerald-100 flex items-center justify-between text-xs">
                            <span className="text-[10px] text-emerald-700 font-bold flex items-center space-x-1">
                              <Eye className="w-3 h-3" />
                              <span>Tap to view order list</span>
                            </span>

                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                isDelivered
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : isOut
                                  ? 'bg-blue-100 text-blue-800'
                                  : 'bg-emerald-600 text-white'
                              }`}
                            >
                              {isDelivered ? 'Delivered' : isOut ? 'Out for Delivery' : 'Ready'}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          )}

          {/* CATEGORY B: PARTIALLY READY ORDERS (Orange/Amber) */}
          {(readinessFilter === 'all' || readinessFilter === 'partial') && (
            <div className="space-y-2.5 pt-3 border-t border-slate-100">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-bold text-amber-800 uppercase tracking-wider flex items-center space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <span>Category B: Partially Ready Orders ({partiallyReadyOrders.length})</span>
                </span>
                <span className="text-[11px] text-amber-700 font-medium">
                  Dispatch Protected • Full Handover Blocked
                </span>
              </div>

              {partiallyReadyOrders.length === 0 ? (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500">
                  No partially ready orders. All active orders are either fully ready or pending.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {partiallyReadyOrders.map((detail) => (
                    <div
                      key={detail.order.id}
                      className="rounded-2xl border-2 border-amber-300 bg-gradient-to-b from-amber-50/60 to-white p-3.5 sm:p-4 space-y-3 shadow-xs flex flex-col justify-between"
                    >
                      {/* Top Meta */}
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-mono font-black text-sm text-[#4B0808]">
                              {detail.order.id}
                            </span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-600 text-white">
                              PARTIALLY READY
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              {detail.order.deliveryDate}
                            </span>
                          </div>
                          <h4 className="font-bold text-sm text-[#350505] mt-1">
                            {detail.order.customerName}
                          </h4>
                          <div className="text-[11px] text-slate-600 flex items-center space-x-1 mt-0.5">
                            <MapPin className="w-3 h-3 text-[#D9A441]" />
                            <span>{detail.order.deliveryAddress || 'Store Pickup'}</span>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <div className="font-serif font-black text-base text-[#350505]">
                            ₹{detail.order.totalAmount}
                          </div>
                          <div className="text-[10px] text-amber-800 font-bold">
                            {detail.readyProductsCount} of {detail.totalProductsCount} items ready
                          </div>
                        </div>
                      </div>

                      {/* Ready vs Unavailable Products Grid */}
                      <div className="space-y-2 text-xs">
                        {/* Ready items */}
                        <div className="bg-emerald-50/70 p-2 rounded-xl border border-emerald-200">
                          <span className="text-[10px] font-bold text-emerald-800 uppercase block mb-1">
                            Ready Items ({detail.readyItems.length}):
                          </span>
                          <div className="flex flex-wrap gap-1">
                            {detail.readyItems.map((it) => (
                              <span
                                key={it.id}
                                className="px-2 py-0.5 rounded bg-white text-emerald-900 border border-emerald-200 text-[10px] font-semibold"
                              >
                                ✓ {it.productName} ({it.packSize >= 1 ? `${it.packSize}kg` : `${it.packSize * 1000}g`} × {it.packCount})
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Unavailable items */}
                        <div className="bg-amber-100/70 p-2 rounded-xl border border-amber-300">
                          <span className="text-[10px] font-bold text-amber-900 uppercase block mb-1">
                            Unavailable / In Kitchen ({detail.unavailableItems.length}):
                          </span>
                          <div className="flex flex-wrap gap-1">
                            {detail.unavailableItems.map((it) => (
                              <span
                                key={it.id}
                                className="px-2 py-0.5 rounded bg-white text-amber-900 border border-amber-300 text-[10px] font-semibold flex items-center space-x-1"
                              >
                                <Clock className="w-2.5 h-2.5 text-amber-700" />
                                <span>{it.productName} ({it.packSize >= 1 ? `${it.packSize}kg` : `${it.packSize * 1000}g`} × {it.packCount})</span>
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Dispatch Protection Notice & Optional Workflow */}
                      <div className="pt-2 border-t border-amber-200/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                        <div className="flex items-center space-x-1.5 text-amber-800 text-[11px]">
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <span>Dispatch blocked until all items ready</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setSelectedPartialOrder(detail);
                            setPartialManagerNote('');
                          }}
                          className="px-2.5 py-1 text-[11px] font-semibold text-amber-900 bg-amber-100 hover:bg-amber-200 rounded-lg border border-amber-300 transition-colors"
                        >
                          Request Partial Dispatch →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* CATEGORY C: NOT READY ORDERS (Red) */}
          {(readinessFilter === 'all' || readinessFilter === 'not_ready') && (
            <div className="space-y-2.5 pt-3 border-t border-slate-100">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-bold text-red-800 uppercase tracking-wider flex items-center space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
                  <span>Category C: Not Ready Orders ({notReadyOrders.length})</span>
                </span>
                <span className="text-[11px] text-red-700 font-medium">
                  Awaiting Kitchen Cooking
                </span>
              </div>

              {notReadyOrders.length === 0 ? (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500">
                  No completely unready orders.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {notReadyOrders.map((detail) => (
                    <div
                      key={detail.order.id}
                      className="rounded-2xl border-2 border-red-200 bg-red-50/40 p-3.5 sm:p-4 space-y-2.5 shadow-xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-mono font-black text-sm text-[#4B0808]">
                              {detail.order.id}
                            </span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-red-600 text-white">
                              NOT READY
                            </span>
                          </div>
                          <h4 className="font-bold text-sm text-[#350505] mt-1">
                            {detail.order.customerName}
                          </h4>
                          <span className="text-[11px] text-slate-500">
                            Target Delivery: {detail.order.deliveryDate}
                          </span>
                        </div>

                        <div className="text-right shrink-0">
                          <div className="font-serif font-black text-base text-[#350505]">
                            ₹{detail.order.totalAmount}
                          </div>
                          <span className="text-[10px] text-red-700 font-bold block">
                            All items in kitchen
                          </span>
                        </div>
                      </div>

                      {/* Unavailable products list */}
                      <div className="bg-white p-2 rounded-xl border border-red-200 space-y-1 text-xs">
                        <span className="text-[10px] font-bold text-red-800 uppercase block">
                          Waiting for Kitchen Production:
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {detail.unavailableItems.map((it) => (
                            <span
                              key={it.id}
                              className="px-2 py-0.5 rounded bg-red-50 text-red-900 border border-red-200 text-[10px] font-semibold"
                            >
                              ⏳ {it.productName} ({it.packSize >= 1 ? `${it.packSize}kg` : `${it.packSize * 1000}g`} × {it.packCount})
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </section>

      {/* Dispatch Status Pill Bar */}
      <div className="bg-white border border-[#D9A441]/30 rounded-2xl p-3 sm:p-4 shadow-xs flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center space-x-2">
          <Truck className="w-4 h-4 text-[#D9A441]" />
          <span className="font-bold text-[#350505]">Delivery Pipeline:</span>
        </div>
        
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setOrderFilter('pending')}
            className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1.5 transition-colors ${
              orderFilter === 'pending'
                ? 'bg-amber-700 text-white shadow-xs'
                : 'bg-amber-100/70 text-amber-900 hover:bg-amber-200'
            }`}
          >
            <Clock className="w-3 h-3" />
            <span>{pendingCount} Pending Dispatch</span>
          </button>

          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-900 flex items-center space-x-1.5">
            <Truck className="w-3 h-3" />
            <span>{outCount} Out for Delivery</span>
          </span>

          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-900 flex items-center space-x-1.5">
            <CheckCircle2 className="w-3 h-3" />
            <span>{deliveredCount} Delivered</span>
          </span>

          {orderFilter !== 'all' && (
            <button
              onClick={() => setOrderFilter('all')}
              className="text-[11px] text-slate-500 hover:text-slate-800 underline font-medium px-1"
            >
              Clear Filter
            </button>
          )}
        </div>
      </div>

      {/* Live Orders & Dispatches (Mobile Cards + Desktop Table) */}
      <div className="bg-white border border-[#D9A441]/30 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-100 pb-2.5">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#4B0808] flex items-center space-x-2">
              <span>Customer Orders & Quick Actions</span>
              {orderFilter !== 'all' && (
                <span className="text-[10px] bg-red-100 text-red-800 px-2 py-0.5 rounded-full font-bold uppercase">
                  Filtered: {orderFilter}
                </span>
              )}
            </h3>
            <p className="text-[11px] text-slate-500">Tap phone or WhatsApp to contact customer</p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => onNavigateToTab('orders')}
              className="text-xs text-[#4B0808] font-bold hover:underline flex items-center space-x-1"
            >
              <span>View All ({orders.length} orders)</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Mobile View */}
        <div className="md:hidden space-y-2.5">
          {displayOrders.length === 0 ? (
            <p className="text-center py-6 text-xs text-slate-400">No orders matching this filter.</p>
          ) : (
            displayOrders.map((order) => (
              <div
                key={order.id}
                className="bg-[#FFFDF9] border border-[#D9A441]/30 rounded-xl p-3 space-y-2.5 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center space-x-1.5">
                      <span className="font-mono text-xs font-black text-[#4B0808]">{order.id}</span>
                      <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-slate-100 text-slate-600 font-semibold">
                        {order.channel}
                      </span>
                    </div>
                    <div className="font-bold text-sm text-[#350505] mt-0.5">{order.customerName}</div>
                    <div className="text-[11px] text-slate-500 flex items-center space-x-1">
                      <MapPin className="w-3 h-3 text-[#D9A441]" />
                      <span>{order.deliveryAddress || 'Store Pickup'}</span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="font-serif font-black text-base text-[#350505]">₹{order.totalAmount}</div>
                    <div className="text-[10px] text-slate-500 font-mono">{order.totalKg} kg</div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-xs">
                  <div className="flex items-center space-x-1.5">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        order.paymentStatus === 'Paid'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {order.paymentStatus}
                    </span>

                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        order.deliveryStatus === 'Delivered'
                          ? 'bg-emerald-100 text-emerald-800'
                          : order.deliveryStatus === 'Out for Delivery'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {order.deliveryStatus}
                    </span>
                  </div>

                  <div className="flex items-center space-x-1.5">
                    {order.phone && (
                      <>
                        <a
                          href={`tel:${order.phone}`}
                          title="Call customer"
                          className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </a>
                        <button
                          onClick={() =>
                            handleOpenWhatsApp(order.phone, order.customerName, order.id, order.totalAmount, order.balance)
                          }
                          title="Chat on WhatsApp"
                          className="w-7 h-7 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-800 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}

                    {order.paymentStatus !== 'Paid' ? (
                      <button
                        onClick={() => updateOrderStatus(order.id, undefined, 'Paid')}
                        className="text-[10px] font-bold text-emerald-800 bg-emerald-100 hover:bg-emerald-200 px-2 py-1 rounded-lg border border-emerald-300 transition-colors cursor-pointer"
                      >
                        Mark Paid
                      </button>
                    ) : (
                      <span className="text-[10px] text-emerald-700 font-semibold flex items-center space-x-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Desktop View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#FFF7E8] text-[#4B0808] uppercase text-[10px] font-bold tracking-wider border-b border-[#D9A441]/30">
              <tr>
                <th className="py-2.5 px-3">Order ID</th>
                <th className="py-2.5 px-3">Customer</th>
                <th className="py-2.5 px-3">Apartment / Address</th>
                <th className="py-2.5 px-3">Weight</th>
                <th className="py-2.5 px-3">Total (₹)</th>
                <th className="py-2.5 px-3">Payment</th>
                <th className="py-2.5 px-3">Delivery</th>
                <th className="py-2.5 px-3 text-right">Quick Contact / Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9A441]/10">
              {displayOrders.map((order) => (
                <tr key={order.id} className="hover:bg-[#FFF7E8]/40 transition-colors">
                  <td className="py-3 px-3 font-mono font-bold text-[#4B0808]">{order.id}</td>
                  <td className="py-3 px-3 font-semibold text-[#350505]">
                    <div>{order.customerName}</div>
                    {order.phone && <div className="text-[10px] text-slate-500 font-mono">{order.phone}</div>}
                  </td>
                  <td className="py-3 px-3 text-slate-700">{order.deliveryAddress || 'Store Pickup'}</td>
                  <td className="py-3 px-3 font-mono text-slate-700">{order.totalKg} kg</td>
                  <td className="py-3 px-3 font-extrabold text-[#350505]">₹{order.totalAmount}</td>
                  <td className="py-3 px-3">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        order.paymentStatus === 'Paid'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        order.deliveryStatus === 'Delivered'
                          ? 'bg-emerald-100 text-emerald-800'
                          : order.deliveryStatus === 'Out for Delivery'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {order.deliveryStatus}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <div className="flex items-center justify-end space-x-1.5">
                      {order.phone && (
                        <>
                          <a
                            href={`tel:${order.phone}`}
                            className="p-1 rounded-md text-slate-500 hover:text-slate-800 hover:bg-slate-100"
                            title="Call customer"
                          >
                            <Phone className="w-3.5 h-3.5" />
                          </a>
                          <button
                            onClick={() =>
                              handleOpenWhatsApp(order.phone, order.customerName, order.id, order.totalAmount, order.balance)
                            }
                            className="p-1 rounded-md text-emerald-600 hover:text-emerald-800 hover:bg-emerald-50 cursor-pointer"
                            title="Chat on WhatsApp"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}
                      {order.paymentStatus !== 'Paid' ? (
                        <button
                          onClick={() => updateOrderStatus(order.id, undefined, 'Paid')}
                          className="text-[10px] font-bold text-emerald-700 hover:text-emerald-900 bg-emerald-50 hover:bg-emerald-100 px-2 py-0.5 rounded-md border border-emerald-300 transition-colors cursor-pointer"
                        >
                          Mark Paid
                        </button>
                      ) : (
                        <span className="text-[10px] text-emerald-700 font-semibold flex items-center space-x-1">
                          <CheckCircle2 className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Two Columns: Society Deliveries & Simple Financial Pulse */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        
        {/* Apartment / Society Delivery Routing */}
        <div className="bg-white border border-[#D9A441]/30 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3 border-b border-amber-100 pb-2">
              <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#4B0808] flex items-center space-x-1.5">
                <MapPin className="w-4 h-4 text-[#D9A441]" />
                <span>Apartment & Society Deliveries</span>
              </h3>
              <span className="text-[11px] text-slate-500 font-medium">Koustubham Hub</span>
            </div>

            <div className="space-y-2">
              {salesByBlock.map((block) => (
                <div
                  key={block.block}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[#FFF7E8]/50 border border-[#D9A441]/20 text-xs"
                >
                  <div className="flex items-center space-x-2.5">
                    <div className="w-7 h-7 rounded-lg bg-[#350505] text-[#F2C45E] flex items-center justify-center font-bold text-xs">
                      {block.block[0]}
                    </div>
                    <div>
                      <span className="font-bold text-[#350505] block">{block.block}</span>
                      <span className="text-[11px] text-slate-500">
                        {block.orders} customer order{block.orders > 1 ? 's' : ''}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-extrabold text-[#350505] block">
                      ₹{block.revenue.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-emerald-700 font-semibold">Active dispatch</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-[#D9A441]/20 flex justify-between text-xs text-[#54221A]/80">
            <span>Thiruvidaimaruthur & Chennai Hubs</span>
            <span>Batch Date: <strong>05-Nov-2026</strong></span>
          </div>
        </div>

        {/* Financial & Profit Health Overview */}
        <div className="bg-white border border-[#D9A441]/30 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3 border-b border-amber-100 pb-2">
              <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#4B0808] flex items-center space-x-1.5">
                <Sparkles className="w-4 h-4 text-[#D9A441]" />
                <span>Sweet Business Financial Health</span>
              </h3>
              <span className="text-[11px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-md">
                {marginPercent}% Margin
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-center">
              <div className="p-2.5 bg-[#FFF7E8]/60 rounded-xl border border-[#D9A441]/20">
                <span className="text-[11px] text-[#54221A]/70 block font-semibold">Raw Materials (Ghee/Sugar)</span>
                <span className="text-base sm:text-lg font-bold text-[#350505]">
                  ₹{rawMaterialSpend.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="p-2.5 bg-[#FFF7E8]/60 rounded-xl border border-[#D9A441]/20">
                <span className="text-[11px] text-[#54221A]/70 block font-semibold">Packing & Fuel Expenses</span>
                <span className="text-base sm:text-lg font-bold text-[#350505]">
                  ₹{totalExpenses.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="p-2.5 bg-emerald-50 rounded-xl border border-emerald-200">
                <span className="text-[11px] text-emerald-800 block font-semibold">Logged Gross Profit</span>
                <span className="text-base sm:text-lg font-bold text-emerald-800">
                  ₹{netProfit.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="p-2.5 bg-amber-50 rounded-xl border border-amber-200">
                <span className="text-[11px] text-amber-800 block font-semibold">Payment Received</span>
                <span className="text-base sm:text-lg font-bold text-amber-800">
                  {collectedPct}%
                </span>
              </div>
            </div>

            {/* Payment Collection Progress bar */}
            <div className="mt-3">
              <div className="flex justify-between text-[11px] font-semibold text-[#54221A]/80 mb-1">
                <span>Collections: ₹{totalCollected.toLocaleString('en-IN')}</span>
                <span>Outstanding: ₹{totalOutstanding.toLocaleString('en-IN')}</span>
              </div>
              <div className="h-2 w-full bg-[#FFF7E8] rounded-full overflow-hidden border border-[#D9A441]/30">
                <div
                  className="h-full bg-gradient-to-r from-[#D9A441] to-emerald-600 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, Math.max(0, collectedPct))}%` }}
                />
              </div>
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-[#D9A441]/20 flex justify-between text-xs text-[#54221A]/80">
            <span>Auto calculated from Excel seed data</span>
            <span className="font-semibold text-[#4B0808]">Naivedhyam Tradition</span>
          </div>
        </div>

      </div>

      {/* ============================================================== */}
      {/* DISPATCH PROTECTION: FULL ORDER CONFIRMATION MODAL             */}
      {/* ============================================================== */}
      {selectedDispatchOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-[#FFFCF4] border-2 border-emerald-400 rounded-2xl max-w-md w-full shadow-2xl overflow-hidden animate-slideUp">
            
            <div className="p-4 bg-[#350505] text-[#FFF7E8] flex items-center justify-between border-b border-[#D9A441]/40">
              <div className="flex items-center space-x-2">
                <PackageCheck className="w-5 h-5 text-emerald-400" />
                <h3 className="font-serif font-bold text-base text-[#F2C45E]">
                  Confirm Full Order Dispatch
                </h3>
              </div>
              <button
                onClick={() => setSelectedDispatchOrder(null)}
                className="p-1 rounded-full text-[#F2C45E] hover:bg-[#4B0808]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-4 text-xs text-[#54221A]">
              
              {/* Order Info */}
              <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-1">
                <div className="flex justify-between font-bold">
                  <span className="font-mono text-[#4B0808]">{selectedDispatchOrder.order.id}</span>
                  <span className="text-[#350505]">₹{selectedDispatchOrder.order.totalAmount}</span>
                </div>
                <div className="text-slate-800 font-semibold">{selectedDispatchOrder.order.customerName}</div>
                <div className="text-slate-500 text-[11px]">{selectedDispatchOrder.order.deliveryAddress}</div>
              </div>

              {/* Complete Items Packing Verification */}
              <div className="space-y-2">
                <span className="font-bold text-[#4B0808] uppercase tracking-wider text-[11px] block">
                  Verify All Ordered Items Are Inside the Bag:
                </span>
                <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                  {selectedDispatchOrder.items.map((it) => (
                    <div
                      key={it.id}
                      className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs"
                    >
                      <span className="font-bold text-emerald-900">
                        ✓ {it.productName}
                      </span>
                      <span className="font-mono font-semibold text-emerald-800">
                        {it.packSize >= 1 ? `${it.packSize}kg` : `${it.packSize * 1000}g`} × {it.packCount} ({it.totalKg} kg)
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mandatory Checklist Confirmation */}
              <label className="flex items-start space-x-2.5 p-3 rounded-xl bg-amber-50 border border-amber-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isPackingVerified}
                  onChange={(e) => setIsPackingVerified(e.target.checked)}
                  className="mt-0.5 accent-emerald-700 w-4 h-4 cursor-pointer"
                />
                <span className="text-[11px] text-amber-950 font-medium leading-snug">
                  I confirm that all <strong>{selectedDispatchOrder.items.length} items</strong> are completely packed, sealed with Naivedhyam tags, and verified for delivery.
                </span>
              </label>

              {/* Actions */}
              <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setSelectedDispatchOrder(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={!isPackingVerified}
                  onClick={handleConfirmDispatch}
                  className={`px-4 py-2 text-xs font-bold rounded-xl transition-all shadow-sm flex items-center space-x-1.5 ${
                    isPackingVerified
                      ? 'bg-emerald-700 hover:bg-emerald-800 text-white cursor-pointer active:scale-95'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <Truck className="w-3.5 h-3.5" />
                  <span>Confirm & Dispatch</span>
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* DISPATCH PROTECTION: PARTIAL DISPATCH APPROVAL MODAL          */}
      {/* ============================================================== */}
      {selectedPartialOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-[#FFFCF4] border-2 border-amber-500 rounded-2xl max-w-md w-full shadow-2xl overflow-hidden animate-slideUp">
            
            <div className="p-4 bg-[#4B0808] text-[#FFF7E8] flex items-center justify-between border-b border-[#D9A441]/40">
              <div className="flex items-center space-x-2">
                <AlertCircle className="w-5 h-5 text-amber-400" />
                <h3 className="font-serif font-bold text-base text-[#F2C45E]">
                  Partial Dispatch Approval
                </h3>
              </div>
              <button
                onClick={() => setSelectedPartialOrder(null)}
                className="p-1 rounded-full text-[#F2C45E] hover:bg-[#641010]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-3.5 text-xs text-[#54221A]">
              
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 leading-snug">
                <strong>⚠️ Dispatch Protection Warning:</strong> This order has unavailable items still in the kitchen. Handing over an incomplete order without explicit customer agreement is strictly discouraged.
              </div>

              {/* Items Breakdown */}
              <div className="space-y-2">
                <div>
                  <span className="text-[11px] font-bold text-emerald-800 uppercase block mb-1">
                    Items Ready to Send ({selectedPartialOrder.readyItems.length}):
                  </span>
                  <div className="space-y-1">
                    {selectedPartialOrder.readyItems.map((it) => (
                      <div key={it.id} className="p-1.5 rounded bg-emerald-50 text-emerald-900 border border-emerald-200 text-[11px]">
                        ✓ {it.productName} ({it.packSize >= 1 ? `${it.packSize}kg` : `${it.packSize * 1000}g`} × {it.packCount})
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-red-800 uppercase block mb-1">
                    Items Delayed / Not Ready ({selectedPartialOrder.unavailableItems.length}):
                  </span>
                  <div className="space-y-1">
                    {selectedPartialOrder.unavailableItems.map((it) => (
                      <div key={it.id} className="p-1.5 rounded bg-red-50 text-red-900 border border-red-200 text-[11px]">
                        ⏳ {it.productName} ({it.packSize >= 1 ? `${it.packSize}kg` : `${it.packSize * 1000}g`} × {it.packCount})
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Manager Approval Note */}
              <div>
                <label className="block font-semibold mb-1 text-[#4B0808]">
                  Manager Approval Justification / Notes <span className="text-red-700">*</span>
                </label>
                <textarea
                  rows={2}
                  value={partialManagerNote}
                  onChange={(e) => setPartialManagerNote(e.target.value)}
                  placeholder="e.g. Customer approved receiving sweets first; savouries to be sent in evening batch"
                  className="w-full p-2 border border-slate-300 rounded-xl bg-white text-xs outline-none focus:border-[#4B0808]"
                />
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setSelectedPartialOrder(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmPartialDispatch}
                  className="px-4 py-2 text-xs font-bold text-white bg-amber-700 hover:bg-amber-800 rounded-xl transition-all shadow-sm cursor-pointer"
                >
                  Authorize Partial Dispatch
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* CUSTOMER ORDERED LIST MODAL (Interactive Order Breakdown)      */}
      {/* ============================================================== */}
      {viewCustomerOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-[#FFFCF4] border-2 border-[#D9A441] rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[92vh] animate-slideUp">
            
            {/* Modal Header */}
            <div className="p-4 sm:p-5 bg-[#350505] text-[#FFF7E8] flex items-center justify-between border-b border-[#D9A441]/40 shrink-0">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-[#D9A441]/20 border border-[#D9A441]/40 flex items-center justify-center text-[#F2C45E]">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-xs font-black bg-[#D9A441] text-[#350505] px-2 py-0.5 rounded-md">
                      {viewCustomerOrder.order.id}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-600 text-white flex items-center space-x-1">
                      <CheckCircle2 className="w-3 h-3 inline" />
                      <span>100% FULLY READY</span>
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-base sm:text-lg text-[#FFFDF9] mt-0.5">
                    {viewCustomerOrder.order.customerName}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setViewCustomerOrder(null)}
                className="p-1.5 rounded-full text-[#F2C45E] hover:bg-[#4B0808] transition-colors cursor-pointer"
                title="Close modal"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="p-4 sm:p-5 overflow-y-auto space-y-4 text-xs text-[#54221A]">
              
              {/* Customer Contact & Delivery Meta Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-xl bg-white border border-slate-200">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    Customer Information
                  </span>
                  <div className="font-bold text-slate-800 text-sm flex items-center space-x-1.5">
                    <span>{viewCustomerOrder.order.customerName}</span>
                  </div>
                  {viewCustomerOrder.order.phone ? (
                    <div className="flex items-center space-x-2 pt-1">
                      <span className="font-mono text-slate-600 text-xs">
                        {viewCustomerOrder.order.phone}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleOpenWhatsApp(
                          viewCustomerOrder.order.phone,
                          viewCustomerOrder.order.customerName,
                          viewCustomerOrder.order.id,
                          viewCustomerOrder.order.totalAmount,
                          viewCustomerOrder.order.balance
                        )}
                        className="p-1 rounded-md bg-emerald-100 text-emerald-800 hover:bg-emerald-200 transition-colors"
                        title="Chat on WhatsApp"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                      </button>
                      <a
                        href={`tel:${viewCustomerOrder.order.phone}`}
                        className="p-1 rounded-md bg-blue-100 text-blue-800 hover:bg-blue-200 transition-colors"
                        title="Call Customer"
                      >
                        <Phone className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  ) : (
                    <span className="text-slate-400 italic text-[11px]">No phone number recorded</span>
                  )}
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    Delivery & Handover Destination
                  </span>
                  <div className="text-slate-800 font-semibold flex items-start space-x-1.5">
                    <MapPin className="w-4 h-4 text-[#D9A441] shrink-0 mt-0.5" />
                    <span className="text-xs leading-snug">
                      {viewCustomerOrder.order.deliveryAddress || 'Direct Store Pickup'}
                    </span>
                  </div>
                  <div className="flex items-center space-x-3 text-[11px] text-slate-500 pt-1">
                    <span>Batch: <strong>{viewCustomerOrder.order.deliveryDate || '05-Nov-2026'}</strong></span>
                    <span>•</span>
                    <span className={`font-semibold ${
                      viewCustomerOrder.order.paymentStatus === 'Paid' ? 'text-emerald-700' : 'text-amber-700'
                    }`}>
                      Payment: {viewCustomerOrder.order.paymentStatus}
                    </span>
                  </div>
                </div>
              </div>

              {/* Customer Ordered Items Table */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif font-bold text-sm text-[#4B0808] flex items-center space-x-1.5">
                    <span>Ordered Items Breakdown</span>
                    <span className="text-xs font-sans font-normal text-slate-500">
                      ({viewCustomerOrder.items.length} items)
                    </span>
                  </h4>
                  <span className="text-[11px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    All items prepared in kitchen
                  </span>
                </div>

                <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#FAF7F0] border-b border-slate-200 text-[#4B0808] font-bold">
                      <tr>
                        <th className="py-2.5 px-3">#</th>
                        <th className="py-2.5 px-3">Product Name</th>
                        <th className="py-2.5 px-3 text-center">Pack Size</th>
                        <th className="py-2.5 px-3 text-center">Qty (Packs)</th>
                        <th className="py-2.5 px-3 text-center">Total Weight</th>
                        <th className="py-2.5 px-3 text-right">Price</th>
                        <th className="py-2.5 px-3 text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-sans">
                      {viewCustomerOrder.items.map((item, idx) => (
                        <tr key={item.id} className="hover:bg-amber-50/40">
                          <td className="py-2.5 px-3 text-slate-400 font-mono text-[11px]">
                            {idx + 1}
                          </td>
                          <td className="py-2.5 px-3 font-semibold text-slate-900">
                            <div className="flex items-center space-x-1.5">
                              <span>{item.productName}</span>
                              <span className="text-[9px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded">
                                Ready
                              </span>
                            </div>
                          </td>
                          <td className="py-2.5 px-3 text-center text-slate-600 font-medium">
                            {item.packSize >= 1 ? `${item.packSize} kg` : `${item.packSize * 1000} g`}
                          </td>
                          <td className="py-2.5 px-3 text-center font-bold text-slate-800">
                            {item.packCount}
                          </td>
                          <td className="py-2.5 px-3 text-center font-mono font-medium text-slate-700">
                            {item.totalKg.toFixed(2)} kg
                          </td>
                          <td className="py-2.5 px-3 text-right text-slate-600 font-mono">
                            ₹{item.pricePerPack}
                          </td>
                          <td className="py-2.5 px-3 text-right font-bold text-[#350505] font-mono">
                            ₹{item.amount}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Order Financials & Weight Summary Box */}
              <div className="p-3.5 rounded-xl bg-gradient-to-r from-emerald-50 via-teal-50 to-amber-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center space-x-4">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-500 block">Total Items</span>
                    <span className="text-sm font-bold text-slate-800">{viewCustomerOrder.items.length} Products</span>
                  </div>
                  <div className="h-7 w-[1px] bg-slate-300"></div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-500 block">Total Net Weight</span>
                    <span className="text-sm font-bold text-slate-800 font-mono">{viewCustomerOrder.totalWeightKg} kg</span>
                  </div>
                  <div className="h-7 w-[1px] bg-slate-300"></div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-500 block">Payment Mode</span>
                    <span className="text-sm font-bold text-slate-800">{viewCustomerOrder.order.paymentMethod || 'COD / UPI'}</span>
                  </div>
                </div>

                <div className="text-right border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-200">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Total Order Amount</span>
                  <span className="text-xl font-black text-[#350505] font-mono">
                    ₹{viewCustomerOrder.order.totalAmount}
                  </span>
                  {viewCustomerOrder.order.balance > 0 ? (
                    <span className="block text-[10px] font-bold text-amber-700">
                      Balance Due: ₹{viewCustomerOrder.order.balance}
                    </span>
                  ) : (
                    <span className="block text-[10px] font-bold text-emerald-700">
                      ✓ Paid in Full
                    </span>
                  )}
                </div>
              </div>

              {/* Dispatch Action Recommendation */}
              <div className="p-3 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div>
                  <span className="font-bold text-[#4B0808] text-xs block">
                    Dispatch Verification Status
                  </span>
                  <p className="text-[11px] text-slate-500">
                    {viewCustomerOrder.order.deliveryStatus === 'Out for Delivery'
                      ? 'This order has already been marked Out for Delivery.'
                      : viewCustomerOrder.order.deliveryStatus === 'Delivered'
                      ? 'This order has already been successfully delivered.'
                      : 'All items are ready. Verify physical packaging before handing over.'}
                  </p>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setPrintOrder({ order: viewCustomerOrder.order, items: viewCustomerOrder.items });
                    }}
                    className="px-3.5 py-2 bg-[#FFF7E8] hover:bg-amber-100 text-[#4B0808] border border-[#D9A441] font-bold text-xs rounded-xl shadow-xs transition-all flex items-center space-x-1.5 cursor-pointer"
                    title="Print official delivery slip with Naivedhyam logo"
                  >
                    <Printer className="w-3.5 h-3.5 text-[#D9A441]" />
                    <span>Print Slip</span>
                  </button>

                  {viewCustomerOrder.order.deliveryStatus !== 'Out for Delivery' && viewCustomerOrder.order.deliveryStatus !== 'Delivered' && (
                    <button
                      type="button"
                      onClick={() => {
                        const orderToDispatch = viewCustomerOrder;
                        setViewCustomerOrder(null);
                        setSelectedDispatchOrder(orderToDispatch);
                      }}
                      className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center justify-center space-x-1.5 active:scale-95 cursor-pointer"
                    >
                      <Truck className="w-4 h-4" />
                      <span>Mark as Out for Delivery</span>
                    </button>
                  )}
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-3.5 sm:p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
              <span className="text-[11px] text-slate-500 italic">
                Naivedhyam Order Readiness & Packing Engine
              </span>
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => {
                    setPrintOrder({ order: viewCustomerOrder.order, items: viewCustomerOrder.items });
                  }}
                  className="px-3.5 py-1.5 text-xs font-bold text-[#4B0808] bg-[#FFF7E8] hover:bg-amber-100 border border-[#D9A441] rounded-xl flex items-center space-x-1 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 text-[#D9A441]" />
                  <span>Print Slip</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewCustomerOrder(null)}
                  className="px-5 py-2 text-xs font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Official Print Slip Modal with Logo */}
      {printOrder && (
        <PrintOrderSlipModal
          order={printOrder.order}
          items={printOrder.items}
          onClose={() => setPrintOrder(null)}
        />
      )}

      {/* 1-Click Batch Print All Out for Delivery Bills Modal */}
      {isBatchPrintOpen && (
        <BatchPrintDeliveryBillsModal
          orders={outForDeliveryOrders}
          allOrderItems={orderItems}
          onClose={() => setIsBatchPrintOpen(false)}
          onDispatchRemainingReady={handleDispatchAllReady}
          fullyReadyCount={fullyReadyOrders.filter(d => d.order.deliveryStatus !== 'Out for Delivery' && d.order.deliveryStatus !== 'Delivered').length}
        />
      )}

    </div>
  );
};
