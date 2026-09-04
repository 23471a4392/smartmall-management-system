import React, { useState } from 'react';
import { Film, Ticket, CheckCircle2, Clock, MapPin, Trash2, Calendar, Star } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useNotification } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import Modal from '../../components/common/Modal';

export default function CustomerEntertainment() {
  const { movies } = useStoreData();
  const { cinemaBookings, bookMovieTicket, cancelMovieTicket } = useMallOperations();
  const { showToast } = useNotification();
  const { formatPrice } = useTheme();

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedTime, setSelectedTime] = useState('07:30 PM');
  const [selectedSeats, setSelectedSeats] = useState(['F12', 'F13']);
  const [showBookingModal, setShowBookingModal] = useState(false);

  const availableSeatsGrid = [
    ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8'],
    ['B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8'],
    ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8'],
    ['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8'],
    ['E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', 'E8'],
    ['F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8']
  ];

  const toggleSeat = (seat) => {
    setSelectedSeats(prev =>
      prev.includes(seat) ? prev.filter(s => s !== seat) : [...prev, seat]
    );
  };

  const handleOpenBooking = (movie) => {
    setSelectedMovie(movie);
    setSelectedTime(movie.showtimes?.[0] || '07:30 PM');
    setSelectedSeats(['E12', 'E13']);
    setShowBookingModal(true);
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (selectedSeats.length === 0) {
      showToast('Please select at least 1 cinema seat!', 'error');
      return;
    }

    const pricePerSeat = 22;
    const totalAmount = selectedSeats.length * pricePerSeat;

    bookMovieTicket({
      movieTitle: selectedMovie.title,
      screen: 'IMAX Laser 4K Hall',
      date: 'Today',
      time: selectedTime,
      seats: selectedSeats,
      amount: totalAmount
    });

    showToast(`Booked ${selectedSeats.length} ticket(s) for ${selectedMovie.title}!`, 'success', 'Cinema Tickets Confirmed');
    setShowBookingModal(false);
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Film size={22} className="text-primary-600" />
            <span>CineMax IMAX Cinema & Entertainment Hub</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Book showtimes, select theater seats, and reserve VR arena gaming passes.
          </p>
        </div>

        <span className="bg-primary-50 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300 font-bold text-xs px-3.5 py-1.5 rounded-full border border-primary-200 dark:border-primary-800 self-start sm:self-center">
          {movies.length} Movies Screening
        </span>
      </div>

      {/* Movies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col justify-between shadow-xs"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
              <img src={movie.image} alt={movie.title} className="w-full h-full object-cover" />
              <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[10px] font-bold text-amber-400">
                ★ {movie.rating || '4.9'}
              </div>
            </div>

            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-1.5">
                <span className="text-[10px] font-extrabold uppercase text-primary-600 dark:text-primary-400 tracking-wider">
                  {movie.genre} • {movie.duration}
                </span>
                <h4 className="font-bold text-base text-slate-900 dark:text-white">{movie.title}</h4>
                <p className="text-xs text-slate-500 line-clamp-2">{movie.synopsis}</p>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-200/60 dark:border-slate-800">
                <div className="flex flex-wrap gap-1.5">
                  {(movie.showtimes || ['01:30 PM', '04:45 PM', '07:30 PM', '10:15 PM']).map((st) => (
                    <span key={st} className="text-[10px] bg-white dark:bg-slate-800 px-2 py-0.5 rounded-lg border border-slate-200 dark:border-slate-700 font-semibold text-slate-600 dark:text-slate-300">
                      {st}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => handleOpenBooking(movie)}
                  className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-2.5 rounded-xl transition shadow-md flex items-center justify-center gap-2 text-xs"
                >
                  <Ticket size={14} />
                  <span>Select Seats & Book</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Active Cinema Bookings */}
      <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-700">
        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
          <Ticket size={16} className="text-primary-600" />
          <span>My Cinema Tickets & Passes ({cinemaBookings.length})</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cinemaBookings.map((b) => (
            <div
              key={b.id}
              className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-slate-900 dark:text-white">{b.movieTitle}</span>
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    {b.status}
                  </span>
                </div>
                <p className="text-xs text-slate-400">{b.screen} • {b.date} at {b.time}</p>
                <div className="text-xs font-mono font-bold text-primary-600 dark:text-primary-400 pt-1">
                  Seats: {b.seats.join(', ')} ({b.totalSeats} Tickets)
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="font-black text-slate-900 dark:text-white">{formatPrice(b.amount)}</span>
                <button
                  onClick={() => {
                    cancelMovieTicket(b.id);
                    showToast('Movie booking cancelled.', 'info');
                  }}
                  className="text-rose-600 hover:underline flex items-center gap-1 font-semibold"
                >
                  <Trash2 size={13} />
                  <span>Cancel Booking</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Seat Picker Modal */}
      {showBookingModal && selectedMovie && (
        <Modal
          isOpen={showBookingModal}
          onClose={() => setShowBookingModal(false)}
          title={`Book Tickets: ${selectedMovie.title}`}
          maxWidth="max-w-lg"
        >
          <form onSubmit={handleConfirmBooking} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Select Showtime
              </label>
              <div className="grid grid-cols-4 gap-2">
                {(selectedMovie.showtimes || ['01:30 PM', '04:45 PM', '07:30 PM', '10:15 PM']).map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setSelectedTime(time)}
                    className={`py-2 rounded-xl text-xs font-bold border transition ${
                      selectedTime === time
                        ? 'bg-primary-600 text-white border-primary-600'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Screen representation */}
            <div className="space-y-2 text-center pt-2">
              <div className="w-full h-1.5 bg-primary-500 rounded-full shadow-md shadow-primary-500/50"></div>
              <span className="text-[10px] uppercase font-black tracking-widest text-slate-400">IMAX 4K Laser Curved Screen</span>
            </div>

            {/* Seats Grid */}
            <div className="space-y-1.5 pt-2">
              {availableSeatsGrid.map((row, rIdx) => (
                <div key={rIdx} className="flex justify-center gap-1.5">
                  {row.map((seat) => {
                    const isSelected = selectedSeats.includes(seat);
                    return (
                      <button
                        key={seat}
                        type="button"
                        onClick={() => toggleSeat(seat)}
                        className={`w-8 h-7 rounded-lg text-[10px] font-bold transition flex items-center justify-center ${
                          isSelected
                            ? 'bg-primary-600 text-white shadow-sm ring-2 ring-primary-400'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                        }`}
                      >
                        {seat}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
              <div>
                <span className="text-slate-400 block text-[10px]">Selected Seats:</span>
                <span className="font-mono font-bold text-primary-600 dark:text-primary-400">
                  {selectedSeats.join(', ') || 'None'} ({selectedSeats.length} tickets)
                </span>
              </div>
              <div className="text-right">
                <span className="text-slate-400 block text-[10px]">Total Price:</span>
                <span className="font-black text-base text-slate-900 dark:text-white">
                  {formatPrice(selectedSeats.length * 22)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 text-xs"
            >
              <CheckCircle2 size={16} />
              <span>Confirm Reservation & Generate Pass</span>
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
