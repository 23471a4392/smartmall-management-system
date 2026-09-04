import React, { useState } from 'react';
import { MapPin, Plus, Trash2, Edit2, CheckCircle2, Home, Briefcase } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import Modal from '../../components/common/Modal';

export default function CustomerAddresses() {
  const { currentUser, addAddress, updateAddress, deleteAddress, setDefaultAddress } = useAuth();
  const { showToast } = useNotification();

  const [showModal, setShowModal] = useState(false);
  const [editingAddrId, setEditingAddrId] = useState(null);

  const [title, setTitle] = useState('Home');
  const [name, setName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('Metro City');
  const [state, setState] = useState('California');
  const [zipCode, setZipCode] = useState('90210');
  const [isDefault, setIsDefault] = useState(false);

  const addresses = currentUser?.addresses || [];

  const handleOpenAdd = () => {
    setEditingAddrId(null);
    setTitle('Home');
    setName(currentUser?.name || '');
    setPhone(currentUser?.phone || '');
    setStreet('');
    setCity('Metro City');
    setState('California');
    setZipCode('90210');
    setIsDefault(addresses.length === 0);
    setShowModal(true);
  };

  const handleOpenEdit = (addr) => {
    setEditingAddrId(addr.id);
    setTitle(addr.title || 'Home');
    setName(addr.name || '');
    setPhone(addr.phone || '');
    setStreet(addr.street || '');
    setCity(addr.city || 'Metro City');
    setState(addr.state || 'California');
    setZipCode(addr.zipCode || '90210');
    setIsDefault(addr.isDefault || false);
    setShowModal(true);
  };

  const handleSaveAddress = (e) => {
    e.preventDefault();
    if (!street.trim()) {
      showToast('Please enter your street address.', 'error');
      return;
    }

    const payload = {
      title,
      name,
      phone,
      street: street.trim(),
      city,
      state,
      zipCode,
      country: 'United States',
      isDefault
    };

    if (editingAddrId) {
      updateAddress(editingAddrId, payload);
      showToast('Address updated successfully!', 'success');
    } else {
      addAddress(payload);
      showToast('New shipping address saved!', 'success');
    }

    setShowModal(false);
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white">
            Saved Shipping & Billing Addresses
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Manage your delivery destinations and default shipping options.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-md self-start sm:self-center"
        >
          <Plus size={15} />
          <span>Add New Address</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {addresses.map((addr) => (
          <div
            key={addr.id}
            className={`p-5 rounded-3xl border transition flex flex-col justify-between space-y-4 ${
              addr.isDefault
                ? 'bg-primary-50/40 dark:bg-primary-950/20 border-primary-500 shadow-sm'
                : 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-700'
            }`}
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                  <MapPin size={15} className="text-primary-600" />
                  <span>{addr.title}</span>
                </span>
                {addr.isDefault ? (
                  <span className="bg-primary-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                    Default
                  </span>
                ) : (
                  <button
                    onClick={() => setDefaultAddress(addr.id)}
                    className="text-[10px] text-primary-600 dark:text-primary-400 hover:underline font-bold"
                  >
                    Set as Default
                  </button>
                )}
              </div>

              <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{addr.name}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{addr.street}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {addr.city}, {addr.state} {addr.zipCode}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Phone: {addr.phone}</p>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200/80 dark:border-slate-700/60 text-xs">
              <button
                onClick={() => handleOpenEdit(addr)}
                className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition flex items-center gap-1 font-semibold"
              >
                <Edit2 size={13} />
                <span>Edit</span>
              </button>

              {addresses.length > 1 && (
                <button
                  onClick={() => {
                    deleteAddress(addr.id);
                    showToast('Address removed.', 'info');
                  }}
                  className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition flex items-center gap-1 font-semibold"
                >
                  <Trash2 size={13} />
                  <span>Delete</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
        <Modal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          title={editingAddrId ? 'Edit Address' : 'Add New Address'}
          maxWidth="max-w-lg"
        >
          <form onSubmit={handleSaveAddress} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Address Label
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Home, Office, Apt"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Recipient Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Street Address
              </label>
              <input
                type="text"
                required
                placeholder="Street name, building, apartment number..."
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  City
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  State
                </label>
                <input
                  type="text"
                  required
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Zip Code
                </label>
                <input
                  type="text"
                  required
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
                />
              </div>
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
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
              />
            </div>

            <div className="pt-1 text-xs">
              <label className="flex items-center gap-2 cursor-pointer text-slate-600 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={isDefault}
                  onChange={(e) => setIsDefault(e.target.checked)}
                  className="w-4 h-4 rounded text-primary-600 accent-primary-600"
                />
                <span>Set as default shipping destination</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 text-xs"
            >
              <CheckCircle2 size={16} />
              <span>Save Address</span>
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
