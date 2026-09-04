import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  ShoppingBag,
  Store,
  Users,
  Tag,
  Car,
  TrendingUp,
  ArrowRight,
  Printer,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import LineChart from '../../components/charts/LineChart';
import BarChart from '../../components/charts/BarChart';
import DonutChart from '../../components/charts/DonutChart';
import InvoiceModal from '../../components/invoice/InvoiceModal';
import { useStoreData } from '../../context/StoreDataContext';
import { useOrder } from '../../context/OrderContext';
import { useTheme } from '../../context/ThemeContext';
import { formatDate } from '../../utils/formatters';

export default function AdminDashboard() {
  const { stores, products, categories, parkingZones, auditLogs } = useStoreData();
  const { orders } = useOrder();
  const { formatPrice } = useTheme();

  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState(null);

  const totalMallRevenue = orders
    .filter(o => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + (o.totalAmount || 0), 0);

  const totalParkingBays = parkingZones.reduce((sum, z) => sum + z.totalSlots, 0);
  const totalOccupiedBays = parkingZones.reduce((sum, z) => sum + z.occupiedSlots, 0);

  const revenueGrowthData = [
    { label: 'Jan', value: 48000 },
    { label: 'Feb', value: 52000 },
    { label: 'Mar', value: 68000 },
    { label: 'Apr', value: 61000 },
    { label: 'May', value: 74000 },
    { label: 'Jun', value: 89000 },
    { label: 'Jul', value: 104500 }
  ];

  const storeCategoryData = [
    { label: 'Fashion & Apparel', value: 35, color: '#3b82f6' },
    { label: 'Electronics & Tech', value: 25, color: '#10b981' },
    { label: 'Dining & Gourmet', value: 20, color: '#8b5cf6' },
    { label: 'Jewelry & Watches', value: 12, color: '#f59e0b' },
    { label: 'Entertainment', value: 8, color: '#ec4899' }
  ];

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 text-white p-6 sm:p-8 border border-purple-800/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <span className="bg-purple-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Mall Executive Operations
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            SmartMall Metropolitan Plaza Overview
          </h1>
          <p className="text-xs text-slate-300 max-w-lg leading-relaxed">
            Centralized administration telemetry across 15+ flagship stores, parking sensors, customer orders, and multi-tenant security.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/admin/reports"
            className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition shadow-lg shadow-purple-600/25 shrink-0"
          >
            Export Audits (CSV)
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Gross Mall Revenue"
          value={formatPrice(totalMallRevenue || 128450)}
          change="+22.4% vs last month"
          icon={<DollarSign size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Total Store Orders"
          value={orders.length}
          change="Across all 4 levels"
          icon={<ShoppingBag size={20} />}
          color="primary"
        />
        <MetricCard
          title="Authorized Boutiques"
          value={stores.length}
          change="100% capacity"
          icon={<Store size={20} />}
          color="purple"
        />
        <MetricCard
          title="Live Parking Occupancy"
          value={`${totalOccupiedBays} / ${totalParkingBays}`}
          change={`${totalParkingBays - totalOccupiedBays} bays free`}
          icon={<Car size={20} />}
          color="amber"
        />
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        <div className="lg:col-span-2">
          <LineChart
            title="Monthly Mall-Wide Gross Revenue ($)"
            data={revenueGrowthData}
            color="#8b5cf6"
            height={220}
          />
        </div>
        <div className="lg:col-span-1">
          <DonutChart
            title="Boutique Department Distribution"
            data={storeCategoryData}
            size={180}
          />
        </div>
      </div>

      {/* Recent Orders Section */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 space-y-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              Recent Mall-Wide Transactions ({orders.length})
            </h3>
            <p className="text-xs text-slate-500">Live order fulfillment stream across all tenants</p>
          </div>
          <Link
            to="/admin/orders"
            className="text-xs font-bold text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1"
          >
            <span>View All Orders</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 font-bold">Order ID</th>
                <th className="py-3 font-bold">Shopper</th>
                <th className="py-3 font-bold">Merchant Store</th>
                <th className="py-3 font-bold">Date</th>
                <th className="py-3 font-bold">Total</th>
                <th className="py-3 font-bold">Status</th>
                <th className="py-3 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {orders.slice(0, 6).map((order) => (
                <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                  <td className="py-4 font-black text-slate-900 dark:text-white">
                    {order.orderNumber || order.id}
                  </td>
                  <td className="py-4 font-medium text-slate-800 dark:text-slate-200">
                    {order.customerName}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-300">
                    {order.items[0]?.store} {order.items.length > 1 ? `+${order.items.length - 1} more` : ''}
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
                          : 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300'
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="py-4 text-right space-x-2">
                    <button
                      onClick={() => setSelectedInvoiceOrder(order)}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                      title="Inspect Tax Invoice"
                    >
                      <Printer size={14} />
                    </button>
                    <Link
                      to={`/customer/orders/${order.id}/track`}
                      className="text-xs font-bold text-purple-600 dark:text-purple-400 hover:underline"
                    >
                      Audit →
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
