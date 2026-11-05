import React, { useState } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  X,
  Search,
  Check
} from 'lucide-react';
import { useBusiness } from '../context/BusinessContext';
import { ManagedProduct } from '../data/initialBusinessData';

export const ProductsView: React.FC = () => {
  const { products, createProduct, updateProduct, deleteProduct, salesByProduct } = useBusiness();

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ManagedProduct | null>(null);
  const [productToDelete, setProductToDelete] = useState<string | null>(null);

  // Add Product Form
  const [newProductName, setNewProductName] = useState('');
  const [newCategory, setNewCategory] = useState<'Sweet' | 'Savoury (Karam)'>('Sweet');
  const [price250g, setPrice250g] = useState(200);
  const [price500g, setPrice500g] = useState(400);
  const [price1kg, setPrice1kg] = useState(800);
  const [costPerKg, setCostPerKg] = useState(350);

  // Edit Product Form
  const [editFormData, setEditFormData] = useState<Partial<ManagedProduct>>({});

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      searchTerm === '' ||
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      categoryFilter === 'all' || p.category.toLowerCase().includes(categoryFilter.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductName.trim()) return;

    createProduct({
      name: newProductName.trim(),
      category: newCategory,
      price250g,
      price500g,
      price1kg,
      costPerKg,
      kgSold: 0,
      revenue: 0,
      status: 'Active',
    });

    setNewProductName('');
    setIsAddModalOpen(false);
  };

  const handleStartEdit = (prod: ManagedProduct) => {
    setEditingProduct(prod);
    setEditFormData({ ...prod });
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    updateProduct(editingProduct.id, editFormData);
    setEditingProduct(null);
  };

  const toggleStatus = (product: ManagedProduct) => {
    updateProduct(product.id, {
      status: product.status === 'Active' ? 'Inactive' : 'Active',
    });
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-serif font-bold text-[#350505] flex items-center space-x-2">
            <span>Sweets & Savouries Menu</span>
            <span className="text-xs bg-[#FFF7E8] text-[#4B0808] border border-[#D9A441]/40 px-2 py-0.5 rounded-full font-sans font-semibold">
              {filteredProducts.length} items
            </span>
          </h2>
          <p className="text-xs text-[#54221A]/70">
            Pack sizing pricing (250g, 500g, 1kg), cost per kg & performance
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="w-full sm:w-auto px-4 py-2 text-xs font-bold text-[#350505] bg-[#D9A441] hover:bg-[#F2C45E] rounded-xl transition-all shadow-md flex items-center justify-center space-x-1.5 cursor-pointer active:scale-95 shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>+ Add Sweet / Savoury</span>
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
            placeholder="Search sweets (e.g. 7 Cup Cake, Mixture)..."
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
            <option value="sweet">Sweets</option>
            <option value="savoury">Savoury / Karam</option>
          </select>
        </div>
      </div>

      {/* MOBILE VIEW: Product Cards */}
      <div className="md:hidden space-y-3">
        {filteredProducts.map((p) => {
          const salesStat = salesByProduct.find((s) => s.name === p.name);
          const computedKg = salesStat?.kg || p.kgSold || 0;
          const computedRev = salesStat?.revenue || p.revenue || 0;

          return (
            <div
              key={p.id}
              className="bg-white border border-[#D9A441]/35 rounded-2xl p-3.5 space-y-2.5 shadow-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center space-x-1.5">
                    <span className="font-mono text-xs font-bold text-[#4B0808]">{p.id}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        p.category.includes('Sweet')
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-orange-100 text-orange-900'
                      }`}
                    >
                      {p.category}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-[#350505] mt-1">{p.name}</h3>
                </div>

                <div className="text-right shrink-0">
                  <button
                    onClick={() => toggleStatus(p)}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer transition-colors ${
                      p.status === 'Active'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {p.status}
                  </button>
                  <div className="text-[11px] font-bold text-[#4B0808] mt-1">
                    {computedKg} kg booked
                  </div>
                </div>
              </div>

              {/* Pricing Pills */}
              <div className="grid grid-cols-3 gap-2 text-center text-xs pt-1 border-t border-slate-100">
                <div className="p-1.5 bg-[#FFF7E8] rounded-xl border border-[#D9A441]/20">
                  <span className="text-[10px] text-slate-500 block">250g</span>
                  <span className="font-bold text-[#350505]">₹{p.price250g}</span>
                </div>
                <div className="p-1.5 bg-[#FFF7E8] rounded-xl border border-[#D9A441]/20">
                  <span className="text-[10px] text-slate-500 block">500g</span>
                  <span className="font-bold text-[#350505]">₹{p.price500g}</span>
                </div>
                <div className="p-1.5 bg-[#FFF7E8] rounded-xl border border-[#D9A441]/20">
                  <span className="text-[10px] text-slate-500 block">1kg</span>
                  <span className="font-bold text-[#350505]">₹{p.price1kg}</span>
                </div>
              </div>

              {/* Revenue & Actions */}
              <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-xs">
                <span className="text-slate-600">
                  Sales: <strong className="text-[#350505]">₹{computedRev.toLocaleString('en-IN')}</strong>
                </span>

                <div className="flex items-center space-x-1.5">
                  <button
                    onClick={() => handleStartEdit(p)}
                    className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => setProductToDelete(p.id)}
                    className="p-1 rounded-lg text-slate-400 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* DESKTOP VIEW: Full Products Table */}
      <div className="hidden md:block bg-white border border-[#D9A441]/30 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#FFF7E8] text-[#4B0808] uppercase text-[10px] font-bold tracking-wider border-b border-[#D9A441]/30">
              <tr>
                <th className="py-3 px-3.5">Product ID</th>
                <th className="py-3 px-3.5">Name</th>
                <th className="py-3 px-3.5">Category</th>
                <th className="py-3 px-3.5 text-right">Price 250g</th>
                <th className="py-3 px-3.5 text-right">Price 500g</th>
                <th className="py-3 px-3.5 text-right">Price 1kg</th>
                <th className="py-3 px-3.5 text-right">Cost/kg</th>
                <th className="py-3 px-3.5 text-right">Volume Sold</th>
                <th className="py-3 px-3.5 text-right">Revenue</th>
                <th className="py-3 px-3.5 text-center">Status</th>
                <th className="py-3 px-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9A441]/10">
              {filteredProducts.map((p) => {
                const salesStat = salesByProduct.find((s) => s.name === p.name);
                const computedKg = salesStat?.kg || p.kgSold || 0;
                const computedRev = salesStat?.revenue || p.revenue || 0;

                return (
                  <tr key={p.id} className="hover:bg-[#FFF7E8]/40 transition-colors">
                    <td className="py-3 px-3.5 font-mono font-bold text-[#4B0808]">{p.id}</td>
                    <td className="py-3 px-3.5 font-bold text-[#350505]">{p.name}</td>
                    <td className="py-3 px-3.5">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          p.category.includes('Sweet')
                            ? 'bg-amber-100 text-amber-900'
                            : 'bg-orange-100 text-orange-900'
                        }`}
                      >
                        {p.category}
                      </span>
                    </td>
                    <td className="py-3 px-3.5 text-right font-mono font-medium">₹{p.price250g}</td>
                    <td className="py-3 px-3.5 text-right font-mono font-medium">₹{p.price500g}</td>
                    <td className="py-3 px-3.5 text-right font-mono font-medium">₹{p.price1kg}</td>
                    <td className="py-3 px-3.5 text-right font-mono text-slate-500">₹{p.costPerKg || '—'}</td>
                    <td className="py-3 px-3.5 text-right font-mono font-bold text-slate-700">
                      {computedKg} kg
                    </td>
                    <td className="py-3 px-3.5 text-right font-mono font-black text-[#350505]">
                      ₹{computedRev.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-3.5 text-center">
                      <button
                        onClick={() => toggleStatus(p)}
                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer transition-colors ${
                          p.status === 'Active'
                            ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {p.status}
                      </button>
                    </td>
                    <td className="py-3 px-3.5 text-right space-x-1 whitespace-nowrap">
                      <button
                        onClick={() => handleStartEdit(p)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 cursor-pointer"
                        title="Edit Product"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setProductToDelete(p.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                        title="Delete Product"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {productToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl p-5 max-w-sm w-full shadow-2xl border border-red-200 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-base text-slate-900">Delete Product?</h3>
            <p className="text-xs text-slate-500">
              Are you sure you want to delete this product? Existing orders referencing it will remain unchanged.
            </p>
            <div className="flex items-center space-x-2 pt-2">
              <button
                onClick={() => setProductToDelete(null)}
                className="flex-1 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteProduct(productToDelete);
                  setProductToDelete(null);
                }}
                className="flex-1 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-xs cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/65 backdrop-blur-xs animate-fadeIn">
          <div className="bg-[#FFFCF4] border border-[#D9A441] rounded-t-3xl sm:rounded-2xl max-w-md w-full shadow-2xl overflow-hidden animate-slideUp">
            <div className="p-4 bg-[#350505] text-[#FFF7E8] flex items-center justify-between border-b border-[#D9A441]/40">
              <h3 className="font-serif font-bold text-base text-[#F2C45E]">Add New Sweet / Savoury</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-[#F2C45E] hover:bg-[#4B0808] p-1 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddProduct} className="p-4 sm:p-5 space-y-3 text-xs text-[#54221A] max-h-[85vh] overflow-y-auto">
              <div>
                <label className="block font-semibold mb-1 text-[#4B0808]">Product Name *</label>
                <input
                  type="text"
                  required
                  value={newProductName}
                  onChange={(e) => setNewProductName(e.target.value)}
                  placeholder="e.g. Traditional Mysore Pak"
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1 text-[#4B0808]">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as 'Sweet' | 'Savoury (Karam)')}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-semibold text-xs"
                >
                  <option value="Sweet">Sweet</option>
                  <option value="Savoury (Karam)">Savoury (Karam)</option>
                </select>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Price 250g (₹)</label>
                  <input
                    type="number"
                    value={price250g}
                    onChange={(e) => setPrice250g(parseFloat(e.target.value) || 0)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Price 500g (₹)</label>
                  <input
                    type="number"
                    value={price500g}
                    onChange={(e) => setPrice500g(parseFloat(e.target.value) || 0)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Price 1kg (₹)</label>
                  <input
                    type="number"
                    value={price1kg}
                    onChange={(e) => setPrice1kg(parseFloat(e.target.value) || 0)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-mono text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1 text-[#4B0808]">Estimated Raw Material Cost / kg (₹)</label>
                <input
                  type="number"
                  value={costPerKg}
                  onChange={(e) => setCostPerKg(parseFloat(e.target.value) || 0)}
                  placeholder="e.g. 350"
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-mono text-xs"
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
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Product Modal */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/65 backdrop-blur-xs animate-fadeIn">
          <div className="bg-[#FFFCF4] border border-[#D9A441] rounded-t-3xl sm:rounded-2xl max-w-md w-full shadow-2xl overflow-hidden animate-slideUp">
            <div className="p-4 bg-[#350505] text-[#FFF7E8] flex items-center justify-between border-b border-[#D9A441]/40">
              <h3 className="font-serif font-bold text-base text-[#F2C45E]">Edit {editingProduct.name}</h3>
              <button onClick={() => setEditingProduct(null)} className="text-[#F2C45E] hover:bg-[#4B0808] p-1 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-4 sm:p-5 space-y-3 text-xs text-[#54221A] max-h-[85vh] overflow-y-auto">
              <div>
                <label className="block font-semibold mb-1 text-[#4B0808]">Product Name</label>
                <input
                  type="text"
                  value={editFormData.name || ''}
                  onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1 text-[#4B0808]">Category</label>
                <input
                  type="text"
                  value={editFormData.category || ''}
                  onChange={(e) => setEditFormData({ ...editFormData, category: e.target.value })}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Price 250g (₹)</label>
                  <input
                    type="number"
                    value={editFormData.price250g || 0}
                    onChange={(e) => setEditFormData({ ...editFormData, price250g: parseFloat(e.target.value) || 0 })}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Price 500g (₹)</label>
                  <input
                    type="number"
                    value={editFormData.price500g || 0}
                    onChange={(e) => setEditFormData({ ...editFormData, price500g: parseFloat(e.target.value) || 0 })}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#4B0808]">Price 1kg (₹)</label>
                  <input
                    type="number"
                    value={editFormData.price1kg || 0}
                    onChange={(e) => setEditFormData({ ...editFormData, price1kg: parseFloat(e.target.value) || 0 })}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-mono text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1 text-[#4B0808]">Cost / kg (₹)</label>
                <input
                  type="number"
                  value={editFormData.costPerKg || 0}
                  onChange={(e) => setEditFormData({ ...editFormData, costPerKg: parseFloat(e.target.value) || 0 })}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-mono text-xs"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2 border-t border-[#D9A441]/30">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-bold text-[#350505] bg-[#D9A441] hover:bg-[#F2C45E] rounded-xl shadow-md cursor-pointer"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
