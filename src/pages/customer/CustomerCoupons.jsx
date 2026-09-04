import React, { useState } from 'react';
import { Tag, Sparkles, Copy, Check, Gift, ArrowRight } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';

export default function CustomerCoupons() {
  const { coupons } = useStoreData();
  const { currentUser, updateProfile } = useAuth();
  const { showToast } = useNotification();
  const [copiedCode, setCopiedCode] = useState(null);

  const points = currentUser?.loyaltyPoints || 1450;

  const handleCopy = (code) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
      setCopiedCode(code);
      showToast(`Coupon "${code}" copied to clipboard!`, 'success');
      setTimeout(() => setCopiedCode(null), 3000);
    }
  };

  const handleRedeemPoints = (cost, value) => {
    if (points < cost) {
      showToast('Insufficient loyalty points balance.', 'error');
      return;
    }

    updateProfile({ loyaltyPoints: points - cost });
    showToast(`Redeemed ${cost} points for a $${value} SmartMall voucher!`, 'success', 'Points Converted');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Tag size={22} className="text-primary-600" />
            <span>My Loyalty Points & Vouchers</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Convert loyalty points into shopping discounts and apply active voucher codes.
          </p>
        </div>
      </div>

      {/* Points Balance Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-600 via-amber-500 to-primary-600 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="text-[11px] font-extrabold uppercase bg-white/20 px-3 py-0.5 rounded-full">
            VIP Tier 2 Gold Member
          </span>
          <div className="text-3xl font-black flex items-center gap-2 pt-1">
            <Sparkles size={28} />
            <span>{points} Loyalty Points</span>
          </div>
          <p className="text-xs text-amber-100">
            Earn 1 point for every $1 spent across any authorized boutique in SmartMall.
          </p>
        </div>

        {/* Quick Redeem */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <button
            onClick={() => handleRedeemPoints(500, 10)}
            className="flex-1 md:flex-none px-4 py-2.5 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-bold text-xs transition shadow-md"
          >
            Redeem 500 Pts ($10 Off)
          </button>
          <button
            onClick={() => handleRedeemPoints(1000, 25)}
            className="flex-1 md:flex-none px-4 py-2.5 rounded-2xl bg-slate-900 text-white hover:bg-black font-bold text-xs transition shadow-md"
          >
            Redeem 1,000 Pts ($25 Off)
          </button>
        </div>
      </div>

      {/* Available Coupon Codes */}
      <div className="space-y-4">
        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
          Active Shopping Vouchers ({coupons.length})
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {coupons.map((c) => {
            const isCopied = copiedCode === c.code;
            return (
              <div
                key={c.id}
                className="p-5 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40 flex flex-col justify-between space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-primary-600 dark:text-primary-400 uppercase">
                      {c.badge || 'Discount Code'}
                    </span>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">{c.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{c.description}</p>
                  </div>
                  <span className="text-[10px] text-slate-400 shrink-0">Exp: {c.expiryDate}</span>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-200/80 dark:border-slate-800">
                  <span className="font-mono font-black text-xs text-slate-900 dark:text-white tracking-widest">
                    {c.code}
                  </span>
                  <button
                    onClick={() => handleCopy(c.code)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 ${
                      isCopied
                        ? 'bg-emerald-600 text-white'
                        : 'bg-primary-600 hover:bg-primary-700 text-white'
                    }`}
                  >
                    {isCopied ? <Check size={13} /> : <Copy size={13} />}
                    <span>{isCopied ? 'Copied' : 'Copy Code'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
