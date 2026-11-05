import React, { useState } from 'react';
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  Eye,
  X,
  FileSpreadsheet,
  Printer,
  Phone,
  MessageCircle,
  MapPin,
  CheckCircle2,
  Clock,
  Truck
} from 'lucide-react';
import { useBusiness } from '../context/BusinessContext';
import { ManagedOrder } from '../data/initialBusinessData';
import { brandConfig } from '../config/brand';
import { PrintOrderSlipModal } from './PrintOrderSlipModal';
import { BatchPrintDeliveryBillsModal } from './BatchPrintDeliveryBillsModal';

interface OrdersViewProps {
  isNewOrderModalOpen: boolean;
  setIsNewOrderModalOpen: (open: boolean) => void;
}

export const OrdersView: React.FC<OrdersViewProps> = ({
  isNewOrderModalOpen,
  setIsNewOrderModalOpen,
}) => {
  const {
    orders,
    orderItems,
    products,
    createOrder,
    updateOrder,
    deleteOrder,
    updateOrderStatus,
    exportOrdersToCsv,
  } = useBusiness();

  // Search & Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [quickFilter, setQuickFilter] = useState<'all' | 'pending' | 'out' | 'delivered' | 'unpaid'>('all');

  // Selected Order for View/Edit
  const [selectedOrder, setSelectedOrder] = useState<ManagedOrder | null>(null);
  const [isEditingOrder, setIsEditingOrder] = useState(false);
  const [isDeletingOrderId, setIsDeletingOrderId] = useState<string | null>(null);
  const [invoiceOrder, setInvoiceOrder] = useState<ManagedOrder | null>(null);
  const [isBatchPrintOpen, setIsBatchPrintOpen] = useState(false);

  // Orders currently marked Out for Delivery
  const outForDeliveryOrders = orders.filter((o) => o.deliveryStatus === 'Out for Delivery');

  // New Order Form State
  const [newOrderCustomer, setNewOrderCustomer] = useState('');
  const [newOrderPhone, setNewOrderPhone] = useState('');
  const [newOrderAddress, setNewOrderAddress] = useState('');
  const [newOrderDate, setNewOrderDate] = useState('2026-11-03');
  const [newOrderDeliveryDate, setNewOrderDeliveryDate] = useState('2026-11-05');
  const [newOrderChannel, setNewOrderChannel] = useState('WhatsApp');
  const [newOrderPaymentStatus, setNewOrderPaymentStatus] = useState<'Paid' | 'Pending'>('Pending');
  const [newOrderNotes, setNewOrderNotes] = useState('');

  // Items for new order
  const [orderLines, setOrderLines] = useState<
    { productName: string; packSize: number; packCount: number; pricePerPack: number }[]
  >([
    {
      productName: products[0]?.name || '7 Cup Cake',
      packSize: 0.25,
      packCount: 1,
      pricePerPack: products[0]?.price250g || 200,
    },
  ]);

  // Edit Order Form State
  const [editFormData, setEditFormData] = useState<Partial<ManagedOrder>>({});

  // WhatsApp quick text sender
  const handleOpenWhatsApp = (phone: string, customerName: string, orderId: string, amount: number, balance: number) => {
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    const phoneWithCountry = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
    const text = encodeURIComponent(
      `Namaskaram ${customerName}! 🙏\nThis is from *Naivedhyam Sweets & Savouries* regarding your Order #${orderId}.\nTotal Amount: ₹${amount}${balance > 0 ? ` (Balance Due: ₹${balance})` : ' (PAID IN FULL)'}.\nDelivery Date: 05-Nov-2026.\nThank you! 🪔`
    );
    window.open(`https://wa.me/${phoneWithCountry}?text=${text}`, '_blank');
  };

  // Filtered orders list
  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      searchTerm === '' ||
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.phone.includes(searchTerm) ||
      order.deliveryAddress.toLowerCase().includes(searchTerm.toLowerCase());

    let matchesQuick = true;
    if (quickFilter === 'pending') matchesQuick = order.deliveryStatus === 'Pending';
    if (quickFilter === 'out') matchesQuick = order.deliveryStatus === 'Out for Delivery';
    if (quickFilter === 'delivered') matchesQuick = order.deliveryStatus === 'Delivered';
    if (quickFilter === 'unpaid') matchesQuick = order.paymentStatus !== 'Paid';

    return matchesSearch && matchesQuick;
  });

  // Calculate pricing helper
  const getProductPrice = (productName: string, packSize: number): number => {
    const prod = products.find((p) => p.name === productName);
    if (!prod) return 200;
    if (packSize === 0.25) return prod.price250g;
    if (packSize === 0.5) return prod.price500g;
    if (packSize === 1) return prod.price1kg;
    return prod.price250g;
  };

  const handleLineProductChange = (index: number, productName: string) => {
    setOrderLines((prev) => {
      const updated = [...prev];
      const packSize = updated[index].packSize;
      const price = getProductPrice(productName, packSize);
      updated[index] = { ...updated[index], productName, pricePerPack: price };
      return updated;
    });
  };

  const handleLinePackSizeChange = (index: number, packSize: number) => {
    setOrderLines((prev) => {
      const updated = [...prev];
      const prodName = updated[index].productName;
      const price = getProductPrice(prodName, packSize);
      updated[index] = { ...updated[index], packSize, pricePerPack: price };
      return updated;
    });
  };

  const handleLineCountChange = (index: number, packCount: number) => {
    setOrderLines((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], packCount: Math.max(1, packCount) };
      return updated;
    });
  };

  const handleAddLine = () => {
    const defaultProd = products[0]?.name || '7 Cup Cake';
    setOrderLines((prev) => [
      ...prev,
      {
        productName: defaultProd,
        packSize: 0.25,
        packCount: 1,
        pricePerPack: getProductPrice(defaultProd, 0.25),
      },
    ]);
  };

  const handleRemoveLine = (index: number) => {
    if (orderLines.length === 1) return;
    setOrderLines((prev) => prev.filter((_, idx) => idx !== index));
  };

  // Compute New Order Total
  const calculatedTotal = orderLines.reduce(
    (sum, l) => sum + (l.pricePerPack || 0) * (l.packCount || 1),
    0
  );
  const calculatedTotalKg = orderLines.reduce(
    (sum, l) => sum + (l.packSize || 0) * (l.packCount || 1),
    0
  );

  const handleCreateOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOrderCustomer.trim()) {
      alert('Please enter a customer name.');
      return;
    }

    const orderData: Omit<ManagedOrder, 'id'> = {
      customerId: '',
      customerName: newOrderCustomer.trim(),
      phone: newOrderPhone.trim(),
      deliveryAddress: newOrderAddress.trim() || 'Store Pickup',
      orderDate: newOrderDate,
      deliveryDate: newOrderDeliveryDate,
      channel: newOrderChannel,
      itemsCount: orderLines.length,
      totalKg: Math.round(calculatedTotalKg * 100) / 100,
      totalAmount: calculatedTotal,
      amountPaid: newOrderPaymentStatus === 'Paid' ? calculatedTotal : 0,
      balance: newOrderPaymentStatus === 'Paid' ? 0 : calculatedTotal,
      paymentStatus: newOrderPaymentStatus,
      deliveryStatus: 'Pending',
      notes: newOrderNotes,
    };

    const itemsData = orderLines.map((l) => ({
      productName: l.productName,
      packSize: l.packSize,
      packCount: l.packCount,
      totalKg: Math.round(l.packSize * l.packCount * 100) / 100,
      pricePerPack: l.pricePerPack,
      amount: l.pricePerPack * l.packCount,
      deliveryDate: newOrderDeliveryDate,
    }));

    createOrder(orderData, itemsData);

    // Reset Form
    setNewOrderCustomer('');
    setNewOrderPhone('');
    setNewOrderAddress('');
    setNewOrderNotes('');
    setOrderLines([
      {
        productName: products[0]?.name || '7 Cup Cake',
        packSize: 0.25,
        packCount: 1,
        pricePerPack: products[0]?.price250g || 200,
      },
    ]);
    setIsNewOrderModalOpen(false);
  };

  // Open Edit Order
  const handleStartEdit = (order: ManagedOrder) => {
    setSelectedOrder(order);
    setEditFormData({ ...order });
    setIsEditingOrder(true);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder) return;

    const totalAmount = Number(editFormData.totalAmount) || selectedOrder.totalAmount;
    let amountPaid = Number(editFormData.amountPaid);
    if (isNaN(amountPaid)) amountPaid = selectedOrder.amountPaid;

    if (editFormData.paymentStatus === 'Paid') {
      amountPaid = totalAmount;
    }

    const balance = Math.max(0, totalAmount - amountPaid);

    updateOrder(selectedOrder.id, {
      ...editFormData,
      totalAmount,
      amountPaid,
      balance,
    });

    setIsEditingOrder(false);
    setSelectedOrder(null);
  };

  const handleDownloadCsv = () => {
    const csvContent = exportOrdersToCsv();
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Naivedhyam_Orders_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-serif font-bold text-[#350505] flex items-center space-x-2">
            <span>Orders Register</span>
            <span className="text-xs bg-[#FFF7E8] text-[#4B0808] border border-[#D9A441]/40 px-2 py-0.5 rounded-full font-sans font-semibold">
              {filteredOrders.length} orders
            </span>
          </h2>
          <p className="text-xs text-[#54221A]/70">
            Track customer orders, packing slips, payments & deliveries
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={() => setIsBatchPrintOpen(true)}
            className="px-3 py-2 text-xs font-bold text-[#350505] bg-[#D9A441] hover:bg-[#F2C45E] rounded-xl transition-all shadow-xs flex items-center space-x-1.5 cursor-pointer active:scale-95"
            title="Print delivery bills of all orders marked Out for Delivery"
          >
            <Printer className="w-3.5 h-3.5 stroke-[2.5]" />
            <span className="hidden sm:inline">Print Out for Delivery Bills ({outForDeliveryOrders.length})</span>
            <span className="sm:hidden">Print Bills ({outForDeliveryOrders.length})</span>
          </button>

          <button
            onClick={handleDownloadCsv}
            className="px-3 py-2 text-xs font-bold text-[#4B0808] bg-[#FFF7E8] hover:bg-amber-100/70 border border-[#D9A441]/40 rounded-xl transition-colors flex items-center space-x-1 cursor-pointer shadow-xs"
            title="Download Excel CSV"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-[#D9A441]" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>

          <button
            onClick={() => setIsNewOrderModalOpen(true)}
            className="flex-1 sm:flex-none px-4 py-2 text-xs font-bold text-[#350505] bg-[#D9A441] hover:bg-[#F2C45E] rounded-xl transition-all shadow-md flex items-center justify-center space-x-1.5 cursor-pointer active:scale-95"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>+ Add Order</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-[#D9A441]/30 rounded-2xl p-3 shadow-xs space-y-2.5">
        
        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search customer, phone, flat (e.g. A-4-F)..."
            className="w-full text-xs pl-9 pr-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D9A441] bg-white text-slate-800"
          />
        </div>

        {/* Quick Filter Chips (Touch Friendly) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
          <button
            onClick={() => setQuickFilter('all')}
            className={`px-3 py-1.5 rounded-full font-semibold whitespace-nowrap transition-colors ${
              quickFilter === 'all'
                ? 'bg-[#350505] text-[#F2C45E]'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Orders ({orders.length})
          </button>

          <button
            onClick={() => setQuickFilter('pending')}
            className={`px-3 py-1.5 rounded-full font-semibold whitespace-nowrap transition-colors flex items-center space-x-1 ${
              quickFilter === 'pending'
                ? 'bg-amber-700 text-white'
                : 'bg-amber-100/70 text-amber-900 hover:bg-amber-200'
            }`}
          >
            <Clock className="w-3 h-3" />
            <span>Pending Dispatch</span>
          </button>

          <button
            onClick={() => setQuickFilter('out')}
            className={`px-3 py-1.5 rounded-full font-semibold whitespace-nowrap transition-colors flex items-center space-x-1 ${
              quickFilter === 'out'
                ? 'bg-blue-700 text-white'
                : 'bg-blue-100/70 text-blue-900 hover:bg-blue-200'
            }`}
          >
            <Truck className="w-3 h-3" />
            <span>Out for Delivery</span>
          </button>

          <button
            onClick={() => setQuickFilter('delivered')}
            className={`px-3 py-1.5 rounded-full font-semibold whitespace-nowrap transition-colors flex items-center space-x-1 ${
              quickFilter === 'delivered'
                ? 'bg-emerald-700 text-white'
                : 'bg-emerald-100/70 text-emerald-900 hover:bg-emerald-200'
            }`}
          >
            <CheckCircle2 className="w-3 h-3" />
            <span>Delivered</span>
          </button>

          <button
            onClick={() => setQuickFilter('unpaid')}
            className={`px-3 py-1.5 rounded-full font-semibold whitespace-nowrap transition-colors ${
              quickFilter === 'unpaid'
                ? 'bg-red-700 text-white'
                : 'bg-red-100/70 text-red-900 hover:bg-red-200'
            }`}
          >
            Payment Due
          </button>
        </div>
      </div>

      {/* MOBILE VIEW: Touch-optimized Order Cards */}
      <div className="md:hidden space-y-3">
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center text-slate-400 border border-slate-200 text-xs">
            No orders found matching your criteria.
          </div>
        ) : (
          filteredOrders.map((order) => {
            return (
              <div
                key={order.id}
                className="bg-white border border-[#D9A441]/35 rounded-2xl p-3.5 space-y-3 shadow-xs"
              >
                {/* Header: ID, Date, Channel, Total */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center space-x-1.5">
                      <span className="font-mono font-black text-xs text-[#4B0808] bg-[#FFF7E8] px-2 py-0.5 rounded-md border border-[#D9A441]/30">
                        {order.id}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold">
                        {order.channel}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {order.deliveryDate}
                      </span>
                    </div>
                    <h3 className="font-bold text-sm text-[#350505] mt-1">
                      {order.customerName}
                    </h3>
                    <div className="text-[11px] text-slate-500 flex items-center space-x-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-[#D9A441]" />
                      <span className="font-medium text-slate-700">{order.deliveryAddress || 'Store Pickup'}</span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="font-serif font-black text-base text-[#350505]">
                      ₹{order.totalAmount}
                    </div>
                    <div className="text-[10px] text-slate-500 font-mono">
                      {order.totalKg} kg • {order.itemsCount} items
                    </div>
                    {order.balance > 0 && (
                      <span className="text-[10px] text-red-600 font-bold block">
                        Due: ₹{order.balance}
                      </span>
                    )}
                  </div>
                </div>

                {/* Status Badges & Quick Action Strip */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <div className="flex items-center space-x-1.5">
                    {/* Payment Badge with 1-tap mark paid */}
                    {order.paymentStatus === 'Paid' ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        Paid
                      </span>
                    ) : (
                      <button
                        onClick={() => updateOrderStatus(order.id, undefined, 'Paid')}
                        className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-800 hover:bg-emerald-100 hover:text-emerald-800 transition-colors cursor-pointer border border-red-200"
                        title="Click to mark as paid"
                      >
                        Due (Mark Paid)
                      </button>
                    )}

                    {/* Delivery status selector */}
                    <select
                      value={order.deliveryStatus}
                      onChange={(e) =>
                        updateOrderStatus(
                          order.id,
                          e.target.value as ManagedOrder['deliveryStatus']
                        )
                      }
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-lg border focus:outline-none ${
                        order.deliveryStatus === 'Delivered'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                          : order.deliveryStatus === 'Out for Delivery'
                          ? 'bg-blue-50 text-blue-800 border-blue-300'
                          : 'bg-amber-50 text-amber-800 border-amber-300'
                      }`}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>

                  {/* Customer Contact & Slip actions */}
                  <div className="flex items-center space-x-1">
                    {order.phone && (
                      <>
                        <a
                          href={`tel:${order.phone}`}
                          className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors"
                          title="Call customer"
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </a>
                        <button
                          onClick={() =>
                            handleOpenWhatsApp(
                              order.phone,
                              order.customerName,
                              order.id,
                              order.totalAmount,
                              order.balance
                            )
                          }
                          className="w-7 h-7 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-800 flex items-center justify-center transition-colors cursor-pointer"
                          title="WhatsApp message"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}

                    <button
                      onClick={() => setInvoiceOrder(order)}
                      className="w-7 h-7 rounded-lg bg-[#FFF7E8] text-[#4B0808] flex items-center justify-center hover:bg-amber-100 cursor-pointer"
                      title="Print delivery slip"
                    >
                      <Printer className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center hover:bg-slate-200 cursor-pointer"
                      title="View details"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => handleStartEdit(order)}
                      className="w-7 h-7 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center hover:bg-blue-100 cursor-pointer"
                      title="Edit order"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* DESKTOP VIEW: Full Orders Table */}
      <div className="hidden md:block bg-white border border-[#D9A441]/30 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#FFF7E8] text-[#4B0808] uppercase text-[10px] font-bold tracking-wider border-b border-[#D9A441]/30">
              <tr>
                <th className="py-3 px-3.5">ID</th>
                <th className="py-3 px-3.5">Customer & Phone</th>
                <th className="py-3 px-3.5">Delivery Address</th>
                <th className="py-3 px-3.5">Delivery Date</th>
                <th className="py-3 px-3.5">Channel</th>
                <th className="py-3 px-3.5">Weight</th>
                <th className="py-3 px-3.5">Total (₹)</th>
                <th className="py-3 px-3.5">Payment</th>
                <th className="py-3 px-3.5">Status</th>
                <th className="py-3 px-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9A441]/10">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={10} className="py-8 text-center text-slate-400">
                    No orders match your search criteria.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => {
                  return (
                    <tr key={order.id} className="hover:bg-[#FFF7E8]/40 transition-colors">
                      {/* Order ID */}
                      <td className="py-3 px-3.5 font-mono font-bold text-[#4B0808]">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="hover:underline flex items-center space-x-1"
                        >
                          <span>{order.id}</span>
                          <Eye className="w-3 h-3 text-slate-400" />
                        </button>
                      </td>

                      {/* Customer */}
                      <td className="py-3 px-3.5 font-semibold text-[#350505]">
                        <div>{order.customerName}</div>
                        {order.phone && (
                          <div className="text-[11px] text-slate-500 font-mono">
                            {order.phone}
                          </div>
                        )}
                      </td>

                      {/* Delivery Address */}
                      <td className="py-3 px-3.5 text-slate-700 max-w-[140px] truncate" title={order.deliveryAddress}>
                        {order.deliveryAddress || 'Store Pickup'}
                      </td>

                      {/* Delivery Date */}
                      <td className="py-3 px-3.5 text-slate-600 font-mono text-[11px]">
                        {order.deliveryDate}
                      </td>

                      {/* Channel */}
                      <td className="py-3 px-3.5">
                        <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold">
                          {order.channel || 'Website'}
                        </span>
                      </td>

                      {/* Weight */}
                      <td className="py-3 px-3.5 font-mono text-slate-700">
                        {order.totalKg} kg
                      </td>

                      {/* Total */}
                      <td className="py-3 px-3.5 font-black text-[#350505]">
                        ₹{order.totalAmount}
                        {order.balance > 0 && (
                          <span className="block text-[10px] text-red-600 font-normal">
                            Due: ₹{order.balance}
                          </span>
                        )}
                      </td>

                      {/* Payment */}
                      <td className="py-3 px-3.5">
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

                      {/* Delivery Status Dropdown */}
                      <td className="py-3 px-3.5">
                        <select
                          value={order.deliveryStatus}
                          onChange={(e) =>
                            updateOrderStatus(
                              order.id,
                              e.target.value as ManagedOrder['deliveryStatus']
                            )
                          }
                          className={`text-[10px] font-bold px-2 py-1 rounded-lg border focus:outline-none ${
                            order.deliveryStatus === 'Delivered'
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                              : order.deliveryStatus === 'Out for Delivery'
                              ? 'bg-blue-50 text-blue-800 border-blue-300'
                              : 'bg-amber-50 text-amber-800 border-amber-300'
                          }`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-3.5 text-right space-x-1 whitespace-nowrap">
                        {order.phone && (
                          <>
                            <a
                              href={`tel:${order.phone}`}
                              className="p-1 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 inline-block"
                              title="Call customer"
                            >
                              <Phone className="w-3.5 h-3.5" />
                            </a>
                            <button
                              onClick={() =>
                                handleOpenWhatsApp(
                                  order.phone,
                                  order.customerName,
                                  order.id,
                                  order.totalAmount,
                                  order.balance
                                )
                              }
                              className="p-1 rounded-lg text-emerald-600 hover:text-emerald-800 hover:bg-emerald-50 cursor-pointer"
                              title="WhatsApp message"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}

                        <button
                          onClick={() => setInvoiceOrder(order)}
                          title="Print / View Delivery Slip"
                          className="p-1.5 rounded-lg text-slate-600 hover:text-[#4B0808] hover:bg-[#FFF7E8] transition-colors cursor-pointer"
                        >
                          <Printer className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => handleStartEdit(order)}
                          title="Edit Order"
                          className="p-1.5 rounded-lg text-slate-600 hover:text-blue-700 hover:bg-blue-50 transition-colors cursor-pointer"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => setIsDeletingOrderId(order.id)}
                          title="Delete Order"
                          className="p-1.5 rounded-lg text-slate-600 hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {isDeletingOrderId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl p-5 max-w-sm w-full shadow-2xl border border-red-200 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-base text-slate-900">Delete Order {isDeletingOrderId}?</h3>
            <p className="text-xs text-slate-500">
              Are you sure you want to remove this order and its items from the business records?
            </p>
            <div className="flex items-center space-x-2 pt-2">
              <button
                onClick={() => setIsDeletingOrderId(null)}
                className="flex-1 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteOrder(isDeletingOrderId);
                  setIsDeletingOrderId(null);
                }}
                className="flex-1 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-xs cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create New Order Modal (Mobile Responsive) */}
      {isNewOrderModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/65 backdrop-blur-xs animate-fadeIn">
          <div className="bg-[#FFFCF4] border border-[#D9A441] rounded-t-3xl sm:rounded-2xl max-w-2xl w-full shadow-2xl max-h-[92vh] flex flex-col overflow-hidden animate-slideUp">
            
            {/* Modal Header */}
            <div className="p-4 bg-[#350505] text-[#FFF7E8] flex items-center justify-between border-b border-[#D9A441]/40">
              <div className="flex items-center space-x-2">
                <span className="text-xl">🪔</span>
                <div>
                  <h3 className="font-serif font-bold text-base text-[#F2C45E]">Create Customer Order</h3>
                  <p className="text-[11px] text-[#D9A441]">Add order directly to Naivedhyam register</p>
                </div>
              </div>
              <button
                onClick={() => setIsNewOrderModalOpen(false)}
                className="p-1 rounded-full text-[#F2C45E] hover:bg-[#4B0808]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleCreateOrderSubmit} className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-xs text-[#54221A]">
              
              {/* Customer Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Customer Name *</label>
                  <input
                    type="text"
                    required
                    value={newOrderCustomer}
                    onChange={(e) => setNewOrderCustomer(e.target.value)}
                    placeholder="e.g. Radhakrishnan Nadarajan"
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Phone Number</label>
                  <input
                    type="tel"
                    value={newOrderPhone}
                    onChange={(e) => setNewOrderPhone(e.target.value)}
                    placeholder="e.g. 9444992139"
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-mono text-xs"
                  />
                </div>
              </div>

              {/* Delivery Address & Dates */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block font-semibold mb-1 text-[#4B0808]">Delivery Address / Flat</label>
                  <input
                    type="text"
                    value={newOrderAddress}
                    onChange={(e) => setNewOrderAddress(e.target.value)}
                    placeholder="e.g. A-4-F, Koustubham or Chennai"
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Delivery Date</label>
                  <input
                    type="date"
                    value={newOrderDeliveryDate}
                    onChange={(e) => setNewOrderDeliveryDate(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-mono text-xs"
                  />
                </div>
              </div>

              {/* Channel & Payment Status */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Channel</label>
                  <select
                    value={newOrderChannel}
                    onChange={(e) => setNewOrderChannel(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-semibold text-xs"
                  >
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Website">Website</option>
                    <option value="Phone / Walk-in">Phone / Walk-in</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Payment Status</label>
                  <select
                    value={newOrderPaymentStatus}
                    onChange={(e) => setNewOrderPaymentStatus(e.target.value as 'Paid' | 'Pending')}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-semibold text-xs"
                  >
                    <option value="Pending">Pending (Pay on Delivery)</option>
                    <option value="Paid">Paid in Full</option>
                  </select>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block font-semibold mb-1 text-[#4B0808]">Order Date</label>
                  <input
                    type="date"
                    value={newOrderDate}
                    onChange={(e) => setNewOrderDate(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-mono text-xs"
                  />
                </div>
              </div>

              {/* Items Section */}
              <div className="pt-2 border-t border-[#D9A441]/30">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-[#4B0808] uppercase tracking-wider text-[11px]">
                    Sweet & Savoury Items ({orderLines.length})
                  </h4>
                  <button
                    type="button"
                    onClick={handleAddLine}
                    className="text-[11px] font-bold text-[#4B0808] bg-[#FFF7E8] hover:bg-amber-100 border border-[#D9A441]/40 px-2.5 py-1 rounded-lg flex items-center space-x-1"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Add Item</span>
                  </button>
                </div>

                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {orderLines.map((line, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-white border border-slate-200 flex flex-wrap sm:flex-nowrap items-center gap-2"
                    >
                      {/* Product select */}
                      <div className="w-full sm:flex-1">
                        <select
                          value={line.productName}
                          onChange={(e) => handleLineProductChange(idx, e.target.value)}
                          className="w-full p-2 border border-slate-300 rounded-lg text-xs font-semibold"
                        >
                          {products.map((p) => (
                            <option key={p.id} value={p.name}>
                              {p.name} ({p.category})
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Pack Size */}
                      <div className="w-24">
                        <select
                          value={line.packSize}
                          onChange={(e) => handleLinePackSizeChange(idx, parseFloat(e.target.value))}
                          className="w-full p-2 border border-slate-300 rounded-lg text-xs"
                        >
                          <option value={0.25}>250 g</option>
                          <option value={0.5}>500 g</option>
                          <option value={1}>1 kg</option>
                        </select>
                      </div>

                      {/* Count */}
                      <div className="w-16">
                        <input
                          type="number"
                          min="1"
                          value={line.packCount}
                          onChange={(e) => handleLineCountChange(idx, parseInt(e.target.value) || 1)}
                          className="w-full p-2 border border-slate-300 rounded-lg text-xs text-center font-bold"
                        />
                      </div>

                      {/* Line amount */}
                      <div className="w-20 text-right font-black text-[#350505] text-xs">
                        ₹{(line.pricePerPack || 0) * (line.packCount || 1)}
                      </div>

                      {/* Remove line */}
                      <button
                        type="button"
                        onClick={() => handleRemoveLine(idx)}
                        disabled={orderLines.length === 1}
                        className="p-1.5 text-slate-400 hover:text-red-600 disabled:opacity-30"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Subtotal preview */}
                <div className="mt-3 p-3 bg-[#FFF7E8] rounded-xl border border-[#D9A441]/40 flex items-center justify-between font-bold text-xs">
                  <span>Total Weight: {calculatedTotalKg} kg</span>
                  <span className="text-sm font-black text-[#4B0808]">
                    Order Total: ₹{calculatedTotal.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block font-semibold mb-1 text-[#4B0808]">Special Instructions / Notes</label>
                <textarea
                  rows={2}
                  value={newOrderNotes}
                  onChange={(e) => setNewOrderNotes(e.target.value)}
                  placeholder="e.g. Extra crisp mixture, delivery before 11 AM"
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                />
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end space-x-2 pt-2 border-t border-[#D9A441]/30">
                <button
                  type="button"
                  onClick={() => setIsNewOrderModalOpen(false)}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-bold text-[#350505] bg-[#D9A441] hover:bg-[#F2C45E] rounded-xl shadow-md cursor-pointer active:scale-95"
                >
                  Save & Confirm Order
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Edit Order Modal */}
      {isEditingOrder && selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/65 backdrop-blur-xs animate-fadeIn">
          <div className="bg-[#FFFCF4] border border-[#D9A441] rounded-t-3xl sm:rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden animate-slideUp">
            <div className="p-4 bg-[#350505] text-[#FFF7E8] flex items-center justify-between border-b border-[#D9A441]/40">
              <h3 className="font-serif font-bold text-base text-[#F2C45E]">
                Edit Order {selectedOrder.id}
              </h3>
              <button
                onClick={() => setIsEditingOrder(false)}
                className="p-1 rounded-full text-[#F2C45E] hover:bg-[#4B0808]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-4 sm:p-5 space-y-3.5 text-xs text-[#54221A] max-h-[85vh] overflow-y-auto">
              <div>
                <label className="block font-semibold mb-1 text-[#4B0808]">Customer Name</label>
                <input
                  type="text"
                  value={editFormData.customerName || ''}
                  onChange={(e) => setEditFormData({ ...editFormData, customerName: e.target.value })}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Phone</label>
                  <input
                    type="text"
                    value={editFormData.phone || ''}
                    onChange={(e) => setEditFormData({ ...editFormData, phone: e.target.value })}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Delivery Date</label>
                  <input
                    type="date"
                    value={editFormData.deliveryDate || ''}
                    onChange={(e) => setEditFormData({ ...editFormData, deliveryDate: e.target.value })}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-mono text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1 text-[#4B0808]">Delivery Address</label>
                <input
                  type="text"
                  value={editFormData.deliveryAddress || ''}
                  onChange={(e) => setEditFormData({ ...editFormData, deliveryAddress: e.target.value })}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Delivery Status</label>
                  <select
                    value={editFormData.deliveryStatus || 'Pending'}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        deliveryStatus: e.target.value as ManagedOrder['deliveryStatus'],
                      })
                    }
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-semibold text-xs"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Out for Delivery">Out for Delivery</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Payment Status</label>
                  <select
                    value={editFormData.paymentStatus || 'Pending'}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        paymentStatus: e.target.value as ManagedOrder['paymentStatus'],
                      })
                    }
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-semibold text-xs"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Paid">Paid</option>
                    <option value="Partial">Partial</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Total Amount (₹)</label>
                  <input
                    type="number"
                    value={editFormData.totalAmount || 0}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, totalAmount: parseFloat(e.target.value) || 0 })
                    }
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-bold text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Amount Paid (₹)</label>
                  <input
                    type="number"
                    value={editFormData.amountPaid || 0}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, amountPaid: parseFloat(e.target.value) || 0 })
                    }
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-bold text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1 text-[#4B0808]">Notes</label>
                <textarea
                  rows={2}
                  value={editFormData.notes || ''}
                  onChange={(e) => setEditFormData({ ...editFormData, notes: e.target.value })}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-[#D9A441]/30">
                <button
                  type="button"
                  onClick={() => setIsEditingOrder(false)}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-bold text-[#350505] bg-[#D9A441] hover:bg-[#F2C45E] rounded-xl shadow-md cursor-pointer"
                >
                  Update Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Order Detail Modal */}
      {selectedOrder && !isEditingOrder && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/65 backdrop-blur-xs animate-fadeIn">
          <div className="bg-[#FFFCF4] border border-[#D9A441] rounded-t-3xl sm:rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden animate-slideUp max-h-[90vh] flex flex-col">
            
            <div className="p-4 bg-[#350505] text-[#FFF7E8] flex items-center justify-between border-b border-[#D9A441]/40">
              <div className="flex items-center space-x-2">
                <span className="font-mono font-bold text-[#F2C45E] text-base">{selectedOrder.id}</span>
                <span className="text-slate-300 text-xs">•</span>
                <span className="text-xs text-slate-200">{selectedOrder.customerName}</span>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1 rounded-full text-[#F2C45E] hover:bg-[#4B0808]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-4 text-xs text-[#54221A] overflow-y-auto">
              
              {/* Order summary badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                <div className="p-2.5 bg-[#FFF7E8] rounded-xl border border-[#D9A441]/30">
                  <span className="text-[10px] text-slate-500 block uppercase">Total</span>
                  <span className="text-sm font-bold text-[#350505]">₹{selectedOrder.totalAmount}</span>
                </div>
                <div className="p-2.5 bg-emerald-50 rounded-xl border border-emerald-200">
                  <span className="text-[10px] text-emerald-700 block uppercase">Paid</span>
                  <span className="text-sm font-bold text-emerald-800">₹{selectedOrder.amountPaid}</span>
                </div>
                <div className="p-2.5 bg-amber-50 rounded-xl border border-amber-200">
                  <span className="text-[10px] text-amber-700 block uppercase">Delivery</span>
                  <span className="text-xs font-bold text-amber-800">{selectedOrder.deliveryStatus}</span>
                </div>
                <div className="p-2.5 bg-slate-100 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 block uppercase">Weight</span>
                  <span className="text-sm font-bold text-slate-800">{selectedOrder.totalKg} kg</span>
                </div>
              </div>

              {/* Address & Contact */}
              <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-500">Address / Flat:</span>
                  <span className="font-semibold text-slate-800">{selectedOrder.deliveryAddress}</span>
                </div>
                {selectedOrder.phone && (
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">Phone:</span>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono font-semibold text-slate-800">{selectedOrder.phone}</span>
                      <a href={`tel:${selectedOrder.phone}`} className="text-slate-600 hover:text-slate-900">
                        <Phone className="w-3.5 h-3.5" />
                      </a>
                      <button
                        onClick={() =>
                          handleOpenWhatsApp(
                            selectedOrder.phone,
                            selectedOrder.customerName,
                            selectedOrder.id,
                            selectedOrder.totalAmount,
                            selectedOrder.balance
                          )
                        }
                        className="text-emerald-700 hover:text-emerald-900 cursor-pointer"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-slate-500">Delivery Target:</span>
                  <span className="font-mono text-slate-700">{selectedOrder.deliveryDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Channel:</span>
                  <span className="font-semibold text-slate-700">{selectedOrder.channel}</span>
                </div>
              </div>

              {/* Items in this order */}
              <div>
                <h4 className="font-bold text-[#4B0808] uppercase tracking-wider text-[11px] mb-2">
                  Items in this order
                </h4>
                <div className="space-y-1.5">
                  {orderItems
                    .filter((item) => item.orderId === selectedOrder.id)
                    .map((item) => (
                      <div
                        key={item.id}
                        className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-xs"
                      >
                        <div>
                          <span className="font-bold text-[#350505]">{item.productName}</span>
                          <span className="text-slate-500 ml-2">
                            ({item.packSize >= 1 ? `${item.packSize} kg` : `${item.packSize * 1000} g`} × {item.packCount})
                          </span>
                        </div>
                        <div className="text-right font-black text-[#350505]">
                          ₹{item.amount}
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {selectedOrder.notes && (
                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">
                  <strong>Notes:</strong> {selectedOrder.notes}
                </div>
              )}

              {/* Actions Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-[#D9A441]/30">
                <button
                  onClick={() => setInvoiceOrder(selectedOrder)}
                  className="px-3.5 py-2 text-xs font-semibold text-[#4B0808] bg-[#FFF7E8] hover:bg-amber-100 rounded-xl border border-[#D9A441]/40 flex items-center space-x-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Slip</span>
                </button>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleStartEdit(selectedOrder)}
                    className="px-4 py-2 text-xs font-bold text-white bg-[#4B0808] hover:bg-[#350505] rounded-xl cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Printable Delivery / Invoice Slip Modal with Official Naivedhyam Logo & Heritage Layout */}
      {invoiceOrder && (
        <PrintOrderSlipModal
          order={invoiceOrder}
          items={orderItems.filter((item) => item.orderId === invoiceOrder.id)}
          onClose={() => setInvoiceOrder(null)}
        />
      )}

      {/* 1-Click Batch Print All Out for Delivery Bills Modal */}
      {isBatchPrintOpen && (
        <BatchPrintDeliveryBillsModal
          orders={outForDeliveryOrders}
          allOrderItems={orderItems}
          onClose={() => setIsBatchPrintOpen(false)}
        />
      )}

    </div>
  );
};
