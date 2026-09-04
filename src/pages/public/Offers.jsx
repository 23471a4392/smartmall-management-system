import React, { useState } from 'react';
import { Tag, Sparkles, Copy, Check, Percent, ArrowRight, Clock, ShieldCheck } from 'lucide-react';
import Breadcrumb from '../../components/common/Breadcrumb';
import { useStoreData } from '../../context/StoreDataContext';
import { useNotification } from '../../context/NotificationContext';
import { formatCurrency } from '../../utils/formatters';

export default function Offers() {
  const { offers, coupons } = useStoreData();
  const { showToast } = useNotification();
  const [copiedCode, setCopiedCode] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const handleCopyCoupon = (code) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
      setCopiedCode(code);
      showToast(`Coupon code "${code}" copied to clipboard!`, 'success', 'Coupon Copied');
      setTimeout(() => setCopiedCode(null), 3000);
    }
  };

  const filteredOffers = offers.filter(
    o => selectedCategory === 'all' || o.category.toLowerCase().includes(selectedCategory.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
      <Breadcrumb items={[{ label: 'Offers, Flash Deals & Coupons' }]} />

      {/* Hero */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-rose-950 via-slate-900 to-primary-950 text-white p-8 sm:p-12 border border-rose-800/50 shadow-2xl space-y-4">
        <div className="inline-flex items-center gap-2 bg-rose-600 text-white text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
          <Sparkles size={14} />
          <span>Mega Autumn Mall Promotions</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight max-w-2xl">
          Exclusive Mall Discounts & Redeemable Vouchers
        </h1>
        <p className="text-slate-300 text-xs sm:text-sm max-w-xl leading-relaxed">
          Copy verified voucher codes and apply them at checkout for instant discounts up to 50% across 15+ mall boutiques.
        </p>
      </div>

      {/* 1. Working Coupon Codes Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-wider">
              Instant Savings
            </span>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">
              Working Voucher Codes ({coupons.length})
            </h2>
          </div>
          <span className="text-xs text-slate-500">Click any card to copy code</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {coupons.map((coupon) => {
            const isCopied = copiedCode === coupon.code;
            return (
              <div
                key={coupon.id}
                onClick={() => handleCopyCoupon(coupon.code)}
                className="group relative bg-white dark:bg-slate-800/90 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-700/80 p-6 shadow-sm hover:shadow-xl hover:border-primary-500 dark:hover:border-primary-500 cursor-pointer transition-all duration-300 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-primary-100 dark:bg-primary-950 text-primary-700 dark:text-primary-300">
                      {coupon.badge || 'Active Voucher'}
                    </span>
                    <span className="text-xs text-slate-400">Exp: {coupon.expiryDate}</span>
                  </div>

                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                    {coupon.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {coupon.description}
                  </p>
                </div>

                {/* Coupon Code Block */}
                <div className="pt-2 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between bg-slate-50 dark:bg-slate-900/60 p-3 rounded-2xl">
                  <div className="flex items-center gap-2">
                    <Tag size={16} className="text-primary-600" />
                    <span className="font-black text-sm tracking-wider text-slate-900 dark:text-white font-mono">
                      {coupon.code}
                    </span>
                  </div>

                  <button
                    type="button"
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 shadow-sm ${
                      isCopied
                        ? 'bg-emerald-600 text-white'
                        : 'bg-primary-600 hover:bg-primary-700 text-white'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check size={13} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Promotional Campaigns & Store Offers */}
      <div className="space-y-6 pt-6 border-t border-slate-200 dark:border-slate-800">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-wider">
              Store Campaigns
            </span>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">
              Boutique Flash & Weekend Offers
            </h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto">
            {['all', 'fashion', 'electronics', 'grocery', 'beauty', 'dining'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold capitalize transition ${
                  selectedCategory === cat
                    ? 'bg-primary-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredOffers.map((offer) => (
            <div
              key={offer.id}
              className="group bg-slate-950 text-white rounded-3xl overflow-hidden border border-slate-800 shadow-xl flex flex-col justify-between"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={offer.banner}
                  alt={offer.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                <span className="absolute top-4 left-4 bg-rose-600 text-white text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow">
                  {offer.discountTag}
                </span>

                <span className="absolute bottom-3 left-4 text-xs font-bold text-primary-300">
                  {offer.store}
                </span>
              </div>

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <h3 className="text-lg font-black text-white leading-snug">{offer.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{offer.description}</p>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-400">Valid until: {offer.validUntil}</span>
                  <button
                    onClick={() => handleCopyCoupon(offer.code)}
                    className="bg-primary-600 hover:bg-primary-500 text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5"
                  >
                    <Tag size={13} />
                    <span>Copy Code: {offer.code}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
