import React, { useState } from 'react';
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  Phone,
  MessageCircle,
  MapPin,
  X
} from 'lucide-react';
import { useBusiness } from '../context/BusinessContext';
import { ManagedCustomer } from '../data/initialBusinessData';

export const CustomersView: React.FC = () => {
  const { customers, orders, createCustomer, updateCustomer, deleteCustomer } = useBusiness();

  const [searchTerm, setSearchTerm] = useState('');
  const [tierFilter, setTierFilter] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<ManagedCustomer | null>(null);
  const [customerToDelete, setCustomerToDelete] = useState<string | null>(null);

  // Add Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [block, setBlock] = useState('A');
  const [floor, setFloor] = useState('1');
  const [flat, setFlat] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [tier, setTier] = useState<'Regular' | 'Gold' | 'VIP'>('Regular');
  const [notes, setNotes] = useState('');

  // Edit Form State
  const [editFormData, setEditFormData] = useState<Partial<ManagedCustomer>>({});

  const handleOpenWhatsApp = (phoneNum: string, customerName: string) => {
    const cleanPhone = phoneNum.replace(/[^0-9]/g, '');
    const phoneWithCountry = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
    const text = encodeURIComponent(
      `Namaskaram ${customerName}! 🙏\nThis is from *Naivedhyam Sweets & Savouries*.\nHow may we serve you with fresh sweets today? 🪔`
    );
    window.open(`https://wa.me/${phoneWithCountry}?text=${text}`, '_blank');
  };

  const filteredCustomers = customers.filter((c) => {
    const matchesSearch =
      searchTerm === '' ||
      c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.phone.includes(searchTerm) ||
      c.deliveryAddress.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesTier = tierFilter === 'all' || c.tier.toLowerCase() === tierFilter.toLowerCase();
    return matchesSearch && matchesTier;
  });

  const handleCreateCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const formattedAddress = deliveryAddress.trim() || (block && flat ? `${block}-${floor}-${flat}` : '');

    createCustomer({
      name: name.trim(),
      phone: phone.trim(),
      block: block.trim(),
      floor: floor.trim(),
      flat: flat.trim(),
      deliveryAddress: formattedAddress,
      totalOrders: 0,
      totalSpend: 0,
      lastDeliveryDate: '2026-11-05',
      tier,
      notes: notes.trim(),
    });

    // Reset
    setName('');
    setPhone('');
    setFlat('');
    setDeliveryAddress('');
    setNotes('');
    setIsAddModalOpen(false);
  };

  const handleStartEdit = (cust: ManagedCustomer) => {
    setEditingCustomer(cust);
    setEditFormData({ ...cust });
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCustomer) return;

    updateCustomer(editingCustomer.id, editFormData);
    setEditingCustomer(null);
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-serif font-bold text-[#350505] flex items-center space-x-2">
            <span>Customer Directory</span>
            <span className="text-xs bg-[#FFF7E8] text-[#4B0808] border border-[#D9A441]/40 px-2 py-0.5 rounded-full font-sans font-semibold">
              {filteredCustomers.length} clients
            </span>
          </h2>
          <p className="text-xs text-[#54221A]/70">
            Apartment contacts, delivery flats & lifetime orders
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="w-full sm:w-auto px-4 py-2 text-xs font-bold text-[#350505] bg-[#D9A441] hover:bg-[#F2C45E] rounded-xl transition-all shadow-md flex items-center justify-center space-x-1.5 cursor-pointer active:scale-95 shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>+ Add Customer</span>
        </button>
      </div>

      {/* Search & Filter */}
      <div className="bg-white border border-[#D9A441]/30 rounded-2xl p-3 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-2.5">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, phone, flat (e.g. A-4-F)..."
            className="w-full text-xs pl-9 pr-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D9A441] bg-white text-slate-800"
          />
        </div>

        <div className="flex items-center space-x-2 shrink-0 text-xs w-full sm:w-auto">
          <select
            value={tierFilter}
            onChange={(e) => setTierFilter(e.target.value)}
            className="w-full sm:w-auto px-3 py-2 border border-slate-200 rounded-xl bg-white text-slate-700 font-medium focus:outline-none focus:ring-1 focus:ring-[#D9A441]"
          >
            <option value="all">Tier: All</option>
            <option value="gold">Gold Tier</option>
            <option value="regular">Regular</option>
            <option value="vip">VIP</option>
          </select>
        </div>
      </div>

      {/* Customer Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredCustomers.map((customer) => {
          const customerOrders = orders.filter((o) => o.customerId === customer.id || o.customerName === customer.name);
          const computedSpend = customerOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0) || customer.totalSpend;

          return (
            <div
              key={customer.id}
              className="bg-white border border-[#D9A441]/35 hover:border-[#D9A441] rounded-2xl p-3.5 shadow-xs transition-all flex flex-col justify-between"
            >
              <div>
                {/* Header row */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-xl bg-[#350505] text-[#F2C45E] flex items-center justify-center font-serif font-black text-sm shadow-xs">
                      {customer.name[0] || 'C'}
                    </div>
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <h4 className="font-bold text-sm text-[#350505] leading-tight">{customer.name}</h4>
                        <span className="text-[10px] font-mono text-slate-400">({customer.id})</span>
                      </div>
                      <span
                        className={`inline-block px-2 py-0.2 rounded-full text-[9px] font-extrabold uppercase tracking-wider mt-0.5 ${
                          customer.tier === 'Gold'
                            ? 'bg-amber-100 text-amber-800 border border-amber-300'
                            : customer.tier === 'VIP'
                            ? 'bg-purple-100 text-purple-800 border border-purple-300'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {customer.tier}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => handleStartEdit(customer)}
                      title="Edit Customer"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setCustomerToDelete(customer.id)}
                      title="Delete Customer"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Details */}
                <div className="mt-2.5 space-y-1 text-xs text-slate-600">
                  {customer.phone && (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1.5">
                        <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="font-mono text-slate-700">{customer.phone}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <a
                          href={`tel:${customer.phone}`}
                          className="p-1 rounded-md text-slate-500 hover:text-slate-800 hover:bg-slate-100"
                          title="Call customer"
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </a>
                        <button
                          onClick={() => handleOpenWhatsApp(customer.phone, customer.name)}
                          className="p-1 rounded-md text-emerald-600 hover:text-emerald-800 hover:bg-emerald-50 cursor-pointer"
                          title="WhatsApp chat"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                  {customer.deliveryAddress && (
                    <div className="flex items-center space-x-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#D9A441] shrink-0" />
                      <span className="text-slate-700 truncate">{customer.deliveryAddress}</span>
                    </div>
                  )}
                </div>

                {/* Notes if any */}
                {customer.notes && (
                  <div className="mt-2 p-2 rounded-lg bg-[#FFF7E8] text-[11px] text-[#54221A] border border-[#D9A441]/20">
                    {customer.notes}
                  </div>
                )}
              </div>

              {/* Stats Footer */}
              <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <span className="text-slate-400 text-[10px] block uppercase font-medium">Orders</span>
                  <span className="font-bold text-[#350505]">{customerOrders.length || customer.totalOrders}</span>
                </div>
                <div className="text-right">
                  <span className="text-slate-400 text-[10px] block uppercase font-medium">Total Spend</span>
                  <span className="font-bold text-emerald-800">₹{computedSpend.toLocaleString('en-IN')}</span>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Add Customer Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/65 backdrop-blur-xs animate-fadeIn">
          <div className="bg-[#FFFCF4] border border-[#D9A441] rounded-t-3xl sm:rounded-2xl max-w-md w-full shadow-2xl overflow-hidden animate-slideUp">
            <div className="p-4 bg-[#350505] text-[#FFF7E8] flex items-center justify-between border-b border-[#D9A441]/40">
              <h3 className="font-serif font-bold text-base text-[#F2C45E]">Add New Customer</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="p-1 rounded-full text-[#F2C45E] hover:bg-[#4B0808]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCustomer} className="p-4 sm:p-5 space-y-3.5 text-xs text-[#54221A] max-h-[85vh] overflow-y-auto">
              <div>
                <label className="block font-semibold mb-1 text-[#4B0808]">Customer Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Radhakrishnan Nadarajan"
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Phone Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="9444992139"
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Patronage Tier</label>
                  <select
                    value={tier}
                    onChange={(e) => setTier(e.target.value as 'Regular' | 'Gold' | 'VIP')}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-semibold text-xs"
                  >
                    <option value="Regular">Regular</option>
                    <option value="Gold">Gold</option>
                    <option value="VIP">VIP</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Block</label>
                  <input
                    type="text"
                    value={block}
                    onChange={(e) => setBlock(e.target.value)}
                    placeholder="A"
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Floor</label>
                  <input
                    type="text"
                    value={floor}
                    onChange={(e) => setFloor(e.target.value)}
                    placeholder="4"
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Flat</label>
                  <input
                    type="text"
                    value={flat}
                    onChange={(e) => setFlat(e.target.value)}
                    placeholder="F"
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1 text-[#4B0808]">Full Delivery Address</label>
                <input
                  type="text"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="e.g. A-4-F, Koustubham Apartments"
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1 text-[#4B0808]">Notes</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Prefers low sweetness, ring bell twice"
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-[#D9A441]/30">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-bold text-[#350505] bg-[#D9A441] hover:bg-[#F2C45E] rounded-xl shadow-md cursor-pointer"
                >
                  Save Customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Customer Modal */}
      {editingCustomer && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/65 backdrop-blur-xs animate-fadeIn">
          <div className="bg-[#FFFCF4] border border-[#D9A441] rounded-t-3xl sm:rounded-2xl max-w-md w-full shadow-2xl overflow-hidden animate-slideUp">
            <div className="p-4 bg-[#350505] text-[#FFF7E8] flex items-center justify-between border-b border-[#D9A441]/40">
              <h3 className="font-serif font-bold text-base text-[#F2C45E]">
                Edit Customer {editingCustomer.id}
              </h3>
              <button onClick={() => setEditingCustomer(null)} className="p-1 rounded-full text-[#F2C45E] hover:bg-[#4B0808]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-4 sm:p-5 space-y-3.5 text-xs text-[#54221A] max-h-[85vh] overflow-y-auto">
              <div>
                <label className="block font-semibold mb-1 text-[#4B0808]">Name</label>
                <input
                  type="text"
                  value={editFormData.name || ''}
                  onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Phone</label>
                  <input
                    type="tel"
                    value={editFormData.phone || ''}
                    onChange={(e) => setEditFormData({ ...editFormData, phone: e.target.value })}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Tier</label>
                  <select
                    value={editFormData.tier || 'Regular'}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        tier: e.target.value as 'Regular' | 'Gold' | 'VIP',
                      })
                    }
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-semibold text-xs"
                  >
                    <option value="Regular">Regular</option>
                    <option value="Gold">Gold</option>
                    <option value="VIP">VIP</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1 text-[#4B0808]">Address</label>
                <input
                  type="text"
                  value={editFormData.deliveryAddress || ''}
                  onChange={(e) => setEditFormData({ ...editFormData, deliveryAddress: e.target.value })}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                />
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
                  onClick={() => setEditingCustomer(null)}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-bold text-[#350505] bg-[#D9A441] hover:bg-[#F2C45E] rounded-xl shadow-md cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Customer Confirmation */}
      {customerToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl p-5 max-w-sm w-full shadow-2xl border border-red-200 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-base text-slate-900">Delete Customer {customerToDelete}?</h3>
            <p className="text-xs text-slate-500">
              Are you sure you want to delete this customer record?
            </p>
            <div className="flex items-center space-x-2 pt-2">
              <button
                onClick={() => setCustomerToDelete(null)}
                className="flex-1 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteCustomer(customerToDelete);
                  setCustomerToDelete(null);
                }}
                className="flex-1 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-xs cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
