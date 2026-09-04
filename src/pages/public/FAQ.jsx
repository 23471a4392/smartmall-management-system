import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Search, ArrowRight } from 'lucide-react';
import Breadcrumb from '../../components/common/Breadcrumb';
import { Link } from 'react-router-dom';

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      category: 'Shopping & Pickup',
      q: 'How does SmartMall in-store pickup work?',
      a: 'When you place an order with "Mall Pickup", your items are picked and packed at the respective boutique within 15–30 minutes. You will receive an SMS and notification with a 4-digit pickup code. Collect your order at the SmartLockers Bay on Level 1 or directly at the boutique counter.'
    },
    {
      category: 'Shopping & Pickup',
      q: 'Can I order items from multiple stores in a single cart?',
      a: 'Yes! SmartMall combines items from different boutiques (e.g. Fashion from Urban Fashion, Gadgets from TechZone, and Groceries from FreshMart) into a single unified checkout, payment, and delivery tracking receipt.'
    },
    {
      category: 'Parking & Wayfinding',
      q: 'How do I reserve a parking space in advance?',
      a: 'Navigate to the "Parking" page, select your preferred Zone (Zone A VIP, Zone B/C General, or Zone D EV Supercharger), and click on any green Available slot. Enter your vehicle license plate number to lock your bay. A digital Smart Parking Pass with barcode will be generated.'
    },
    {
      category: 'Parking & Wayfinding',
      q: 'Are EV superchargers free for mall visitors?',
      a: 'Yes! Zone D features 40 high-speed 350kW DC chargers with complimentary charging for the first 30 minutes for all SmartMall registered shoppers.'
    },
    {
      category: 'Orders, Refunds & Returns',
      q: 'What is SmartMall’s return policy?',
      a: 'We provide a 30-day hassle-free return guarantee on all unworn fashion, unopened cosmetics, and electronics. You can return items directly at the Ground Floor Concierge Desk or initiate a pickup via your Customer Orders Dashboard.'
    },
    {
      category: 'Cinema & Dining',
      q: 'How do I reserve CineMax IMAX tickets and select seats?',
      a: 'Visit the "Entertainment" page, select your movie and preferred showtime. An interactive seat matrix will appear where you can pick your specific leather recliner or VIP booth seats in real time.'
    },
    {
      category: 'Store Owners & Vendors',
      q: 'How do I register as a vendor or store owner on SmartMall?',
      a: 'Click on Register and choose the "Vendor / Store Owner" role. Once registered, you gain access to the Vendor Dashboard with live sales analytics, inventory stock modifiers, order fulfillment controls, and promotional coupon campaign creators.'
    }
  ];

  const filteredFaqs = faqs.filter(
    f => f.q.toLowerCase().includes(searchQuery.toLowerCase()) || f.a.toLowerCase().includes(searchQuery.toLowerCase()) || f.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <Breadcrumb items={[{ label: 'Frequently Asked Questions' }]} />

      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 p-2 px-3 rounded-full bg-primary-100 dark:bg-primary-950 text-primary-600 dark:text-primary-400 text-xs font-bold">
          <HelpCircle size={15} />
          <span>Knowledge Base</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
          Frequently Asked Questions
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
          Everything you need to know about shopping, multi-store checkout, floor navigation, and live parking.
        </p>

        {/* Search */}
        <div className="relative max-w-md mx-auto pt-2">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search FAQs (e.g. pickup, parking, refund)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl pl-10 pr-4 py-3 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500 shadow-sm"
          />
        </div>
      </div>

      {/* Accordion */}
      <div className="space-y-3 pt-4">
        {filteredFaqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700/80 overflow-hidden shadow-sm transition"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm text-slate-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition"
              >
                <div className="space-y-0.5">
                  <span className="text-[10px] uppercase font-bold text-primary-600 dark:text-primary-400 block">
                    {faq.category}
                  </span>
                  <span>{faq.q}</span>
                </div>
                <ChevronDown
                  size={18}
                  className={`text-slate-400 shrink-0 transition transform duration-300 ${
                    isOpen ? 'rotate-180 text-primary-600' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-700/60 pt-3 animate-fade-in">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Need more help banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 text-center space-y-3 border border-slate-800 shadow-xl">
        <h3 className="font-bold text-base">Still have questions?</h3>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">
          Our customer support concierges are available 24/7 to assist with your order or mall visit.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-1.5 bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition shadow-md"
        >
          <span>Contact Concierge Desk</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
