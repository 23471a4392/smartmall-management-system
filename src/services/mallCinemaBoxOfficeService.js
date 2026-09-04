/**
 * SmartMall CineMax IMAX Multiplex Box Office & Concessions Service
 * 12 Auditoriums, Showtimes, Interactive Seat Selection & Gourmet Concessions
 */

export const CINEMA_SHOWTIMES = [
  {
    movieId: 'MOV-01',
    title: 'Dune: Part Two (The IMAX Experience)',
    rating: 'PG-13',
    durationMins: 166,
    genre: 'Sci-Fi / Epic Adventure',
    posterUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
    auditorium: 'Auditorium 1 — Grand IMAX with Laser',
    soundSystem: 'Dolby Atmos 12.1 Immersive',
    times: ['13:00', '16:30', '20:00', '23:15'],
    ticketPriceVIP: 24.5,
    ticketPriceStandard: 18.5
  },
  {
    movieId: 'MOV-02',
    title: 'Gladiator II: Imperial Dawn',
    rating: 'R',
    durationMins: 148,
    genre: 'Action / Historical Drama',
    posterUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80',
    auditorium: 'Auditorium 2 — Dolby Cinema Prime',
    soundSystem: 'Dolby Atmos Dual 4K Christie',
    times: ['14:15', '17:45', '21:15'],
    ticketPriceVIP: 22.0,
    ticketPriceStandard: 17.0
  }
];

export const CONCESSION_ITEMS = [
  { id: 'CON-01', name: 'White Truffle & Herb Gourmet Popcorn (Large)', price: 12.5, category: 'Snacks' },
  { id: 'CON-02', name: 'Artisanal Nachos with Warm Queso Blanco', price: 11.0, category: 'Snacks' },
  { id: 'CON-03', name: 'San Pellegrino Blood Orange Soda (Sparkling)', price: 6.5, category: 'Beverages' },
  { id: 'CON-04', name: 'Moët & Chandon Mini Champagne Flute', price: 26.0, category: 'VIP Lounge' }
];

export const INITIAL_AUDITORIUM_SEATS = [
  { seatId: 'A1', row: 'A', type: 'VIP Recliner', occupied: true },
  { seatId: 'A2', row: 'A', type: 'VIP Recliner', occupied: true },
  { seatId: 'A3', row: 'A', type: 'VIP Recliner', occupied: false },
  { seatId: 'A4', row: 'A', type: 'VIP Recliner', occupied: false },
  { seatId: 'B1', row: 'B', type: 'Standard', occupied: false },
  { seatId: 'B2', row: 'B', type: 'Standard', occupied: false },
  { seatId: 'B3', row: 'B', type: 'Standard', occupied: true },
  { seatId: 'B4', row: 'B', type: 'Standard', occupied: false },
  { seatId: 'C1', row: 'C', type: 'Standard', occupied: false },
  { seatId: 'C2', row: 'C', type: 'Standard', occupied: false },
  { seatId: 'C3', row: 'C', type: 'Standard', occupied: false },
  { seatId: 'C4', row: 'C', type: 'Standard', occupied: false }
];

class MallCinemaBoxOfficeService {
  constructor() {
    this.storageKey = 'smartmall_cinema_bookings_db';
    this.init();
  }

  init() {
    if (!localStorage.getItem(this.storageKey)) {
      localStorage.setItem(this.storageKey, JSON.stringify([]));
    }
  }

  getBookings() {
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error loading cinema bookings', e);
      return [];
    }
  }

  saveBookings(bookings) {
    localStorage.setItem(this.storageKey, JSON.stringify(bookings));
  }

  bookTickets({ movieTitle, showtime, auditorium, selectedSeats, customerName, totalAmount }) {
    const bookings = this.getBookings();
    const newBooking = {
      bookingRef: `CIN-${Math.floor(100000 + Math.random() * 900000)}`,
      movieTitle,
      showtime,
      auditorium,
      seats: selectedSeats,
      customerName,
      totalAmount: Number(totalAmount),
      bookingDate: new Date().toISOString().split('T')[0],
      status: 'Confirmed & Issued',
      qrCodeData: `QR-CIN-${Date.now()}`
    };

    const updated = [newBooking, ...bookings];
    this.saveBookings(updated);
    return newBooking;
  }
}

export const mallCinemaBoxOfficeService = new MallCinemaBoxOfficeService();
export default mallCinemaBoxOfficeService;
