import React, { useState } from 'react';
import {
  LayoutDashboard,
  ClipboardList,
  ChefHat,
  Candy,
  MoreHorizontal,
  RotateCcw,
  Download,
  Check,
  Boxes,
  Receipt,
  Users,
  X,
  LogOut,
  User
} from 'lucide-react';
import { useBusiness } from '../context/BusinessContext';
import { useAuth } from '../context/AuthContext';
import { DashboardView } from './DashboardView';
import { OrdersView } from './OrdersView';
import { CustomersView } from './CustomersView';
import { ProductsView } from './ProductsView';
import { ProductionPlanView } from './ProductionPlanView';
import { RawMaterialsView } from './RawMaterialsView';
import { ExpensesView } from './ExpensesView';

export type ManagerTab =
  | 'dashboard'
  | 'orders'
  | 'production'
  | 'products'
  | 'customers'
  | 'raw_materials'
  | 'expenses';

export const BusinessManager: React.FC = () => {
  const {
    totalOrders,
    totalRevenue,
    totalOutstanding,
    pendingDeliveries,
    resetToExcelData,
    exportDataToJson,
  } = useBusiness();

  const { managerId, managerName, logout } = useAuth();

  const [activeTab, setActiveTab] = useState<ManagerTab>('dashboard');
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isNewOrderModalOpen, setIsNewOrderModalOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [resetSuccessMessage, setResetSuccessMessage] = useState(false);

  const handleResetConfirm = () => {
    resetToExcelData();
    setIsResetConfirmOpen(false);
    setIsMoreMenuOpen(false);
    setResetSuccessMessage(true);
    setTimeout(() => setResetSuccessMessage(false), 3000);
  };

  const handleDownloadJson = () => {
    const jsonStr = exportDataToJson();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Naivedhyam_Business_Data_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setIsExportModalOpen(false);
    setIsMoreMenuOpen(false);
  };

  // Primary desktop & mobile navigation items
  const primaryTabs: { id: ManagerTab; label: string; shortLabel: string; icon: React.FC<{ className?: string }>; badge?: number }[] = [
    { id: 'dashboard', label: 'Dashboard', shortLabel: 'Home', icon: LayoutDashboard },
    { id: 'orders', label: 'Orders Register', shortLabel: 'Orders', icon: ClipboardList, badge: pendingDeliveries },
    { id: 'production', label: 'Kitchen & Packing', shortLabel: 'Kitchen', icon: ChefHat },
    { id: 'products', label: 'Products & Pricing', shortLabel: 'Sweets', icon: Candy },
  ];

  const secondaryTabs: { id: ManagerTab; label: string; icon: React.FC<{ className?: string }>; desc: string }[] = [
    { id: 'customers', label: 'Customer Directory', icon: Users, desc: 'Apartment flats, phonebook & spend' },
    { id: 'raw_materials', label: 'Raw Materials', icon: Boxes, desc: 'Ghee, sugar, besan & cashew stock' },
    { id: 'expenses', label: 'Expenses & Overhead', icon: Receipt, desc: 'Packaging, labor, fuel & logistics' },
  ];

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#54221A] flex flex-col font-sans pb-20 md:pb-6">
      
      {/* Toast Feedback */}
      {resetSuccessMessage && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-emerald-800 text-white px-4 py-2.5 rounded-full shadow-lg text-xs font-semibold flex items-center space-x-2 animate-fadeIn">
          <Check className="w-4 h-4 text-emerald-300" />
          <span>Restored original dataset from Naivedhyam_Business_Manager.xlsx!</span>
        </div>
      )}

      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#350505] text-[#F2C45E] border-b border-[#D9A441]/40 shadow-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between">
          
          {/* Brand info with Official Logo */}
          <div className="flex items-center space-x-2.5">
            <div className="relative shrink-0">
              <img
                src="/assets/logo.png"
                alt="Naivedhyam Logo"
                className="w-9 h-9 sm:w-10 sm:h-10 object-contain rounded-full border border-[#D9A441] shadow-xs bg-[#FFFDF9]/10 p-0.5"
                onError={(e) => { (e.target as HTMLImageElement).src = '/assets/logo1.png'; }}
              />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="font-serif font-black text-base sm:text-lg text-[#FFFDF9] tracking-wide leading-none">
                  Naivedhyam
                </h1>
                <span className="text-[10px] sm:text-xs font-sans font-bold uppercase tracking-wider bg-[#D9A441] text-[#350505] px-2 py-0.5 rounded-md">
                  Manager
                </span>
              </div>
              <p className="text-[10px] text-[#F2C45E]/80 mt-0.5 leading-none">
                Sweets & Savouries • Thiruvidaimaruthur
              </p>
            </div>
          </div>

          {/* Header Quick Metrics & Utility Buttons */}
          <div className="flex items-center space-x-1.5 sm:space-x-3">
            {/* Quick Live Sales Pill */}
            <div className="hidden sm:flex items-center space-x-2 bg-[#240202] px-3 py-1.5 rounded-xl border border-[#D9A441]/30 text-xs font-mono">
              <span className="text-slate-300">
                Orders: <strong className="text-[#F2C45E]">{totalOrders}</strong>
              </span>
              <span className="text-[#D9A441]">|</span>
              <span className="text-slate-300">
                Rev: <strong className="text-emerald-400">₹{totalRevenue.toLocaleString('en-IN')}</strong>
              </span>
              {totalOutstanding > 0 && (
                <>
                  <span className="text-[#D9A441]">|</span>
                  <span className="text-red-300">
                    Due: <strong>₹{totalOutstanding.toLocaleString('en-IN')}</strong>
                  </span>
                </>
              )}
            </div>

            {/* Desktop Reset Button */}
            <button
              onClick={() => setIsResetConfirmOpen(true)}
              title="Reset data to initial Excel spreadsheet"
              className="hidden lg:flex items-center space-x-1 px-2.5 py-1.5 text-xs font-semibold text-[#F2C45E] hover:bg-[#4B0808] border border-[#D9A441]/30 rounded-xl transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>

            {/* Desktop Export Button */}
            <button
              onClick={() => setIsExportModalOpen(true)}
              title="Export database as JSON"
              className="hidden lg:flex items-center space-x-1 px-2.5 py-1.5 text-xs font-semibold text-[#F2C45E] hover:bg-[#4B0808] border border-[#D9A441]/30 rounded-xl transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>

            {/* Mobile / Compact More Trigger (Backup/Tools) */}
            <button
              onClick={() => setIsMoreMenuOpen(true)}
              className="p-2 text-xs font-semibold text-[#F2C45E] hover:bg-[#4B0808] border border-[#D9A441]/30 rounded-xl transition-colors flex items-center space-x-1 cursor-pointer"
              title="More menu and settings"
            >
              <MoreHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline text-xs">More</span>
            </button>

            {/* Manager Profile & Logout */}
            <div className="flex items-center space-x-1.5 pl-1.5 border-l border-[#D9A441]/30">
              <div className="hidden sm:flex flex-col text-right leading-none">
                <span className="text-[11px] font-bold text-[#F2C45E] truncate max-w-[90px]">
                  {managerId || 'Manager'}
                </span>
                <span className="text-[9px] text-[#FFFDF9]/60">
                  {managerName || 'Operations'}
                </span>
              </div>
              <button
                onClick={logout}
                title="Sign out of Manager portal"
                className="p-1.5 sm:px-2.5 sm:py-1.5 text-xs font-semibold text-rose-200 hover:text-white bg-rose-900/40 hover:bg-rose-900/80 border border-rose-500/40 rounded-xl transition-all flex items-center space-x-1 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5 text-rose-300" />
                <span className="hidden sm:inline text-xs">Logout</span>
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Tab Navigation Ribbon */}
        <div className="hidden md:block bg-[#2B0303] border-t border-[#D9A441]/20 px-4">
          <div className="max-w-7xl mx-auto flex space-x-1 overflow-x-auto py-1.5 no-scrollbar text-xs font-medium">
            {primaryTabs.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center space-x-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-[#D9A441] text-[#350505] font-bold shadow-xs'
                      : 'text-[#FFFDF9]/85 hover:text-[#F2C45E] hover:bg-[#350505]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#350505]' : 'text-[#D9A441]'}`} />
                  <span>{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                      isActive ? 'bg-[#350505] text-[#D9A441]' : 'bg-[#D9A441] text-[#350505]'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}

            <div className="h-5 w-px bg-[#D9A441]/30 self-center mx-1" />

            {secondaryTabs.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center space-x-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-[#D9A441] text-[#350505] font-bold shadow-xs'
                      : 'text-[#FFFDF9]/85 hover:text-[#F2C45E] hover:bg-[#350505]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#350505]' : 'text-[#D9A441]'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3.5 sm:p-6">
        {activeTab === 'dashboard' && (
          <DashboardView
            onNavigateToTab={(tab) => setActiveTab(tab as ManagerTab)}
            onOpenNewOrder={() => {
              setActiveTab('orders');
              setIsNewOrderModalOpen(true);
            }}
          />
        )}

        {activeTab === 'orders' && (
          <OrdersView
            isNewOrderModalOpen={isNewOrderModalOpen}
            setIsNewOrderModalOpen={setIsNewOrderModalOpen}
          />
        )}

        {activeTab === 'production' && <ProductionPlanView />}

        {activeTab === 'products' && <ProductsView />}

        {activeTab === 'customers' && <CustomersView />}

        {activeTab === 'raw_materials' && <RawMaterialsView />}

        {activeTab === 'expenses' && <ExpensesView />}
      </main>

      {/* Mobile Bottom Navigation Bar (Thumb-friendly app experience) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#350505] border-t border-[#D9A441]/40 shadow-lg px-2 py-1.5">
        <div className="flex items-center justify-around">
          {primaryTabs.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center flex-1 py-1 rounded-xl transition-all relative ${
                  isActive ? 'text-[#F2C45E] font-bold' : 'text-slate-300 hover:text-white'
                }`}
              >
                <div className={`p-1 rounded-lg ${isActive ? 'bg-[#4B0808] border border-[#D9A441]/40' : ''}`}>
                  <Icon className={`w-5 h-5 ${isActive ? 'text-[#F2C45E]' : 'text-slate-300'}`} />
                </div>
                <span className="text-[10px] mt-0.5 leading-tight">{item.shortLabel}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute top-0 right-2 w-4 h-4 bg-[#D9A441] text-[#350505] rounded-full text-[9px] font-black flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          {/* More trigger */}
          <button
            onClick={() => setIsMoreMenuOpen(true)}
            className={`flex flex-col items-center justify-center flex-1 py-1 rounded-xl transition-all ${
              ['customers', 'raw_materials', 'expenses'].includes(activeTab)
                ? 'text-[#F2C45E] font-bold'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <div className={`p-1 rounded-lg ${
              ['customers', 'raw_materials', 'expenses'].includes(activeTab)
                ? 'bg-[#4B0808] border border-[#D9A441]/40'
                : ''
            }`}>
              <MoreHorizontal className="w-5 h-5" />
            </div>
            <span className="text-[10px] mt-0.5 leading-tight">More</span>
          </button>
        </div>
      </nav>

      {/* More / Settings Bottom Sheet Modal */}
      {isMoreMenuOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-t-3xl sm:rounded-2xl w-full max-w-md shadow-2xl border border-[#D9A441]/30 p-5 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <span className="text-xl">🪔</span>
                <div>
                  <h3 className="font-serif font-bold text-base text-[#350505]">
                    Naivedhyam Operations
                  </h3>
                  <p className="text-[11px] text-slate-500">Business tools & data management</p>
                </div>
              </div>
              <button
                onClick={() => setIsMoreMenuOpen(false)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Secondary Views Navigation */}
            <div className="space-y-2">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Secondary Sections</p>
              {secondaryTabs.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsMoreMenuOpen(false);
                    }}
                    className={`w-full p-3 rounded-xl border flex items-center space-x-3 text-left transition-all ${
                      isActive
                        ? 'bg-[#FFF7E8] border-[#D9A441] text-[#350505]'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-lg bg-amber-100 text-[#4B0808] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-xs text-[#350505]">{item.label}</h4>
                      <p className="text-[11px] text-slate-500 truncate">{item.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Data & Backup Tools */}
            <div className="pt-2 border-t border-slate-100 space-y-2">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Data Management</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    setIsMoreMenuOpen(false);
                    setIsExportModalOpen(true);
                  }}
                  className="p-2.5 rounded-xl border border-blue-200 bg-blue-50/60 hover:bg-blue-100 text-blue-900 text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <Download className="w-4 h-4 text-blue-700" />
                  <span>Export JSON</span>
                </button>
                <button
                  onClick={() => {
                    setIsMoreMenuOpen(false);
                    setIsResetConfirmOpen(true);
                  }}
                  className="p-2.5 rounded-xl border border-amber-200 bg-amber-50/60 hover:bg-amber-100 text-amber-900 text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <RotateCcw className="w-4 h-4 text-amber-700" />
                  <span>Reset to Excel</span>
                </button>
              </div>
            </div>

            {/* Logout Button */}
            <div className="pt-2 border-t border-slate-100">
              <button
                onClick={() => {
                  setIsMoreMenuOpen(false);
                  logout();
                }}
                className="w-full p-2.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-800 text-xs font-bold flex items-center justify-center space-x-2 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4 text-rose-600" />
                <span>Sign Out ({managerId || 'Manager'})</span>
              </button>
            </div>

            <p className="text-center text-[10px] text-slate-400 pt-1">
              Naivedhyam Business Manager v2.0 • Thiruvidaimaruthur
            </p>
          </div>
        </div>
      )}

      {/* Reset Confirmation Modal */}
      {isResetConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl p-5 max-w-sm w-full shadow-2xl border border-amber-300 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
              <RotateCcw className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-base text-slate-900">
              Restore Excel Defaults?
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              This will reset your database back to the exact initial 14 orders, 14 customers, 9 products, and raw materials from <strong>Naivedhyam_Business_Manager.xlsx</strong>.
            </p>
            <div className="flex items-center space-x-2 pt-2">
              <button
                onClick={() => setIsResetConfirmOpen(false)}
                className="flex-1 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={handleResetConfirm}
                className="flex-1 py-2 text-xs font-bold text-white bg-amber-700 hover:bg-amber-800 rounded-xl shadow-xs"
              >
                Yes, Restore Data
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Export JSON Modal */}
      {isExportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl p-5 max-w-sm w-full shadow-2xl border border-slate-200 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center mx-auto">
              <Download className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-base text-slate-900">
              Export Business Dataset
            </h3>
            <p className="text-xs text-slate-500">
              Download the complete dataset containing orders, order line items, customers, products, raw materials, and expenses as a clean JSON backup.
            </p>
            <div className="flex items-center space-x-2 pt-2">
              <button
                onClick={() => setIsExportModalOpen(false)}
                className="flex-1 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={handleDownloadJson}
                className="flex-1 py-2 text-xs font-bold text-white bg-[#0C2340] hover:bg-[#1a385f] rounded-xl shadow-xs"
              >
                Download JSON
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
