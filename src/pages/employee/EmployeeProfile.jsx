import React, { useState } from 'react';
import { User, Phone, Mail, Store, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';

export default function EmployeeProfile() {
  const { currentUser, updateProfile } = useAuth();
  const { showToast } = useNotification();

  const [name, setName] = useState(currentUser?.name || 'John Miller');
  const [phone, setPhone] = useState(currentUser?.phone || '+1 (555) 456-7890');
  const [email] = useState(currentUser?.email || 'employee.john@gmail.com');

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({ name, phone });
    showToast('Staff profile details updated!', 'success');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="pb-6 border-b border-slate-100 dark:border-slate-700">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <User size={22} className="text-blue-600" />
          <span>Staff Identity & Station Profile</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Official employee credentials, assigned department, and station contacts.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Identity Header */}
        <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
          <img
            src={currentUser?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'}
            alt="Employee Avatar"
            className="w-16 h-16 rounded-2xl object-cover ring-2 ring-blue-500/40"
          />
          <div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">{currentUser?.name || 'John Miller'}</h3>
            <p className="text-xs text-slate-500">Employee ID: <b className="font-mono">{currentUser?.employeeId || 'EMP-2041'}</b></p>
            <span className="inline-block mt-1 text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-950 px-2 py-0.5 rounded-full">
              {currentUser?.position || 'Senior Counter Specialist'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Full Legal Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Work Email Address
            </label>
            <input
              type="email"
              disabled
              value={email}
              className="w-full bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-500 outline-none cursor-not-allowed font-mono"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Emergency Phone Contact
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Assigned Retail Station
            </label>
            <input
              type="text"
              disabled
              value={`${currentUser?.storeName || 'Urban Fashion'} (${currentUser?.counterNumber || 'Counter 04'})`}
              className="w-full bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-500 outline-none cursor-not-allowed font-bold"
            />
          </div>
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition shadow-md flex items-center gap-2 text-xs"
        >
          <CheckCircle2 size={16} />
          <span>Save Profile Changes</span>
        </button>
      </form>
    </div>
  );
}
