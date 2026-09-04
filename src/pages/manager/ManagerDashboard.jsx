import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  DollarSign,
  TrendingUp,
  ShoppingBag,
  Users,
  Clock,
  Store,
  Package,
  ArrowRight,
  AlertTriangle,
  Award,
  CheckCircle2,
  Car,
  Utensils,
  Film,
  Calendar,
  Sparkles,
  Wrench,
  ShieldAlert,
  HelpCircle,
  Bell,
  ExternalLink,
  Check,
  Filter
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import LineChart from '../../components/charts/LineChart';
import DonutChart from '../../components/charts/DonutChart';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useStoreData } from '../../context/StoreDataContext';
import { useTheme } from '../../context/ThemeContext';
import { formatDate } from '../../utils/formatters';

export default function ManagerDashboard() {
  const {
    transactions,
    parkingSlots,
    foodOrders,
    cinemaBookings,
    housekeepingTasks,
    maintenanceIssues,
    securityIncidents,
    supportTickets,
    departmentNotifications,
    markDepartmentNotificationAsRead,
    markAllDepartmentNotificationsAsRead
  } = useMallOperations();

  const { stores, products } = useStoreData();
  const { formatPrice } = useTheme();
  const navigate = useNavigate();

  const [activeDeptFilter, setActiveDeptFilter] = useState('all');
  const [activePriorityFilter, setActivePriorityFilter] = useState('all');

  const totalRevenue = transactions.reduce((sum, t) => sum + (t.totalAmount || 0), 0) + 128450;
  const todayRevenue = transactions.reduce((sum, t) => sum + (t.totalAmount || 0), 0);

  const lowStockProducts = products.filter(p => p.stock <= 5);

  // Department quick metrics for Manager monitoring
  const occupiedBays = parkingSlots.filter(s => s.status === 'Occupied').length;
  const activeFoodOrders = foodOrders.filter(f => f.status === 'Pending' || f.status === 'Preparing').length;
  const activeRepairs = maintenanceIssues.filter(m => m.status === 'In Progress' || m.status === 'Pending').length;
  const activeSecurityIncidents = securityIncidents.filter(s => s.status !== 'Resolved').length;
  const openSupportTickets = supportTickets.filter(t => t.status === 'Open' || t.status === 'Escalated').length;

  // Manager sees notifications targeted to manager OR all high/urgent/escalation events
  const managerNotifications = departmentNotifications.filter(n =>
    n.targetRole === 'manager' ||
    n.priority === 'High' ||
    n.priority === 'Urgent' ||
    n.type === 'cancellation' ||
    n.type === 'refund' ||
    n.type === 'complaint'
  );

  const filteredManagerNotifs = managerNotifications.filter(n => {
    const matchesDept =
      activeDeptFilter === 'all' ||
      (n.module && n.module.toLowerCase().includes(activeDeptFilter.toLowerCase())) ||
      (n.targetRole && n.targetRole.toLowerCase().includes(activeDeptFilter.toLowerCase()));

    const matchesPriority =
      activePriorityFilter === 'all' ||
      (activePriorityFilter === 'urgent' && (n.priority === 'Urgent' || n.priority === 'High')) ||
      n.priority.toLowerCase() === activePriorityFilter.toLowerCase();

    return matchesDept && matchesPriority;
  });

  const unreadManagerCount = managerNotifications.filter(n => !n.isRead).length;

  const handleNotificationClick = (notif) => {
    markDepartmentNotificationAsRead(notif.id);
    if (notif.link) {
      navigate(notif.link);
    }
  };

  const getPriorityBadgeStyle = (priority) => {
    switch (priority) {
      case 'Urgent':
        return 'bg-rose-950/80 text-rose-400 border border-rose-800/50';
      case 'High':
        return 'bg-amber-950/80 text-amber-400 border border-amber-800/50';
      case 'Medium':
        return 'bg-[#1C1C1C] text-[#D4AF37] border border-[#C9A227]/40';
      default:
        return 'bg-[#1C1C1C] text-[#888888] border border-[#333333]';
    }
  };

  const revenueGrowthData = [
    { label: 'Mon', value: 45000 },
    { label: 'Tue', value: 52000 },
    { label: 'Wed', value: 58000 },
    { label: 'Thu', value: 64000 },
    { label: 'Fri', value: 89000 },
    { label: 'Sat', value: 115000 },
    { label: 'Sun', value: 102000 }
  ];

  const categoryShare = [
    { label: "Men's Wear", value: 28, color: '#C9A227' },
    { label: "Women's Wear", value: 34, color: '#D4AF37' },
    { label: 'Electronics', value: 22, color: '#10b981' },
    { label: 'Footwear', value: 16, color: '#f59e0b' }
  ];

  return (
    <div className="space-y-6 bg-[#171717] text-[#F5F5F5]">
      {/* Header Banner - Luxury Charcoal & Gold Accent */}
      <div className="relative rounded-2xl overflow-hidden bg-[#242424] text-[#F5F5F5] p-5 sm:p-6 border border-[#383838] shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="space-y-1">
          <span className="bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37] text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Mall Operations & Financial Command
          </span>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Manager Control Center
          </h1>
          <p className="text-xs text-[#888888] max-w-lg leading-relaxed">
            Full oversight across all 11 mall staff departments, tenant stores, POS counter collections, and customer services.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/manager/financial"
            className="bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] text-xs font-black py-2.5 px-4 rounded-xl transition shadow-gold flex items-center gap-1.5"
          >
            <span>Financial Statements</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>

      {/* Top Level KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Gross Revenue"
          value={formatPrice(totalRevenue)}
          change="+18.4% vs last month"
          icon={<DollarSign size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Today's Till Receipts"
          value={formatPrice(todayRevenue)}
          change={`${transactions.length} Counter Transactions`}
          icon={<ShoppingBag size={18} />}
          color="primary"
        />
        <MetricCard
          title="Mall Footfall Today"
          value="18,420 Shoppers"
          change="Gate sensor turnstiles"
          icon={<Users size={18} />}
          color="gold"
        />
        <MetricCard
          title="Low Stock Alerts"
          value={`${lowStockProducts.length} Items`}
          change="Urgent restock needed"
          icon={<AlertTriangle size={18} />}
          color="rose"
        />
      </div>

      {/* ALL 11 DEPARTMENTS LIVE MONITORING GRID */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Store size={16} className="text-[#D4AF37]" />
              <span>Mall-Wide 11 Departments Live Operational Oversight</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Real-time status feed across all specialized staff divisions</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 text-xs">
          {/* 1. Store Sales */}
          <Link to="/staff/store" className="p-3.5 rounded-xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-1.5 transition block">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#F5F5F5] flex items-center gap-1.5">
                <Store size={14} className="text-[#D4AF37]" />
                <span>Store Sales</span>
              </span>
              <span className="text-[9px] font-black bg-[#242424] text-[#D4AF37] border border-[#C9A227]/30 px-2 py-0.5 rounded-full">
                Active
              </span>
            </div>
            <p className="text-[#888888] text-[11px]">15 tenant stores staffed. Urban Fashion top sales.</p>
          </Link>

          {/* 2. Cashier POS */}
          <Link to="/staff/cashier" className="p-3.5 rounded-xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-1.5 transition block">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#F5F5F5] flex items-center gap-1.5">
                <DollarSign size={14} className="text-emerald-400" />
                <span>Cashier & Tills</span>
              </span>
              <span className="text-[9px] font-black bg-[#242424] text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded-full">
                Reconciled
              </span>
            </div>
            <p className="text-[#888888] text-[11px]">Counter 01 till active. Inflow {formatPrice(todayRevenue)}.</p>
          </Link>

          {/* 3. Parking */}
          <Link to="/staff/parking" className="p-3.5 rounded-xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-1.5 transition block">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#F5F5F5] flex items-center gap-1.5">
                <Car size={14} className="text-[#D4AF37]" />
                <span>Parking & Valet</span>
              </span>
              <span className="text-[9px] font-black bg-[#242424] text-[#D4AF37] border border-[#C9A227]/30 px-2 py-0.5 rounded-full">
                {occupiedBays} Occupied
              </span>
            </div>
            <p className="text-[#888888] text-[11px]">Bays B-01 to B-03 monitored. Ultrasonic sensors online.</p>
          </Link>

          {/* 4. Food Court */}
          <Link to="/staff/foodcourt" className="p-3.5 rounded-xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-1.5 transition block">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#F5F5F5] flex items-center gap-1.5">
                <Utensils size={14} className="text-[#D4AF37]" />
                <span>Food Court</span>
              </span>
              <span className="text-[9px] font-black bg-[#242424] text-[#D4AF37] border border-[#C9A227]/30 px-2 py-0.5 rounded-full">
                {activeFoodOrders} Orders
              </span>
            </div>
            <p className="text-[#888888] text-[11px]">KDS kitchen ticket dispatch active on Level 3.</p>
          </Link>

          {/* 5. Cinema */}
          <Link to="/staff/cinema" className="p-3.5 rounded-xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-1.5 transition block">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#F5F5F5] flex items-center gap-1.5">
                <Film size={14} className="text-[#D4AF37]" />
                <span>Cinema & IMAX</span>
              </span>
              <span className="text-[9px] font-black bg-[#242424] text-[#D4AF37] border border-[#C9A227]/30 px-2 py-0.5 rounded-full">
                {cinemaBookings.length} Shows
              </span>
            </div>
            <p className="text-[#888888] text-[11px]">Auditorium seats reserved. 78% average occupancy.</p>
          </Link>

          {/* 6. Events */}
          <Link to="/staff/event" className="p-3.5 rounded-xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-1.5 transition block">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#F5F5F5] flex items-center gap-1.5">
                <Calendar size={14} className="text-[#D4AF37]" />
                <span>Event Galas</span>
              </span>
              <span className="text-[9px] font-black bg-[#242424] text-[#D4AF37] border border-[#C9A227]/30 px-2 py-0.5 rounded-full">
                Atrium Ready
              </span>
            </div>
            <p className="text-[#888888] text-[11px]">Autumn Runway Gala RSVPs open. VIP passes issuing.</p>
          </Link>

          {/* 7. Inventory */}
          <Link to="/staff/inventory" className="p-3.5 rounded-xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-1.5 transition block">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#F5F5F5] flex items-center gap-1.5">
                <Package size={14} className="text-[#D4AF37]" />
                <span>Warehouse Hub B2</span>
              </span>
              <span className="text-[9px] font-black bg-[#242424] text-[#D4AF37] border border-[#C9A227]/30 px-2 py-0.5 rounded-full">
                {products.length} SKUs
              </span>
            </div>
            <p className="text-[#888888] text-[11px]">Inter-store logistics transfer pipeline active.</p>
          </Link>

          {/* 8. Housekeeping */}
          <Link to="/staff/housekeeping" className="p-3.5 rounded-xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-1.5 transition block">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#F5F5F5] flex items-center gap-1.5">
                <Sparkles size={14} className="text-emerald-400" />
                <span>Housekeeping</span>
              </span>
              <span className="text-[9px] font-black bg-[#242424] text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded-full">
                99% Clean
              </span>
            </div>
            <p className="text-[#888888] text-[11px]">Restroom and atrium hourly sanitization sweeps on time.</p>
          </Link>

          {/* 9. Maintenance */}
          <Link to="/staff/maintenance" className="p-3.5 rounded-xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-1.5 transition block">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#F5F5F5] flex items-center gap-1.5">
                <Wrench size={14} className="text-amber-400" />
                <span>Engineering & MNT</span>
              </span>
              <span className="text-[9px] font-black bg-[#242424] text-amber-400 border border-amber-800/40 px-2 py-0.5 rounded-full">
                {activeRepairs} Repairs
              </span>
            </div>
            <p className="text-[#888888] text-[11px]">Escalators, chillers, and elevators operational.</p>
          </Link>

          {/* 10. Security */}
          <Link to="/staff/security" className="p-3.5 rounded-xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-1.5 transition block">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#F5F5F5] flex items-center gap-1.5">
                <ShieldAlert size={14} className="text-rose-400" />
                <span>Security & CCTV</span>
              </span>
              <span className="text-[9px] font-black bg-[#242424] text-rose-400 border border-rose-800/40 px-2 py-0.5 rounded-full">
                {activeSecurityIncidents} Incidents
              </span>
            </div>
            <p className="text-[#888888] text-[11px]">148 cameras recording. Lost & found vault maintained.</p>
          </Link>

          {/* 11. Support */}
          <Link to="/staff/support" className="p-3.5 rounded-xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-1.5 transition block">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#F5F5F5] flex items-center gap-1.5">
                <HelpCircle size={14} className="text-[#D4AF37]" />
                <span>Customer Care</span>
              </span>
              <span className="text-[9px] font-black bg-[#242424] text-[#D4AF37] border border-[#C9A227]/30 px-2 py-0.5 rounded-full">
                {openSupportTickets} Tickets
              </span>
            </div>
            <p className="text-[#888888] text-[11px]">Information desk concierge active on Ground Floor.</p>
          </Link>
        </div>
      </div>

      {/* REAL-TIME MANAGER OPERATIONAL NOTIFICATION & ESCALATION STREAM */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#333333]">
          <div className="space-y-0.5">
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Bell size={16} className="text-[#D4AF37]" />
              <span>Real-Time Department Activity & Escalation Stream</span>
            </h3>
            <p className="text-[11px] text-[#888888]">
              Automated notifications across customer orders, bookings, cancellations, complaints, and staff actions
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-black bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37] px-2.5 py-1 rounded-full">
              {unreadManagerCount} Unread Alerts
            </span>
            {unreadManagerCount > 0 && (
              <button
                onClick={() => markAllDepartmentNotificationsAsRead('manager')}
                className="text-xs text-[#D4AF37] hover:underline font-bold"
              >
                Mark All Read
              </button>
            )}
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
            {[
              { label: 'All Departments', id: 'all' },
              { label: 'Store Sales', id: 'store' },
              { label: 'Cashier & POS', id: 'cashier' },
              { label: 'Parking', id: 'parking' },
              { label: 'Food Court', id: 'food' },
              { label: 'Cinema', id: 'cinema' },
              { label: 'Events', id: 'event' },
              { label: 'Customer Care', id: 'support' },
              { label: 'Security', id: 'security' },
              { label: 'Engineering', id: 'maintenance' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveDeptFilter(tab.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition ${
                  activeDeptFilter === tab.id
                    ? 'bg-[#C9A227] text-[#121212]'
                    : 'bg-[#1C1C1C] border border-[#333333] text-[#888888] hover:text-[#F5F5F5]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[10px] text-[#666666] uppercase font-bold">Priority:</span>
            {['all', 'urgent', 'medium', 'low'].map(p => (
              <button
                key={p}
                onClick={() => setActivePriorityFilter(p)}
                className={`px-2 py-0.5 rounded text-[10px] uppercase font-black transition ${
                  activePriorityFilter === p
                    ? 'bg-[#D4AF37] text-[#121212]'
                    : 'bg-[#1C1C1C] text-[#888888] border border-[#333333]'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Notification Cards Stream */}
        <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
          {filteredManagerNotifs.length > 0 ? (
            filteredManagerNotifs.map(notif => (
              <div
                key={notif.id}
                onClick={() => handleNotificationClick(notif)}
                className={`p-3.5 rounded-xl border transition cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  notif.isRead
                    ? 'bg-[#1C1C1C] border-[#333333] opacity-80'
                    : 'bg-[#2B2B2B] border-[#C9A227]/40 ring-1 ring-[#C9A227]/20 shadow-md'
                }`}
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    {!notif.isRead && (
                      <span className="w-2 h-2 rounded-full bg-[#D4AF37] shrink-0 animate-pulse"></span>
                    )}
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2 py-0.5 rounded border border-[#C9A227]/30">
                      {notif.module || 'Operations'}
                    </span>
                    <h4 className="font-bold text-xs text-[#F5F5F5]">{notif.title}</h4>
                    <span className={`text-[9px] font-black px-1.5 py-0.2 rounded uppercase ${getPriorityBadgeStyle(notif.priority)}`}>
                      {notif.priority}
                    </span>
                  </div>

                  <p className="text-[11px] text-[#888888] leading-relaxed">
                    {notif.message}
                  </p>

                  <div className="flex items-center gap-3 text-[10px] text-[#666666]">
                    <span>Customer: <b className="text-[#B8B8B8]">{notif.customerName || 'Customer'}</b></span>
                    <span>•</span>
                    <span>Ref: <b className="text-[#B8B8B8]">{notif.referenceId}</b></span>
                  </div>
                </div>

                <div className="flex items-center sm:flex-col items-end justify-between sm:justify-center gap-1.5 shrink-0 text-right">
                  <span className="text-[10px] text-[#777777]">{notif.time}</span>
                  {notif.link && (
                    <span className="text-[11px] text-[#D4AF37] hover:underline font-bold flex items-center gap-1">
                      <span>Inspect</span>
                      <ExternalLink size={11} />
                    </span>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-xs text-[#666666]">
              No notifications matching the selected filters.
            </div>
          )}
        </div>
      </div>

      {/* Financial Analytics & Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-[#242424] border border-[#383838] p-5 rounded-2xl">
          <LineChart
            title="Weekly Mall Gross Revenue Trend ($)"
            data={revenueGrowthData}
            color="#D4AF37"
            height={220}
          />
        </div>

        <div className="lg:col-span-1 bg-[#242424] border border-[#383838] p-5 rounded-2xl">
          <DonutChart
            title="Revenue Contribution by Retail Category"
            data={categoryShare}
            size={170}
          />
        </div>
      </div>
    </div>
  );
}
