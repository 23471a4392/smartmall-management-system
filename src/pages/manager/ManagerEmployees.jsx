import React, { useState } from 'react';
import { Users, Plus, Search, Edit2, CheckCircle2, Award, Clock, Store, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import Modal from '../../components/common/Modal';

export default function ManagerEmployees() {
  const { users, setUsers } = useAuth();
  const { transactions } = useMallOperations();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();

  const [searchQuery, setSearchQuery] = useState('');
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedEmp, setSelectedEmp] = useState(null);

  // Edit / Assignment Fields
  const [assignedStore, setAssignedStore] = useState('Urban Fashion');
  const [assignedCounter, setAssignedCounter] = useState('Counter 04');
  const [assignedShift, setAssignedShift] = useState('Morning Shift (09:00 - 17:00)');
  const [department, setDepartment] = useState('Fashion & Retail');

  const employees = users.filter(u => u.role === 'employee');

  const filtered = employees.filter(e =>
    e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (e.storeName || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenAssign = (emp) => {
    setSelectedEmp(emp);
    setAssignedStore(emp.storeName || 'Urban Fashion');
    setAssignedCounter(emp.counterNumber || 'Counter 04');
    setAssignedShift(emp.shift || 'Morning Shift (09:00 - 17:00)');
    setDepartment(emp.department || 'Fashion & Retail');
    setShowAssignModal(true);
  };

  const handleSaveAssignment = (e) => {
    e.preventDefault();
    if (!selectedEmp) return;

    setUsers(prev => prev.map(u => {
      if (u.id === selectedEmp.id) {
        return {
          ...u,
          storeName: assignedStore,
          counterNumber: assignedCounter,
          shift: assignedShift,
          department
        };
      }
      return u;
    }));

    showToast(`Assigned ${selectedEmp.name} to ${assignedStore} (${assignedCounter}, ${assignedShift})!`, 'success', 'Assignment Updated');
    setShowAssignModal(false);
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Users size={22} className="text-purple-600" />
            <span>Employee Staff Management & Counter Roster</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Assign store locations, POS counter numbers, work shifts, and monitor staff performance.
          </p>
        </div>

        <span className="bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-bold text-xs px-3.5 py-1.5 rounded-full border border-purple-200 dark:border-purple-800 self-start sm:self-center">
          {employees.length} Staff Members
        </span>
      </div>

      {/* Top Performance Ranking Cards */}
      <div className="space-y-3">
        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
          <Award size={16} className="text-amber-500" />
          <span>Employee Performance Leaderboard</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { name: 'John Miller', role: 'Counter 04 Specialist', store: 'Urban Fashion', score: '98%', sales: '$107,000', assists: 24 },
            { name: 'Elena Rostova', role: 'TechZone Senior Cashier', store: 'Apex Electronics', score: '96%', sales: '$89,400', assists: 19 },
            { name: 'Marcus Vance', role: 'Produce Supervisor', store: 'FreshMart Organic', score: '93%', sales: '$76,200', assists: 15 }
          ].map((top, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900 dark:text-white">
                  #{idx + 1} {top.name}
                </span>
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  {top.score} Score
                </span>
              </div>
              <p className="text-xs text-slate-400">{top.role} • {top.store}</p>
              <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="font-black text-purple-600 dark:text-purple-400">{top.sales}</span>
                <span className="text-slate-400">{top.assists} Customer Assists</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Search and Table */}
      <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-700">
        <div className="relative w-full sm:w-80">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search employee by name, email, store..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 font-bold">Employee</th>
                <th className="py-3 font-bold">Store & Counter</th>
                <th className="py-3 font-bold">Department</th>
                <th className="py-3 font-bold">Assigned Shift</th>
                <th className="py-3 font-bold">Phone</th>
                <th className="py-3 font-bold">Status</th>
                <th className="py-3 font-bold text-right">Roster & Assignment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {filtered.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={emp.avatar}
                        alt={emp.name}
                        className="w-10 h-10 rounded-xl object-cover ring-1 ring-slate-200 dark:ring-slate-700"
                      />
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">{emp.name}</p>
                        <span className="text-[10px] text-slate-400">{emp.email}</span>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 font-bold text-slate-900 dark:text-white">
                    {emp.storeName || 'Urban Fashion'}
                    <span className="text-[10px] font-normal text-slate-400 block">
                      {emp.counterNumber || 'Counter 04'}
                    </span>
                  </td>

                  <td className="py-4 text-slate-600 dark:text-slate-300 font-medium">
                    {emp.department || 'Fashion & Retail'}
                  </td>

                  <td className="py-4 text-purple-600 dark:text-purple-400 font-bold">
                    {emp.shift || 'Morning Shift (09:00 - 17:00)'}
                  </td>

                  <td className="py-4 text-slate-500">{emp.phone}</td>

                  <td className="py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      Active
                    </span>
                  </td>

                  <td className="py-4 text-right">
                    <button
                      onClick={() => handleOpenAssign(emp)}
                      className="px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/60 hover:bg-purple-600 hover:text-white text-purple-600 dark:text-purple-300 font-bold text-xs transition flex items-center gap-1.5 ml-auto shadow-xs"
                    >
                      <Edit2 size={12} />
                      <span>Assign Counter / Shift</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Assignment Modal */}
      {showAssignModal && selectedEmp && (
        <Modal
          isOpen={showAssignModal}
          onClose={() => setShowAssignModal(false)}
          title={`Assign Staff: ${selectedEmp.name}`}
          maxWidth="max-w-md"
        >
          <form onSubmit={handleSaveAssignment} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Assign Store
              </label>
              <select
                value={assignedStore}
                onChange={(e) => setAssignedStore(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
              >
                <option value="Urban Fashion">Urban Fashion (Ground Floor G-102)</option>
                <option value="Apex Electronics">Apex Electronics (First Floor F-205)</option>
                <option value="FreshMart Organic">FreshMart Organic (Ground Floor G-101)</option>
                <option value="Beauty Palace">Beauty Palace (First Floor F-210)</option>
                <option value="Footwear Lounge">Footwear Lounge (Ground Floor G-108)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Assign POS Counter
              </label>
              <select
                value={assignedCounter}
                onChange={(e) => setAssignedCounter(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500 font-mono font-bold"
              >
                <option value="Counter 01">Counter 01 (Entrance Express)</option>
                <option value="Counter 02">Counter 02 (Cash & Bagging)</option>
                <option value="Counter 03">Counter 03 (Returns & Exchanges)</option>
                <option value="Counter 04">Counter 04 (Main Cashier Terminal)</option>
                <option value="Counter 05">Counter 05 (VIP Checkout Lounge)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Work Shift Timing
              </label>
              <select
                value={assignedShift}
                onChange={(e) => setAssignedShift(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
              >
                <option value="Morning Shift (09:00 - 17:00)">Morning Shift (09:00 - 17:00)</option>
                <option value="Evening Shift (14:00 - 22:00)">Evening Shift (14:00 - 22:00)</option>
                <option value="Night Closing (17:00 - 01:00)">Night Closing (17:00 - 01:00)</option>
                <option value="Weekend Special (10:00 - 21:00)">Weekend Special (10:00 - 21:00)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Department
              </label>
              <input
                type="text"
                required
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 text-xs"
            >
              <CheckCircle2 size={16} />
              <span>Save & Publish Staff Roster</span>
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
