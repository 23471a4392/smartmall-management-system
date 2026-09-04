import React, { useState } from 'react';
import { Tag, Plus, Trash2, Edit2, CheckCircle2 } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { useNotification } from '../../context/NotificationContext';
import Modal from '../../components/common/Modal';

export default function AdminCoupons() {
  const { coupons, addCoupon, deleteCoupon } = useStoreData();
  const { showToast } = useNotification();

  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [code, setCode] = useState('');
  const [discountType, setDiscountType] = useState('percentage'); // 'percentage' | 'fixed'
  const [discountValue, setDiscountValue] = useState(15);
  const [minOrder, setMinOrder] = useState(50);
  const [expiryDate, setExpiryDate] = useState('Dec 31, 2024');
  const [description, setDescription] = useState('');

  const handleSaveCoupon = (e) => {
    e.preventDefault();
    if (!code.trim() || !title.trim()) return;

    addCoupon({
      title: title.trim(),
      code: code.trim().toUpperCase(),
      discountType,
      discountValue: parseFloat(discountValue),
      minOrder: parseFloat(minOrder),
      expiryDate,
      description: description.trim(),
      badge: `${discountValue}% OFF`
    });

    showToast(`Voucher code "${code}" created!`, 'success');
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
            <Tag size={22} className="text-purple-600" />
            <span>Mall-Wide Voucher & Coupon Codes ({coupons.length})</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Issue promotional codes for seasonal festivals, VIP shoppers, and new customer welcome perks.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-md self-start sm:self-center"
        >
          <Plus size={15} />
          <span>Create Voucher</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {coupons.map((c) => (
          <div
            key={c.id}
            className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 flex flex-col justify-between space-y-3"
          >
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                  {c.badge || `${c.discountValue}% OFF`}
                </span>
                <span className="text-[10px] text-slate-400">Exp: {c.expiryDate}</span>
              </div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">{c.title}</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{c.description}</p>
            </div>

            <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="font-mono font-black text-purple-600 dark:text-purple-400">
                {c.code}
              </span>
              <button
                onClick={() => {
                  deleteCoupon(c.id);
                  showToast('Voucher deactivated.', 'info');
                }}
                className="text-rose-600 hover:underline flex items-center gap-1 font-semibold"
              >
                <Trash2 size={13} />
                <span>Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Coupon Modal */}
      {showModal && (
        <Modal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          title="Create Mall Voucher Code"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleSaveCoupon} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Voucher Title
              </label>
              <input
                type="text"
                required
                placeholder="e.g. VIP Customer 15% Welcome"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Coupon Code
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. VIP15"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs uppercase font-mono text-slate-900 dark:text-white outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Discount Value (% or $)
                </label>
                <input
                  type="number"
                  required
                  value={discountValue}
                  onChange={(e) => setDiscountValue(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Min Spend ($)
                </label>
                <input
                  type="number"
                  required
                  value={minOrder}
                  onChange={(e) => setMinOrder(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Expiry Date
                </label>
                <input
                  type="text"
                  required
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Description
              </label>
              <textarea
                rows={3}
                required
                placeholder="Terms, exclusions..."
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
              <span>Issue Voucher Code</span>
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
