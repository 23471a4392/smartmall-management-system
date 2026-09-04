import React from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  Store,
  DollarSign,
  CreditCard,
  CheckSquare,
  Calendar,
  ArrowRight,
  TrendingUp,
  Receipt,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useTheme } from '../../context/ThemeContext';
import MetricCard from '../../components/charts/MetricCard';

export default function EmployeeDashboard() {
  const { currentUser } = useAuth();
  const { transactions, attendance, tasks, checkInEmployee, checkOutEmployee } = useMallOperations();
  const { formatPrice } = useTheme();

  const todayStr = new Date().toISOString().slice(0, 10);
  const myAttendance = attendance.find(a => a.employeeId === (currentUser?.id || 'usr-employee-john') && a.date === todayStr);

  // Filter transactions for this employee/counter
  const myTransactions = transactions.filter(
    t => t.employeeId === (currentUser?.id || 'usr-employee-john') || t.counterNumber === (currentUser?.counterNumber || 'Counter 04')
  );

  const todaySalesTotal = myTransactions.reduce((sum, t) => sum + (t.totalAmount || 0), 0);
  const cashCollected = myTransactions.filter(t => t.paymentMethod === 'Cash').reduce((sum, t) => sum + t.totalAmount, 0);
  const upiCollected = myTransactions.filter(t => t.paymentMethod === 'UPI').reduce((sum, t) => sum + t.totalAmount, 0);
  const cardCollected = myTransactions.filter(t => t.paymentMethod.includes('Card')).reduce((sum, t) => sum + t.totalAmount, 0);
  const walletCollected = myTransactions.filter(t => t.paymentMethod === 'Wallet').reduce((sum, t) => sum + t.totalAmount, 0);

  const pendingTasks = tasks.filter(t => t.assignedTo === (currentUser?.id || 'usr-employee-john') && t.status !== 'Completed');

  const handleCheckIn = () => {
    checkInEmployee(currentUser?.id || 'usr-employee-john', currentUser?.name || 'John Miller');
  };

  const handleCheckOut = () => {
    checkOutEmployee(currentUser?.id || 'usr-employee-john');
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 text-white p-6 sm:p-8 border border-blue-800/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <span className="bg-blue-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Employee Terminal Station
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Welcome, {currentUser?.name || 'John Miller'}
          </h1>
          <p className="text-xs text-slate-300 max-w-lg leading-relaxed">
            Assigned to <b>{currentUser?.storeName || 'Urban Fashion'}</b> ({currentUser?.counterNumber || 'Counter 04'}) • {currentUser?.shift || 'Morning Shift (09:00 - 17:00)'}
          </p>
        </div>

        {/* Check In / Check Out quick buttons */}
        <div className="flex items-center gap-3">
          {!myAttendance || myAttendance.status !== 'Present' ? (
            <button
              onClick={handleCheckIn}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition shadow-md shadow-emerald-600/30 flex items-center gap-2"
            >
              <Clock size={15} />
              <span>Check In Now</span>
            </button>
          ) : (
            <button
              onClick={handleCheckOut}
              className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition shadow-md shadow-amber-600/30 flex items-center gap-2"
            >
              <Clock size={15} />
              <span>Check Out (End Shift)</span>
            </button>
          )}

          <Link
            to="/employee/counter"
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition shadow-md shadow-blue-600/30 flex items-center gap-2"
          >
            <Store size={15} />
            <span>Open POS Till</span>
          </Link>
        </div>
      </div>

      {/* Main KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Today's Total Sales"
          value={formatPrice(todaySalesTotal)}
          change={`${myTransactions.length} Transactions`}
          icon={<DollarSign size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Attendance Status"
          value={myAttendance ? myAttendance.status : 'Not Checked In'}
          change={myAttendance?.checkIn ? `Checked In: ${myAttendance.checkIn}` : 'Pending Check-In'}
          icon={<Clock size={20} />}
          color="primary"
        />
        <MetricCard
          title="Assigned POS Station"
          value={currentUser?.counterNumber || 'Counter 04'}
          change={currentUser?.storeName || 'Urban Fashion'}
          icon={<Store size={20} />}
          color="purple"
        />
        <MetricCard
          title="Pending Shift Tasks"
          value={`${pendingTasks.length} Tasks`}
          change="Due Today"
          icon={<CheckSquare size={20} />}
          color="amber"
        />
      </div>

      {/* Payment Method Breakdown Cards */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-700">
          <div>
            <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Receipt size={18} className="text-blue-600" />
              <span>Today's Payment Collections by Channel</span>
            </h3>
            <p className="text-xs text-slate-500">Live breakdown across Cash till, UPI QR, and Card terminals</p>
          </div>

          <Link
            to="/employee/transactions"
            className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
          >
            <span>View All Transactions</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1">
            <span className="text-[10px] font-bold uppercase text-emerald-800 dark:text-emerald-300">Cash Collected</span>
            <div className="text-xl font-black text-emerald-600 dark:text-emerald-400">{formatPrice(cashCollected)}</div>
            <span className="text-[10px] text-slate-400">Physical Till Register</span>
          </div>

          <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 space-y-1">
            <span className="text-[10px] font-bold uppercase text-blue-800 dark:text-blue-300">UPI Collected</span>
            <div className="text-xl font-black text-blue-600 dark:text-blue-400">{formatPrice(upiCollected)}</div>
            <span className="text-[10px] text-slate-400">Instant QR Gateway</span>
          </div>

          <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 space-y-1">
            <span className="text-[10px] font-bold uppercase text-purple-800 dark:text-purple-300">Card Collected</span>
            <div className="text-xl font-black text-purple-600 dark:text-purple-400">{formatPrice(cardCollected)}</div>
            <span className="text-[10px] text-slate-400">POS EDC Machine</span>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-1">
            <span className="text-[10px] font-bold uppercase text-amber-800 dark:text-amber-300">Wallet / Digital</span>
            <div className="text-xl font-black text-amber-600 dark:text-amber-400">{formatPrice(walletCollected)}</div>
            <span className="text-[10px] text-slate-400">Mall VIP Wallet</span>
          </div>
        </div>
      </div>

      {/* Leave Balance & Shift Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Calendar size={16} className="text-blue-600" />
              <span>Available Leave Balances</span>
            </h3>
            <Link to="/employee/leaves" className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline">
              Apply Leave →
            </Link>
          </div>

          <div className="grid grid-cols-4 gap-2 text-center text-xs">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900">
              <div className="text-lg font-black text-blue-600">8</div>
              <div className="text-[10px] text-slate-400">Casual</div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900">
              <div className="text-lg font-black text-emerald-600">6</div>
              <div className="text-[10px] text-slate-400">Sick</div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900">
              <div className="text-lg font-black text-purple-600">14</div>
              <div className="text-[10px] text-slate-400">Earned</div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900">
              <div className="text-lg font-black text-rose-600">4</div>
              <div className="text-[10px] text-slate-400">Emergency</div>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Clock size={16} className="text-blue-600" />
              <span>Working Hours Overview</span>
            </h3>
            <Link to="/employee/working-hours" className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline">
              Log Details →
            </Link>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-700/60">
              <span className="text-slate-400">Assigned Shift:</span>
              <span className="font-bold text-slate-900 dark:text-white">{currentUser?.shift || '09:00 AM - 05:00 PM'}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-700/60">
              <span className="text-slate-400">Break Allowed:</span>
              <span className="font-bold text-slate-900 dark:text-white">45 Mins (Lunch) + 15 Mins (Tea)</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-slate-400">Total Shift Length:</span>
              <span className="font-bold text-emerald-600">8.0 Working Hours</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
