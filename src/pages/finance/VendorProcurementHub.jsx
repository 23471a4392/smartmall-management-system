import React, { useState, useEffect } from 'react';
import {
  ShoppingCart,
  Truck,
  FileCheck,
  CheckCircle2,
  Clock,
  Download,
  Filter,
  Search,
  Plus,
  ArrowRight,
  ShieldCheck,
  Building,
  DollarSign,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import vendorProcurementService, { PO_STATUSES } from '../../services/vendorProcurementService';

export default function VendorProcurementHub() {
  const { showToast } = useNotification();
  const { formatPrice } = useTheme();

  const [pos, setPos] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [summary, setSummary] = useState({});
  const [activeStatusFilter, setActiveStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Create PO Modal State
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedVendorName, setSelectedVendorName] = useState('Schindler Elevator & Escalator Spares Ltd.');
  const [poCategory, setPoCategory] = useState('Engineering & Mechanical Parts');
  const [itemName, setItemName] = useState('');
  const [itemQty, setItemQty] = useState(10);
  const [itemPrice, setItemPrice] = useState(150);
  const [poPriority, setPoPriority] = useState('Medium');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setPos(vendorProcurementService.getPurchaseOrders());
    setVendors(vendorProcurementService.getVendors());
    setSummary(vendorProcurementService.calculateProcurementTotals());
  };

  const handleCreatePOSubmit = (e) => {
    e.preventDefault();
    if (!itemName.trim() || itemQty <= 0 || itemPrice <= 0) return;

    const newPO = vendorProcurementService.createPurchaseOrder({
      vendorName: selectedVendorName,
      category: poCategory,
      items: [{ name: itemName.trim(), quantity: Number(itemQty), unitPrice: Number(itemPrice) }],
      priority: poPriority,
      requestedBy: 'Mall Facility Operations'
    });

    loadData();
    setShowCreateModal(false);
    setItemName('');
    showToast(
      `Purchase Order #${newPO.id} generated for ${formatPrice(newPO.totalAmount)}! (${newPO.status})`,
      'success',
      'PO Created'
    );
  };

  const handleUpdateStatus = (poId, nextStatus) => {
    vendorProcurementService.updatePOStatus(poId, nextStatus);
    loadData();
    showToast(`Purchase Order #${poId} status updated to "${nextStatus}".`, 'success', 'PO Status Updated');
  };

  const handleExportCSV = () => {
    const headers = 'PO ID,Vendor Name,Category,Date,Due Date,Total Amount,Status,Priority\n';
    const rows = pos
      .map(
        (p) =>
          `"${p.id}","${p.vendorName}","${p.category}","${p.poDate}","${p.deliveryDueDate}",${p.totalAmount},"${p.status}","${p.priority}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_purchase_orders_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded procurement purchase order requisitions CSV.', 'success', 'Export Complete');
  };

  const filteredPOs = pos.filter((p) => {
    const matchesStatus = activeStatusFilter === 'all' || p.status === activeStatusFilter;
    const matchesSearch =
      p.vendorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case PO_STATUSES.APPROVED:
        return 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/40';
      case PO_STATUSES.PENDING_APPROVAL:
        return 'bg-amber-950/80 text-amber-400 border border-amber-800/40 animate-pulse';
      case PO_STATUSES.FULFILLED:
        return 'bg-cyan-950/80 text-cyan-400 border border-cyan-800/40';
      default:
        return 'bg-[#242424] text-[#888888] border border-[#333333]';
    }
  };

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Truck size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Procurement & Supply Chain
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Vendor Procurement, POs & Supplier Contracts
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Centralized purchase orders for facility spare parts, sanitization chemical bulk drums, high-voltage equipment, and vendor SLA performance audits.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Plus size={14} />
            <span>Create Purchase Order</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/40 text-xs font-bold transition flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export PO Ledger</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Committed PO Spend"
          value={formatPrice(summary.totalCommittedValue || 68650)}
          change="Facility Operating Budget"
          icon={<DollarSign size={18} />}
          color="gold"
        />
        <MetricCard
          title="Active Requisitions"
          value={`${pos.length} Orders`}
          change="Across 4 Key Categories"
          icon={<ShoppingCart size={18} />}
          color="primary"
        />
        <MetricCard
          title="Pending Approval"
          value={`${summary.pendingApprovalCount || 1} Orders`}
          change="Requires CEO Authorization"
          icon={<AlertTriangle size={18} />}
          color="rose"
        />
        <MetricCard
          title="On-Time Delivery Rate"
          value="98.2%"
          change="Supplier SLA Average"
          icon={<CheckCircle2 size={18} />}
          color="emerald"
        />
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#242424] border border-[#383838] p-4 rounded-2xl shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#888888]" />
            <input
              type="text"
              placeholder="Search by vendor, PO # or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#1C1C1C] border border-[#383838] rounded-xl pl-9 pr-3.5 py-2 text-xs text-[#F5F5F5] outline-none focus:border-[#C9A227]"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {['all', PO_STATUSES.APPROVED, PO_STATUSES.PENDING_APPROVAL, PO_STATUSES.FULFILLED].map((st) => (
              <button
                key={st}
                onClick={() => setActiveStatusFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition ${
                  activeStatusFilter === st
                    ? 'bg-[#D4AF37] text-[#121212] font-black'
                    : 'bg-[#1C1C1C] text-[#888888] border border-[#333333]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* PO List */}
      <div className="space-y-4">
        {filteredPOs.map((po) => (
          <div
            key={po.id}
            className="p-5 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-3.5 transition shadow-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#2B2B2B]">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-sm text-[#F5F5F5]">{po.vendorName}</h3>
                  <span className="text-[10px] font-black text-[#D4AF37] bg-[#242424] px-2 py-0.2 rounded border border-[#C9A227]/30">
                    {po.id}
                  </span>
                  <span className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${getStatusBadge(po.status)}`}>
                    {po.status}
                  </span>
                </div>
                <p className="text-[11px] text-[#888888]">Category: <b className="text-[#B8B8B8]">{po.category}</b> • Due: {po.deliveryDueDate}</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm font-black text-[#D4AF37]">{formatPrice(po.totalAmount)}</span>
              </div>
            </div>

            {/* Line items */}
            <div className="space-y-1.5 text-xs">
              {po.items.map((item, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-[#242424] border border-[#383838] flex items-center justify-between">
                  <span className="font-semibold text-[#F5F5F5]">{item.name}</span>
                  <span className="text-[11px] text-[#888888]">
                    Qty: <b>{item.quantity}</b> × {formatPrice(item.unitPrice)} = <b className="text-emerald-400">{formatPrice(item.quantity * item.unitPrice)}</b>
                  </span>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#2B2B2B] text-xs">
              <span className="text-[11px] text-[#888888]">Approved by: <b className="text-[#B8B8B8]">{po.approvedBy}</b></span>

              <div className="flex items-center gap-2">
                {po.status === PO_STATUSES.PENDING_APPROVAL && (
                  <button
                    onClick={() => handleUpdateStatus(po.id, PO_STATUSES.APPROVED)}
                    className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition flex items-center gap-1"
                  >
                    <CheckCircle2 size={13} />
                    <span>Authorize PO</span>
                  </button>
                )}

                {po.status === PO_STATUSES.APPROVED && (
                  <button
                    onClick={() => handleUpdateStatus(po.id, PO_STATUSES.FULFILLED)}
                    className="px-3.5 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs transition flex items-center gap-1"
                  >
                    <Truck size={13} />
                    <span>Confirm Delivery Receipt</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create PO Modal */}
      {showCreateModal && (
        <Modal
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          title="Create Procurement Purchase Order"
          size="md"
        >
          <form onSubmit={handleCreatePOSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Vendor Partner
                </label>
                <select
                  value={selectedVendorName}
                  onChange={(e) => setSelectedVendorName(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                >
                  {vendors.map((v) => (
                    <option key={v.id} value={v.name}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Expense Category
                </label>
                <select
                  value={poCategory}
                  onChange={(e) => setPoCategory(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                >
                  <option value="Engineering & Mechanical Parts">Engineering & Mechanical Parts</option>
                  <option value="Housekeeping Consumables">Housekeeping Consumables</option>
                  <option value="Atrium AV & Digital Signage">Atrium AV & Digital Signage</option>
                  <option value="Security & Safety Gear">Security & Safety Gear</option>
                  <option value="Landscaping & Exterior Maintenance">Landscaping & Exterior Maintenance</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Material Item Description
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Centrifugal Chiller Refrigerant Drum (R-134a)"
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Quantity
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={itemQty}
                  onChange={(e) => setItemQty(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Unit Price ($)
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={itemPrice}
                  onChange={(e) => setItemPrice(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Priority
                </label>
                <select
                  value={poPriority}
                  onChange={(e) => setPoPriority(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838] flex items-center justify-between text-xs">
              <span className="text-[#888888]">Estimated Total Purchase Order:</span>
              <span className="text-base font-black text-[#D4AF37]">{formatPrice(itemQty * itemPrice)}</span>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Issue Purchase Order
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
