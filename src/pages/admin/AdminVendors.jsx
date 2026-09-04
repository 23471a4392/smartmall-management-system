import React, { useState } from 'react';
import { Store, Search, CheckCircle2, XCircle, ShieldCheck, Mail, Phone } from 'lucide-react';
import { initialUsers } from '../../data/initialUsers';
import { useStoreData } from '../../context/StoreDataContext';
import { useNotification } from '../../context/NotificationContext';
import Modal from '../../components/common/Modal';

export default function AdminVendors() {
  const [vendors, setVendors] = useState(
    initialUsers.filter(u => u.role === 'vendor')
  );
  const { stores } = useStoreData();
  const { showToast } = useNotification();
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = vendors.filter(
    v =>
      v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (v.storeName && v.storeName.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleToggleStatus = (id) => {
    setVendors(
      vendors.map(v =>
        v.id === id ? { ...v, status: v.status === 'Active' ? 'Suspended' : 'Active' } : v
      )
    );
    showToast('Merchant approval status toggled!', 'success');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Store size={22} className="text-purple-600" />
            <span>Authorized Merchants & Store Owners ({vendors.length})</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Manage leasing agreements, boutique commission splits, and account activations.
          </p>
        </div>

        <span className="bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-bold text-xs px-3.5 py-1.5 rounded-full border border-purple-200 dark:border-purple-800 self-start sm:self-center">
          {filtered.length} Merchants
        </span>
      </div>

      <div className="relative w-full sm:w-80">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search merchants, boutique names..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
              <th className="py-3 font-bold">Merchant Name</th>
              <th className="py-3 font-bold">Assigned Boutique</th>
              <th className="py-3 font-bold">Email</th>
              <th className="py-3 font-bold">Phone</th>
              <th className="py-3 font-bold">Commission</th>
              <th className="py-3 font-bold">Status</th>
              <th className="py-3 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
            {filtered.map((v) => (
              <tr key={v.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={v.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'}
                      alt={v.name}
                      className="w-9 h-9 rounded-xl object-cover shrink-0 ring-1 ring-purple-500/20"
                    />
                    <span className="font-bold text-slate-900 dark:text-white">{v.name}</span>
                  </div>
                </td>

                <td className="py-4 font-extrabold text-purple-600 dark:text-purple-400">
                  {v.storeName || 'Apex Electronics'}
                </td>

                <td className="py-4 text-slate-500">{v.email}</td>
                <td className="py-4 text-slate-500">{v.phone || '+1 (555) 000-0000'}</td>
                <td className="py-4 font-bold text-slate-700 dark:text-slate-300">
                  {v.commissionRate || '12%'}
                </td>

                <td className="py-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                      v.status === 'Active' || !v.status
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                    }`}
                  >
                    {v.status || 'Active'}
                  </span>
                </td>

                <td className="py-4 text-right">
                  <button
                    onClick={() => handleToggleStatus(v.id)}
                    className="px-3 py-1 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                  >
                    {v.status === 'Suspended' ? 'Approve' : 'Suspend'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
