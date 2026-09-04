import React, { useState } from 'react';
import { Tag, Plus, Trash2, Edit2, CheckCircle2, Sparkles } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import Modal from '../../components/common/Modal';

export default function VendorOffers() {
  const { stores, offers, addOffer, deleteOffer } = useStoreData();
  const { currentUser } = useAuth();
  const { showToast } = useNotification();

  const vendorStore = stores.find(s => s.id === currentUser?.storeId || s.vendorId === currentUser?.id) || stores[0];
  const storeOffers = offers.filter(o => o.storeId === vendorStore?.id || o.store === vendorStore?.name);

  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [code, setCode] = useState('');
  const [discountTag, setDiscountTag] = useState('20% OFF');
  const [validUntil, setValidUntil] = useState('Dec 31, 2024');
  const [description, setDescription] = useState('');

  const handleCreateOffer = (e) => {
    e.preventDefault();
    if (!title.trim() || !code.trim()) return;

    addOffer({
      title: title.trim(),
      code: code.trim().toUpperCase(),
      discountTag,
      validUntil,
      description: description.trim(),
      store: vendorStore.name,
      storeId: vendorStore.id,
      category: vendorStore.category,
      banner: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=800&q=80'
    });

    showToast(`Campaign "${title}" created successfully!`, 'success');
    setShowModal(false);
    setTitle('');
    setCode('');
    setDescription('');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Tag size={22} className="text-primary-600" />
            <span>Store Flash Deals & Campaigns ({storeOffers.length})</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Launch seasonal promotions and promo voucher codes for your boutique.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-md self-start sm:self-center"
        >
          <Plus size={15} />
          <span>Launch Promotion</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {storeOffers.map((off) => (
          <div
            key={off.id}
            className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                  {off.discountTag}
                </span>
                <span className="text-[10px] text-slate-400">Exp: {off.validUntil}</span>
              </div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">{off.title}</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{off.description}</p>
            </div>

            <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="font-mono font-black text-primary-600 dark:text-primary-400">
                Code: {off.code}
              </span>
              <button
                onClick={() => {
                  deleteOffer(off.id);
                  showToast('Offer deleted.', 'info');
                }}
                className="text-rose-600 hover:underline flex items-center gap-1 font-semibold"
              >
                <Trash2 size={13} />
                <span>End Campaign</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Launch Offer Modal */}
      {showModal && (
        <Modal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          title="Launch Promotional Campaign"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleCreateOffer} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Campaign Headline
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Weekend Flash Sale: 20% Off Audio"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Voucher Code
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. FLASH20"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs uppercase font-mono text-slate-900 dark:text-white outline-none focus:border-primary-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Badge Tag
                </label>
                <input
                  type="text"
                  required
                  value={discountTag}
                  onChange={(e) => setDiscountTag(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Campaign Expiry
              </label>
              <input
                type="text"
                required
                value={validUntil}
                onChange={(e) => setValidUntil(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Description
              </label>
              <textarea
                rows={3}
                required
                placeholder="Campaign terms, eligible categories..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 text-xs"
            >
              <CheckCircle2 size={16} />
              <span>Launch Campaign Live</span>
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
