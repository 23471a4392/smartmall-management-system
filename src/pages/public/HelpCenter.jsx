import React, { useState } from 'react';
import { LifeBuoy, Send, CheckCircle2, MessageSquare, FileText, Phone, ShieldCheck } from 'lucide-react';
import Breadcrumb from '../../components/common/Breadcrumb';
import { useNotification } from '../../context/NotificationContext';
import { useAuth } from '../../context/AuthContext';

export default function HelpCenter() {
  const { showToast } = useNotification();
  const { currentUser } = useAuth();

  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketCategory, setTicketCategory] = useState('Order Issue');
  const [ticketDescription, setTicketDescription] = useState('');
  const [createdTicket, setCreatedTicket] = useState(null);

  const handleTicketSubmit = (e) => {
    e.preventDefault();
    if (!ticketSubject.trim() || !ticketDescription.trim()) {
      showToast('Please enter subject and description.', 'error');
      return;
    }

    const ticket = {
      id: `TKT-${Math.floor(10000 + Math.random() * 90000)}`,
      subject: ticketSubject.trim(),
      category: ticketCategory,
      status: 'Open',
      createdAt: new Date().toLocaleDateString(),
      estimatedResponse: 'Under 30 Minutes'
    };

    setCreatedTicket(ticket);
    setTicketSubject('');
    setTicketDescription('');
    showToast(`Support Ticket ${ticket.id} created successfully!`, 'success', 'Ticket Logged');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <Breadcrumb items={[{ label: 'Help Center & Support Desk' }]} />

      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 p-2 px-3 rounded-full bg-primary-100 dark:bg-primary-950 text-primary-600 dark:text-primary-400 text-xs font-bold">
          <LifeBuoy size={15} />
          <span>SmartMall Customer Care</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">
          Help Center & Priority Support
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          Need assistance with an order, in-store pickup, parking pass, or refund? Create a ticket below.
        </p>
      </div>

      {createdTicket && (
        <div className="p-6 rounded-3xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-slate-900 dark:text-white space-y-3 animate-slide-up">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
            <CheckCircle2 size={18} />
            <span>Support Ticket #{createdTicket.id} Active</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Subject: <b>{createdTicket.subject}</b> • Category: <b>{createdTicket.category}</b>
          </p>
          <span className="inline-block text-[11px] bg-emerald-200/60 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 font-bold px-2.5 py-1 rounded-lg">
            Estimated response: {createdTicket.estimatedResponse}
          </span>
        </div>
      )}

      {/* Ticket Submission Form */}
      <div className="bg-white dark:bg-slate-800/80 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
        <h3 className="text-lg font-black text-slate-900 dark:text-white">
          Open a Support Ticket
        </h3>

        <form onSubmit={handleTicketSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Issue Category
              </label>
              <select
                value={ticketCategory}
                onChange={(e) => setTicketCategory(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500 cursor-pointer"
              >
                <option value="Order Issue">Order Fulfillment / Tracking Issue</option>
                <option value="In-Store Pickup">SmartLocker or Mall Pickup Issue</option>
                <option value="Payment & Refund">Payment Dispute or Refund Request</option>
                <option value="Parking Slot">Parking Bay Sensor or Pass Question</option>
                <option value="Movie or Food Court">Cinema or Dining Reservation</option>
                <option value="Account & Security">Account Security & Credentials</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Ticket Headline / Subject
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Order #SM-2024-94821 delivery status"
                value={ticketSubject}
                onChange={(e) => setTicketSubject(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Detailed Description of Issue
            </label>
            <textarea
              required
              rows={4}
              placeholder="Provide order number, item names, or specific error encountered..."
              value={ticketDescription}
              onChange={(e) => setTicketDescription(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500 resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3.5 rounded-xl transition shadow-lg flex items-center justify-center gap-2 text-xs"
          >
            <Send size={15} />
            <span>Submit Priority Ticket</span>
          </button>
        </form>
      </div>
    </div>
  );
}
