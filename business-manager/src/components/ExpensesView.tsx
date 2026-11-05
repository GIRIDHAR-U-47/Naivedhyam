import React, { useState } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  Search,
  X
} from 'lucide-react';
import { useBusiness } from '../context/BusinessContext';
import { ManagedExpense } from '../data/initialBusinessData';

export const ExpensesView: React.FC = () => {
  const { expenses, totalExpenses, createExpense, updateExpense, deleteExpense } = useBusiness();

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<ManagedExpense | null>(null);
  const [expenseToDelete, setExpenseToDelete] = useState<string | null>(null);

  // Add Form State
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ManagedExpense['category']>('Packaging');
  const [date, setDate] = useState('2026-11-03');
  const [amount, setAmount] = useState(1000);
  const [paymentMode, setPaymentMode] = useState<'Cash' | 'UPI' | 'Bank Transfer'>('UPI');
  const [notes, setNotes] = useState('');

  // Edit Form State
  const [editFormData, setEditFormData] = useState<Partial<ManagedExpense>>({});

  const filteredExpenses = expenses.filter((e) => {
    const matchesSearch =
      searchTerm === '' ||
      e.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCat = categoryFilter === 'all' || e.category.toLowerCase() === categoryFilter.toLowerCase();
    return matchesSearch && matchesCat;
  });

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    createExpense({
      date,
      category,
      description: description.trim(),
      amount,
      paymentMode,
      notes: notes.trim(),
    });

    setDescription('');
    setNotes('');
    setIsAddModalOpen(false);
  };

  const handleStartEdit = (exp: ManagedExpense) => {
    setEditingExpense(exp);
    setEditFormData({ ...exp });
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingExpense) return;

    updateExpense(editingExpense.id, editFormData);
    setEditingExpense(null);
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-serif font-bold text-[#350505] flex items-center space-x-2">
            <span>Operational Expenses</span>
            <span className="text-xs bg-[#FFF7E8] text-[#4B0808] border border-[#D9A441]/40 px-2.5 py-0.5 rounded-full font-sans font-semibold">
              ₹{totalExpenses.toLocaleString('en-IN')} total
            </span>
          </h2>
          <p className="text-xs text-[#54221A]/70">
            Packaging boxes, LPG commercial fuel, halwai wages & delivery logistics
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="w-full sm:w-auto px-4 py-2 text-xs font-bold text-[#350505] bg-[#D9A441] hover:bg-[#F2C45E] rounded-xl transition-all shadow-md flex items-center justify-center space-x-1.5 cursor-pointer active:scale-95 shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>+ Add Expense</span>
        </button>
      </div>

      {/* Filter and Search */}
      <div className="bg-white border border-[#D9A441]/30 rounded-2xl p-3 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-2.5">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search expenses by description..."
            className="w-full text-xs pl-9 pr-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D9A441] bg-white text-slate-800"
          />
        </div>

        <div className="flex items-center space-x-2 shrink-0 text-xs w-full sm:w-auto">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full sm:w-auto px-3 py-2 border border-slate-200 rounded-xl bg-white text-slate-700 font-medium focus:outline-none focus:ring-1 focus:ring-[#D9A441]"
          >
            <option value="all">Category: All</option>
            <option value="packaging">Packaging</option>
            <option value="gas">Gas / Fuel</option>
            <option value="labour">Labour</option>
            <option value="delivery">Delivery</option>
            <option value="marketing">Marketing</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      {/* MOBILE VIEW: Expense Cards */}
      <div className="md:hidden space-y-2.5">
        {filteredExpenses.length === 0 ? (
          <div className="bg-white rounded-2xl p-6 text-center text-xs text-slate-400 border border-slate-200">
            No expenses matching this category.
          </div>
        ) : (
          filteredExpenses.map((exp) => (
            <div
              key={exp.id}
              className="bg-white border border-[#D9A441]/35 rounded-2xl p-3.5 space-y-2 shadow-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center space-x-1.5">
                    <span className="font-mono text-xs font-bold text-[#4B0808]">{exp.id}</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-700">
                      {exp.category}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">{exp.date}</span>
                  </div>
                  <h3 className="font-bold text-sm text-[#350505] mt-1">{exp.description}</h3>
                  <span className="text-[11px] text-slate-500 font-medium">Mode: {exp.paymentMode}</span>
                </div>

                <div className="text-right shrink-0">
                  <div className="font-serif font-black text-base text-[#350505]">
                    ₹{exp.amount.toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              {exp.notes && (
                <div className="text-[11px] text-slate-600 bg-[#FFF7E8] p-2 rounded-lg border border-[#D9A441]/20">
                  {exp.notes}
                </div>
              )}

              <div className="flex items-center justify-end space-x-1 pt-1 border-t border-slate-100">
                <button
                  onClick={() => handleStartEdit(exp)}
                  className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => setExpenseToDelete(exp.id)}
                  className="p-1 rounded-lg text-slate-400 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* DESKTOP VIEW: Full Expenses Table */}
      <div className="hidden md:block bg-white border border-[#D9A441]/30 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#FFF7E8] text-[#4B0808] uppercase text-[10px] font-bold tracking-wider border-b border-[#D9A441]/30">
              <tr>
                <th className="py-3 px-3.5">ID</th>
                <th className="py-3 px-3.5">Date</th>
                <th className="py-3 px-3.5">Category</th>
                <th className="py-3 px-3.5">Description</th>
                <th className="py-3 px-3.5">Payment Mode</th>
                <th className="py-3 px-3.5 text-right">Amount (₹)</th>
                <th className="py-3 px-3.5">Notes</th>
                <th className="py-3 px-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9A441]/10">
              {filteredExpenses.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400">
                    No expense records found. Click &quot;Add Expense&quot; to log overheads.
                  </td>
                </tr>
              ) : (
                filteredExpenses.map((exp) => (
                  <tr key={exp.id} className="hover:bg-[#FFF7E8]/40 transition-colors">
                    <td className="py-3 px-3.5 font-mono font-bold text-[#4B0808]">{exp.id}</td>
                    <td className="py-3 px-3.5 text-slate-500 font-mono text-[11px]">{exp.date}</td>
                    <td className="py-3 px-3.5">
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-700">
                        {exp.category}
                      </span>
                    </td>
                    <td className="py-3 px-3.5 font-semibold text-[#350505]">{exp.description}</td>
                    <td className="py-3 px-3.5 text-slate-600">{exp.paymentMode}</td>
                    <td className="py-3 px-3.5 text-right font-mono font-black text-[#350505]">
                      ₹{exp.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-3.5 text-slate-500 max-w-xs truncate" title={exp.notes}>
                      {exp.notes || '—'}
                    </td>
                    <td className="py-3 px-3.5 text-right space-x-1 whitespace-nowrap">
                      <button
                        onClick={() => handleStartEdit(exp)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 cursor-pointer"
                        title="Edit Expense"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setExpenseToDelete(exp.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                        title="Delete Expense"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation */}
      {expenseToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl p-5 max-w-sm w-full shadow-2xl border border-red-200 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-base text-slate-900">Delete Expense?</h3>
            <p className="text-xs text-slate-500">
              Are you sure you want to remove this expense entry from business records?
            </p>
            <div className="flex items-center space-x-2 pt-2">
              <button
                onClick={() => setExpenseToDelete(null)}
                className="flex-1 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteExpense(expenseToDelete);
                  setExpenseToDelete(null);
                }}
                className="flex-1 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-xs cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Expense Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/65 backdrop-blur-xs animate-fadeIn">
          <div className="bg-[#FFFCF4] border border-[#D9A441] rounded-t-3xl sm:rounded-2xl max-w-md w-full shadow-2xl overflow-hidden animate-slideUp">
            <div className="p-4 bg-[#350505] text-[#FFF7E8] flex items-center justify-between border-b border-[#D9A441]/40">
              <h3 className="font-serif font-bold text-base text-[#F2C45E]">Add Operational Expense</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-[#F2C45E] hover:bg-[#4B0808] p-1 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddExpense} className="p-4 sm:p-5 space-y-3.5 text-xs text-[#54221A] max-h-[85vh] overflow-y-auto">
              <div>
                <label className="block font-semibold mb-1 text-[#4B0808]">Expense Description *</label>
                <input
                  type="text"
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g. 500 Sweet boxes, Commercial cylinder"
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ManagedExpense['category'])}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-semibold text-xs"
                  >
                    <option value="Packaging">Packaging</option>
                    <option value="Gas / Fuel">Gas / Fuel</option>
                    <option value="Labour">Labour</option>
                    <option value="Delivery">Delivery</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-mono text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Amount (₹) *</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={amount}
                    onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-bold text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Payment Mode</label>
                  <select
                    value={paymentMode}
                    onChange={(e) => setPaymentMode(e.target.value as 'Cash' | 'UPI' | 'Bank Transfer')}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-semibold text-xs"
                  >
                    <option value="UPI">UPI (GPay / PhonePe)</option>
                    <option value="Cash">Cash</option>
                    <option value="Bank Transfer">Bank Transfer (NEFT)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1 text-[#4B0808]">Notes</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Paid to Sri Balaji Box Printers"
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
                  Save Expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Expense Modal */}
      {editingExpense && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/65 backdrop-blur-xs animate-fadeIn">
          <div className="bg-[#FFFCF4] border border-[#D9A441] rounded-t-3xl sm:rounded-2xl max-w-md w-full shadow-2xl overflow-hidden animate-slideUp">
            <div className="p-4 bg-[#350505] text-[#FFF7E8] flex items-center justify-between border-b border-[#D9A441]/40">
              <h3 className="font-serif font-bold text-base text-[#F2C45E]">Edit Expense {editingExpense.id}</h3>
              <button onClick={() => setEditingExpense(null)} className="text-[#F2C45E] hover:bg-[#4B0808] p-1 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-4 sm:p-5 space-y-3.5 text-xs text-[#54221A] max-h-[85vh] overflow-y-auto">
              <div>
                <label className="block font-semibold mb-1 text-[#4B0808]">Description</label>
                <input
                  type="text"
                  value={editFormData.description || ''}
                  onChange={(e) => setEditFormData({ ...editFormData, description: e.target.value })}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Category</label>
                  <select
                    value={editFormData.category || 'Packaging'}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, category: e.target.value as ManagedExpense['category'] })
                    }
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-semibold text-xs"
                  >
                    <option value="Packaging">Packaging</option>
                    <option value="Gas / Fuel">Gas / Fuel</option>
                    <option value="Labour">Labour</option>
                    <option value="Delivery">Delivery</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Date</label>
                  <input
                    type="date"
                    value={editFormData.date || ''}
                    onChange={(e) => setEditFormData({ ...editFormData, date: e.target.value })}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-mono text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Amount (₹)</label>
                  <input
                    type="number"
                    value={editFormData.amount || 0}
                    onChange={(e) => setEditFormData({ ...editFormData, amount: parseFloat(e.target.value) || 0 })}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-bold text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Payment Mode</label>
                  <select
                    value={editFormData.paymentMode || 'UPI'}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        paymentMode: e.target.value as 'Cash' | 'UPI' | 'Bank Transfer',
                      })
                    }
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-semibold text-xs"
                  >
                    <option value="UPI">UPI</option>
                    <option value="Cash">Cash</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                  </select>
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
                  onClick={() => setEditingExpense(null)}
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
