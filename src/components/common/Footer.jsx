import React from 'react';
import { Link } from 'react-router-dom';
import {
  Store,
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  CreditCard,
  Truck,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Globe,
  Share2
} from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';

export default function Footer() {
  const { settings } = useStoreData();

  return (
    <footer className="bg-[#121212] text-[#B8B8B8] text-xs border-t border-[#2B2B2B] transition-colors">
      {/* Top Value Propositions Banner */}
      <div className="border-b border-[#242424] py-6 bg-[#171717]">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-[#242424] text-[#D4AF37] flex items-center justify-center shrink-0 border border-[#C9A227]/30">
              <Truck size={18} />
            </div>
            <div>
              <h5 className="font-bold text-[#F5F5F5] text-xs">Express Mall Delivery</h5>
              <p className="text-[#888888] text-[11px] mt-0.5">Fast 2-hour doorstep delivery or pick up at SmartLockers 24/7.</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-[#242424] text-[#D4AF37] flex items-center justify-center shrink-0 border border-[#C9A227]/30">
              <ShieldCheck size={18} />
            </div>
            <div>
              <h5 className="font-bold text-[#F5F5F5] text-xs">100% Genuine Certified</h5>
              <p className="text-[#888888] text-[11px] mt-0.5">All 15+ mall boutiques are verified authorized brand retailers.</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-[#242424] text-[#D4AF37] flex items-center justify-center shrink-0 border border-[#C9A227]/30">
              <RotateCcw size={18} />
            </div>
            <div>
              <h5 className="font-bold text-[#F5F5F5] text-xs">Hassle-Free Returns</h5>
              <p className="text-[#888888] text-[11px] mt-0.5">30-day instant in-person return at Mall Concierge or courier.</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-[#242424] text-[#D4AF37] flex items-center justify-center shrink-0 border border-[#C9A227]/30">
              <CreditCard size={18} />
            </div>
            <div>
              <h5 className="font-bold text-[#F5F5F5] text-xs">Multi-Payment Simulated</h5>
              <p className="text-[#888888] text-[11px] mt-0.5">Credit/Debit Card, UPI QR, VIP Digital Wallet & Cash Till.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links - Balanced 4 Columns */}
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Col 1: Brand Info & Address */}
        <div className="space-y-3">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#171717] to-[#2B2B2B] border border-[#C9A227]/40 flex items-center justify-center text-[#D4AF37] shadow-sm">
              <Store size={19} />
            </div>
            <span className="font-black text-lg tracking-tight text-[#F5F5F5]">SmartMall</span>
          </Link>

          <p className="text-[#888888] text-xs leading-relaxed">
            SmartMall is the metropolitan standard for multi-store commerce, physical floor navigation, gourmet dining, IMAX cinema, and live parking telemetry under one unified digital platform.
          </p>

          <div className="space-y-1.5 pt-1 text-xs">
            <div className="flex items-center gap-2 text-[#B8B8B8]">
              <MapPin size={13} className="text-[#D4AF37] shrink-0" />
              <span>{settings.address}</span>
            </div>
            <div className="flex items-center gap-2 text-[#B8B8B8]">
              <Phone size={13} className="text-[#D4AF37] shrink-0" />
              <span>{settings.contactPhone}</span>
            </div>
            <div className="flex items-center gap-2 text-[#B8B8B8]">
              <Mail size={13} className="text-[#D4AF37] shrink-0" />
              <span>{settings.contactEmail}</span>
            </div>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div>
          <h4 className="font-bold text-[#F5F5F5] text-xs uppercase tracking-wider mb-3">Mall Experience</h4>
          <ul className="space-y-2 text-xs text-[#888888]">
            <li><Link to="/stores" className="hover:text-[#D4AF37] transition">Browse 15+ Stores</Link></li>
            <li><Link to="/wayfinding" className="hover:text-[#D4AF37] transition">3D Indoor Wayfinding & Maps</Link></li>
            <li><Link to="/concierge-ai" className="hover:text-[#D4AF37] transition">Virtual AI Concierge</Link></li>
            <li><Link to="/gift-cards" className="hover:text-[#D4AF37] transition">Digital & Luxury Gift Cards</Link></li>
            <li><Link to="/cinema" className="hover:text-[#D4AF37] transition">CineMax IMAX Box Office</Link></li>
            <li><Link to="/smart-lockers" className="hover:text-[#D4AF37] transition">24/7 Thermal Pickup Lockers</Link></li>
            <li><Link to="/registry" className="hover:text-[#D4AF37] transition">Celebration Gift Registry</Link></li>
            <li><Link to="/lost-and-found" className="hover:text-[#D4AF37] transition">Shopper Lost & Found Hub</Link></li>
            <li><Link to="/vip-salons" className="hover:text-[#D4AF37] transition">Private VIP Fitting Salons</Link></li>
            <li><Link to="/analytics/esg" className="hover:text-[#D4AF37] transition">Executive ESG Sustainability</Link></li>
          </ul>
        </div>

        {/* Col 3: Customer Care & Portals */}
        <div>
          <h4 className="font-bold text-[#F5F5F5] text-xs uppercase tracking-wider mb-3">Portals & Support</h4>
          <ul className="space-y-2 text-xs text-[#888888]">
            <li><Link to="/customer" className="hover:text-[#D4AF37] transition">Customer Dashboard</Link></li>
            <li><Link to="/staff/store" className="hover:text-[#D4AF37] transition">Staff Department Portals</Link></li>
            <li><Link to="/manager" className="hover:text-[#D4AF37] transition">Mall Operations Manager</Link></li>
            <li><Link to="/ceo" className="hover:text-[#D4AF37] transition">CEO Executive Directorate</Link></li>
            <li><Link to="/help-center" className="hover:text-[#D4AF37] transition">Help Center & Tickets</Link></li>
            <li><Link to="/faq" className="hover:text-[#D4AF37] transition">Frequently Asked Questions</Link></li>
            <li><Link to="/contact" className="hover:text-[#D4AF37] transition">Contact Concierge</Link></li>
          </ul>
        </div>

        {/* Col 4: Mall Hours & Connect */}
        <div className="space-y-3">
          <h4 className="font-bold text-[#F5F5F5] text-xs uppercase tracking-wider mb-3">Operating Hours & Connect</h4>
          <div className="p-3.5 rounded-xl bg-[#1C1C1C] border border-[#383838] space-y-2 text-xs">
            <div className="flex items-center gap-2 text-[#D4AF37] font-semibold">
              <Clock size={14} />
              <span>Mall Open Today</span>
            </div>
            <p className="text-[#888888] leading-tight">
              {settings.openingHours}
            </p>
            <div className="pt-2 border-t border-[#2B2B2B] text-[11px] text-[#777777]">
              Concierge Service Desk: Ground Floor Center Stage
            </div>
          </div>

          <div className="pt-2">
            <span className="text-[11px] font-bold text-[#888888] uppercase tracking-wider block mb-2">Follow SmartMall Plaza</span>
            <div className="flex items-center gap-2.5">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-[#242424] hover:bg-[#2B2B2B] text-[#B8B8B8] hover:text-[#D4AF37] flex items-center justify-center transition border border-[#333333]" title="Instagram">
                <Share2 size={13} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-[#242424] hover:bg-[#2B2B2B] text-[#B8B8B8] hover:text-[#D4AF37] flex items-center justify-center transition border border-[#333333]" title="Twitter / X">
                <Globe size={13} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-[#242424] hover:bg-[#2B2B2B] text-[#B8B8B8] hover:text-[#D4AF37] flex items-center justify-center transition border border-[#333333]" title="Facebook">
                <Globe size={13} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-[#242424] hover:bg-[#2B2B2B] text-[#B8B8B8] hover:text-[#D4AF37] flex items-center justify-center transition border border-[#333333]" title="YouTube">
                <Share2 size={13} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sub-footer */}
      <div className="border-t border-[#242424] py-3 bg-[#0F0F0F]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#777777]">
          <p>© 2024 SmartMall E-Commerce & Plaza Management Platform. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <Link to="/privacy-policy" className="hover:text-[#D4AF37] transition">Privacy Policy</Link>
            <span>•</span>
            <Link to="/terms-conditions" className="hover:text-[#D4AF37] transition">Terms & Conditions</Link>
            <span>•</span>
            <Link to="/faq" className="hover:text-[#D4AF37] transition">FAQ</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
