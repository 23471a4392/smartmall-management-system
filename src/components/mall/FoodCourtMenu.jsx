import React, { useState } from 'react';
import { Utensils, Clock, Star, Plus, Check, ShoppingBag, MapPin, Calendar, Users, Phone } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import Modal from '../common/Modal';

export default function FoodCourtMenu() {
  const { foodCourt } = useStoreData();
  const { addToCart } = useCart();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();
  const { sendDepartmentNotification } = useMallOperations();

  const [activeEateryId, setActiveEateryId] = useState(foodCourt[0]?.id || 'fc-01');
  const [selectedEateryForTable, setSelectedEateryForTable] = useState(null);
  const [tablePartySize, setTablePartySize] = useState(2);
  const [tableTime, setTableTime] = useState('07:30 PM');
  const [tableDate, setTableDate] = useState('Today');
  const [guestName, setGuestName] = useState('Samantha Reed');
  const [guestPhone, setGuestPhone] = useState('+1 (555) 987-6543');

  const currentEatery = foodCourt.find(e => e.id === activeEateryId) || foodCourt[0];

  const handleAddDishToCart = (dish) => {
    const mockProduct = {
      id: `food-${dish.id}`,
      name: `${dish.name} (${currentEatery.name})`,
      slug: dish.name.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      category: 'Food & Restaurants',
      store: currentEatery.name,
      storeId: currentEatery.id,
      price: dish.price,
      finalPrice: dish.price,
      stock: 50,
      images: [currentEatery.image]
    };
    addToCart(mockProduct, 1);
    showToast(`Added "${dish.name}" to cart!`, 'success', 'Food Order');
  };

  const handleTableReservationSubmit = (e) => {
    e.preventDefault();

    sendDepartmentNotification({
      targetRole: 'foodcourt_staff',
      title: 'New Table Dining Reservation',
      message: `Table for ${tablePartySize} guests booked at ${selectedEateryForTable.name} (${tableDate}, ${tableTime}) by ${guestName}`,
      module: 'Food Court',
      customerName: guestName,
      referenceId: `TBL-${Math.floor(10 + Math.random() * 89)}`,
      priority: 'High',
      link: '/staff/foodcourt',
      type: 'reservation'
    });

    sendDepartmentNotification({
      targetRole: 'customer',
      title: 'Table Reservation Confirmed',
      message: `Your table for ${tablePartySize} at ${selectedEateryForTable.name} is confirmed for ${tableTime}.`,
      module: 'Food Court',
      customerName: guestName,
      referenceId: selectedEateryForTable.name,
      priority: 'Medium',
      link: '/food-court',
      type: 'reservation'
    });

    showToast(
      `Table for ${tablePartySize} guests confirmed at ${selectedEateryForTable.name} for ${tableTime}! Kitchen alerted.`,
      'success',
      'Table Reserved'
    );
    setSelectedEateryForTable(null);
  };

  return (
    <div className="space-y-6">
      {/* Eatery Tabs */}
      <div className="flex items-center gap-3 overflow-x-auto pb-2">
        {foodCourt.map((eatery) => {
          const isActive = eatery.id === activeEateryId;
          return (
            <button
              key={eatery.id}
              onClick={() => setActiveEateryId(eatery.id)}
              className={`flex items-center gap-3 p-3 rounded-2xl border transition shrink-0 ${
                isActive
                  ? 'bg-primary-50 dark:bg-primary-950/60 border-primary-500 shadow-md ring-2 ring-primary-500/20'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-slate-300'
              }`}
            >
              <img
                src={eatery.image}
                alt={eatery.name}
                className="w-10 h-10 rounded-xl object-cover"
              />
              <div className="text-left">
                <h4 className="font-bold text-xs text-slate-900 dark:text-white leading-tight">
                  {eatery.name}
                </h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate max-w-[120px]">
                  {eatery.cuisine}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Eatery Banner & Details Header */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-900 text-white min-h-[200px] flex flex-col justify-end p-6 sm:p-8 shadow-xl">
        <img
          src={currentEatery.image}
          alt={currentEatery.name}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="bg-primary-600 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                {currentEatery.cuisine}
              </span>
              <span className="bg-slate-800 text-slate-300 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                <MapPin size={11} className="text-primary-400" />
                <span>Slot: {currentEatery.slot} (Level 3 Food Court)</span>
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white">{currentEatery.name}</h2>
            <p className="text-xs text-slate-300 max-w-xl leading-relaxed">{currentEatery.description}</p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setSelectedEateryForTable(currentEatery)}
              className="bg-white hover:bg-slate-100 text-slate-900 font-bold px-4 py-2.5 rounded-xl text-xs transition shadow-lg flex items-center gap-1.5"
            >
              <Calendar size={14} />
              <span>Reserve Table</span>
            </button>
          </div>
        </div>
      </div>

      {/* Menu Dishes Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Utensils size={18} className="text-primary-600" />
            <span>Signature Dishes & Fresh Menu</span>
          </h3>
          <span className="text-xs text-slate-500">Dine In or Order for Takeout</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {currentEatery.menu.map((dish) => (
            <div
              key={dish.id}
              className="bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700/80 p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span
                    className={`w-3 h-3 rounded-full border-2 flex items-center justify-center p-0.5 ${
                      dish.isVeg ? 'border-emerald-600' : 'border-rose-600'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        dish.isVeg ? 'bg-emerald-600' : 'bg-rose-600'
                      }`}
                    />
                  </span>

                  {dish.tags && dish.tags[0] && (
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300">
                      {dish.tags[0]}
                    </span>
                  )}
                </div>

                <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-snug pt-1">
                  {dish.name}
                </h4>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-700/60">
                <span className="font-black text-base text-slate-900 dark:text-white">
                  {formatPrice(dish.price)}
                </span>

                <button
                  onClick={() => handleAddDishToCart(dish)}
                  className="p-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white transition flex items-center gap-1 font-semibold text-xs shadow-sm"
                  title="Add to Food Cart"
                >
                  <Plus size={14} />
                  <span>Add</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Table Reservation Modal */}
      {selectedEateryForTable && (
        <Modal
          isOpen={!!selectedEateryForTable}
          onClose={() => setSelectedEateryForTable(null)}
          title={`Reserve Table: ${selectedEateryForTable.name}`}
          subtitle="Third Floor Food Court & Trattoria Mezzanine"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleTableReservationSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Guest Name
              </label>
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Party Size
                </label>
                <select
                  value={tablePartySize}
                  onChange={(e) => setTablePartySize(Number(e.target.value))}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500 cursor-pointer"
                >
                  {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Time Slot
                </label>
                <select
                  value={tableTime}
                  onChange={(e) => setTableTime(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500 cursor-pointer"
                >
                  <option value="12:30 PM">12:30 PM (Lunch)</option>
                  <option value="01:30 PM">01:30 PM (Lunch)</option>
                  <option value="06:30 PM">06:30 PM (Dinner)</option>
                  <option value="07:30 PM">07:30 PM (Dinner)</option>
                  <option value="08:30 PM">08:30 PM (Dinner)</option>
                  <option value="09:30 PM">09:30 PM (Late Night)</option>
                </select>
              </div>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs text-slate-500 leading-relaxed">
              ● Free reservation. Your table will be held for 15 minutes past booking time. SMS confirmation will be sent.
            </div>

            <button
              type="submit"
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl transition shadow-lg flex items-center justify-center gap-2"
            >
              <Check size={16} />
              <span>Confirm Table Booking</span>
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
