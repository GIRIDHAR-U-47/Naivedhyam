import React, { useState } from 'react';
import {
  Package,
  Scale,
  Printer,
  Sparkles,
  ChefHat,
  CheckCircle2,
  XCircle,
  Clock,
  Flame,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';
import { useBusiness } from '../context/BusinessContext';

export const ProductionPlanView: React.FC = () => {
  const {
    productionPlan,
    totalKgSold,
    totalRevenue,
    productAvailability,
    updateProductAvailability,
    kitchenProductionSummary,
  } = useBusiness();

  const [selectedDate] = useState('2026-11-05');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'sweet' | 'savoury'>('all');
  const [editingNotes, setEditingNotes] = useState<string | null>(null);
  const [tempNote, setTempNote] = useState('');

  // Sum of packs across all products
  const total250gPacks = productionPlan.reduce((sum, p) => sum + p.packs250g, 0);
  const total500gPacks = productionPlan.reduce((sum, p) => sum + p.packs500g, 0);
  const total1kgPacks = productionPlan.reduce((sum, p) => sum + p.packs1kg, 0);
  const totalPacksCount = total250gPacks + total500gPacks + total1kgPacks;

  const handlePrint = () => {
    window.print();
  };

  // Standard ordered product list for Section 1
  const standardProductNames = [
    '7 Cup Cake',
    'Kaju Katli',
    'Mixture',
    'Mullu Murukku',
    'Rava Laddu',
    'Payatham Laddu',
    'Omapodi',
    'Thenkuzhal Murukku',
  ];

  const readyCount = standardProductNames.filter(
    (name) => productAvailability[name]?.isReady
  ).length;
  const unreadyCount = standardProductNames.length - readyCount;

  const formatTime = (isoString?: string) => {
    if (!isoString) return 'Just now';
    try {
      const d = new Date(isoString);
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
      return 'Today';
    }
  };

  const handleToggleProduct = (productName: string) => {
    const current = productAvailability[productName];
    const newStatus = !current?.isReady;
    updateProductAvailability(
      productName,
      newStatus,
      newStatus ? (current?.availableQtyKg && current.availableQtyKg > 0 ? current.availableQtyKg : 3.0) : 0,
      newStatus ? 'Marked Ready in Kitchen' : 'Cooking in progress'
    );
  };

  const handleQtyChange = (productName: string, delta: number) => {
    const current = productAvailability[productName];
    const currentQty = current?.availableQtyKg || 0;
    const newQty = Math.max(0, Math.round((currentQty + delta) * 10) / 10);
    updateProductAvailability(
      productName,
      newQty > 0,
      newQty,
      current?.notes
    );
  };

  const handleSaveNote = (productName: string) => {
    const current = productAvailability[productName];
    updateProductAvailability(
      productName,
      Boolean(current?.isReady),
      current?.availableQtyKg,
      tempNote
    );
    setEditingNotes(null);
  };

  // Filter items for packing plan table
  const filteredPlan = productionPlan.filter((plan) => {
    if (categoryFilter === 'all') return true;
    const nameLower = plan.productName.toLowerCase();
    const isSavoury =
      nameLower.includes('mixture') ||
      nameLower.includes('murukku') ||
      nameLower.includes('pakoda') ||
      nameLower.includes('karam') ||
      nameLower.includes('thenkuzhal') ||
      nameLower.includes('omapodi');
    return categoryFilter === 'savoury' ? isSavoury : !isSavoury;
  });

  return (
    <div className="space-y-5 sm:space-y-6">
      
      {/* Print-Only Kitchen Header with Logo */}
      <div className="hidden print:flex items-center justify-between pb-4 mb-4 border-b-2 border-[#350505]">
        <div className="flex items-center space-x-3">
          <img
            src="/assets/logo.png"
            alt="Naivedhyam Logo"
            className="w-14 h-14 object-contain rounded-full border border-[#D9A441]"
            onError={(e) => { (e.target as HTMLImageElement).src = '/assets/logo1.png'; }}
          />
          <div>
            <h1 className="font-serif font-black text-xl text-[#350505] tracking-wide">
              NAIVEDHYAM KITCHEN PRODUCTION SHEET
            </h1>
            <p className="text-xs text-slate-600">
              Handcrafted Sweets & Savouries • Batch Delivery: <strong>{selectedDate}</strong>
            </p>
          </div>
        </div>
        <div className="text-right text-xs">
          <div className="font-bold text-[#350505]">Total Required: {totalKgSold.toFixed(2)} kg</div>
          <div className="text-slate-500">Generated: {new Date().toLocaleDateString('en-IN')}</div>
        </div>
      </div>

      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-serif font-bold text-[#350505] flex items-center space-x-2">
            <span>Kitchen & Packing Plan</span>
            <span className="text-xs bg-[#FFF7E8] text-[#4B0808] border border-[#D9A441]/40 px-2 py-0.5 rounded-full font-sans font-semibold">
              Batch: {selectedDate}
            </span>
          </h2>
          <p className="text-xs text-[#54221A]/70">
            Real-time kitchen availability, readiness calculations & cooking requirements
          </p>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <button
            onClick={handlePrint}
            className="w-full sm:w-auto px-4 py-2 text-xs font-bold text-[#4B0808] bg-[#FFF7E8] hover:bg-amber-100 border border-[#D9A441]/40 rounded-xl transition-all shadow-xs flex items-center justify-center space-x-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4 text-[#D9A441]" />
            <span>Print Kitchen Sheet</span>
          </button>
        </div>
      </div>

      {/* Production Summary Cards (2x2 on mobile, 4x1 on desktop) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        <div className="bg-white border border-[#D9A441]/30 rounded-2xl p-3.5 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1 font-semibold uppercase">
            <span>Total Weight</span>
            <Scale className="w-4 h-4 text-[#D9A441]" />
          </div>
          <div className="text-xl sm:text-2xl font-serif font-black text-[#350505]">
            {totalKgSold} <span className="text-xs font-normal text-slate-500">kg</span>
          </div>
          <div className="text-[11px] text-slate-400 mt-1">To cook & pack</div>
        </div>

        <div className="bg-white border border-amber-200/80 rounded-2xl p-3.5 shadow-xs">
          <div className="flex items-center justify-between text-xs text-amber-800 mb-1 font-semibold uppercase">
            <span>250g Boxes</span>
            <Package className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-xl sm:text-2xl font-serif font-black text-amber-900">
            {total250gPacks} <span className="text-xs font-normal text-slate-500">boxes</span>
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Small gift packs</div>
        </div>

        <div className="bg-white border border-emerald-200/80 rounded-2xl p-3.5 shadow-xs">
          <div className="flex items-center justify-between text-xs text-emerald-800 mb-1 font-semibold uppercase">
            <span>500g Boxes</span>
            <Package className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-xl sm:text-2xl font-serif font-black text-emerald-900">
            {total500gPacks} <span className="text-xs font-normal text-slate-500">boxes</span>
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Standard family packs</div>
        </div>

        <div className="bg-white border border-blue-200/80 rounded-2xl p-3.5 shadow-xs">
          <div className="flex items-center justify-between text-xs text-blue-800 mb-1 font-semibold uppercase">
            <span>1kg Tins/Boxes</span>
            <Package className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-xl sm:text-2xl font-serif font-black text-blue-900">
            {total1kgPacks} <span className="text-xs font-normal text-slate-500">boxes</span>
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Large celebratory tins</div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* SECTION 1: TODAY'S PRODUCT AVAILABILITY MANAGEMENT              */}
      {/* ============================================================== */}
      <section className="bg-white border-2 border-[#D9A441]/50 rounded-2xl p-4 sm:p-5 shadow-sm space-y-4">
        
        {/* Section Title & Status Pills */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-[#D9A441]/25">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#350505] text-[#F2C45E] flex items-center justify-center font-serif text-base shadow-xs shrink-0">
              🪔
            </div>
            <div>
              <h3 className="font-serif font-bold text-base text-[#350505] flex items-center space-x-2">
                <span>Today's Product Availability</span>
                <span className="text-[10px] font-sans font-bold bg-[#FFF7E8] text-[#4B0808] border border-[#D9A441]/40 px-2 py-0.5 rounded-md uppercase">
                  Batch: {selectedDate}
                </span>
              </h3>
              <p className="text-xs text-slate-500">
                Update freshly prepared items to automatically calculate customer order readiness
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-xs">
            <span className="px-3 py-1 rounded-full font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center space-x-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>{readyCount} Ready</span>
            </span>
            <span className="px-3 py-1 rounded-full font-bold bg-amber-100 text-amber-900 border border-amber-300 flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5 text-amber-700" />
              <span>{unreadyCount} In Kitchen</span>
            </span>
          </div>
        </div>

        {/* 8 Product Availability Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {standardProductNames.map((productName) => {
            const avail = productAvailability[productName] || {
              productName,
              isReady: false,
              availableQtyKg: 0,
              lastUpdated: new Date().toISOString(),
              notes: 'Pending cooking'
            };
            const isReady = Boolean(avail.isReady);
            const isEditing = editingNotes === productName;

            return (
              <div
                key={productName}
                className={`rounded-2xl border p-3.5 transition-all flex flex-col justify-between space-y-2.5 shadow-xs ${
                  isReady
                    ? 'bg-gradient-to-b from-emerald-50/90 to-white border-emerald-300 ring-1 ring-emerald-200'
                    : 'bg-gradient-to-b from-amber-50/70 to-white border-amber-300'
                }`}
              >
                {/* Header: Name and Status Badge */}
                <div className="flex items-start justify-between gap-1.5">
                  <div className="flex-1">
                    <h4 className="font-bold text-xs sm:text-sm text-[#350505] leading-tight">
                      {productName}
                    </h4>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      Updated: {formatTime(avail.lastUpdated)}
                    </span>
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider shrink-0 flex items-center space-x-1 ${
                      isReady
                        ? 'bg-emerald-600 text-white'
                        : 'bg-amber-600 text-white'
                    }`}
                  >
                    {isReady ? (
                      <>
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Ready</span>
                      </>
                    ) : (
                      <>
                        <Clock className="w-3 h-3" />
                        <span>Not Ready</span>
                      </>
                    )}
                  </span>
                </div>

                {/* Available Quantity Counter */}
                <div className="bg-white/80 rounded-xl p-2 border border-slate-200/80 flex items-center justify-between text-xs">
                  <span className="text-slate-500 text-[11px] font-medium">Batch Prepared:</span>
                  <div className="flex items-center space-x-1.5">
                    <button
                      type="button"
                      onClick={() => handleQtyChange(productName, -0.5)}
                      className="w-5 h-5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center justify-center text-xs"
                      title="Decrease 0.5 kg"
                    >
                      -
                    </button>
                    <span className="font-mono font-bold text-slate-800 text-xs px-1">
                      {avail.availableQtyKg || (isReady ? 3.0 : 0)} kg
                    </span>
                    <button
                      type="button"
                      onClick={() => handleQtyChange(productName, 0.5)}
                      className="w-5 h-5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center justify-center text-xs"
                      title="Increase 0.5 kg"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Notes & Kitchen remarks */}
                <div className="text-[11px] text-slate-600">
                  {isEditing ? (
                    <div className="flex items-center space-x-1">
                      <input
                        type="text"
                        value={tempNote}
                        onChange={(e) => setTempNote(e.target.value)}
                        placeholder="Add kitchen note..."
                        className="w-full px-2 py-1 text-[11px] border rounded bg-white"
                        autoFocus
                      />
                      <button
                        onClick={() => handleSaveNote(productName)}
                        className="px-2 py-1 bg-emerald-700 text-white rounded text-[10px] font-bold"
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <div
                      onClick={() => {
                        setEditingNotes(productName);
                        setTempNote(avail.notes || '');
                      }}
                      className="cursor-pointer hover:text-[#4B0808] italic truncate"
                      title="Click to edit kitchen note"
                    >
                      {avail.notes || '+ Add kitchen note'}
                    </div>
                  )}
                </div>

                {/* Action Toggle Button */}
                <button
                  type="button"
                  onClick={() => handleToggleProduct(productName)}
                  className={`w-full py-2 px-3 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center justify-center space-x-1.5 cursor-pointer active:scale-98 ${
                    isReady
                      ? 'bg-emerald-100 hover:bg-emerald-200 text-emerald-900 border border-emerald-300'
                      : 'bg-[#D9A441] hover:bg-[#F2C45E] text-[#350505] border border-[#D9A441]'
                  }`}
                >
                  {isReady ? (
                    <>
                      <RotateCcw className="w-3.5 h-3.5 text-emerald-800" />
                      <span>Change to Not Ready</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#350505]" />
                      <span>Mark as Ready</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION 5: AUTOMATIC KITCHEN PRODUCTION SUMMARY                */}
      {/* ============================================================== */}
      <section className="bg-white border border-[#D9A441]/40 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-100">
          <div>
            <h3 className="font-serif font-bold text-sm sm:text-base text-[#350505] flex items-center space-x-2">
              <Flame className="w-4 h-4 text-[#D9A441]" />
              <span>Kitchen Production & Cooking Deficit Summary</span>
            </h3>
            <p className="text-xs text-slate-500">
              Aggregated from live customer orders • Shows required vs prepared vs remaining deficit
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-[#4B0808] bg-[#FFF7E8] px-2.5 py-1 rounded-lg border border-[#D9A441]/30">
            Total Cooking: {totalKgSold} kg
          </span>
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#FFFDF9] text-[#4B0808] uppercase text-[10px] font-bold tracking-wider border-b border-[#D9A441]/20">
              <tr>
                <th className="py-2.5 px-3">Product Name</th>
                <th className="py-2.5 px-3 text-center">Required (kg)</th>
                <th className="py-2.5 px-3 text-center">Pack Demand</th>
                <th className="py-2.5 px-3 text-center">Prepared</th>
                <th className="py-2.5 px-3 text-center">Remaining to Cook</th>
                <th className="py-2.5 px-3 text-center">Waiting Orders</th>
                <th className="py-2.5 px-3 text-center">Production Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-sans">
              {kitchenProductionSummary.map((item) => {
                const isReady = item.isReady;
                return (
                  <tr key={item.productName} className="hover:bg-slate-50/70">
                    <td className="py-2.5 px-3 font-bold text-[#350505]">
                      {item.productName}
                    </td>
                    <td className="py-2.5 px-3 text-center font-mono font-bold text-[#4B0808]">
                      {item.totalRequiredKg} kg
                    </td>
                    <td className="py-2.5 px-3 text-center text-slate-600 font-mono">
                      {item.totalPacks} packs ({item.packs250g} × 250g, {item.packs500g} × 500g, {item.packs1kg} × 1kg)
                    </td>
                    <td className="py-2.5 px-3 text-center font-mono font-semibold text-emerald-700">
                      {item.preparedKg} kg
                    </td>
                    <td className="py-2.5 px-3 text-center font-mono font-black">
                      {item.remainingKg > 0 ? (
                        <span className="text-red-600 bg-red-50 px-2 py-0.5 rounded border border-red-200">
                          {item.remainingKg} kg needed
                        </span>
                      ) : (
                        <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                          0 kg (Complete)
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 text-center font-bold text-slate-700">
                      {item.ordersWaitingCount} orders
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      {isReady ? (
                        <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          <span>Ready for Dispatch</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900">
                          <Clock className="w-3 h-3 text-amber-700" />
                          <span>In Production</span>
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards View */}
        <div className="md:hidden space-y-2">
          {kitchenProductionSummary.map((item) => (
            <div
              key={item.productName}
              className="p-3 rounded-xl border border-slate-200 bg-white space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-[#350505]">{item.productName}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  item.isReady ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'
                }`}>
                  {item.isReady ? 'Ready' : 'In Cooking'}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 text-center text-[11px] font-mono">
                <div className="bg-slate-50 p-1.5 rounded-lg">
                  <span className="text-[9px] text-slate-400 block font-sans">Required</span>
                  <strong className="text-slate-800">{item.totalRequiredKg} kg</strong>
                </div>
                <div className="bg-emerald-50 p-1.5 rounded-lg">
                  <span className="text-[9px] text-emerald-700 block font-sans">Prepared</span>
                  <strong className="text-emerald-800">{item.preparedKg} kg</strong>
                </div>
                <div className={`p-1.5 rounded-lg ${item.remainingKg > 0 ? 'bg-red-50 text-red-700' : 'bg-slate-50 text-slate-600'}`}>
                  <span className="text-[9px] block font-sans">Remaining</span>
                  <strong className="font-bold">{item.remainingKg} kg</strong>
                </div>
              </div>
              <div className="text-[10px] text-slate-500 flex justify-between">
                <span>Demand: {item.totalPacks} packs</span>
                <span>{item.ordersWaitingCount} orders waiting</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Filter Chips for Batch Packing List */}
      <div className="flex items-center justify-between gap-2 pt-2">
        <h3 className="font-serif font-bold text-sm text-[#350505]">
          Packing Slips & Box Counts Breakdown
        </h3>
        <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
          <button
            onClick={() => setCategoryFilter('all')}
            className={`px-3 py-1 rounded-full font-semibold transition-colors ${
              categoryFilter === 'all'
                ? 'bg-[#350505] text-[#F2C45E]'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Items
          </button>
          <button
            onClick={() => setCategoryFilter('sweet')}
            className={`px-3 py-1 rounded-full font-semibold transition-colors ${
              categoryFilter === 'sweet'
                ? 'bg-[#350505] text-[#F2C45E]'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Sweets
          </button>
          <button
            onClick={() => setCategoryFilter('savoury')}
            className={`px-3 py-1 rounded-full font-semibold transition-colors ${
              categoryFilter === 'savoury'
                ? 'bg-[#350505] text-[#F2C45E]'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Savouries
          </button>
        </div>
      </div>

      {/* Packing Plan Table */}
      <div className="bg-white border border-[#D9A441]/30 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#FFFDF9] text-[#4B0808] uppercase text-[10px] font-bold tracking-wider border-b border-[#D9A441]/20">
              <tr>
                <th className="py-3 px-4">Product Name</th>
                <th className="py-3 px-4 text-center">250g Packs</th>
                <th className="py-3 px-4 text-center">500g Packs</th>
                <th className="py-3 px-4 text-center">1kg Packs</th>
                <th className="py-3 px-4 text-right">Total Production (kg)</th>
                <th className="py-3 px-4 text-right">Order Revenue</th>
                <th className="py-3 px-4 text-center">Kitchen Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-sans">
              {filteredPlan.map((plan) => {
                const avail = productAvailability[plan.productName];
                const isReady = Boolean(avail?.isReady);
                return (
                  <tr key={plan.productName} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4 font-bold text-[#350505]">
                      {plan.productName}
                    </td>
                    <td className="py-3 px-4 text-center font-mono font-semibold text-slate-700">
                      {plan.packs250g > 0 ? `${plan.packs250g} packs` : '—'}
                    </td>
                    <td className="py-3 px-4 text-center font-mono font-semibold text-slate-700">
                      {plan.packs500g > 0 ? `${plan.packs500g} packs` : '—'}
                    </td>
                    <td className="py-3 px-4 text-center font-mono font-semibold text-slate-700">
                      {plan.packs1kg > 0 ? `${plan.packs1kg} packs` : '—'}
                    </td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-[#4B0808]">
                      {plan.totalKg} kg
                    </td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-[#350505]">
                      ₹{plan.revenue.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        isReady ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'
                      }`}>
                        {isReady ? '✓ Ready' : '⏳ Cooking'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="bg-[#FFF7E8] font-bold border-t-2 border-[#D9A441]">
              <tr>
                <td className="py-3 px-4 font-black uppercase text-[#350505]">TOTAL BATCH</td>
                <td className="py-3 px-4 text-center font-mono font-black text-amber-900 text-sm">
                  {total250gPacks}
                </td>
                <td className="py-3 px-4 text-center font-mono font-black text-emerald-900 text-sm">
                  {total500gPacks}
                </td>
                <td className="py-3 px-4 text-center font-mono font-black text-blue-900 text-sm">
                  {total1kgPacks}
                </td>
                <td className="py-3 px-4 text-right font-mono font-black text-[#350505] text-sm">
                  {totalKgSold} kg
                </td>
                <td className="py-3 px-4 text-right font-mono font-black text-[#350505] text-sm">
                  ₹{totalRevenue.toLocaleString('en-IN')}
                </td>
                <td className="py-3 px-4 text-center text-emerald-800 text-xs font-semibold">
                  Batch: {selectedDate}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Quality & Batch Instructions Callout */}
      <div className="bg-[#FFF7E8] border border-[#D9A441]/40 rounded-2xl p-4 text-xs text-[#54221A] flex items-start space-x-3">
        <Sparkles className="w-5 h-5 text-[#D9A441] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="font-bold text-[#4B0808]">Kitchen Standard Operating Procedure (SOP)</h4>
          <p className="leading-relaxed text-slate-700">
            • Cow ghee sweets (7 Cup Cake & Kaju Katli) are prepped first to set before precision slicing.
            <br />
            • Savouries (Mixture, Mullu Murukku, Thenkuzhal) must be packed within 45 minutes of draining to maintain authentic crunch.
            <br />
            • Do not mark an order for dispatch until all items are verified with the Naivedhyam seal.
          </p>
        </div>
      </div>

    </div>
  );
};
