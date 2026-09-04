import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, MessageSquare, ShieldCheck } from 'lucide-react';
import Breadcrumb from '../../components/common/Breadcrumb';
import { useStoreData } from '../../context/StoreDataContext';
import { useNotification } from '../../context/NotificationContext';
import { useMallOperations } from '../../context/MallOperationsContext';

export default function Contact() {
  const { settings } = useStoreData();
  const { showToast } = useNotification();
  const { createSupportTicket } = useMallOperations();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      showToast('Please fill out all required fields.', 'error');
      return;
    }

    const priority =
      subject.toLowerCase().includes('complaint') || subject.toLowerCase().includes('urgent')
        ? 'High'
        : 'Medium';

    // Trigger central real-time notification to support_staff
    createSupportTicket({
      customer: name.trim(),
      requestType: subject,
      description: message.trim(),
      priority
    });

    setSubmitted(true);
    showToast('Your message has been received by SmartMall Concierge! Support staff alerted.', 'success', 'Inquiry Sent');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
      <Breadcrumb items={[{ label: 'Contact Us & Concierge' }]} />

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Contact SmartMall Concierge
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Our guest services team is available 7 days a week for store inquiries, valet reservations, and lost & found.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Info Left (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-slate-800/80 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 space-y-6 shadow-sm">
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              Mall Concierge & Information
            </h3>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-primary-100 dark:bg-primary-950 text-primary-600 dark:text-primary-400 flex items-center justify-center shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Physical Location</h4>
                  <p className="text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                    {settings.address}
                  </p>
                  <span className="text-[10px] text-primary-600 font-semibold block mt-1">Ground Floor Central Atrium</span>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Guest Services Hotline</h4>
                  <p className="text-slate-500 dark:text-slate-400 mt-0.5">{settings.contactPhone}</p>
                  <p className="text-[10px] text-slate-400">Toll-free customer support</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Email Concierge</h4>
                  <p className="text-slate-500 dark:text-slate-400 mt-0.5">{settings.contactEmail}</p>
                  <p className="text-[10px] text-slate-400">Typical reply within 1 hour</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                  <Clock size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Plaza Operating Hours</h4>
                  <p className="text-slate-500 dark:text-slate-400 mt-0.5">{settings.openingHours}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Form Right (7 Cols) */}
        <div className="lg:col-span-7">
          <div className="bg-white dark:bg-slate-800/80 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
            <h3 className="text-xl font-black text-slate-900 dark:text-white">
              Send an Inquiry or Message
            </h3>

            {submitted ? (
              <div className="p-8 rounded-3xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-center space-y-3 animate-slide-up">
                <div className="w-14 h-14 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-lg">
                  <CheckCircle2 size={28} />
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">Message Dispatched</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 max-w-sm mx-auto leading-relaxed">
                  Thank you, <b>{name}</b>. A SmartMall guest representative has been assigned ticket <b>#INQ-{Math.floor(1000 + Math.random() * 9000)}</b> and will reply to <b>{email}</b> promptly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="mt-4 px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Samantha Reed"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. samantha@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                    Subject / Department
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500 cursor-pointer"
                  >
                    <option value="General Inquiry">General Mall Inquiry</option>
                    <option value="Store Partnership">Boutique Leasing / Store Partnership</option>
                    <option value="Event RSVP & Private Booking">Event Space & Private Booking</option>
                    <option value="Parking & EV Charging">Parking & EV Charging Assistance</option>
                    <option value="Lost and Found">Lost & Found Recovery</option>
                    <option value="Order & Pickup Support">Online Mall Pickup Support</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                    Your Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Provide details about your inquiry..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3.5 rounded-xl transition shadow-lg shadow-primary-600/20 flex items-center justify-center gap-2 text-xs"
                >
                  <Send size={15} />
                  <span>Send Message to Concierge</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
