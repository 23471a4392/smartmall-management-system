import React, { useState } from 'react';
import { Utensils, Plus, ShoppingBag, Clock, CheckCircle2, ChevronRight, Star } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useNotification } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import Modal from '../../components/common/Modal';

export default function CustomerFoodCourt() {
  const { foodCourt } = useStoreData();
  const { foodOrders, placeFoodOrder } = useMallOperations();
  const { showToast } = useNotification();
  const { formatPrice } = useTheme();

  const [selectedEatery, setSelectedEatery] = useState(foodCourt[0] || null);
  const [cartItems, setCartItems] = useState([]);
  const [tableNumber, setTableNumber] = useState('Table 12 (Atrium View)');
  const [orderType, setOrderType] = useState('Dine-In');
  const [showOrderModal, setShowOrderModal] = useState(false);

  const handleAddItem = (dish) => {
    setCartItems(prev => {
      const exists = prev.find(i => i.id === dish.id);
      if (exists) {
        return prev.map(i => i.id === dish.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...dish, qty: 1 }];
    });
    showToast(`Added ${dish.name} to food order!`, 'success');
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    placeFoodOrder({
      restaurant: selectedEatery?.name || 'Grand Food Court',
      items: cartItems,
      tableNumber,
      orderType,
      total: cartTotal
    });

    showToast('Food order placed! Kitchen is preparing your dishes.', 'success', 'Order Sent to Kitchen');
    setCartItems([]);
    setShowOrderModal(false);
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Utensils size={22} className="text-primary-600" />
            <span>Grand Food Court & Table Dining</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Browse 8 authentic world restaurants, explore gourmet menus, and order direct to table.
          </p>
        </div>

        {cartItems.length > 0 && (
          <button
            onClick={() => setShowOrderModal(true)}
            className="bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-2 shadow-md self-start sm:self-center"
          >
            <ShoppingBag size={15} />
            <span>View Food Tray ({cartItems.length} items • {formatPrice(cartTotal)})</span>
          </button>
        )}
      </div>

      {/* Restaurant Selector Tabs */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-2">
        {foodCourt.map((eatery) => (
          <button
            key={eatery.id}
            onClick={() => setSelectedEatery(eatery)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition flex items-center gap-2 border ${
              selectedEatery?.id === eatery.id
                ? 'bg-primary-600 text-white border-primary-600 shadow-md shadow-primary-600/20'
                : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
            }`}
          >
            <span>{eatery.name}</span>
            <span className="text-[10px] opacity-75">★ {eatery.rating}</span>
          </button>
        ))}
      </div>

      {/* Selected Restaurant Banner */}
      {selectedEatery && (
        <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                {selectedEatery.cuisine} Cuisine • Level 3 Food Court
              </span>
              <h3 className="text-xl font-black text-slate-900 dark:text-white">{selectedEatery.name}</h3>
              <p className="text-xs text-slate-500 max-w-xl mt-1">{selectedEatery.description}</p>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <div className="bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold px-3 py-1.5 rounded-xl border border-emerald-200 dark:border-emerald-800">
                ● Tables Available
              </div>
              <div className="text-slate-400">Avg Wait: 15-20 mins</div>
            </div>
          </div>

          {/* Dishes Menu */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-200/60 dark:border-slate-800">
            {(selectedEatery.menu || []).map((dish) => (
              <div
                key={dish.id}
                className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">{dish.name}</h4>
                  <p className="text-xs text-slate-500">{dish.description}</p>
                  <span className="text-xs font-black text-primary-600 dark:text-primary-400 block pt-1">
                    {formatPrice(dish.price)}
                  </span>
                </div>

                <button
                  onClick={() => handleAddItem(dish)}
                  className="p-2.5 rounded-xl bg-primary-50 dark:bg-primary-950/60 hover:bg-primary-600 hover:text-white text-primary-600 dark:text-primary-300 transition shrink-0"
                  title="Add to food order"
                >
                  <Plus size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active Food Orders Track */}
      <div className="space-y-4">
        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
          <Clock size={16} className="text-primary-600" />
          <span>My Food Court Orders ({foodOrders.length})</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {foodOrders.map((ord) => (
            <div
              key={ord.id}
              className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-slate-900 dark:text-white">{ord.restaurant}</span>
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                  {ord.status}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {ord.items.map(i => `${i.qty}x ${i.name}`).join(', ')}
              </p>
              <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">{ord.tableNumber} • {ord.orderType}</span>
                <span className="font-black text-slate-900 dark:text-white">{formatPrice(ord.total)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Checkout Tray Modal */}
      {showOrderModal && (
        <Modal
          isOpen={showOrderModal}
          onClose={() => setShowOrderModal(false)}
          title="Place Table Food Order"
          maxWidth="max-w-md"
        >
          <form onSubmit={handlePlaceOrder} className="space-y-4">
            <div className="space-y-2 max-h-48 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
              {cartItems.map((item) => (
                <div key={item.id} className="py-2 flex items-center justify-between text-xs">
                  <span>{item.qty}x {item.name}</span>
                  <span className="font-bold text-slate-900 dark:text-white">{formatPrice(item.price * item.qty)}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex justify-between font-black text-sm">
              <span>Total Food Amount:</span>
              <span className="text-primary-600 dark:text-primary-400">{formatPrice(cartTotal)}</span>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Dining Option
              </label>
              <select
                value={orderType}
                onChange={(e) => setOrderType(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
              >
                <option value="Dine-In">Dine-In at Table</option>
                <option value="Takeaway">Express Takeaway</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Table Number / Location
              </label>
              <input
                type="text"
                required
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 text-xs"
            >
              <CheckCircle2 size={16} />
              <span>Send Order to Kitchen</span>
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
