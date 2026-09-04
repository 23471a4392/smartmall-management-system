import React from 'react';
import { FileDown, FileText, Download, CheckCircle2, ShieldCheck, DollarSign } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { useOrder } from '../../context/OrderContext';
import { useNotification } from '../../context/NotificationContext';
import { exportToCSV } from '../../utils/exportUtils';
import { initialUsers } from '../../data/initialUsers';

export default function AdminReports() {
  const { stores, products } = useStoreData();
  const { orders } = useOrder();
  const { showToast } = useNotification();

  const handleExportAllOrders = () => {
    const data = orders.map(o => ({
      'Order ID': o.orderNumber || o.id,
      'Customer Name': o.customerName,
      'Email': o.customerEmail,
      'Status': o.status,
      'Total Amount ($)': o.totalAmount,
      'Date': o.createdAt,
      'Payment Method': o.paymentMethod,
      'Fulfillment Speed': o.deliveryType
    }));
    exportToCSV(data, 'smartmall_master_orders.csv');
    showToast('Master Orders CSV generated!', 'success');
  };

  const handleExportAllStores = () => {
    const data = stores.map(s => ({
      'Store ID': s.id,
      'Store Name': s.name,
      'Category': s.category,
      'Floor': s.floor,
      'Slot Number': s.slotNumber,
      'Phone': s.phone,
      'Email': s.email,
      'Rating': s.rating
    }));
    exportToCSV(data, 'smartmall_stores_directory.csv');
    showToast('Stores Directory CSV generated!', 'success');
  };

  const handleExportAllShoppers = () => {
    const data = initialUsers.map(u => ({
      'User ID': u.id,
      'Name': u.name,
      'Email': u.email,
      'Role': u.role,
      'Loyalty Points': u.loyaltyPoints || 0,
      'VIP': u.isVIP ? 'Yes' : 'No'
    }));
    exportToCSV(data, 'smartmall_users_export.csv');
    showToast('Customer Directory CSV generated!', 'success');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="pb-6 border-b border-slate-100 dark:border-slate-700">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <FileDown size={22} className="text-purple-600" />
          <span>System Reports & Master Ledger Exports</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Download structured CSV audit files for corporate tax compliance, tenant reporting, and sales analysis.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <FileText size={20} />
            </div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              Master Order Ledger
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Complete multi-store transaction history, tax sums, discounts, and customer destinations.
            </p>
          </div>
          <button
            onClick={handleExportAllOrders}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 text-xs"
          >
            <Download size={14} />
            <span>Export Orders ({orders.length})</span>
          </button>
        </div>

        <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <FileText size={20} />
            </div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              Tenant Boutiques Directory
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              All 15+ tenant boutiques, floor lease coordinates, slot allocations, and contact info.
            </p>
          </div>
          <button
            onClick={handleExportAllStores}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 text-xs"
          >
            <Download size={14} />
            <span>Export Stores ({stores.length})</span>
          </button>
        </div>

        <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <FileText size={20} />
            </div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              Shoppers & VIP Directory
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Registered customers, loyalty points ledger balances, and demographic distribution.
            </p>
          </div>
          <button
            onClick={handleExportAllShoppers}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 text-xs"
          >
            <Download size={14} />
            <span>Export Users ({initialUsers.length})</span>
          </button>
        </div>
      </div>
    </div>
  );
}
