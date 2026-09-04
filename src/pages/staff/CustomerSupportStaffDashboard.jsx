import React, { useState } from 'react';
import { HelpCircle, CheckCircle2, AlertTriangle, Plus, Search, MessageSquare, ArrowUpRight, Check, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useNotification } from '../../context/NotificationContext';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';

export default function CustomerSupportStaffDashboard() {
  const { currentUser } = useAuth();
  const { supportTickets, createSupportTicket, respondSupportTicket, resolveSupportTicket, escalateSupportTicket } = useMallOperations();
  const { showToast } = useNotification();

  const [showNewTicketModal, setShowNewTicketModal] = useState(false);
  const [showReplyModal, setShowReplyModal] = useState(false);
  const [activeTicket, setActiveTicket] = useState(null);
  const [replyText, setReplyText] = useState('');

  // Ticket Form State
  const [ticketCustomer, setTicketCustomer] = useState('');
  const [ticketType, setTicketType] = useState('Concierge Inquiry');
  const [ticketPriority, setTicketPriority] = useState('Medium');
  const [ticketDesc, setTicketDesc] = useState('');

  const openTickets = supportTickets.filter(t => t.status === 'Open').length;
  const inProgressTickets = supportTickets.filter(t => t.status === 'In Progress').length;
  const escalatedTickets = supportTickets.filter(t => t.status === 'Escalated').length;
  const resolvedTickets = supportTickets.filter(t => t.status === 'Resolved').length;

  const handleCreateTicket = (e) => {
    e.preventDefault();
    if (!ticketCustomer.trim() || !ticketDesc.trim()) return;

    createSupportTicket({
      customer: ticketCustomer.trim(),
      requestType: ticketType,
      priority: ticketPriority,
      description: ticketDesc.trim()
    });

    showToast(`Support ticket created for ${ticketCustomer}!`, 'success', 'Ticket Dispatched');
    setShowNewTicketModal(false);
    setTicketCustomer('');
    setTicketDesc('');
  };

  const handleOpenReply = (ticket) => {
    setActiveTicket(ticket);
    setReplyText(ticket.resolution || '');
    setShowReplyModal(true);
  };

  const handleReplySubmit = (e) => {
    e.preventDefault();
    if (!activeTicket || !replyText.trim()) return;

    respondSupportTicket(activeTicket.id, replyText.trim());
    showToast(`Response dispatched to customer for ticket #${activeTicket.id}!`, 'info');
    setShowReplyModal(false);
  };

  const handleResolve = (ticketId) => {
    resolveSupportTicket(ticketId, 'Customer satisfied and inquiry successfully closed');
    showToast(`Ticket #${ticketId} marked Resolved!`, 'success');
  };

  const handleEscalate = (ticketId) => {
    escalateSupportTicket(ticketId);
    showToast(`Ticket #${ticketId} escalated directly to Mall General Manager!`, 'warning', 'Escalated to Management');
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 text-white p-6 sm:p-8 border border-indigo-800/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="bg-indigo-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Concierge & Customer Care Command
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Customer Support Service Desk
          </h1>
          <p className="text-xs text-slate-300">
            Station: <b>Ground Floor Main Information Desk</b> • Concierge Lead: <b>{currentUser?.name || 'Elena Vasquez'}</b>
          </p>
        </div>

        <button
          onClick={() => setShowNewTicketModal(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition shadow-md flex items-center gap-2"
        >
          <Plus size={15} />
          <span>Log Customer Inquiry</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Open Inquiries"
          value={`${openTickets} Open`}
          change="Awaiting Staff Triage"
          icon={<HelpCircle size={20} />}
          color="amber"
        />
        <MetricCard
          title="In Investigation"
          value={`${inProgressTickets} Active`}
          change="Staff Communicating"
          icon={<MessageSquare size={20} />}
          color="primary"
        />
        <MetricCard
          title="Escalated to Manager"
          value={`${escalatedTickets} Escalated`}
          change="Management Intervention"
          icon={<AlertTriangle size={20} />}
          color="rose"
        />
        <MetricCard
          title="Resolved Inquiries"
          value={`${resolvedTickets} Closed`}
          change="CSAT Score 98.4%"
          icon={<CheckCircle2 size={20} />}
          color="emerald"
        />
      </div>

      {/* Support Tickets Queue */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-4 shadow-sm">
        <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
          <HelpCircle size={18} className="text-indigo-600" />
          <span>Customer Inquiries, Complaints & Concierge Requests</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 font-bold">Ticket ID</th>
                <th className="py-3 font-bold">Customer</th>
                <th className="py-3 font-bold">Inquiry Type</th>
                <th className="py-3 font-bold">Description</th>
                <th className="py-3 font-bold">Priority</th>
                <th className="py-3 font-bold">Status</th>
                <th className="py-3 font-bold">Resolution Notes</th>
                <th className="py-3 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {supportTickets.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                  <td className="py-4 font-mono font-bold text-indigo-600 dark:text-indigo-400">{t.id}</td>
                  <td className="py-4 font-bold text-slate-900 dark:text-white">{t.customer}</td>
                  <td className="py-4 text-slate-600 dark:text-slate-300 font-semibold">{t.requestType}</td>
                  <td className="py-4 text-slate-600 dark:text-slate-300 max-w-xs">{t.description}</td>
                  <td className="py-4">
                    <span
                      className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                        t.priority === 'High'
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {t.priority}
                    </span>
                  </td>
                  <td className="py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        t.status === 'Resolved'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : t.status === 'Escalated'
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : t.status === 'In Progress'
                          ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {t.status}
                    </span>
                  </td>
                  <td className="py-4 text-slate-500 italic max-w-xs truncate">{t.resolution || 'Pending reply'}</td>
                  <td className="py-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => handleOpenReply(t)}
                        className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-bold text-xs hover:bg-indigo-100 transition"
                      >
                        Reply
                      </button>

                      {t.status !== 'Resolved' && (
                        <>
                          <button
                            onClick={() => handleResolve(t.id)}
                            className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition"
                          >
                            Resolve
                          </button>

                          {t.status !== 'Escalated' && (
                            <button
                              onClick={() => handleEscalate(t.id)}
                              className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 font-bold text-xs transition"
                            >
                              Escalate
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Log Ticket Modal */}
      {showNewTicketModal && (
        <Modal
          isOpen={showNewTicketModal}
          onClose={() => setShowNewTicketModal(false)}
          title="Create Customer Support Ticket"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleCreateTicket} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Customer Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Alice Jenkins"
                value={ticketCustomer}
                onChange={(e) => setTicketCustomer(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500 font-bold"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Inquiry Type
                </label>
                <select
                  value={ticketType}
                  onChange={(e) => setTicketType(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                >
                  <option value="Concierge Inquiry">Concierge Inquiry</option>
                  <option value="Valet Parking Validation">Valet Parking Waiver</option>
                  <option value="SmartLocker PIN">SmartLocker PIN Retrieval</option>
                  <option value="Lost Property">Lost Property Inquiry</option>
                  <option value="Wheelchair Assistance">Accessibility Escort</option>
                  <option value="Merchant Complaint">Merchant / Tenant Complaint</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Priority
                </label>
                <select
                  value={ticketPriority}
                  onChange={(e) => setTicketPriority(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High Urgent</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Customer Issue Details
              </label>
              <textarea
                rows={3}
                required
                placeholder="Details of the patron's request or complaint..."
                value={ticketDesc}
                onChange={(e) => setTicketDesc(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition shadow-md text-xs mt-2"
            >
              Open Concierge Ticket
            </button>
          </form>
        </Modal>
      )}

      {/* Reply Modal */}
      {showReplyModal && activeTicket && (
        <Modal
          isOpen={showReplyModal}
          onClose={() => setShowReplyModal(false)}
          title={`Respond to Ticket #${activeTicket.id}`}
          maxWidth="max-w-md"
        >
          <form onSubmit={handleReplySubmit} className="space-y-4">
            <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs space-y-1">
              <span className="font-bold text-slate-900 dark:text-white">{activeTicket.customer}:</span>
              <p className="text-slate-600 dark:text-slate-300">{activeTicket.description}</p>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Staff Response / Concierge Note
              </label>
              <textarea
                rows={3}
                required
                placeholder="Type response to patron..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition shadow-md text-xs"
            >
              Dispatch Response to Customer
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
