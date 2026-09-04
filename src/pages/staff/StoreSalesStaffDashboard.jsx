import React, { useState } from 'react';
import { Store, ShoppingBag, Package, Users, CheckCircle2, Search, ArrowRight, Tag, HelpCircle, Bell } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useStoreData } from '../../context/StoreDataContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';

export default function StoreSalesStaffDashboard() {
  const { currentUser } = useAuth();
  const { storeOrders, processStoreOrder, completeStoreOrder, departmentNotifications } = useMallOperations();
  const { products, offers } = useStoreData();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();

  const [searchProduct, setSearchProduct] = useState('');
  const [showAssistModal, setShowAssistModal] = useState(false);
  const [assistCustomerName, setAssistCustomerName] = useState('');
  const [assistRequest, setAssistRequest] = useState('');

  const storeName = currentUser?.storeName || 'Urban Fashion';

  // Products belonging to this store
  const storeProducts = products.filter(
    p => p.store.toLowerCase() === storeName.toLowerCase()
  );

  const filteredProducts = storeProducts.filter(p =>
    p.name.toLowerCase().includes(searchProduct.toLowerCase()) ||
    p.category.toLowerCase().includes(searchProduct.toLowerCase())
  );

  // Store active offers
  const storeOffers = offers.filter(o => o.store === storeName || o.store === 'All Mall Stores');

  const myOrders = storeOrders.filter(o => o.store === storeName);
  const totalSalesVolume = myOrders.reduce((sum, o) => sum + o.total, 0);

  const handleProcess = (orderId) => {
    processStoreOrder(orderId);
    showToast(`Order #${orderId} marked as Processing!`, 'info');
  };

  const handleComplete = (orderId) => {
    completeStoreOrder(orderId);
    showToast(`Order #${orderId} completed and marked ready for customer pickup!`, 'success');
  };

  const handleAssistSubmit = (e) => {
    e.preventDefault();
    showToast(`Assistance ticket created for ${assistCustomerName}: "${assistRequest}"`, 'success');
    setShowAssistModal(false);
    setAssistCustomerName('');
    setAssistRequest('');
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 text-white p-6 sm:p-8 border border-blue-800/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="bg-blue-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Store Sales Terminal
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            {storeName} Sales Floor
          </h1>
          <p className="text-xs text-slate-300">
            Cashier & Sales Counter: <b>{currentUser?.counterNumber || 'Counter 04'}</b> • Associate: <b>{currentUser?.name || 'John Miller'}</b>
          </p>
        </div>

        <button
          onClick={() => setShowAssistModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition shadow-md flex items-center gap-2"
        >
          <HelpCircle size={15} />
          <span>Log Customer Floor Assist</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Assigned Store"
          value={storeName}
          change="Ground Floor G-102"
          icon={<Store size={20} />}
          color="primary"
        />
        <MetricCard
          title="Store Sales Volume"
          value={formatPrice(totalSalesVolume)}
          change={`${myOrders.length} Processed Orders`}
          icon={<ShoppingBag size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Active Store SKUs"
          value={`${storeProducts.length} Products`}
          change="Catalog Availability"
          icon={<Package size={20} />}
          color="purple"
        />
        <MetricCard
          title="Store Offers Live"
          value={`${storeOffers.length} Active Deals`}
          change="Seasonal Promotions"
          icon={<Tag size={20} />}
          color="amber"
        />
      </div>

      {/* Store Orders Management */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <ShoppingBag size={18} className="text-blue-600" />
              <span>Customer Store Orders Queue ({myOrders.length})</span>
            </h3>
            <p className="text-xs text-slate-500">Pick, pack, and prepare merchandise for pickup</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 font-bold">Order ID</th>
                <th className="py-3 font-bold">Customer</th>
                <th className="py-3 font-bold">Items & SKUs</th>
                <th className="py-3 font-bold">Total Amount</th>
                <th className="py-3 font-bold">Status</th>
                <th className="py-3 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {myOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                  <td className="py-4 font-mono font-bold text-blue-600 dark:text-blue-400">{ord.id}</td>
                  <td className="py-4 font-bold text-slate-900 dark:text-white">{ord.customer}</td>
                  <td className="py-4 text-slate-600 dark:text-slate-300">
                    {ord.items.map(i => `${i.name} (Qty: ${i.quantity})`).join(', ')}
                  </td>
                  <td className="py-4 font-black text-slate-900 dark:text-white">{formatPrice(ord.total)}</td>
                  <td className="py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        ord.status === 'Completed'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : ord.status === 'Processing'
                          ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {ord.status}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {ord.status === 'Pending' && (
                        <button
                          onClick={() => handleProcess(ord.id)}
                          className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition"
                        >
                          Process Order
                        </button>
                      )}
                      {ord.status === 'Processing' && (
                        <button
                          onClick={() => handleComplete(ord.id)}
                          className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition"
                        >
                          Mark Ready
                        </button>
                      )}
                      {ord.status === 'Completed' && (
                        <span className="text-emerald-600 font-bold text-xs">Ready for Pickup ✓</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Product Availability & Stock Check */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Package size={18} className="text-blue-600" />
              <span>Check Product Availability & In-Store Stock</span>
            </h3>
            <p className="text-xs text-slate-500">Live floor inventory for {storeName}</p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search product or SKU..."
              value={searchProduct}
              onChange={(e) => setSearchProduct(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-1.5 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <span className="text-[10px] font-mono text-slate-400 block">{p.id}</span>
                <h4 className="font-bold text-xs text-slate-900 dark:text-white truncate">{p.name}</h4>
                <span className="text-xs font-black text-blue-600 dark:text-blue-400 block mt-0.5">
                  {formatPrice(p.finalPrice)}
                </span>
              </div>
              <div className="text-right shrink-0">
                <span className={`text-xs font-black px-2 py-0.5 rounded-full ${p.stock > 5 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                  {p.stock} units
                </span>
                <span className="text-[10px] text-slate-400 block mt-0.5">{p.stock > 0 ? 'Available' : 'Out'}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Assist Customer Modal */}
      {showAssistModal && (
        <Modal
          isOpen={showAssistModal}
          onClose={() => setShowAssistModal(false)}
          title="Customer Floor Assistance"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleAssistSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Customer Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Rachel Adams"
                value={assistCustomerName}
                onChange={(e) => setAssistCustomerName(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Assistance Request / Fitting Room
              </label>
              <textarea
                rows={3}
                required
                placeholder="e.g. Customer requested size M exchange for Silk Evening Gown..."
                value={assistRequest}
                onChange={(e) => setAssistRequest(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition shadow-md text-xs"
            >
              Log Assistance Ticket
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
