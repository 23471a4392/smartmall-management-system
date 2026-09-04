import React, { useState } from 'react';
import { Film, Ticket, CheckCircle2, Clock, Trash2, Plus, Users, Search } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useStoreData } from '../../context/StoreDataContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import MetricCard from '../../components/charts/MetricCard';

export default function CinemaStaffDashboard() {
  const { currentUser } = useAuth();
  const { cinemaBookings, cancelMovieTicket } = useMallOperations();
  const { movies } = useStoreData();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();

  const [searchQuery, setSearchQuery] = useState('');

  const totalTicketsSold = cinemaBookings.filter(b => b.status === 'Confirmed').reduce((sum, b) => sum + (b.seats?.length || 1), 0);
  const totalBoxOffice = cinemaBookings.filter(b => b.status === 'Confirmed').reduce((sum, b) => sum + (b.amount || 0), 0);

  const filteredBookings = cinemaBookings.filter(b =>
    b.movieTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (b.customer || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCancelBooking = (bookingId) => {
    cancelMovieTicket(bookingId);
    showToast(`Booking #${bookingId} cancelled and seats released.`, 'info');
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-rose-950 via-slate-900 to-purple-950 text-white p-6 sm:p-8 border border-rose-800/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="bg-rose-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Cinema Box Office & Hall Command
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            CineMax Multiplex Operations
          </h1>
          <p className="text-xs text-slate-300">
            Station: <b>Level 3 IMAX Concourse Desk</b> • Supervisor: <b>{currentUser?.name || "Liam O'Connor"}</b>
          </p>
        </div>

        <div className="bg-rose-600/30 border border-rose-500/40 px-4 py-2 rounded-2xl text-right">
          <span className="text-[10px] uppercase text-rose-200 font-bold block">Today's Box Office</span>
          <span className="text-sm font-black text-white">{formatPrice(totalBoxOffice)}</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Screening Movies"
          value={`${movies.length} Titles`}
          change="IMAX 4K & Dolby 3D"
          icon={<Film size={20} />}
          color="primary"
        />
        <MetricCard
          title="Tickets Confirmed"
          value={`${totalTicketsSold} Tickets`}
          change="Across All Auditoriums"
          icon={<Ticket size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Box Office Collections"
          value={formatPrice(totalBoxOffice)}
          change="Real-time Merchant Settlement"
          icon={<Ticket size={20} />}
          color="purple"
        />
        <MetricCard
          title="Auditorium Occupancy"
          value="78.4%"
          change="Evening Shows Near Sold Out"
          icon={<Users size={20} />}
          color="amber"
        />
      </div>

      {/* Active Cinema Bookings Table */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-700">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Ticket size={18} className="text-rose-600" />
              <span>Auditorium Reservations & Ticket Passes ({cinemaBookings.length})</span>
            </h3>
            <p className="text-xs text-slate-500">Inspect seat allocations, customer pass codes, and manage bookings</p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search movie, customer, booking ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-1.5 text-xs text-slate-900 dark:text-white outline-none focus:border-rose-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 font-bold">Booking ID</th>
                <th className="py-3 font-bold">Movie Title</th>
                <th className="py-3 font-bold">Screen</th>
                <th className="py-3 font-bold">Showtime</th>
                <th className="py-3 font-bold">Seats</th>
                <th className="py-3 font-bold">Customer</th>
                <th className="py-3 font-bold">Amount</th>
                <th className="py-3 font-bold">Status</th>
                <th className="py-3 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {filteredBookings.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                  <td className="py-4 font-mono font-bold text-rose-600 dark:text-rose-400">{b.id}</td>
                  <td className="py-4 font-bold text-slate-900 dark:text-white">{b.movieTitle}</td>
                  <td className="py-4 text-slate-600 dark:text-slate-300 font-medium">{b.screen}</td>
                  <td className="py-4 text-slate-500">{b.showTime}</td>
                  <td className="py-4 font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    {b.seats ? b.seats.join(', ') : 'Assigned'}
                  </td>
                  <td className="py-4 text-slate-700 dark:text-slate-300">{b.customer || 'Alice Jenkins'}</td>
                  <td className="py-4 font-black text-slate-900 dark:text-white">{formatPrice(b.amount)}</td>
                  <td className="py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        b.status === 'Confirmed'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    {b.status === 'Confirmed' && (
                      <button
                        onClick={() => handleCancelBooking(b.id)}
                        className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1 ml-auto"
                      >
                        <Trash2 size={13} />
                        <span>Cancel Booking</span>
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
