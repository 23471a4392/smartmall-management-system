import React, { useState } from 'react';
import { ShieldCheck, Lock, CheckCircle2, UserCheck, KeyRound } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';

export default function AdminRolesPermissions() {
  const { showToast } = useNotification();

  const [roles, setRoles] = useState([
    {
      id: 'role-admin',
      name: 'Mall Executive Superadmin',
      usersCount: 3,
      description: 'Full administrative access across all stores, settings, audit logs, and payments.',
      permissions: ['Manage Stores', 'Manage Products', 'Manage Orders', 'View Payments', 'Security Audit', 'Factory Reset']
    },
    {
      id: 'role-vendor',
      name: 'Store Owner / Merchant',
      usersCount: 15,
      description: 'Scoped to individual tenant boutique inventory, orders, reviews, and coupon creation.',
      permissions: ['Manage Store Products', 'Fulfill Store Orders', 'Manage Inventory', 'Reply to Reviews', 'Store Analytics']
    },
    {
      id: 'role-concierge',
      name: 'Mall Concierge / Guest Desk',
      usersCount: 8,
      description: 'Handles in-person customer assistance, lost & found, and event RSVP check-ins.',
      permissions: ['View Store Directory', 'Check-in Events', 'View Parking Status', 'Locker Pickup Override']
    },
    {
      id: 'role-customer',
      name: 'Shopper / Registered Patron',
      usersCount: 3420,
      description: 'Standard consumer account with multi-store shopping cart, wishlist, and reviews.',
      permissions: ['Multi-Store Cart', 'Wishlist', 'Place Orders', 'Post Reviews', 'Reserve Parking', 'RSVP Events']
    }
  ]);

  const handleTogglePerm = (roleId, perm) => {
    setRoles(
      roles.map((r) => {
        if (r.id === roleId) {
          const has = r.permissions.includes(perm);
          return {
            ...r,
            permissions: has ? r.permissions.filter(p => p !== perm) : [...r.permissions, perm]
          };
        }
        return r;
      })
    );
    showToast('Role permissions updated!', 'success');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="pb-6 border-b border-slate-100 dark:border-slate-700">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <ShieldCheck size={22} className="text-purple-600" />
          <span>Role-Based Access Control (RBAC) & Security Matrices</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Configure permissions and access boundaries for administrative, merchant, and shopper roles.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {roles.map((role) => (
          <div
            key={role.id}
            className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-base text-slate-900 dark:text-white">
                  {role.name}
                </span>
                <span className="text-[11px] font-bold text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-950 px-2.5 py-0.5 rounded-full">
                  {role.usersCount} Users
                </span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">{role.description}</p>
            </div>

            <div className="space-y-2 pt-3 border-t border-slate-200/60 dark:border-slate-700">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Assigned Privileges:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {role.permissions.map((perm) => (
                  <span
                    key={perm}
                    className="inline-flex items-center gap-1 text-[10px] font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 px-2 py-1 rounded-lg shadow-2xs"
                  >
                    <CheckCircle2 size={11} className="text-emerald-500" />
                    <span>{perm}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
