import React, { useState } from 'react';
import {
  Film,
  Ticket,
  Clock,
  Sparkles,
  CheckCircle2,
  Download,
  Calendar,
  Plus,
  ArrowRight,
  Tv,
  QrCode,
  DollarSign,
  Coffee,
  RotateCcw
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import mallCinemaBoxOfficeService, {
  CINEMA_SHOWTIMES,
  CONCESSION_ITEMS,
  INITIAL_AUDITORIUM_SEATS
} from '../../services/mallCinemaBoxOfficeService';

export default function CinemaBoxOfficeMultiplex() {
  const { showToast } = useNotification();
  const { formatPrice } = useTheme();
  const { currentUser } = useAuth();

  const [movies] = useState(CINEMA_SHOWTIMES);
  const [selectedMovie, setSelectedMovie] = useState(CINEMA_SHOWTIMES[0]);
  const [selectedTime, setSelectedTime] = useState(CINEMA_SHOWTIMES[0].times[0]);
  const [seats, setSeats] = useState(INITIAL_AUDITORIUM_SEATS);
  const [selectedSeatIds, setSelectedSeatIds] = useState(['A3', 'A4']);
  const [concessions, setConcessions] = useState([]);
  const [issuedTicket, setIssuedTicket] = useState(null);

  const toggleSeatSelection = (seat) => {
    if (seat.occupied) return;

    if (selectedSeatIds.includes(seat.seatId)) {
      setSelectedSeatIds(selectedSeatIds.filter((id) => id !== seat.seatId));
    } else {
      setSelectedSeatIds([...selectedSeatIds, seat.seatId]);
    }
  };

  const handleBookTicketsSubmit = (e) => {
    e.preventDefault();
    if (selectedSeatIds.length === 0) {
      showToast('Please select at least one available cinema seat.', 'error', 'No Seats Selected');
      return;
    }

    const ticketPrice = selectedMovie.ticketPriceVIP;
    const totalAmount = selectedSeatIds.length * ticketPrice;

    const booking = mallCinemaBoxOfficeService.bookTickets({
      movieTitle: selectedMovie.title,
      showtime: selectedTime,
      auditorium: selectedMovie.auditorium,
      selectedSeats: selectedSeatIds,
      customerName: currentUser?.name || 'Valued Cinema Patron',
      totalAmount
    });

    setIssuedTicket(booking);
    showToast(
      `Tickets booked for ${selectedMovie.title} (${selectedTime})! Seats: ${selectedSeatIds.join(', ')}.`,
      'success',
      'Tickets Confirmed'
    );
  };

  const handleDownloadPass = () => {
    if (!issuedTicket) return;
    const ticketText = `SMARTMALL CINEMAX IMAX BOARDING PASS\nBooking Ref: ${issuedTicket.bookingRef}\nMovie: ${issuedTicket.movieTitle}\nAuditorium: ${issuedTicket.auditorium}\nShowtime: ${issuedTicket.showtime}\nSeats: ${issuedTicket.seats.join(', ')}\nTotal: $${issuedTicket.totalAmount.toFixed(2)}`;

    const blob = new Blob([ticketText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_ticket_${issuedTicket.bookingRef}.txt`;
    a.click();
    showToast('Downloaded mobile cinema boarding pass!', 'success', 'Pass Downloaded');
  };

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Film size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              CineMax Multiplex & IMAX Laser
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            IMAX Laser Box Office & Interactive Seat Booking
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            12 luxury auditoriums with 4K laser projection, Dolby Atmos immersive sound, heated VIP motorized recliners, and gourmet truffle concessions.
          </p>
        </div>
      </div>

      {/* Newly Issued Ticket Banner */}
      {issuedTicket && (
        <div className="bg-gradient-to-r from-emerald-950/80 via-[#242424] to-emerald-950/80 border border-emerald-700/60 rounded-2xl p-5 text-[#F5F5F5] shadow-xl flex flex-col sm:flex-row items-center justify-between gap-5 animate-slide-up">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-400" />
              <h3 className="font-extrabold text-sm">Tickets Confirmed & Staged in Your Digital Wallet</h3>
            </div>
            <p className="text-xs text-[#B8B8B8]">
              Ref: <b className="text-emerald-300 font-mono">{issuedTicket.bookingRef}</b> • Movie: <b className="text-[#F5F5F5]">{issuedTicket.movieTitle}</b>
            </p>
            <p className="text-[11px] text-emerald-300">
              {issuedTicket.auditorium} • Showtime: <b>{issuedTicket.showtime}</b> • Seats: <b>{issuedTicket.seats.join(', ')}</b>
            </p>
          </div>

          <button
            onClick={handleDownloadPass}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition flex items-center gap-1.5 shrink-0"
          >
            <Download size={14} />
            <span>Download Digital Pass</span>
          </button>
        </div>
      )}

      {/* Movie Selection & Seat Picker */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Movie Info & Showtime Selector */}
        <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 space-y-4 shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Film size={16} className="text-[#D4AF37]" />
              <span>Select Movie & Showtime</span>
            </h3>

            <div className="space-y-2">
              {movies.map((m) => (
                <div
                  key={m.movieId}
                  onClick={() => {
                    setSelectedMovie(m);
                    setSelectedTime(m.times[0]);
                  }}
                  className={`p-3 rounded-xl border cursor-pointer transition flex items-start gap-3 ${
                    selectedMovie.movieId === m.movieId
                      ? 'bg-[#1C1C1C] border-[#C9A227] text-[#D4AF37]'
                      : 'bg-[#1C1C1C] border-[#333333] text-[#888888]'
                  }`}
                >
                  <img src={m.posterUrl} alt={m.title} className="w-12 h-16 object-cover rounded-lg shrink-0" />
                  <div className="space-y-0.5">
                    <h4 className="font-bold text-xs text-[#F5F5F5] leading-tight">{m.title}</h4>
                    <p className="text-[10px] text-[#888888]">{m.rating} • {m.durationMins}m • {m.genre}</p>
                    <p className="text-[10px] text-[#D4AF37] font-semibold">{m.auditorium}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Showtime Pills */}
            <div className="space-y-1.5 pt-2 border-t border-[#333333]">
              <span className="text-[10px] font-bold text-[#888888] uppercase tracking-wider block">Available Showtimes Today</span>
              <div className="flex gap-2 flex-wrap">
                {selectedMovie.times.map((t) => (
                  <button
                    key={t}
                    onClick={() => setSelectedTime(t)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                      selectedTime === t
                        ? 'bg-[#D4AF37] text-[#121212] font-black'
                        : 'bg-[#1C1C1C] text-[#888888] border border-[#333333]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838] flex items-center justify-between text-xs">
            <span className="text-[#888888]">VIP Recliner Price:</span>
            <span className="font-black text-[#D4AF37] text-sm">{formatPrice(selectedMovie.ticketPriceVIP)}</span>
          </div>
        </div>

        {/* Interactive Auditorium Seat Map */}
        <div className="lg:col-span-2 bg-[#242424] rounded-2xl border border-[#383838] p-5 space-y-4 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
              <div>
                <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
                  <Tv size={16} className="text-[#D4AF37]" />
                  <span>Interactive Auditorium Seat Selector</span>
                </h3>
                <p className="text-[11px] text-[#888888]">{selectedMovie.auditorium} • Sound: {selectedMovie.soundSystem}</p>
              </div>

              <div className="flex items-center gap-3 text-[10px]">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded bg-[#1C1C1C] border border-[#383838]" />
                  <span className="text-[#888888]">Available</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded bg-[#D4AF37]" />
                  <span className="text-[#F5F5F5] font-bold">Selected</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded bg-[#333333]" />
                  <span className="text-[#666666]">Occupied</span>
                </div>
              </div>
            </div>

            {/* Giant Curved Screen Graphic */}
            <div className="w-full text-center space-y-1">
              <div className="w-3/4 mx-auto h-2 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent rounded-full shadow-[0_0_15px_rgba(212,175,55,0.6)]" />
              <span className="text-[9px] font-black uppercase tracking-widest text-[#888888]">IMAX 4K Curved Laser Screen</span>
            </div>

            {/* Seats Grid */}
            <div className="grid grid-cols-4 gap-3 max-w-sm mx-auto py-3">
              {seats.map((seat) => {
                const isSelected = selectedSeatIds.includes(seat.seatId);
                return (
                  <button
                    key={seat.seatId}
                    disabled={seat.occupied}
                    onClick={() => toggleSeatSelection(seat)}
                    className={`p-3 rounded-xl font-mono text-xs font-bold transition flex flex-col items-center justify-center gap-0.5 ${
                      seat.occupied
                        ? 'bg-[#1C1C1C] text-[#444444] cursor-not-allowed border border-[#2B2B2B]'
                        : isSelected
                        ? 'bg-[#D4AF37] text-black font-black shadow-gold scale-105'
                        : 'bg-[#1C1C1C] text-[#B8B8B8] hover:border-[#C9A227]/40 border border-[#383838]'
                    }`}
                  >
                    <span>{seat.seatId}</span>
                    <span className="text-[8px] opacity-70">{seat.type === 'VIP Recliner' ? 'VIP' : 'STD'}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            onClick={handleBookTicketsSubmit}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center justify-center gap-1.5"
          >
            <Ticket size={14} />
            <span>Confirm & Reserve {selectedSeatIds.length} Tickets ({formatPrice(selectedSeatIds.length * selectedMovie.ticketPriceVIP)})</span>
          </button>
        </div>
      </div>
    </div>
  );
}
