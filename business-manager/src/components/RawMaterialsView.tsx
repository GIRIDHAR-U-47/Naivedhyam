import React, { useState } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  Search,
  X
} from 'lucide-react';
import { useBusiness } from '../context/BusinessContext';
import { ManagedRawMaterial } from '../data/initialBusinessData';

export const RawMaterialsView: React.FC = () => {
  const { rawMaterials, rawMaterialSpend, createRawMaterial, updateRawMaterial, deleteRawMaterial } = useBusiness();

  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<ManagedRawMaterial | null>(null);
  const [materialToDelete, setMaterialToDelete] = useState<string | null>(null);

  // Add Form State
  const [item, setItem] = useState('');
  const [date, setDate] = useState('2026-11-03');
  const [qty, setQty] = useState(5);
  const [unit, setUnit] = useState('kg');
  const [totalCost, setTotalCost] = useState(500);
  const [supplier, setSupplier] = useState('Local Wholesale Market');
  const [notes, setNotes] = useState('');

  // Edit Form State
  const [editFormData, setEditFormData] = useState<Partial<ManagedRawMaterial>>({});

  const filteredMaterials = rawMaterials.filter((m) => {
    return (
      searchTerm === '' ||
      m.item.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.supplier.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const handleAddMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!item.trim()) return;

    const costUnit = qty > 0 ? Math.round((totalCost / qty) * 100) / 100 : 0;

    createRawMaterial({
      date,
      item: item.trim(),
      qty,
      unit,
      totalCost,
      costPerUnit: costUnit,
      supplier: supplier.trim(),
      notes: notes.trim(),
    });

    // Reset
    setItem('');
    setNotes('');
    setIsAddModalOpen(false);
  };

  const handleStartEdit = (mat: ManagedRawMaterial) => {
    setEditingMaterial(mat);
    setEditFormData({ ...mat });
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMaterial) return;

    const q = Number(editFormData.qty) || editingMaterial.qty;
    const tc = Number(editFormData.totalCost) || editingMaterial.totalCost;
    const cpu = q > 0 ? Math.round((tc / q) * 100) / 100 : editingMaterial.costPerUnit;

    updateRawMaterial(editingMaterial.id, {
      ...editFormData,
      qty: q,
      totalCost: tc,
      costPerUnit: cpu,
    });

    setEditingMaterial(null);
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-serif font-bold text-[#350505] flex items-center space-x-2">
            <span>Raw Material Purchases</span>
            <span className="text-xs bg-[#FFF7E8] text-[#4B0808] border border-[#D9A441]/40 px-2.5 py-0.5 rounded-full font-sans font-semibold">
              ₹{rawMaterialSpend.toLocaleString('en-IN')} logged
            </span>
          </h2>
          <p className="text-xs text-[#54221A]/70">
            Log procurement of sugar, desi ghee, besan flour, oils and spices
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="w-full sm:w-auto px-4 py-2 text-xs font-bold text-[#350505] bg-[#D9A441] hover:bg-[#F2C45E] rounded-xl transition-all shadow-md flex items-center justify-center space-x-1.5 cursor-pointer active:scale-95 shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>+ Log Material</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white border border-[#D9A441]/30 rounded-2xl p-3 shadow-xs">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search raw material (e.g. Sugar, Ghee, Besan)..."
            className="w-full text-xs pl-9 pr-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D9A441] bg-white text-slate-800"
          />
        </div>
      </div>

      {/* MOBILE VIEW: Raw Material Cards */}
      <div className="md:hidden space-y-2.5">
        {filteredMaterials.map((rm) => (
          <div
            key={rm.id}
            className="bg-white border border-[#D9A441]/35 rounded-2xl p-3.5 space-y-2 shadow-xs"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center space-x-1.5">
                  <span className="font-mono text-xs font-bold text-[#4B0808]">{rm.id}</span>
                  <span className="text-[10px] text-slate-400 font-mono">{rm.date}</span>
                </div>
                <h3 className="font-bold text-sm text-[#350505] mt-0.5">{rm.item}</h3>
                <span className="text-[11px] text-slate-500">{rm.supplier || 'Local Market'}</span>
              </div>

              <div className="text-right shrink-0">
                <div className="font-serif font-black text-base text-[#350505]">₹{rm.totalCost}</div>
                <div className="text-[11px] font-semibold text-slate-700 font-mono">
                  {rm.qty} {rm.unit} (₹{rm.costPerUnit}/{rm.unit})
                </div>
              </div>
            </div>

            {rm.notes && (
              <div className="text-[11px] text-slate-600 bg-[#FFF7E8] p-2 rounded-lg border border-[#D9A441]/20">
                {rm.notes}
              </div>
            )}

            <div className="flex items-center justify-end space-x-1 pt-1 border-t border-slate-100">
              <button
                onClick={() => handleStartEdit(rm)}
                className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit</span>
              </button>
              <button
                onClick={() => setMaterialToDelete(rm.id)}
                className="p-1 rounded-lg text-slate-400 hover:text-red-600 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* DESKTOP VIEW: Full Raw Materials Table */}
      <div className="hidden md:block bg-white border border-[#D9A441]/30 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#FFF7E8] text-[#4B0808] uppercase text-[10px] font-bold tracking-wider border-b border-[#D9A441]/30">
              <tr>
                <th className="py-3 px-3.5">ID</th>
                <th className="py-3 px-3.5">Date</th>
                <th className="py-3 px-3.5">Item Name</th>
                <th className="py-3 px-3.5 text-right">Quantity</th>
                <th className="py-3 px-3.5 text-right">Unit Cost</th>
                <th className="py-3 px-3.5 text-right">Total Cost</th>
                <th className="py-3 px-3.5">Supplier</th>
                <th className="py-3 px-3.5">Notes</th>
                <th className="py-3 px-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9A441]/10">
              {filteredMaterials.map((rm) => (
                <tr key={rm.id} className="hover:bg-[#FFF7E8]/40 transition-colors">
                  <td className="py-3 px-3.5 font-mono font-bold text-[#4B0808]">{rm.id}</td>
                  <td className="py-3 px-3.5 text-slate-500 font-mono text-[11px]">{rm.date}</td>
                  <td className="py-3 px-3.5 font-bold text-[#350505]">{rm.item}</td>
                  <td className="py-3 px-3.5 text-right font-mono font-semibold text-slate-700">
                    {rm.qty} {rm.unit}
                  </td>
                  <td className="py-3 px-3.5 text-right font-mono text-slate-600">
                    ₹{rm.costPerUnit}/{rm.unit}
                  </td>
                  <td className="py-3 px-3.5 text-right font-mono font-black text-[#350505]">
                    ₹{rm.totalCost}
                  </td>
                  <td className="py-3 px-3.5 text-slate-600">{rm.supplier || 'Local Market'}</td>
                  <td className="py-3 px-3.5 text-slate-500 max-w-xs truncate" title={rm.notes}>
                    {rm.notes || '—'}
                  </td>
                  <td className="py-3 px-3.5 text-right space-x-1 whitespace-nowrap">
                    <button
                      onClick={() => handleStartEdit(rm)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 cursor-pointer"
                      title="Edit Entry"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setMaterialToDelete(rm.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                      title="Delete Entry"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation */}
      {materialToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl p-5 max-w-sm w-full shadow-2xl border border-red-200 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-base text-slate-900">Delete Entry {materialToDelete}?</h3>
            <p className="text-xs text-slate-500">
              Are you sure you want to remove this raw material purchase from records?
            </p>
            <div className="flex items-center space-x-2 pt-2">
              <button
                onClick={() => setMaterialToDelete(null)}
                className="flex-1 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteRawMaterial(materialToDelete);
                  setMaterialToDelete(null);
                }}
                className="flex-1 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-xs cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Raw Material Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/65 backdrop-blur-xs animate-fadeIn">
          <div className="bg-[#FFFCF4] border border-[#D9A441] rounded-t-3xl sm:rounded-2xl max-w-md w-full shadow-2xl overflow-hidden animate-slideUp">
            <div className="p-4 bg-[#350505] text-[#FFF7E8] flex items-center justify-between border-b border-[#D9A441]/40">
              <h3 className="font-serif font-bold text-base text-[#F2C45E]">Log Raw Material Purchase</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-[#F2C45E] hover:bg-[#4B0808] p-1 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddMaterial} className="p-4 sm:p-5 space-y-3.5 text-xs text-[#54221A] max-h-[85vh] overflow-y-auto">
              <div>
                <label className="block font-semibold mb-1 text-[#4B0808]">Material Item Name *</label>
                <input
                  type="text"
                  required
                  value={item}
                  onChange={(e) => setItem(e.target.value)}
                  placeholder="e.g. Pure Cow Ghee, Besan, Cashews"
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Purchase Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Supplier</label>
                  <input
                    type="text"
                    value={supplier}
                    onChange={(e) => setSupplier(e.target.value)}
                    placeholder="Wholesale Market"
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Quantity</label>
                  <input
                    type="number"
                    min="0.1"
                    step="any"
                    value={qty}
                    onChange={(e) => setQty(parseFloat(e.target.value) || 0)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Unit</label>
                  <select
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-semibold text-xs"
                  >
                    <option value="kg">kg</option>
                    <option value="litres">litres</option>
                    <option value="grams">grams</option>
                    <option value="tins">tins</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Total Cost (₹)</label>
                  <input
                    type="number"
                    value={totalCost}
                    onChange={(e) => setTotalCost(parseFloat(e.target.value) || 0)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-bold text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1 text-[#4B0808]">Notes</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. GRB Ghee 15kg tin, Batch #4"
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2 border-t border-[#D9A441]/30">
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
                  Save Material
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Raw Material Modal */}
      {editingMaterial && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/65 backdrop-blur-xs animate-fadeIn">
          <div className="bg-[#FFFCF4] border border-[#D9A441] rounded-t-3xl sm:rounded-2xl max-w-md w-full shadow-2xl overflow-hidden animate-slideUp">
            <div className="p-4 bg-[#350505] text-[#FFF7E8] flex items-center justify-between border-b border-[#D9A441]/40">
              <h3 className="font-serif font-bold text-base text-[#F2C45E]">Edit {editingMaterial.item}</h3>
              <button onClick={() => setEditingMaterial(null)} className="text-[#F2C45E] hover:bg-[#4B0808] p-1 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-4 sm:p-5 space-y-3.5 text-xs text-[#54221A] max-h-[85vh] overflow-y-auto">
              <div>
                <label className="block font-semibold mb-1 text-[#4B0808]">Material Item</label>
                <input
                  type="text"
                  value={editFormData.item || ''}
                  onChange={(e) => setEditFormData({ ...editFormData, item: e.target.value })}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Date</label>
                  <input
                    type="date"
                    value={editFormData.date || ''}
                    onChange={(e) => setEditFormData({ ...editFormData, date: e.target.value })}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Supplier</label>
                  <input
                    type="text"
                    value={editFormData.supplier || ''}
                    onChange={(e) => setEditFormData({ ...editFormData, supplier: e.target.value })}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Quantity</label>
                  <input
                    type="number"
                    step="any"
                    value={editFormData.qty || 0}
                    onChange={(e) => setEditFormData({ ...editFormData, qty: parseFloat(e.target.value) || 0 })}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Unit</label>
                  <input
                    type="text"
                    value={editFormData.unit || 'kg'}
                    onChange={(e) => setEditFormData({ ...editFormData, unit: e.target.value })}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Total Cost (₹)</label>
                  <input
                    type="number"
                    value={editFormData.totalCost || 0}
                    onChange={(e) => setEditFormData({ ...editFormData, totalCost: parseFloat(e.target.value) || 0 })}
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

              <div className="flex items-center justify-end space-x-2 pt-2 border-t border-[#D9A441]/30">
                <button
                  type="button"
                  onClick={() => setEditingMaterial(null)}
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

    </div>
  );
};
