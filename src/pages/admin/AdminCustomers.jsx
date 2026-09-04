import React, { useState } from 'react';
import { Users, Search, Trash2, ShieldCheck, Sparkles, Mail, Phone, Calendar } from 'lucide-react';
import { initialUsers } from '../../data/initialUsers';
import { useNotification } from '../../context/NotificationContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import EmptyState from '../../components/common/EmptyState';

export default function AdminCustomers() {
  const [customers, setCustomers] = useState(
    initialUsers.filter(u => u.role === 'customer')
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [customerToDelete, setCustomerToDelete] = useState(null);
  const { showToast } = useNotification();

  const filtered = customers.filter(
    c =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.phone && c.phone.includes(searchQuery))
  );

  const handleDeleteConfirm = () => {
    if (customerToDelete) {
      setCustomers(customers.filter(c => c.id !== customerToDelete.id));
      showToast(`Removed shopper "${customerToDelete.name}".`, 'info');
      setCustomerToDelete(null);
    }
  };

  const handleToggleVIP = (id) => {
    setCustomers(
      customers.map(c =>
        c.id === id ? { ...c, isVIP: !c.isVIP, loyaltyPoints: (c.loyaltyPoints || 100) + 500 } : c
      )
    );
    showToast('Customer VIP tier toggled!', 'success');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Users size={22} className="text-purple-600" />
            <span>Shoppers & Customer Accounts ({customers.length})</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Registered customer directory, VIP statuses, and loyalty points balances.
          </p>
        </div>

        <span className="bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-bold text-xs px-3.5 py-1.5 rounded-full border border-purple-200 dark:border-purple-800 self-start sm:self-center">
          {filtered.length} Active Accounts
        </span>
      </div>

      <div className="relative w-full sm:w-80">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search shoppers by name, email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
        />
      </div>

      {filtered.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 font-bold">Shopper Name</th>
                <th className="py-3 font-bold">Email</th>
                <th className="py-3 font-bold">Phone</th>
                <th className="py-3 font-bold">Member Since</th>
                <th className="py-3 font-bold">Loyalty Balance</th>
                <th className="py-3 font-bold">Tier</th>
                <th className="py-3 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={c.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                        alt={c.name}
                        className="w-9 h-9 rounded-xl object-cover shrink-0 ring-1 ring-purple-500/20"
                      />
                      <span className="font-bold text-slate-900 dark:text-white">{c.name}</span>
                    </div>
                  </td>

                  <td className="py-4 text-slate-500">{c.email}</td>
                  <td className="py-4 text-slate-500">{c.phone || '+1 (555) 000-0000'}</td>
                  <td className="py-4 text-slate-500">{c.memberSince || '2024'}</td>
                  <td className="py-4 font-black text-purple-600 dark:text-purple-400">
                    {c.loyaltyPoints || 450} Pts
                  </td>

                  <td className="py-4">
                    <button
                      onClick={() => handleToggleVIP(c.id)}
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase transition ${
                        c.isVIP
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                          : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {c.isVIP ? 'VIP Gold' : 'Standard'}
                    </button>
                  </td>

                  <td className="py-4 text-right">
                    <button
                      onClick={() => setCustomerToDelete(c)}
                      className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                      title="Remove customer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState
          icon="search"
          title="No Shoppers Found"
          description="No customer accounts match your search query."
        />
      )}

      {/* Delete Dialog */}
      {customerToDelete && (
        <ConfirmDialog
          isOpen={!!customerToDelete}
          onClose={() => setCustomerToDelete(null)}
          onConfirm={handleDeleteConfirm}
          title={`Remove Customer "${customerToDelete.name}"`}
          message="Are you sure you want to deactivate and remove this customer account?"
          confirmText="Yes, Remove Customer"
          isDestructive={true}
        />
      )}
    </div>
  );
}
