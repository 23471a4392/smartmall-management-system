import React, { useState } from 'react';
import { DollarSign, CreditCard, Receipt, Plus, CheckCircle2, RotateCcw, Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';

export default function CashierStaffDashboard() {
  const { currentUser } = useAuth();
  const { transactions, recordTransaction, cashierRefunds, processRefund } = useMallOperations();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();

  const [showSaleModal, setShowSaleModal] = useState(false);
  const [showRefundModal, setShowRefundModal] = useState(false);
  const [showCloseModal, setShowCloseModal] = useState(false);

  // New Transaction Form State
  const [customerName, setCustomerName] = useState('');
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [store, setStore] = useState('Urban Fashion');

  // Refund Form State
  const [refundTxnId, setRefundTxnId] = useState('');
  const [refundCustomer, setRefundCustomer] = useState('');
  const [refundAmount, setRefundAmount] = useState('');
  const [refundReason, setRefundReason] = useState('');

  // Daily Closing State
  const [actualCashDrawer, setActualCashDrawer] = useState('');

  const counterNum = currentUser?.counterNumber || 'Counter 01';
  const openingFloat = currentUser?.openingCash || 15000;

  // Filter transactions
  const myTxns = transactions.filter(t => t.counterNumber === counterNum || t.employeeId === (currentUser?.id || 'usr-staff-cashier'));

  const cashCollected = myTxns.filter(t => t.paymentMethod === 'Cash').reduce((sum, t) => sum + t.totalAmount, 0);
  const upiCollected = myTxns.filter(t => t.paymentMethod === 'UPI').reduce((sum, t) => sum + t.totalAmount, 0);
  const cardCollected = myTxns.filter(t => t.paymentMethod.includes('Card')).reduce((sum, t) => sum + t.totalAmount, 0);
  const walletCollected = myTxns.filter(t => t.paymentMethod === 'Wallet').reduce((sum, t) => sum + t.totalAmount, 0);

  const totalShiftSales = cashCollected + upiCollected + cardCollected + walletCollected;
  const expectedClosingCash = openingFloat + cashCollected;

  const handleCreateSale = (e) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) return;

    recordTransaction({
      customer: customerName.trim() || 'Walk-in Shopper',
      customerEmail: 'shopper@smartmall.com',
      products: ['Central Register Checkout Items'],
      quantity: 1,
      totalAmount: parseFloat(amount),
      paymentMethod,
      counterNumber: counterNum,
      employee: currentUser?.name || 'David Reynolds',
      employeeId: currentUser?.id || 'usr-staff-cashier',
      store
    });

    showToast(`Payment of ${formatPrice(parseFloat(amount))} settled via ${paymentMethod}!`, 'success', 'Receipt Generated');
    setShowSaleModal(false);
    setCustomerName('');
    setAmount('');
  };

  const handleProcessRefund = (e) => {
    e.preventDefault();
    if (!refundAmount || parseFloat(refundAmount) <= 0) return;

    processRefund({
      txnId: refundTxnId.trim() || 'TXN-000',
      customer: refundCustomer.trim() || 'Customer',
      amount: parseFloat(refundAmount),
      paymentMethod: 'Cash',
      reason: refundReason.trim()
    });

    showToast(`Refund of ${formatPrice(parseFloat(refundAmount))} processed!`, 'info', 'Refund Disbursed');
    setShowRefundModal(false);
    setRefundTxnId('');
    setRefundCustomer('');
    setRefundAmount('');
    setRefundReason('');
  };

  const handleCloseCounter = (e) => {
    e.preventDefault();
    showToast(`Counter ${counterNum} closed successfully! Drawer variance logged.`, 'success', 'Daily Till Closed');
    setShowCloseModal(false);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 text-white p-6 sm:p-8 border border-emerald-800/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="bg-emerald-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Cashier & Counter Register
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            {counterNum} Checkout Station
          </h1>
          <p className="text-xs text-slate-300">
            Cashier Lead: <b>{currentUser?.name || 'David Reynolds'}</b> • Opening Float: <b>{formatPrice(openingFloat)}</b>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowSaleModal(true)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition shadow-md flex items-center gap-1.5"
          >
            <Plus size={15} />
            <span>Process Payment</span>
          </button>
          <button
            onClick={() => setShowRefundModal(true)}
            className="bg-rose-600 hover:bg-rose-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition shadow-md flex items-center gap-1.5"
          >
            <RotateCcw size={15} />
            <span>Process Refund</span>
          </button>
          <button
            onClick={() => setShowCloseModal(true)}
            className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-bold px-4 py-2.5 rounded-xl text-xs transition flex items-center gap-1.5"
          >
            <Lock size={15} />
            <span>Close Till</span>
          </button>
        </div>
      </div>

      {/* Payment Channel Breakdown Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <MetricCard
          title="Total Shift Sales"
          value={formatPrice(totalShiftSales)}
          change={`${myTxns.length} Transactions`}
          icon={<DollarSign size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Cash Collected"
          value={formatPrice(cashCollected)}
          change="Physical Cash Drawer"
          icon={<DollarSign size={20} />}
          color="primary"
        />
        <MetricCard
          title="UPI QR Collected"
          value={formatPrice(upiCollected)}
          change="Instant Bank QR"
          icon={<CreditCard size={20} />}
          color="blue"
        />
        <MetricCard
          title="Card Terminals"
          value={formatPrice(cardCollected)}
          change="Credit / Debit Dips"
          icon={<CreditCard size={20} />}
          color="purple"
        />
        <MetricCard
          title="Wallet Settlements"
          value={formatPrice(walletCollected)}
          change="Mall VIP Wallet"
          icon={<Receipt size={20} />}
          color="amber"
        />
      </div>

      {/* Till Drawer Reconciliation */}
      <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Opening Cash Float</span>
          <span className="text-xl font-black text-slate-900 dark:text-white">{formatPrice(openingFloat)}</span>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Current Shift Cash Sales</span>
          <span className="text-xl font-black text-emerald-600 dark:text-emerald-400">+{formatPrice(cashCollected)}</span>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Expected Drawer Closing Total</span>
          <span className="text-xl font-black text-blue-600 dark:text-blue-400">{formatPrice(expectedClosingCash)}</span>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-4 shadow-sm">
        <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
          <Receipt size={18} className="text-emerald-600" />
          <span>Counter Transactions Ledger ({myTxns.length})</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 font-bold">TXN ID</th>
                <th className="py-3 font-bold">Customer</th>
                <th className="py-3 font-bold">Store</th>
                <th className="py-3 font-bold">Amount</th>
                <th className="py-3 font-bold">Payment Method</th>
                <th className="py-3 font-bold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {myTxns.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                  <td className="py-4 font-mono font-bold text-emerald-600 dark:text-emerald-400">{tx.transactionNumber || tx.id}</td>
                  <td className="py-4 font-bold text-slate-900 dark:text-white">{tx.customer}</td>
                  <td className="py-4 text-slate-600 dark:text-slate-300 font-medium">{tx.store}</td>
                  <td className="py-4 font-black text-slate-900 dark:text-white">{formatPrice(tx.totalAmount)}</td>
                  <td className="py-4">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{tx.paymentMethod}</span>
                  </td>
                  <td className="py-4 text-right">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      Completed
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Process Payment Modal */}
      {showSaleModal && (
        <Modal
          isOpen={showSaleModal}
          onClose={() => setShowSaleModal(false)}
          title="Create Counter POS Transaction"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleCreateSale} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Customer Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Walk-in Customer"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-emerald-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Settlement Amount ($ / ₹)
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  placeholder="e.g. 1500"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-emerald-500 font-bold"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Payment Method
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-emerald-500"
                >
                  <option value="Cash">Cash (Till Drawer)</option>
                  <option value="UPI">UPI QR Scan</option>
                  <option value="Credit Card">Credit Card EDC</option>
                  <option value="Debit Card">Debit Card PIN</option>
                  <option value="Wallet">Mall VIP Wallet</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Tenant Store
              </label>
              <select
                value={store}
                onChange={(e) => setStore(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-emerald-500"
              >
                <option value="Urban Fashion">Urban Fashion</option>
                <option value="Apex Electronics">Apex Electronics</option>
                <option value="FreshMart Organic">FreshMart Organic</option>
                <option value="Beauty Palace">Beauty Palace</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition shadow-md text-xs mt-2"
            >
              Confirm Payment & Issue Receipt
            </button>
          </form>
        </Modal>
      )}

      {/* Process Refund Modal */}
      {showRefundModal && (
        <Modal
          isOpen={showRefundModal}
          onClose={() => setShowRefundModal(false)}
          title="Process Cashier Refund"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleProcessRefund} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Original Transaction ID
              </label>
              <input
                type="text"
                required
                placeholder="e.g. TXN-9841"
                value={refundTxnId}
                onChange={(e) => setRefundTxnId(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-rose-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Customer
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={refundCustomer}
                  onChange={(e) => setRefundCustomer(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Refund Amount ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  placeholder="e.g. 50"
                  value={refundAmount}
                  onChange={(e) => setRefundAmount(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-rose-500 font-bold"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Reason for Refund
              </label>
              <textarea
                rows={2}
                required
                placeholder="e.g. Defective merchandise return..."
                value={refundReason}
                onChange={(e) => setRefundReason(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-rose-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-3 rounded-xl transition shadow-md text-xs"
            >
              Disburse Refund & Record Variance
            </button>
          </form>
        </Modal>
      )}

      {/* Close Till Modal */}
      {showCloseModal && (
        <Modal
          isOpen={showCloseModal}
          onClose={() => setShowCloseModal(false)}
          title="Daily Register Till Closing"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleCloseCounter} className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800 space-y-1 text-xs">
              <div className="flex justify-between">
                <span>Expected Drawer Total:</span>
                <span className="font-bold">{formatPrice(expectedClosingCash)}</span>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Physical Cash Counted
              </label>
              <input
                type="number"
                required
                placeholder={expectedClosingCash.toString()}
                value={actualCashDrawer}
                onChange={(e) => setActualCashDrawer(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-emerald-500 font-bold"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-slate-900 dark:bg-slate-700 hover:bg-black text-white font-bold py-3 rounded-xl transition shadow-md text-xs"
            >
              Submit Till Reconciliation & Lock Counter
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
