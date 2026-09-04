import React, { useState } from 'react';
import {
  DollarSign,
  Lock,
  Unlock,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Download,
  RotateCcw,
  QrCode,
  FileText,
  CreditCard,
  Plus,
  ArrowRight,
  TrendingDown,
  TrendingUp
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import { useMallOperations } from '../../context/MallOperationsContext';

export default function CashierVaultReconciliation() {
  const { showToast } = useNotification();
  const { formatPrice } = useTheme();
  const { sendDepartmentNotification } = useMallOperations();

  const [tills, setTills] = useState([
    {
      id: 'TILL-01',
      name: 'Counter 01 - Main Concierge Terminal',
      cashier: 'David Reynolds',
      openingFloat: 1000.0,
      expectedCash: 6420.0,
      actualCountedCash: 6420.0,
      discrepancy: 0.0,
      status: 'Balanced & Reconciled',
      lastDropTime: '14:30'
    },
    {
      id: 'TILL-02',
      name: 'Counter 02 - Level 1 Fashion Cashier',
      cashier: 'Sarah Lin',
      openingFloat: 1000.0,
      expectedCash: 8950.0,
      actualCountedCash: 8945.0,
      discrepancy: -5.0,
      status: 'Minor Discrepancy (-$5.00)',
      lastDropTime: '13:15'
    },
    {
      id: 'TILL-03',
      name: 'Counter 03 - CineMax Box Office Till',
      cashier: 'Marcus Bell',
      openingFloat: 1500.0,
      expectedCash: 12400.0,
      actualCountedCash: 12400.0,
      discrepancy: 0.0,
      status: 'Balanced & Reconciled',
      lastDropTime: '15:00'
    },
    {
      id: 'TILL-04',
      name: 'Counter 04 - Level 3 Food Court Master Till',
      cashier: 'Elena Gomez',
      openingFloat: 1200.0,
      expectedCash: 9820.0,
      actualCountedCash: 9820.0,
      discrepancy: 0.0,
      status: 'Balanced & Reconciled',
      lastDropTime: '14:45'
    }
  ]);

  const [selectedTill, setSelectedTill] = useState(null);
  const [countedBills100, setCountedBills100] = useState(50);
  const [countedBills50, setCountedBills50] = useState(20);
  const [countedBills20, setCountedBills20] = useState(15);
  const [countedCoins, setCountedCoins] = useState(120);

  const [vaultDrops, setVaultDrops] = useState([
    {
      dropId: 'VLT-DROP-901',
      tillId: 'TILL-01',
      tamperEvidentSeal: 'SEAL-BRINKS-88124',
      amount: 15000.0,
      time: '14:30',
      witnessCashier: 'David Reynolds',
      supervisor: 'Senior Till Manager',
      status: 'Secured in Main Safe'
    }
  ]);

  const [showDropModal, setShowDropModal] = useState(false);
  const [dropAmount, setDropAmount] = useState(5000);
  const [dropWitness, setDropWitness] = useState('David Reynolds');

  const handleReconcileSubmit = (e) => {
    e.preventDefault();
    if (!selectedTill) return;

    const totalCounted = countedBills100 * 100 + countedBills50 * 50 + countedBills20 * 20 + Number(countedCoins);
    const diff = totalCounted - selectedTill.expectedCash;

    setTills((prev) =>
      prev.map((t) =>
        t.id === selectedTill.id
          ? {
              ...t,
              actualCountedCash: totalCounted,
              discrepancy: diff,
              status: diff === 0 ? 'Balanced & Reconciled' : `Discrepancy (${formatPrice(diff)})`
            }
          : t
      )
    );

    setSelectedTill(null);
    showToast(
      `Reconciled ${selectedTill.name}! Total cash counted: ${formatPrice(totalCounted)} (Variance: ${formatPrice(diff)}).`,
      diff === 0 ? 'success' : 'warning',
      'Till Reconciled'
    );
  };

  const handleCreateVaultDrop = (e) => {
    e.preventDefault();
    const newDrop = {
      dropId: `VLT-DROP-${Math.floor(100 + Math.random() * 900)}`,
      tillId: 'TILL-01',
      tamperEvidentSeal: `SEAL-BRINKS-${Math.floor(10000 + Math.random() * 90000)}`,
      amount: Number(dropAmount),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      witnessCashier: dropWitness,
      supervisor: 'Head Cashier Controller',
      status: 'Secured in Main Safe'
    };

    setVaultDrops([newDrop, ...vaultDrops]);
    setShowDropModal(false);

    sendDepartmentNotification({
      targetRole: 'cashier',
      title: `Armored Vault Drop: ${formatPrice(newDrop.amount)}`,
      message: `Deposit slip generated under tamper seal ${newDrop.tamperEvidentSeal} witnessed by ${newDrop.witnessCashier}.`,
      module: 'Cashier & Till',
      customerName: newDrop.witnessCashier,
      referenceId: newDrop.dropId,
      priority: 'High',
      link: '/staff/cashier',
      type: 'payment'
    });

    sendDepartmentNotification({
      targetRole: 'manager',
      title: `VAULT DROP LOGGED: ${formatPrice(newDrop.amount)}`,
      message: `Deposit bag secured in subterranean safe awaiting Loomis / Brink's armored pickup.`,
      module: 'Cashier & Till',
      customerName: newDrop.witnessCashier,
      referenceId: newDrop.dropId,
      priority: 'High',
      link: '/manager',
      type: 'payment'
    });

    showToast(`Armored vault drop slip ${newDrop.dropId} generated under tamper-evident seal!`, 'success', 'Vault Drop Secured');
  };

  const totalVaultSecured = vaultDrops.reduce((sum, v) => sum + v.amount, 0);

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <DollarSign size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Cash Office & Vault Custody
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Cashier Till Float Reconciler & Armored Vault Drops
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Shift opening float balancing, denomination count audit verification, and tamper-evident armored transport deposit manifests.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setShowDropModal(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Lock size={14} />
            <span>Generate Vault Drop Slip</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Active Cash Tills"
          value={`${tills.length} Counters`}
          change="4 Staffed Registers"
          icon={<CreditCard size={18} />}
          color="primary"
        />
        <MetricCard
          title="Total Cash on Hand"
          value={formatPrice(tills.reduce((sum, t) => sum + t.actualCountedCash, 0))}
          change="Physical Cash Reserves"
          icon={<DollarSign size={18} />}
          color="gold"
        />
        <MetricCard
          title="Vault Safe Custody"
          value={formatPrice(totalVaultSecured)}
          change="Armored Pickup Staged"
          icon={<Lock size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Net Variance"
          value="-$5.00"
          change="99.98% Reconciled"
          icon={<AlertTriangle size={18} />}
          color="emerald"
        />
      </div>

      {/* Tills Reconciliation Grid */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <DollarSign size={16} className="text-[#D4AF37]" />
              <span>Active Multi-Register POS Tills (Shift Float Balances)</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Opening cash drawer float vs gross cash sales collected</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tills.map((t) => (
            <div
              key={t.id}
              className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-3 transition flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-[#D4AF37] bg-[#242424] px-2 py-0.2 rounded border border-[#C9A227]/30">
                    {t.id}
                  </span>
                  <span
                    className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${
                      t.discrepancy === 0
                        ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/40'
                        : 'bg-rose-950/80 text-rose-400 border border-rose-800/40'
                    }`}
                  >
                    {t.status}
                  </span>
                </div>

                <h4 className="font-bold text-xs text-[#F5F5F5]">{t.name}</h4>
                <p className="text-[11px] text-[#888888]">Assigned Cashier: <b className="text-[#B8B8B8]">{t.cashier}</b></p>

                <div className="grid grid-cols-3 gap-2 text-[11px] pt-1 border-t border-[#2B2B2B]">
                  <div>
                    <span className="text-[#666666] block text-[10px]">Opening Float:</span>
                    <span className="font-bold text-[#F5F5F5]">{formatPrice(t.openingFloat)}</span>
                  </div>
                  <div>
                    <span className="text-[#666666] block text-[10px]">Expected Total:</span>
                    <span className="font-bold text-cyan-400">{formatPrice(t.expectedCash)}</span>
                  </div>
                  <div>
                    <span className="text-[#666666] block text-[10px]">Counted Cash:</span>
                    <span className="font-bold text-emerald-400">{formatPrice(t.actualCountedCash)}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-[#2B2B2B] flex items-center justify-between">
                <span className="text-[10px] text-[#666666]">Last Drop: {t.lastDropTime}</span>
                <button
                  onClick={() => setSelectedTill(t)}
                  className="px-3 py-1.5 rounded-xl bg-[#242424] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/30 text-xs font-bold transition flex items-center gap-1"
                >
                  <RotateCcw size={12} />
                  <span>Count Denominations</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Vault Safe Drops Log */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Lock size={16} className="text-[#D4AF37]" />
              <span>Armored Car Courier Deposit Vault Drops</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Tamper-evident barcode seals awaiting Brink's / Loomis transport</p>
          </div>
        </div>

        <div className="space-y-2.5">
          {vaultDrops.map((drop) => (
            <div
              key={drop.dropId}
              className="p-4 rounded-xl bg-[#1C1C1C] border border-[#333333] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-black text-[#D4AF37]">{drop.dropId}</span>
                  <span className="text-[10px] bg-[#242424] text-[#B8B8B8] px-2 py-0.2 rounded border border-[#383838] font-mono">
                    {drop.tamperEvidentSeal}
                  </span>
                  <span className="text-[9px] font-black bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 px-2 py-0.2 rounded-full uppercase">
                    {drop.status}
                  </span>
                </div>
                <p className="text-[11px] text-[#888888]">
                  Witness: <b>{drop.witnessCashier}</b> • Supervisor: <b>{drop.supervisor}</b> at {drop.time}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-base font-black text-emerald-400">{formatPrice(drop.amount)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Denomination Count Modal */}
      {selectedTill && (
        <Modal
          isOpen={!!selectedTill}
          onClose={() => setSelectedTill(null)}
          title={`Cash Denomination Count — ${selectedTill.name}`}
          size="sm"
        >
          <form onSubmit={handleReconcileSubmit} className="space-y-4 text-xs">
            <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838] space-y-1">
              <span className="text-[10px] text-[#888888] block">Expected Register Total:</span>
              <span className="text-base font-black text-[#D4AF37]">{formatPrice(selectedTill.expectedCash)}</span>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span>$100 Banknotes:</span>
                <input
                  type="number"
                  min="0"
                  value={countedBills100}
                  onChange={(e) => setCountedBills100(Number(e.target.value))}
                  className="w-24 bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-1.5 rounded-lg text-right outline-none"
                />
              </div>

              <div className="flex items-center justify-between">
                <span>$50 Banknotes:</span>
                <input
                  type="number"
                  min="0"
                  value={countedBills50}
                  onChange={(e) => setCountedBills50(Number(e.target.value))}
                  className="w-24 bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-1.5 rounded-lg text-right outline-none"
                />
              </div>

              <div className="flex items-center justify-between">
                <span>$20 Banknotes:</span>
                <input
                  type="number"
                  min="0"
                  value={countedBills20}
                  onChange={(e) => setCountedBills20(Number(e.target.value))}
                  className="w-24 bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-1.5 rounded-lg text-right outline-none"
                />
              </div>

              <div className="flex items-center justify-between">
                <span>Coins & Small Change ($):</span>
                <input
                  type="number"
                  min="0"
                  value={countedCoins}
                  onChange={(e) => setCountedCoins(Number(e.target.value))}
                  className="w-24 bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-1.5 rounded-lg text-right outline-none"
                />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838] flex items-center justify-between font-bold">
              <span>Calculated Total Count:</span>
              <span className="text-emerald-400">
                {formatPrice(countedBills100 * 100 + countedBills50 * 50 + countedBills20 * 20 + Number(countedCoins))}
              </span>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedTill(null)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Verify & Reconcile Till
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Vault Drop Modal */}
      {showDropModal && (
        <Modal
          isOpen={showDropModal}
          onClose={() => setShowDropModal(false)}
          title="Prepare Armored Courier Vault Drop"
          size="sm"
        >
          <form onSubmit={handleCreateVaultDrop} className="space-y-4 text-xs">
            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Drop Amount to Secure in Vault ($)
              </label>
              <input
                type="number"
                min="500"
                required
                value={dropAmount}
                onChange={(e) => setDropAmount(Number(e.target.value))}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#D4AF37] font-bold text-sm p-2.5 rounded-xl outline-none focus:border-[#C9A227]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Witnessing Cashier / Associate
              </label>
              <input
                type="text"
                required
                value={dropWitness}
                onChange={(e) => setDropWitness(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[11px] text-[#888888]">
              Automated tamper barcode will be printed on heavy-duty polyethylene armored transit bag.
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowDropModal(false)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Seal & Secure in Vault
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
