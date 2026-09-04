import React from 'react';
import { FileDown, FileText, Download, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useStoreData } from '../../context/StoreDataContext';
import { useOrder } from '../../context/OrderContext';
import { useNotification } from '../../context/NotificationContext';
import { exportToCSV, exportToJSON } from '../../utils/exportUtils';

export default function VendorReports() {
  const { currentUser } = useAuth();
  const { stores, products } = useStoreData();
  const { orders } = useOrder();
  const { showToast } = useNotification();

  const vendorStore = stores.find(s => s.id === currentUser?.storeId || s.vendorId === currentUser?.id) || stores[0];

  const vendorProducts = products.filter(
    p => p.storeId === vendorStore?.id || p.store === vendorStore?.name
  );

  const vendorOrders = orders.filter(o =>
    o.items.some(i => i.storeId === vendorStore?.id || i.store === vendorStore?.name)
  );

  const handleExportOrdersCSV = () => {
    const formatted = vendorOrders.map(o => ({
      'Order ID': o.orderNumber || o.id,
      'Customer': o.customerName,
      'Email': o.customerEmail,
      'Status': o.status,
      'Total Amount': o.totalAmount,
      'Date': o.createdAt,
      'Payment Method': o.paymentMethod
    }));
    exportToCSV(formatted, `${vendorStore.slug || 'store'}_orders_report.csv`);
    showToast('Orders report exported as CSV!', 'success');
  };

  const handleExportProductsCSV = () => {
    const formatted = vendorProducts.map(p => ({
      'Product ID': p.id,
      'Title': p.name,
      'Brand': p.brand,
      'Category': p.category,
      'Price': p.price,
      'Discount %': p.discountPercentage,
      'Final Price': p.finalPrice,
      'Stock Units': p.stock,
      'Rating': p.rating
    }));
    exportToCSV(formatted, `${vendorStore.slug || 'store'}_inventory_report.csv`);
    showToast('Inventory report exported as CSV!', 'success');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="pb-6 border-b border-slate-100 dark:border-slate-700">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <FileDown size={22} className="text-primary-600" />
          <span>Sales & Inventory Data Exports</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Generate structured CSV and JSON exports for accounting and inventory audits.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-primary-100 dark:bg-primary-950 text-primary-600 dark:text-primary-400 flex items-center justify-center">
              <FileText size={20} />
            </div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              Customer Orders & Revenue Ledger
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Export all {vendorOrders.length} customer order line items, tax breakdowns, fulfillment dates, and customer details.
            </p>
          </div>

          <button
            onClick={handleExportOrdersCSV}
            className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 text-xs"
          >
            <Download size={15} />
            <span>Export Orders (CSV)</span>
          </button>
        </div>

        <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <FileText size={20} />
            </div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              Warehouse Catalog & Inventory Audit
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Export all {vendorProducts.length} product SKUs, stock levels, wholesale prices, discount tags, and active status.
            </p>
          </div>

          <button
            onClick={handleExportProductsCSV}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 text-xs"
          >
            <Download size={15} />
            <span>Export Inventory (CSV)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
