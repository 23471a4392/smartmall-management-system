import React, { useState } from 'react';
import { Package, AlertTriangle, Plus, Minus, ArrowRightLeft, CheckCircle2, Search, Warehouse } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useStoreData } from '../../context/StoreDataContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';

export default function InventoryStaffDashboard() {
  const { currentUser } = useAuth();
  const { products, updateProduct } = useStoreData();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();

  const [searchSKU, setSearchSKU] = useState('');
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [transferSKU, setTransferSKU] = useState('');
  const [sourceWh, setSourceWh] = useState('Central Logistics Hub B2');
  const [targetStore, setTargetStore] = useState('Urban Fashion');
  const [transferQty, setTransferQty] = useState('10');

  const lowStockThreshold = 10;
  const lowStockItems = products.filter(p => p.stock <= lowStockThreshold);
  const totalUnitsInWarehouse = products.reduce((sum, p) => sum + p.stock, 0);

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchSKU.toLowerCase()) ||
    p.store.toLowerCase().includes(searchSKU.toLowerCase()) ||
    p.category.toLowerCase().includes(searchSKU.toLowerCase()) ||
    p.id.toLowerCase().includes(searchSKU.toLowerCase())
  );

  const handleAdjustStock = (product, delta) => {
    const newStock = Math.max(0, product.stock + delta);
    updateProduct(product.id, { stock: newStock });
    showToast(`Stock for "${product.name}" updated to ${newStock} units.`, 'info');
  };

  const handleRestock = (product) => {
    const newStock = product.stock + 25;
    updateProduct(product.id, { stock: newStock });
    showToast(`Restocked +25 units for "${product.name}"!`, 'success');
  };

  const handleTransferSubmit = (e) => {
    e.preventDefault();
    showToast(`Dispatched ${transferQty} units of ${transferSKU} from ${sourceWh} to ${targetStore}!`, 'success', 'Transfer Dispatched');
    setShowTransferModal(false);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-teal-950 via-slate-900 to-emerald-950 text-white p-6 sm:p-8 border border-teal-800/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="bg-teal-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Warehouse Logistics Terminal
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Central Distribution & SKU Telemetry
          </h1>
          <p className="text-xs text-slate-300">
            Station: <b>Basement Logistics Hub B2 Loading Dock</b> • Dispatcher: <b>{currentUser?.name || 'Gary Hopkins'}</b>
          </p>
        </div>

        <button
          onClick={() => setShowTransferModal(true)}
          className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition shadow-md flex items-center gap-2"
        >
          <ArrowRightLeft size={15} />
          <span>Dispatch Stock Transfer</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Catalog SKUs"
          value={`${products.length} SKUs`}
          change="Tracked across all tenants"
          icon={<Package size={20} />}
          color="primary"
        />
        <MetricCard
          title="Total Warehouse Units"
          value={`${totalUnitsInWarehouse} Units`}
          change="On Pallets & Store Shelves"
          icon={<Warehouse size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Low Stock Alerts"
          value={`${lowStockItems.length} SKUs`}
          change="Under Minimum Safety Threshold"
          icon={<AlertTriangle size={20} />}
          color="rose"
        />
        <MetricCard
          title="Warehouse Bay Capacity"
          value="82% Occupied"
          change="Hub B2 Pallet Racks"
          icon={<Warehouse size={20} />}
          color="purple"
        />
      </div>

      {/* Low Stock Urgent Table */}
      {lowStockItems.length > 0 && (
        <div className="bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/40 rounded-3xl p-6 space-y-3">
          <div className="flex items-center gap-2 text-rose-800 dark:text-rose-300 font-extrabold text-sm">
            <AlertTriangle size={17} />
            <span>Urgent Restock Needed ({lowStockItems.length} items below 10 units)</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {lowStockItems.map((item) => (
              <div key={item.id} className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-rose-200 dark:border-rose-800 flex items-center justify-between">
                <div>
                  <h5 className="font-bold text-xs text-slate-900 dark:text-white truncate">{item.name}</h5>
                  <p className="text-[11px] text-rose-600 font-bold">{item.store} • Only {item.stock} left</p>
                </div>
                <button
                  onClick={() => handleRestock(item)}
                  className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-[11px] font-black transition"
                >
                  +25 Units
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Master Inventory Catalog */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-700">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Package size={18} className="text-teal-600" />
              <span>Mall SKU Catalog & Stock Level Controls</span>
            </h3>
            <p className="text-xs text-slate-500">Live adjustments and supplier restocking</p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search SKU, product, store..."
              value={searchSKU}
              onChange={(e) => setSearchSKU(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-1.5 text-xs text-slate-900 dark:text-white outline-none focus:border-teal-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 font-bold">SKU ID</th>
                <th className="py-3 font-bold">Product Name</th>
                <th className="py-3 font-bold">Store</th>
                <th className="py-3 font-bold">Category</th>
                <th className="py-3 font-bold">Unit Price</th>
                <th className="py-3 font-bold">Current Stock</th>
                <th className="py-3 font-bold text-right">Adjust Stock</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {filteredProducts.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                  <td className="py-4 font-mono font-bold text-teal-600 dark:text-teal-400">{p.id}</td>
                  <td className="py-4 font-bold text-slate-900 dark:text-white">{p.name}</td>
                  <td className="py-4 text-slate-600 dark:text-slate-300 font-medium">{p.store}</td>
                  <td className="py-4 text-slate-500">{p.category}</td>
                  <td className="py-4 font-bold text-slate-900 dark:text-white">{formatPrice(p.finalPrice)}</td>
                  <td className="py-4 font-black">
                    <span className={`px-2 py-0.5 rounded-full text-xs ${p.stock <= 5 ? 'bg-rose-100 text-rose-800' : 'text-slate-900 dark:text-white'}`}>
                      {p.stock} units
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => handleAdjustStock(p, -1)}
                        className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 flex items-center justify-center text-slate-700 dark:text-slate-200 transition"
                      >
                        <Minus size={13} />
                      </button>
                      <button
                        onClick={() => handleAdjustStock(p, 1)}
                        className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 flex items-center justify-center text-slate-700 dark:text-slate-200 transition"
                      >
                        <Plus size={13} />
                      </button>
                      <button
                        onClick={() => handleRestock(p)}
                        className="px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-bold text-[11px] transition shadow-sm ml-1"
                      >
                        +25 Restock
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stock Transfer Modal */}
      {showTransferModal && (
        <Modal
          isOpen={showTransferModal}
          onClose={() => setShowTransferModal(false)}
          title="Stock Transfer Order"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleTransferSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Product SKU / Title
              </label>
              <select
                value={transferSKU}
                onChange={(e) => setTransferSKU(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-teal-500"
              >
                {products.slice(0, 10).map((p) => (
                  <option key={p.id} value={`${p.id} - ${p.name}`}>
                    {p.id} • {p.name} ({p.store})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Source Warehouse
                </label>
                <input
                  type="text"
                  readOnly
                  value={sourceWh}
                  className="w-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Transfer Quantity
                </label>
                <input
                  type="number"
                  required
                  value={transferQty}
                  onChange={(e) => setTransferQty(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-teal-500 font-bold"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Target Store Destination
              </label>
              <select
                value={targetStore}
                onChange={(e) => setTargetStore(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-teal-500"
              >
                <option value="Urban Fashion">Urban Fashion (Level G)</option>
                <option value="Apex Electronics">Apex Electronics (Level 1)</option>
                <option value="FreshMart Organic">FreshMart Organic (Level G)</option>
                <option value="Beauty Palace">Beauty Palace (Level 1)</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-xl transition shadow-md text-xs mt-2"
            >
              Authorize Warehouse Inter-Store Transfer
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
