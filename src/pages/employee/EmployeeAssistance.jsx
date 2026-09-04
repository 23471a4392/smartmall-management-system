import React, { useState } from 'react';
import { HelpCircle, Plus, CheckCircle2, Clock, User, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useNotification } from '../../context/NotificationContext';
import Modal from '../../components/common/Modal';

export default function EmployeeAssistance() {
  const { currentUser } = useAuth();
  const { assistanceRequests, addCustomerAssistance, updateAssistanceStatus } = useMallOperations();
  const { showToast } = useNotification();

  const [showModal, setShowModal] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [requestType, setRequestType] = useState('Size & Fit Check');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');

  const handleCreate = (e) => {
    e.preventDefault();
    if (!customerName.trim() || !description.trim()) return;

    addCustomerAssistance({
      customerName: customerName.trim(),
      requestType,
      description: description.trim(),
      priority,
      store: currentUser?.storeName || 'Urban Fashion',
      counterNumber: currentUser?.counterNumber || 'Counter 04',
      employee: currentUser?.name || 'John Miller'
    });

    showToast(`Assistance request logged for ${customerName}!`, 'success');
    setShowModal(false);
    setCustomerName('');
    setDescription('');
  };

  const handleToggleStatus = (reqId, currentStatus) => {
    const nextStatus = currentStatus === 'Resolved' ? 'In Progress' : 'Resolved';
    updateAssistanceStatus(reqId, nextStatus);
    showToast(`Assistance request marked as ${nextStatus}!`, 'info');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <HelpCircle size={22} className="text-blue-600" />
            <span>Customer Assistance & Floor Service Log</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Record customer fitting room requests, size exchanges, and special styling assistance.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-2 shadow-md self-start sm:self-center"
        >
          <Plus size={15} />
          <span>Log Customer Request</span>
        </button>
      </div>

      {/* Requests List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {assistanceRequests.map((req) => (
          <div
            key={req.id}
            className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                  <User size={14} className="text-blue-600" />
                  <span>{req.customerName}</span>
                </span>
                <span className="text-[10px] text-slate-400">{req.time || 'Today'}</span>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                  {req.requestType}
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-300 pt-1 leading-relaxed">
                  {req.description}
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between">
              <span className="text-[10px] text-slate-400">Logged by: {req.employee} ({req.counterNumber})</span>
              <button
                onClick={() => handleToggleStatus(req.id, req.status)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition ${
                  req.status === 'Resolved'
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 hover:bg-emerald-600 hover:text-white'
                }`}
              >
                {req.status === 'Resolved' ? 'Resolved ✓' : 'Mark Resolved'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <Modal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          title="Record Customer Floor Assistance"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Customer Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. David Vance"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Request Type
                </label>
                <select
                  value={requestType}
                  onChange={(e) => setRequestType(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500 cursor-pointer"
                >
                  <option value="Size & Fit Check">Size & Fit Check</option>
                  <option value="Gift Wrapping">Gift Wrapping</option>
                  <option value="Product Query">Product Query</option>
                  <option value="Alteration / Tailor">Alteration / Tailor</option>
                  <option value="General Escort">General Escort</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Priority
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500 cursor-pointer"
                >
                  <option value="High">High (Immediate)</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Description / Item Specs
              </label>
              <textarea
                rows={3}
                required
                placeholder="Details of the customer's request..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 text-xs"
            >
              <CheckCircle2 size={16} />
              <span>Log Customer Assistance</span>
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
