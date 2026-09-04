import React, { useState } from 'react';
import { ShieldCheck, Package, Car, HelpCircle, Phone, Clock, MapPin, CheckCircle2, MessageSquare } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import Modal from '../../components/common/Modal';

export default function CustomerMallServices() {
  const { showToast } = useNotification();
  const { createSupportTicket, sendDepartmentNotification } = useMallOperations();
  const [showInquiryModal, setShowInquiryModal] = useState(false);
  const [inquiryType, setInquiryType] = useState('Lost & Found');
  const [inquiryDetails, setInquiryDetails] = useState('');

  const services = [
    {
      title: 'SmartLockers 24/7 Automated Pickup',
      icon: <Package className="text-primary-600" size={24} />,
      desc: 'Pick up your multi-store purchases from secure, climate-controlled lockers located at Ground Floor Atrium West.',
      location: 'Ground Floor G-Locker Area',
      actionText: 'Generate Locker Code'
    },
    {
      title: 'VIP Valet & Vehicle Concierge',
      icon: <Car className="text-emerald-600" size={24} />,
      desc: 'Drive-up valet service at the North & South Portals with automatic ticket generation and EV charging plugins.',
      location: 'Level -1 Valet Drop-off',
      actionText: 'Request Valet Pickup'
    },
    {
      title: 'Concierge Desk & Lost/Found Registry',
      icon: <HelpCircle className="text-purple-600" size={24} />,
      desc: 'Lost property reporting, stroller & wheelchair lending, translation services, and gift wrapping stations.',
      location: 'Central Atrium Concierge',
      actionText: 'Submit Inquiry'
    },
    {
      title: 'Wheelchair & Accessibility Assistance',
      icon: <ShieldCheck className="text-blue-600" size={24} />,
      desc: 'Complimentary motorized wheelchairs and companion assistance across all elevators and store entrances.',
      location: 'All Entrance Gates',
      actionText: 'Request Assistance'
    }
  ];

  const handleAction = (serviceTitle) => {
    if (serviceTitle.includes('Inquiry') || serviceTitle.includes('Concierge')) {
      setShowInquiryModal(true);
    } else if (serviceTitle.includes('Valet')) {
      sendDepartmentNotification({
        targetRole: 'parking_staff',
        title: 'VIP Valet Pickup Requested',
        message: 'Shopper requested valet vehicle retrieval at North Portal Level -1',
        module: 'Parking',
        customerName: 'Samantha Reed',
        referenceId: 'VAL-01',
        priority: 'High',
        link: '/staff/parking',
        type: 'service'
      });
      showToast('VIP Valet requested! Valet staff alerted for vehicle retrieval.', 'success', 'Valet Dispatched');
    } else if (serviceTitle.includes('Wheelchair')) {
      sendDepartmentNotification({
        targetRole: 'support_staff',
        title: 'Wheelchair Assistance Request',
        message: 'Shopper requested motorized wheelchair escort at North Entrance Gate 1',
        module: 'Customer Support',
        customerName: 'Samantha Reed',
        referenceId: 'ACC-01',
        priority: 'High',
        link: '/staff/support',
        type: 'service'
      });
      showToast('Wheelchair assistance requested! Concierge escort alerted.', 'success', 'Accessibility Alerted');
    } else {
      sendDepartmentNotification({
        targetRole: 'support_staff',
        title: 'SmartLocker Access Request',
        message: 'Shopper generated SmartLocker retrieval code for Locker Bay G-04',
        module: 'Customer Support',
        customerName: 'Samantha Reed',
        referenceId: 'LCK-04',
        priority: 'Low',
        link: '/staff/support',
        type: 'service'
      });
      showToast(`Service request registered for "${serviceTitle}"! Locker OTP generated.`, 'success', 'Service Requested');
    }
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    const ticket = createSupportTicket({
      customer: 'Samantha Reed',
      requestType: inquiryType,
      description: inquiryDetails || 'Customer service inquiry logged via portal',
      priority: inquiryType.toLowerCase().includes('lost') ? 'High' : 'Medium'
    });

    showToast(`Your ${inquiryType} request has been logged with ticket ID #${ticket.id}. Support staff alerted!`, 'success', 'Ticket Dispatched');
    setShowInquiryModal(false);
    setInquiryDetails('');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="pb-6 border-b border-slate-100 dark:border-slate-700">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <ShieldCheck size={22} className="text-primary-600" />
          <span>Mall Services & Concierge Guest Amenities</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Access physical plaza amenities, 24/7 pickup lockers, valet, accessibility, and lost & found.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((svc, idx) => (
          <div
            key={idx}
            className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center shadow-xs">
                {svc.icon}
              </div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">{svc.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{svc.desc}</p>
              <div className="text-[11px] text-slate-400 flex items-center gap-1.5 pt-1">
                <MapPin size={12} className="text-primary-500" />
                <span>{svc.location}</span>
              </div>
            </div>

            <button
              onClick={() => handleAction(svc.title)}
              className="w-full bg-white dark:bg-slate-800 hover:bg-primary-50 dark:hover:bg-primary-950/60 border border-slate-200 dark:border-slate-700 hover:border-primary-500 font-bold py-2.5 rounded-xl text-xs text-slate-800 dark:text-slate-200 hover:text-primary-600 transition shadow-xs flex items-center justify-center gap-2"
            >
              <span>{svc.actionText}</span>
            </button>
          </div>
        ))}
      </div>

      {showInquiryModal && (
        <Modal
          isOpen={showInquiryModal}
          onClose={() => setShowInquiryModal(false)}
          title="Contact Mall Concierge Desk"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleInquirySubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Service Request Type
              </label>
              <select
                value={inquiryType}
                onChange={(e) => setInquiryType(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
              >
                <option value="Lost & Found">Lost & Found Item</option>
                <option value="Wheelchair Request">Wheelchair & Mobility Escort</option>
                <option value="Locker Issue">SmartLocker PIN Retrieval</option>
                <option value="General Inquiry">General Mall Assistance</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Details & Description
              </label>
              <textarea
                rows={4}
                required
                placeholder="Describe your request or lost item details..."
                value={inquiryDetails}
                onChange={(e) => setInquiryDetails(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 text-xs"
            >
              <CheckCircle2 size={16} />
              <span>Submit Request to Concierge</span>
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
