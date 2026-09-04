import React, { useState } from 'react';
import { Tag, Plus, Search, CheckCircle2, ToggleLeft, ToggleRight, Trash2, Sparkles } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { useNotification } from '../../context/NotificationContext';
import Modal from '../../components/common/Modal';

export default function ManagerOffers() {
  const { offers, addOffer, updateOffer, deleteOffer } = useStoreData();
  const { showToast } = useNotification();

  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [discount, setDiscount] = useState('30% OFF');
  const [store, setStore] = useState('Urban Fashion');
  const [category, setCategory] = useState('Fashion');
  const [code, setCode] = useState('');
  const [description, setDescription] = useState('');

  const handleCreate = (e) => {
    e.preventDefault();
    if (!title.trim() || !code.trim()) return;

    addOffer({
      title: title.trim(),
      discount: discount.trim(),
      store,
      category,
      code: code.trim().toUpperCase(),
      description: description.trim() || 'Exclusive seasonal mall promotion.',
      validUntil: '2024-12-31',
      isActive: true,
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80'
    });

    showToast(`Promotion "${title}" published! It is now live on the Customer Offers page.`, 'success', 'Offer Created');
    setShowModal(false);
    setTitle('');
    setCode('');
    setDescription('');
  };

  const handleToggle = (offer) => {
    const nextState = !offer.isActive;
    updateOffer(offer.id, { isActive: nextState });
    showToast(`Offer "${offer.title}" set to ${nextState ? 'Active' : 'Inactive'}.`, 'info');
  };

  const handleDelete = (id, offerTitle) => {
    deleteOffer(id);
    showToast(`Offer "${offerTitle}" removed.`, 'info');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Tag size={22} className="text-purple-600" />
            <span>Mall Offers & Promotional Campaigns</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Active promotions sync automatically to the public and customer offers catalog.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-2 shadow-md self-start sm:self-center"
        >
          <Plus size={15} />
          <span>Launch New Offer</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {offers.map((off) => (
          <div
            key={off.id}
            className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300">
                  {off.discount}
                </span>
                <span className="font-mono font-bold text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 px-2 py-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
                  CODE: {off.code}
                </span>
              </div>

              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">{off.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{off.description}</p>
              <div className="text-[11px] text-slate-400">
                Store: <b className="text-slate-700 dark:text-slate-300">{off.store}</b> • Valid Until: {off.validUntil}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between">
              <button
                onClick={() => handleToggle(off)}
                className={`text-xs font-bold flex items-center gap-1.5 transition ${
                  off.isActive !== false ? 'text-emerald-600' : 'text-slate-400'
                }`}
              >
                {off.isActive !== false ? (
                  <>
                    <ToggleRight size={20} className="text-emerald-500" />
                    <span>Active on Mall App</span>
                  </>
                ) : (
                  <>
                    <ToggleLeft size={20} className="text-slate-400" />
                    <span>Deactivated</span>
                  </>
                )}
              </button>

              <button
                onClick={() => handleDelete(off.id, off.title)}
                className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1"
              >
                <Trash2 size={13} />
                <span>Remove</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <Modal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          title="Create Mall Promotional Offer"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Campaign / Offer Title
              </label>
              <input
                type="text"
                required
                placeholder="e.g. End of Season Grand Fashion Sale"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Discount Tag
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 40% OFF"
                  value={discount}
                  onChange={(e) => setDiscount(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Promo Coupon Code
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. GRAND40"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs uppercase font-mono text-slate-900 dark:text-white outline-none focus:border-purple-500 font-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Applicable Store
                </label>
                <select
                  value={store}
                  onChange={(e) => setStore(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
                >
                  <option value="All Mall Stores">All Mall Stores (Mall-Wide)</option>
                  <option value="Urban Fashion">Urban Fashion</option>
                  <option value="Apex Electronics">Apex Electronics</option>
                  <option value="FreshMart Organic">FreshMart Organic</option>
                  <option value="Beauty Palace">Beauty Palace</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
                >
                  <option value="Fashion">Fashion</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Groceries">Groceries</option>
                  <option value="Dining">Dining</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Description
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Details of terms and conditions..."
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 text-xs"
            >
              <CheckCircle2 size={16} />
              <span>Publish Active Offer to Mall Platform</span>
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
