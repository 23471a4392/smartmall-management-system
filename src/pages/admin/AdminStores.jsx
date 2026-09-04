import React, { useState } from 'react';
import { Store, Plus, Search, Edit2, Trash2, MapPin, CheckCircle2 } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { useNotification } from '../../context/NotificationContext';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';

export default function AdminStores() {
  const { stores, addStore, updateStore, deleteStore, categories } = useStoreData();
  const { showToast } = useNotification();

  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingStoreId, setEditingStoreId] = useState(null);
  const [storeToDelete, setStoreToDelete] = useState(null);

  const [name, setName] = useState('');
  const [category, setCategory] = useState(categories[0]?.name || 'Electronics');
  const [floor, setFloor] = useState('Ground Floor');
  const [slotNumber, setSlotNumber] = useState('G-101');
  const [phone, setPhone] = useState('+1 (555) 000-0000');
  const [email, setEmail] = useState('');
  const [logo, setLogo] = useState('https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=200&q=80');
  const [banner, setBanner] = useState('https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=800&q=80');
  const [description, setDescription] = useState('');

  const filtered = stores.filter(
    s =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.slotNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenAdd = () => {
    setEditingStoreId(null);
    setName('');
    setCategory(categories[0]?.name || 'Electronics');
    setFloor('Ground Floor');
    setSlotNumber('G-105');
    setPhone('+1 (555) 123-4567');
    setEmail('contact@store.com');
    setDescription('');
    setShowModal(true);
  };

  const handleOpenEdit = (s) => {
    setEditingStoreId(s.id);
    setName(s.name);
    setCategory(s.category);
    setFloor(s.floor);
    setSlotNumber(s.slotNumber);
    setPhone(s.phone);
    setEmail(s.email || '');
    setLogo(s.logo);
    setBanner(s.banner);
    setDescription(s.description);
    setShowModal(true);
  };

  const handleSaveStore = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const payload = {
      name: name.trim(),
      category,
      floor,
      slotNumber,
      phone,
      email,
      logo,
      banner,
      description,
      rating: 4.8,
      reviewCount: 45,
      activeOffersCount: 2
    };

    if (editingStoreId) {
      updateStore(editingStoreId, payload);
      showToast(`Updated "${name}" boutique details!`, 'success');
    } else {
      addStore(payload);
      showToast(`Added new boutique "${name}" to directory!`, 'success');
    }

    setShowModal(false);
  };

  const handleDeleteConfirm = () => {
    if (storeToDelete) {
      deleteStore(storeToDelete.id);
      showToast(`Removed store "${storeToDelete.name}".`, 'info');
      setStoreToDelete(null);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Store size={22} className="text-purple-600" />
            <span>Mall Boutiques & Floor Leases ({stores.length})</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Manage physical retail leases, floor assignments, and storefront listings.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-md self-start sm:self-center"
        >
          <Plus size={15} />
          <span>Add New Store Lease</span>
        </button>
      </div>

      <div className="relative w-full sm:w-80">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search stores by name, slot..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
              <th className="py-3 font-bold">Boutique Name</th>
              <th className="py-3 font-bold">Category</th>
              <th className="py-3 font-bold">Floor Level</th>
              <th className="py-3 font-bold">Slot #</th>
              <th className="py-3 font-bold">Phone</th>
              <th className="py-3 font-bold">Rating</th>
              <th className="py-3 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
            {filtered.map((s) => (
              <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={s.logo}
                      alt={s.name}
                      className="w-10 h-10 rounded-xl object-cover ring-1 ring-slate-200 dark:ring-slate-700 shrink-0"
                    />
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{s.name}</p>
                      <span className="text-[10px] text-slate-400">{s.email || 'concierge@smartmall.com'}</span>
                    </div>
                  </div>
                </td>

                <td className="py-4 text-slate-600 dark:text-slate-300 font-medium">{s.category}</td>
                <td className="py-4 text-slate-700 dark:text-slate-300 font-semibold">{s.floor}</td>
                <td className="py-4 font-black text-purple-600 dark:text-purple-400">{s.slotNumber}</td>
                <td className="py-4 text-slate-500">{s.phone}</td>
                <td className="py-4 text-amber-500 font-bold">★ {s.rating}</td>

                <td className="py-4 text-right space-x-1.5">
                  <button
                    onClick={() => handleOpenEdit(s)}
                    className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={() => setStoreToDelete(s)}
                    className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Store Modal */}
      {showModal && (
        <Modal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          title={editingStoreId ? 'Edit Store Details' : 'Add New Boutique Lease'}
          maxWidth="max-w-lg"
        >
          <form onSubmit={handleSaveStore} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Store Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500 cursor-pointer"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Floor Level
                </label>
                <select
                  value={floor}
                  onChange={(e) => setFloor(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500 cursor-pointer"
                >
                  <option value="Ground Floor">Ground Floor (Atrium)</option>
                  <option value="First Floor">First Floor (Tech)</option>
                  <option value="Second Floor">Second Floor (Home)</option>
                  <option value="Third Floor">Third Floor (Dining)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Slot / Bay Number
                </label>
                <input
                  type="text"
                  required
                  value={slotNumber}
                  onChange={(e) => setSlotNumber(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Store Description
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 text-xs"
            >
              <CheckCircle2 size={16} />
              <span>Save Boutique Lease</span>
            </button>
          </form>
        </Modal>
      )}

      {/* Delete Dialog */}
      {storeToDelete && (
        <ConfirmDialog
          isOpen={!!storeToDelete}
          onClose={() => setStoreToDelete(null)}
          onConfirm={handleDeleteConfirm}
          title={`Remove Store "${storeToDelete.name}"`}
          message="Are you sure you want to terminate this boutique lease and remove it from the mall directory?"
          confirmText="Yes, Terminate Lease"
          isDestructive={true}
        />
      )}
    </div>
  );
}
