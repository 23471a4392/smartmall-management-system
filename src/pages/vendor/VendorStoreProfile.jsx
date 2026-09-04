import React, { useState } from 'react';
import { Store, MapPin, Phone, Mail, Clock, CheckCircle2, Image as ImageIcon } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useStoreData } from '../../context/StoreDataContext';
import { useNotification } from '../../context/NotificationContext';

export default function VendorStoreProfile() {
  const { currentUser } = useAuth();
  const { stores, updateStore } = useStoreData();
  const { showToast } = useNotification();

  const currentStore = stores.find(s => s.id === currentUser?.storeId || s.vendorId === currentUser?.id) || stores[0];

  const [name, setName] = useState(currentStore?.name || '');
  const [category, setCategory] = useState(currentStore?.category || 'Electronics');
  const [floor, setFloor] = useState(currentStore?.floor || 'Ground Floor');
  const [slotNumber, setSlotNumber] = useState(currentStore?.slotNumber || 'G-101');
  const [phone, setPhone] = useState(currentStore?.phone || '+1 (555) 101-2000');
  const [email, setEmail] = useState(currentStore?.email || 'apex@smartmall.com');
  const [openingHours, setOpeningHours] = useState(currentStore?.openingHours || '10:00 AM - 10:00 PM');
  const [logo, setLogo] = useState(currentStore?.logo || '');
  const [banner, setBanner] = useState(currentStore?.banner || '');
  const [description, setDescription] = useState(currentStore?.description || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    updateStore(currentStore.id, {
      name: name.trim(),
      category,
      floor,
      slotNumber,
      phone: phone.trim(),
      email: email.trim(),
      openingHours: openingHours.trim(),
      logo: logo.trim(),
      banner: banner.trim(),
      description: description.trim()
    });
    showToast('Store profile details updated successfully!', 'success', 'Boutique Saved');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="pb-6 border-b border-slate-100 dark:border-slate-700">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Store size={22} className="text-primary-600" />
          <span>Boutique Profile & Mall Listing</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Update your store banner, contact info, floor location, and operating hours visible to mall shoppers.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Banner Preview */}
        <div className="relative h-44 rounded-3xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-700">
          <img src={banner} alt="Store Banner" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 flex items-center gap-3">
            <img src={logo} alt="Logo" className="w-14 h-14 rounded-2xl object-cover ring-2 ring-white" />
            <div className="text-white">
              <h3 className="font-bold text-base">{name}</h3>
              <p className="text-xs text-slate-300">{slotNumber} • {floor}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Store Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Primary Category
            </label>
            <input
              type="text"
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Mall Floor Location
            </label>
            <select
              value={floor}
              onChange={(e) => setFloor(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500 cursor-pointer"
            >
              <option value="Ground Floor">Ground Floor (Atrium & Flagship)</option>
              <option value="First Floor">First Floor (Tech & Footwear)</option>
              <option value="Second Floor">Second Floor (Home & Living)</option>
              <option value="Third Floor">Third Floor (Dining & Entertainment)</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Slot / Bay Number
            </label>
            <input
              type="text"
              required
              value={slotNumber}
              onChange={(e) => setSlotNumber(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Contact Phone
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Store Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Banner Image URL
            </label>
            <input
              type="url"
              value={banner}
              onChange={(e) => setBanner(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Logo Image URL
            </label>
            <input
              type="url"
              value={logo}
              onChange={(e) => setLogo(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Store Description
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500 resize-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-6 rounded-xl transition shadow-lg flex items-center justify-center gap-2 text-xs"
        >
          <CheckCircle2 size={16} />
          <span>Save Boutique Profile</span>
        </button>
      </form>
    </div>
  );
}
