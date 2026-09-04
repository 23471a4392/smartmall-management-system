import React, { useState } from 'react';
import { Store, Search, Plus, MapPin, CheckCircle2, TrendingUp, Users } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import Modal from '../../components/common/Modal';

export default function ManagerStores() {
  const { stores, addStore, updateStore } = useStoreData();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();

  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const [newStoreName, setNewStoreName] = useState('');
  const [newCategory, setNewCategory] = useState('Fashion & Apparel');
  const [newFloor, setNewFloor] = useState('Ground Floor');
  const [newLocation, setNewLocation] = useState('G-115');
  const [newManager, setNewManager] = useState('');

  const filtered = stores.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateStore = (e) => {
    e.preventDefault();
    if (!newStoreName.trim()) return;

    addStore({
      name: newStoreName.trim(),
      category: newCategory,
      floor: newFloor,
      location: newLocation.trim(),
      manager: newManager.trim() || 'Store Operator',
      status: 'active',
      employeeCount: 4,
      totalSales: 0,
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80',
      description: 'New premium retail store in SmartMall.'
    });

    showToast(`Store "${newStoreName}" successfully registered!`, 'success');
    setShowAddModal(false);
    setNewStoreName('');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Store size={22} className="text-purple-600" />
            <span>Mall Stores & Retail Tenant Leases</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Directory of all operational tenant shops, location units, and staffing capacities.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-2 shadow-md self-start sm:self-center"
        >
          <Plus size={15} />
          <span>Add New Store</span>
        </button>
      </div>

      <div className="relative w-full sm:w-80">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search by store name, floor, category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
              <th className="py-3 font-bold">Store Name</th>
              <th className="py-3 font-bold">Category</th>
              <th className="py-3 font-bold">Floor & Bay</th>
              <th className="py-3 font-bold">Store Lead</th>
              <th className="py-3 font-bold">Staff Count</th>
              <th className="py-3 font-bold">Monthly Revenue</th>
              <th className="py-3 font-bold text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
            {filtered.map((st) => (
              <tr key={st.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={st.image || st.logo}
                      alt={st.name}
                      className="w-10 h-10 rounded-xl object-cover ring-1 ring-slate-200 dark:ring-slate-700 shrink-0"
                    />
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{st.name}</p>
                      <span className="text-[10px] text-slate-400">Unit ID: {st.id}</span>
                    </div>
                  </div>
                </td>

                <td className="py-4 text-slate-600 dark:text-slate-300 font-medium">{st.category}</td>

                <td className="py-4">
                  <span className="font-bold text-slate-900 dark:text-white block">{st.floor}</span>
                  <span className="text-[10px] text-slate-400">{st.location}</span>
                </td>

                <td className="py-4 text-slate-700 dark:text-slate-300 font-medium">
                  {st.manager || 'Marcus Reid'}
                </td>

                <td className="py-4 font-bold text-slate-900 dark:text-white">
                  {st.employeeCount || 4} Staff
                </td>

                <td className="py-4 font-black text-purple-600 dark:text-purple-400">
                  {formatPrice(st.totalSales || 185000)}
                </td>

                <td className="py-4 text-right">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    {st.status || 'Active'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <Modal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          title="Register New Tenant Store"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleCreateStore} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Store Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Zara Home"
                value={newStoreName}
                onChange={(e) => setNewStoreName(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Category
                </label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
                >
                  <option value="Fashion & Apparel">Fashion & Apparel</option>
                  <option value="Electronics & Tech">Electronics & Tech</option>
                  <option value="Groceries & Essentials">Groceries & Essentials</option>
                  <option value="Beauty & Wellness">Beauty & Wellness</option>
                  <option value="Footwear & Bags">Footwear & Bags</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Floor Level
                </label>
                <select
                  value={newFloor}
                  onChange={(e) => setNewFloor(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
                >
                  <option value="Ground Floor">Ground Floor</option>
                  <option value="First Floor">First Floor</option>
                  <option value="Second Floor">Second Floor</option>
                  <option value="Third Floor">Third Floor</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Unit Location Code
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. G-120"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Store Manager
                </label>
                <input
                  type="text"
                  placeholder="e.g. Robert Craig"
                  value={newManager}
                  onChange={(e) => setNewManager(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 text-xs mt-2"
            >
              <CheckCircle2 size={16} />
              <span>Confirm Store Registration</span>
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
