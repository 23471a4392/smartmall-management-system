import React, { useState } from 'react';
import { Grid, Plus, Edit2, Trash2, CheckCircle2, ShoppingBag } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { useNotification } from '../../context/NotificationContext';
import Modal from '../../components/common/Modal';

export default function AdminCategories() {
  const { categories, addCategory, updateCategory, deleteCategory } = useStoreData();
  const { showToast } = useNotification();

  const [showModal, setShowModal] = useState(false);
  const [editingCatId, setEditingCatId] = useState(null);

  const [name, setName] = useState('');
  const [icon, setIcon] = useState('ShoppingBag');
  const [image, setImage] = useState('https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80');
  const [description, setDescription] = useState('');
  const [itemCount, setItemCount] = useState(12);

  const handleOpenAdd = () => {
    setEditingCatId(null);
    setName('');
    setIcon('ShoppingBag');
    setImage('https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80');
    setDescription('');
    setItemCount(10);
    setShowModal(true);
  };

  const handleOpenEdit = (c) => {
    setEditingCatId(c.id);
    setName(c.name);
    setIcon(c.icon || 'ShoppingBag');
    setImage(c.image);
    setDescription(c.description);
    setItemCount(c.itemCount || 10);
    setShowModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const payload = {
      name: name.trim(),
      icon,
      image,
      description: description.trim(),
      itemCount: parseInt(itemCount) || 10,
      subcategories: ['Luxury Collections', 'Daily Essentials', 'Trending Designs']
    };

    if (editingCatId) {
      updateCategory(editingCatId, payload);
      showToast(`Category "${name}" updated!`, 'success');
    } else {
      addCategory(payload);
      showToast(`Added new category "${name}"!`, 'success');
    }

    setShowModal(false);
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Grid size={22} className="text-purple-600" />
            <span>Mall Shopping Departments ({categories.length})</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Organize catalog products and boutique taxonomies across the mall.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-md self-start sm:self-center"
        >
          <Plus size={15} />
          <span>Add Department</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((c) => (
          <div
            key={c.id}
            className="p-4 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3 min-w-0">
              <img src={c.image} alt={c.name} className="w-12 h-12 rounded-2xl object-cover shrink-0" />
              <div className="min-w-0">
                <h4 className="font-extrabold text-sm text-slate-900 dark:text-white truncate">{c.name}</h4>
                <span className="text-[11px] text-slate-400">{c.itemCount}+ Products</span>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => handleOpenEdit(c)}
                className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
              >
                <Edit2 size={14} />
              </button>
              {categories.length > 5 && (
                <button
                  onClick={() => {
                    deleteCategory(c.id);
                    showToast('Department removed.', 'info');
                  }}
                  className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Category Modal */}
      {showModal && (
        <Modal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          title={editingCatId ? 'Edit Department' : 'Create New Department'}
          maxWidth="max-w-md"
        >
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Department Name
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
                Department Banner Image URL
              </label>
              <input
                type="url"
                required
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Short Description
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
              <span>Save Department</span>
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
