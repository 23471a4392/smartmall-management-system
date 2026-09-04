import React, { useState } from 'react';
import { Film, Clock, Star, Ticket, CheckCircle2, QrCode, Play } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import Modal from '../common/Modal';

export default function CinemaShowtimes() {
  const { movies } = useStoreData();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();
  const { bookMovieTicket, cancelMovieTicket } = useMallOperations();

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedShowtime, setSelectedShowtime] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [showSeatModal, setShowSeatModal] = useState(false);
  const [bookingConfirmedTicket, setBookingConfirmedTicket] = useState(null);

  // Generate a mock 5-row seat matrix
  const seatRows = ['A', 'B', 'C', 'D', 'E'];
  const seatsPerRow = 10;

  const handleShowtimeClick = (movie, showtime) => {
    setSelectedMovie(movie);
    setSelectedShowtime(showtime);
    setSelectedSeats([]);
    setShowSeatModal(true);
  };

  const toggleSeatSelection = (seatId) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(prev => prev.filter(s => s !== seatId));
    } else {
      if (selectedSeats.length >= 6) {
        showToast('Maximum 6 seats per booking.', 'warning');
        return;
      }
      setSelectedSeats(prev => [...prev, seatId]);
    }
  };

  const handleConfirmTickets = (e) => {
    e.preventDefault();
    if (selectedSeats.length === 0) {
      showToast('Please select at least 1 seat on the matrix.', 'error');
      return;
    }

    const ticket = {
      ticketId: `IMAX-${Math.floor(100000 + Math.random() * 900000)}`,
      movieTitle: selectedMovie.title,
      screen: selectedShowtime.screen,
      showtime: selectedShowtime.time,
      seats: selectedSeats,
      totalAmount: selectedShowtime.price * selectedSeats.length,
      bookedAt: new Date().toLocaleDateString()
    };

    setBookingConfirmedTicket(ticket);
    setShowSeatModal(false);

    // Trigger central real-time notification to cinema_staff
    bookMovieTicket({
      movieTitle: selectedMovie.title,
      screen: selectedShowtime.screen,
      time: selectedShowtime.time,
      seats: selectedSeats,
      customer: 'Alice Jenkins'
    });

    showToast(`Booked ${selectedSeats.length} seats for ${selectedMovie.title}! Cinema staff alerted.`, 'success', 'Cinema Tickets Confirmed');
  };

  const handleCancelMovie = () => {
    if (bookingConfirmedTicket) {
      cancelMovieTicket(bookingConfirmedTicket.ticketId);
      setBookingConfirmedTicket(null);
      showToast('Cinema tickets cancelled. Box office staff and cashier alerted for refund.', 'info', 'Tickets Cancelled');
    }
  };

  return (
    <div className="space-y-6">
      {/* Movie Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="group bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
          >
            {/* Movie Poster */}
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

              <div className="absolute top-3 left-3 flex items-center gap-1.5">
                <span className="bg-slate-900/80 backdrop-blur-md text-amber-400 font-bold px-2 py-0.5 rounded-lg text-xs flex items-center gap-1">
                  <Star size={12} className="fill-amber-400" />
                  <span>{movie.rating}</span>
                </span>
                <span className="bg-slate-900/80 backdrop-blur-md text-slate-300 font-bold px-2 py-0.5 rounded-lg text-xs">
                  {movie.ageRating}
                </span>
              </div>

              <div className="absolute bottom-3 left-3 right-3">
                <div className="flex items-center gap-1.5 mb-1 overflow-x-auto">
                  {movie.formats.map((fmt, i) => (
                    <span
                      key={i}
                      className="bg-purple-600/90 text-white text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-wider shadow shrink-0"
                    >
                      {fmt}
                    </span>
                  ))}
                </div>
                <h3 className="font-extrabold text-base text-white leading-snug line-clamp-1">
                  {movie.title}
                </h3>
              </div>
            </div>

            {/* Content & Showtimes */}
            <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-medium text-slate-700 dark:text-slate-300">{movie.genre}</span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    <span>{movie.duration}</span>
                  </span>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {movie.description}
                </p>
              </div>

              {/* Showtimes Buttons */}
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-700/60">
                <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                  Select Showtime & Screen:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {movie.showtimes.map((st, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleShowtimeClick(movie, st)}
                      className="p-2 rounded-xl bg-slate-50 dark:bg-slate-700/50 hover:bg-primary-50 dark:hover:bg-primary-950/60 hover:border-primary-500 border border-slate-200 dark:border-slate-700 text-left transition text-xs group/btn"
                    >
                      <div className="font-bold text-slate-900 dark:text-white group-hover/btn:text-primary-600 dark:group-hover/btn:text-primary-400">
                        {st.time}
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
                        <span className="truncate max-w-[70px]">{st.screen.split(' ')[0]}</span>
                        <span className="font-bold text-emerald-600 dark:text-emerald-400">
                          {formatPrice(st.price)}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Confirmed Ticket Banner (if booked) */}
      {bookingConfirmedTicket && (
        <div className="bg-gradient-to-r from-purple-950/90 via-slate-900 to-purple-950/90 border border-purple-700/60 rounded-3xl p-6 text-white shadow-2xl animate-slide-up flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-left">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={20} className="text-purple-400" />
              <h3 className="font-extrabold text-base">CineMax IMAX Cinema Pass Confirmed</h3>
            </div>
            <p className="text-xs text-slate-300">
              Movie: <b>{bookingConfirmedTicket.movieTitle}</b> • {bookingConfirmedTicket.screen} at <b>{bookingConfirmedTicket.showtime}</b>.
            </p>
            <p className="text-xs text-purple-300">
              Allocated Seats: <b>{bookingConfirmedTicket.seats.join(', ')}</b>
            </p>
            <button
              type="button"
              onClick={handleCancelMovie}
              className="text-xs font-bold text-rose-300 hover:text-white underline pt-1 block"
            >
              Cancel Movie Booking & Refund
            </button>
          </div>

          <div className="flex items-center gap-4 bg-slate-950/80 border border-slate-800 p-3 rounded-2xl shrink-0">
            <QrCode size={48} className="text-purple-400" />
            <div className="text-xs space-y-0.5">
              <p className="text-slate-400 text-[10px] uppercase font-bold">Ticket Entry Code</p>
              <p className="font-black text-sm tracking-wider text-purple-300">{bookingConfirmedTicket.ticketId}</p>
              <p className="text-[10px] text-slate-400">Total: {formatPrice(bookingConfirmedTicket.totalAmount)} (Paid)</p>
            </div>
          </div>
        </div>
      )}

      {/* Seat Picker Matrix Modal */}
      {showSeatModal && selectedMovie && selectedShowtime && (
        <Modal
          isOpen={showSeatModal}
          onClose={() => setShowSeatModal(false)}
          title={`Select Seats: ${selectedMovie.title}`}
          subtitle={`${selectedShowtime.screen} • ${selectedShowtime.time} • ${formatPrice(selectedShowtime.price)} per seat`}
          maxWidth="max-w-2xl"
        >
          <div className="space-y-6">
            {/* Cinema Screen Curve Graphic */}
            <div className="text-center space-y-1">
              <div className="w-3/4 mx-auto h-2 bg-gradient-to-r from-transparent via-primary-500 to-transparent rounded-full shadow-[0_0_15px_rgba(12,143,233,0.5)]" />
              <p className="text-[10px] uppercase font-extrabold tracking-widest text-slate-400">
                IMAX DUAL LASER CURVED SCREEN (ALL EYES THIS WAY)
              </p>
            </div>

            {/* Seat Grid */}
            <div className="bg-slate-950 rounded-3xl p-6 border border-slate-800 space-y-2.5">
              {seatRows.map((row) => (
                <div key={row} className="flex items-center justify-center gap-1.5 sm:gap-2">
                  <span className="w-5 text-center font-bold text-xs text-slate-500">{row}</span>
                  {Array.from({ length: seatsPerRow }, (_, i) => {
                    const seatId = `${row}${i + 1}`;
                    const isSelected = selectedSeats.includes(seatId);
                    const isOccupied = (row === 'C' && (i === 3 || i === 4)) || (row === 'B' && i === 7);

                    return (
                      <button
                        key={seatId}
                        type="button"
                        disabled={isOccupied}
                        onClick={() => !isOccupied && toggleSeatSelection(seatId)}
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg text-[10px] font-bold flex items-center justify-center transition transform ${
                          isOccupied
                            ? 'bg-slate-800 text-slate-600 cursor-not-allowed'
                            : isSelected
                            ? 'bg-primary-600 text-white shadow-md shadow-primary-500/40 scale-110'
                            : 'bg-slate-900 border border-slate-700 text-slate-300 hover:border-primary-500 hover:bg-slate-800'
                        }`}
                        title={isOccupied ? `Seat ${seatId} (Occupied)` : `Seat ${seatId}`}
                      >
                        {seatId}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Legend & Price Calculation */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-slate-900 border border-slate-700"></span>
                  <span className="text-slate-500">Available</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-primary-600"></span>
                  <span className="text-slate-500">Selected ({selectedSeats.length})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-slate-800"></span>
                  <span className="text-slate-500">Occupied</span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-slate-500">Total: </span>
                <span className="text-base font-black text-slate-900 dark:text-white">
                  {formatPrice(selectedShowtime.price * selectedSeats.length)}
                </span>
              </div>
            </div>

            <button
              onClick={handleConfirmTickets}
              disabled={selectedSeats.length === 0}
              className="w-full bg-primary-600 hover:bg-primary-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl transition shadow-lg shadow-primary-600/20 flex items-center justify-center gap-2"
            >
              <Ticket size={18} />
              <span>Confirm & Book ({selectedSeats.length} Seats)</span>
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
