import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  ShoppingBag,
  Package,
  Star,
  AlertTriangle,
  TrendingUp,
  ArrowRight,
  Printer,
  CheckCircle2,
  Clock
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import LineChart from '../../components/charts/LineChart';
import BarChart from '../../components/charts/BarChart';
import InvoiceModal from '../../components/invoice/InvoiceModal';
import { useAuth } from '../../context/AuthContext';
import { useStoreData } from '../../context/StoreDataContext';
import { useOrder } from '../../context/OrderContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import { formatDate } from '../../utils/formatters';

export default function VendorDashboard() {
  const { currentUser } = useAuth();
  const { stores, products, updateProductStock } = useStoreData();
  const { orders, updateOrderStatus } = useOrder();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();

  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState(null);

  const vendorStore = stores.find(s => s.id === currentUser?.storeId || s.vendorId === currentUser?.id) || stores[0];

  const vendorProducts = products.filter(
    p => p.storeId === vendorStore?.id || p.store === vendorStore?.name
  );

  const vendorOrders = orders.filter(o =>
    o.items.some(i => i.storeId === vendorStore?.id || i.store === vendorStore?.name)
  );

  const totalRevenue = vendorOrders
    .filter(o => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + (o.totalAmount || 0), 0);

  const lowStockProducts = vendorProducts.filter(p => p.stock <= 5);

  // Revenue chart data
  const revenueChartData = [
    { label: 'Mon', value: 1240 },
    { label: 'Tue', value: 1850 },
    { label: 'Wed', value: 2100 },
    { label: 'Thu', value: 1950 },
    { label: 'Fri', value: 3400 },
    { label: 'Sat', value: 4800 },
    { label: 'Sun', value: 3950 }
  ];

  const orderVolumeData = [
    { label: 'Mon', value: 8 },
    { label: 'Tue', value: 12 },
    { label: 'Wed', value: 15 },
    { label: 'Thu', value: 14 },
    { label: 'Fri', value: 24 },
    { label: 'Sat', value: 36 },
    { label: 'Sun', value: 29 }
  ];

  const handleQuickRestock = (productId, name) => {
    updateProductStock(productId, 25);
    showToast(`Restocked "${name}" (+25 units added to inventory)!`, 'success', 'Inventory Restocked');
  };

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-white p-6 sm:p-8 border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <span className="bg-emerald-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Merchant Control Center
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            {vendorStore?.name || 'Apex Electronics'} Boutique
          </h1>
          <p className="text-xs text-slate-300 max-w-lg">
            Manage live boutique inventory, customer orders, fulfillment pipelines, and promotional voucher campaigns.
          </p>
        </div>

        <Link
          to="/vendor/products/add"
          className="bg-primary-600 hover:bg-primary-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition shadow-lg shadow-primary-600/25 flex items-center gap-2 shrink-0"
        >
          <Package size={15} />
          <span>Add New Product</span>
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Gross Boutique Revenue"
          value={formatPrice(totalRevenue || 18450)}
          change="+18.4% vs last week"
          icon={<DollarSign size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Total Store Orders"
          value={vendorOrders.length || 28}
          change="6 pending packing"
          icon={<ShoppingBag size={20} />}
          color="primary"
        />
        <MetricCard
          title="Active Catalog Items"
          value={vendorProducts.length}
          change={`${lowStockProducts.length} low stock`}
          icon={<Package size={20} />}
          color="purple"
        />
        <MetricCard
          title="Boutique Rating"
          value={`★ ${vendorStore?.rating || 4.9}`}
          change={`${vendorStore?.reviewCount || 342} reviews`}
          icon={<Star size={20} />}
          color="amber"
        />
      </div>

      {/* Low Stock Banner if any */}
      {lowStockProducts.length > 0 && (
        <div className="p-5 rounded-3xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0">
              <AlertTriangle size={20} />
            </div>
            <div>
              <h4 className="font-extrabold text-slate-900 dark:text-white">
                Low Inventory Warning ({lowStockProducts.length} Items)
              </h4>
              <p className="text-slate-600 dark:text-slate-300">
                "{lowStockProducts[0]?.name}" only has {lowStockProducts[0]?.stock} units remaining in stock.
              </p>
            </div>
          </div>

          <button
            onClick={() => handleQuickRestock(lowStockProducts[0]?.id, lowStockProducts[0]?.name)}
            className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition shadow-sm shrink-0"
          >
            Quick Restock (+25 Units)
          </button>
        </div>
      )}

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LineChart
          title="Weekly Revenue Flow ($)"
          data={revenueChartData}
          color="#3b82f6"
          height={200}
        />
        <BarChart
          title="Weekly Order Volume (Units)"
          data={orderVolumeData}
          color="#10b981"
          height={200}
        />
      </div>

      {/* Recent Store Orders */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 space-y-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              Recent Customer Orders ({vendorOrders.length})
            </h3>
            <p className="text-xs text-slate-500">Live order fulfillment stream for your boutique</p>
          </div>
          <Link
            to="/vendor/orders"
            className="text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1"
          >
            <span>Fulfillment Pipeline</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 font-bold">Order ID</th>
                <th className="py-3 font-bold">Customer</th>
                <th className="py-3 font-bold">Item Ordered</th>
                <th className="py-3 font-bold">Date</th>
                <th className="py-3 font-bold">Total</th>
                <th className="py-3 font-bold">Status</th>
                <th className="py-3 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {vendorOrders.slice(0, 5).map((order) => (
                <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                  <td className="py-4 font-black text-slate-900 dark:text-white">
                    {order.orderNumber || order.id}
                  </td>
                  <td className="py-4 font-medium text-slate-800 dark:text-slate-200">
                    {order.customerName}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-300">
                    {order.items[0]?.name}
                  </td>
                  <td className="py-4 text-slate-500">{formatDate(order.createdAt)}</td>
                  <td className="py-4 font-black text-slate-900 dark:text-white">
                    {formatPrice(order.totalAmount)}
                  </td>
                  <td className="py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        order.status === 'Delivered'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : order.status === 'Cancelled'
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-primary-100 text-primary-800 dark:bg-primary-950 dark:text-primary-300'
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="py-4 text-right space-x-2">
                    <button
                      onClick={() => setSelectedInvoiceOrder(order)}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                      title="Print Invoice"
                    >
                      <Printer size={14} />
                    </button>
                    <Link
                      to={`/vendor/orders/${order.id}`}
                      className="text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline"
                    >
                      Fulfill →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice Modal */}
      {selectedInvoiceOrder && (
        <InvoiceModal
          order={selectedInvoiceOrder}
          isOpen={!!selectedInvoiceOrder}
          onClose={() => setSelectedInvoiceOrder(null)}
        />
      )}
    </div>
  );
}
