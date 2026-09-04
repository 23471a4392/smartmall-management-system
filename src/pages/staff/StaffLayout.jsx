import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Store,
  DollarSign,
  Car,
  Utensils,
  Film,
  Calendar,
  Package,
  Sparkles,
  Wrench,
  ShieldAlert,
  HelpCircle,
  Bell,
  LogOut,
  User,
  CheckCircle2,
  Clock,
  ExternalLink,
  Check,
  X,
  AlertTriangle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import Modal from '../../components/common/Modal';

export default function StaffLayout() {
  const { currentUser, logout, role } = useAuth();
  const {
    departmentNotifications,
    markDepartmentNotificationAsRead,
    markAllDepartmentNotificationsAsRead
  } = useMallOperations();
  const navigate = useNavigate();

  const [showAllNotifsModal, setShowAllNotifsModal] = useState(false);
  const [filterUnreadOnly, setFilterUnreadOnly] = useState(false);

  // Filter department notifications for this staff member's specific role
  const myNotifications = departmentNotifications.filter(
    n => n.targetRole === role || n.targetRole === 'all'
  );
  const unreadCount = myNotifications.filter(n => !n.isRead).length;

  const displayedInModal = filterUnreadOnly
    ? myNotifications.filter(n => !n.isRead)
    : myNotifications;

  const handleNotificationClick = (notif) => {
    markDepartmentNotificationAsRead(notif.id);
    if (notif.link) {
      navigate(notif.link);
      setShowAllNotifsModal(false);
    }
  };

  const getPriorityStyle = (priority) => {
    switch (priority) {
      case 'Urgent':
        return 'bg-rose-950/80 text-rose-400 border border-rose-800/50';
      case 'High':
        return 'bg-amber-950/80 text-amber-400 border border-amber-800/50';
      case 'Medium':
        return 'bg-[#242424] text-[#D4AF37] border border-[#C9A227]/40';
      default:
        return 'bg-[#1C1C1C] text-[#888888] border border-[#333333]';
    }
  };

  // Department metadata mapper with luxury charcoal and gold accents
  const getDeptMeta = () => {
    switch (role) {
      case 'store_sales':
        return {
          title: 'Store Sales Staff',
          badgeColor: 'bg-[#C9A227] text-[#121212]',
          icon: <Store size={18} className="text-[#D4AF37]" />,
          homePath: '/staff/store'
        };
      case 'cashier':
        return {
          title: 'Cashier & Counter Staff',
          badgeColor: 'bg-[#C9A227] text-[#121212]',
          icon: <DollarSign size={18} className="text-emerald-400" />,
          homePath: '/staff/cashier'
        };
      case 'parking_staff':
        return {
          title: 'Parking & Valet Operations',
          badgeColor: 'bg-[#C9A227] text-[#121212]',
          icon: <Car size={18} className="text-[#D4AF37]" />,
          homePath: '/staff/parking'
        };
      case 'foodcourt_staff':
        return {
          title: 'Food Court & Dining Staff',
          badgeColor: 'bg-[#C9A227] text-[#121212]',
          icon: <Utensils size={18} className="text-[#D4AF37]" />,
          homePath: '/staff/foodcourt'
        };
      case 'cinema_staff':
        return {
          title: 'Cinema & Multiplex Staff',
          badgeColor: 'bg-[#C9A227] text-[#121212]',
          icon: <Film size={18} className="text-[#D4AF37]" />,
          homePath: '/staff/cinema'
        };
      case 'event_staff':
        return {
          title: 'Event & Gala Staff',
          badgeColor: 'bg-[#C9A227] text-[#121212]',
          icon: <Calendar size={18} className="text-[#D4AF37]" />,
          homePath: '/staff/event'
        };
      case 'inventory_staff':
        return {
          title: 'Inventory & Warehouse Staff',
          badgeColor: 'bg-[#C9A227] text-[#121212]',
          icon: <Package size={18} className="text-[#D4AF37]" />,
          homePath: '/staff/inventory'
        };
      case 'housekeeping_staff':
        return {
          title: 'Housekeeping & Sanitation',
          badgeColor: 'bg-[#C9A227] text-[#121212]',
          icon: <Sparkles size={18} className="text-emerald-400" />,
          homePath: '/staff/housekeeping'
        };
      case 'maintenance_staff':
        return {
          title: 'Maintenance & Facility Engineering',
          badgeColor: 'bg-[#C9A227] text-[#121212]',
          icon: <Wrench size={18} className="text-amber-400" />,
          homePath: '/staff/maintenance'
        };
      case 'security_staff':
        return {
          title: 'Security & CCTV Surveillance',
          badgeColor: 'bg-[#C9A227] text-[#121212]',
          icon: <ShieldAlert size={18} className="text-rose-400" />,
          homePath: '/staff/security'
        };
      case 'support_staff':
        return {
          title: 'Customer Support & Concierge',
          badgeColor: 'bg-[#C9A227] text-[#121212]',
          icon: <HelpCircle size={18} className="text-[#D4AF37]" />,
          homePath: '/staff/support'
        };
      default:
        return {
          title: 'Mall Department Staff',
          badgeColor: 'bg-[#C9A227] text-[#121212]',
          icon: <Store size={18} className="text-[#D4AF37]" />,
          homePath: '/staff/store'
        };
    }
  };

  const meta = getDeptMeta();

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-5 bg-[#171717] text-[#F5F5F5]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar (3 Cols) */}
        <aside className="lg:col-span-3 space-y-4 sticky top-20">
          {/* Department Identity Card */}
          <div className="bg-[#242424] text-[#F5F5F5] rounded-2xl border border-[#383838] p-4 shadow-xl space-y-2.5">
            <div className="flex items-center gap-3">
              <img
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'}
                alt={currentUser?.name || 'Staff Member'}
                className="w-11 h-11 rounded-xl object-cover ring-1 ring-[#C9A227]/40 shrink-0"
              />
              <div className="min-w-0">
                <h3 className="font-extrabold text-xs text-[#F5F5F5] truncate">
                  {currentUser?.name || 'Staff Member'}
                </h3>
                <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${meta.badgeColor} inline-block truncate mt-0.5`}>
                  {currentUser?.employeeId || 'STAFF-OFFICIAL'}
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-[#333333] flex items-center justify-between text-[11px] text-[#B8B8B8]">
              <div className="flex items-center gap-1.5">
                {meta.icon}
                <span className="font-bold truncate">{currentUser?.department || meta.title}</span>
              </div>
            </div>
          </div>

          {/* Department Quick Navigation */}
          <div className="bg-[#242424] rounded-2xl border border-[#383838] p-2.5 shadow-sm space-y-1">
            <NavLink
              to={meta.homePath}
              className={({ isActive }) =>
                `flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition ${
                  isActive
                    ? 'bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] shadow-gold'
                    : 'text-[#B8B8B8] hover:text-[#F5F5F5] hover:bg-[#2B2B2B]'
                }`
              }
            >
              <div className="flex items-center gap-2.5">
                {meta.icon}
                <span>Department Terminal</span>
              </div>
            </NavLink>

            {/* Department Real-Time Notifications Center */}
            <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#333333] space-y-2 mt-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#888888] flex items-center gap-1">
                  <Bell size={12} className="text-[#D4AF37]" />
                  <span>Dept Notifications</span>
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] font-black bg-[#C9A227] text-[#121212] px-1.5 py-0.2 rounded-full">
                    {unreadCount} New
                  </span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={() => markAllDepartmentNotificationsAsRead(role)}
                      className="text-[9px] text-[#D4AF37] hover:underline"
                      title="Mark all as read"
                    >
                      Read All
                    </button>
                  )}
                </div>
              </div>

              {/* Notification Quick List */}
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-0.5">
                {myNotifications.length > 0 ? (
                  myNotifications.slice(0, 4).map((n) => (
                    <div
                      key={n.id}
                      onClick={() => handleNotificationClick(n)}
                      className={`text-[11px] p-2 rounded-xl border transition cursor-pointer flex flex-col gap-1 ${
                        n.isRead
                          ? 'bg-[#242424] border-[#333333] opacity-80'
                          : 'bg-[#2B2B2B] border-[#C9A227]/40 ring-1 ring-[#C9A227]/20 shadow-sm'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-bold text-[#F5F5F5] leading-tight truncate flex items-center gap-1">
                          {!n.isRead && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] shrink-0 animate-pulse"></span>
                          )}
                          <span className="truncate">{n.title}</span>
                        </span>
                        <span className={`text-[8px] font-black px-1.5 py-0.2 rounded uppercase shrink-0 ${getPriorityStyle(n.priority)}`}>
                          {n.priority}
                        </span>
                      </div>

                      <p className="text-[#888888] text-[10px] line-clamp-2 leading-relaxed">
                        {n.message}
                      </p>

                      <div className="flex items-center justify-between text-[9px] text-[#777777] pt-1 border-t border-[#333333]">
                        <span className="truncate">{n.customerName || 'Customer'} • {n.referenceId}</span>
                        <span className="shrink-0">{n.time}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-[10px] text-[#666666] py-2 text-center">No notifications yet</p>
                )}
              </div>

              {myNotifications.length > 4 && (
                <button
                  type="button"
                  onClick={() => setShowAllNotifsModal(true)}
                  className="w-full text-center text-[10px] font-bold text-[#D4AF37] hover:underline pt-1 block"
                >
                  View All ({myNotifications.length}) →
                </button>
              )}
            </div>

            <div className="pt-2 border-t border-[#333333]">
              <button
                type="button"
                onClick={() => {
                  logout();
                  navigate('/login');
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-rose-400 hover:bg-rose-950/20 transition"
              >
                <LogOut size={15} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Right Main Content (9 Cols) */}
        <main className="lg:col-span-9 min-w-0">
          <Outlet />
        </main>
      </div>

      {/* Full Department Notifications Modal */}
      {showAllNotifsModal && (
        <Modal
          isOpen={showAllNotifsModal}
          onClose={() => setShowAllNotifsModal(false)}
          title={`${meta.title} — Notification Center (${myNotifications.length})`}
          size="lg"
        >
          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFilterUnreadOnly(false)}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs transition ${
                    !filterUnreadOnly
                      ? 'bg-[#C9A227] text-[#121212]'
                      : 'bg-[#1C1C1C] text-[#888888] hover:text-white'
                  }`}
                >
                  All ({myNotifications.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterUnreadOnly(true)}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs transition ${
                    filterUnreadOnly
                      ? 'bg-[#C9A227] text-[#121212]'
                      : 'bg-[#1C1C1C] text-[#888888] hover:text-white'
                  }`}
                >
                  Unread ({unreadCount})
                </button>
              </div>

              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={() => markAllDepartmentNotificationsAsRead(role)}
                  className="text-xs font-bold text-[#D4AF37] hover:underline"
                >
                  Mark All as Read
                </button>
              )}
            </div>

            <div className="space-y-2.5 max-h-[60vh] overflow-y-auto pr-1">
              {displayedInModal.length > 0 ? (
                displayedInModal.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => handleNotificationClick(n)}
                    className={`p-3.5 rounded-2xl border transition cursor-pointer flex flex-col gap-1.5 ${
                      n.isRead
                        ? 'bg-[#242424] border-[#333333]'
                        : 'bg-[#2B2B2B] border-[#C9A227]/40 ring-1 ring-[#C9A227]/20 shadow-md'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {!n.isRead && (
                          <span className="w-2 h-2 rounded-full bg-[#D4AF37] shrink-0"></span>
                        )}
                        <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2 py-0.5 rounded-full border border-[#C9A227]/20">
                          {n.module || 'Department'}
                        </span>
                        <h4 className="font-bold text-[#F5F5F5]">{n.title}</h4>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`text-[9px] font-black px-2 py-0.5 rounded uppercase ${getPriorityStyle(n.priority)}`}>
                          {n.priority}
                        </span>
                        {n.link && (
                          <span className="text-[10px] text-[#D4AF37] font-semibold flex items-center gap-1">
                            <span>Open</span>
                            <ExternalLink size={11} />
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-[#888888] leading-relaxed">
                      {n.message}
                    </p>

                    <div className="flex items-center justify-between text-[11px] text-[#666666] pt-2 border-t border-[#333333]">
                      <span>Customer: <b className="text-[#B8B8B8]">{n.customerName || 'Customer'}</b> • Ref: <b className="text-[#B8B8B8]">{n.referenceId}</b></span>
                      <span>{n.time} ({n.date})</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 text-[#666666]">
                  No notifications match this filter.
                </div>
              )}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
