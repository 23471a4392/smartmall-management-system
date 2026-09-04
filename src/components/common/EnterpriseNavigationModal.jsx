import React from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  Tv,
  Film,
  Gift,
  Package,
  Wrench,
  Radio,
  Wifi,
  Droplets,
  Layers,
  Truck,
  Building,
  Headphones,
  Crown,
  HelpCircle,
  TrendingUp,
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  X
} from 'lucide-react';
import Modal from './Modal';

export default function EnterpriseNavigationModal({ isOpen, onClose }) {
  const categories = [
    {
      group: 'Guest Experience & Concierge',
      links: [
        { label: '3D Indoor Wayfinding', path: '/wayfinding', icon: <Compass size={14} />, desc: 'Turn-by-turn indoor routing' },
        { label: 'Virtual AI Concierge', path: '/concierge-ai', icon: <Headphones size={14} />, desc: 'Real-time shopping guidance' },
        { label: 'Digital Gift Cards', path: '/gift-cards', icon: <Gift size={14} />, desc: 'Instant bespoke gift vouchers' },
        { label: 'CineMax IMAX Box Office', path: '/cinema', icon: <Film size={14} />, desc: 'Laser IMAX seat selection' },
        { label: 'Thermal SmartLockers', path: '/smart-lockers', icon: <Package size={14} />, desc: 'Ambient, chilled & hot pickup' },
        { label: 'Celebration Gift Registry', path: '/registry', icon: <Gift size={14} />, desc: 'Wedding & event registry' },
        { label: 'Shopper Lost & Found', path: '/lost-and-found', icon: <HelpCircle size={14} />, desc: 'Vault property custody' },
        { label: 'Private VIP Fitting Salons', path: '/vip-salons', icon: <Crown size={14} />, desc: 'Presidential dressing suites' },
        { label: 'Architectural Audio Tour', path: '/audio-tour', icon: <Headphones size={14} />, desc: 'Binaural soundscape walk' },
        { label: '3D AR Virtual Fitting Room', path: '/ar-fitting-room', icon: <Sparkles size={14} />, desc: 'Biometric try-on & drape physics' }
      ]
    },
    {
      group: 'Enterprise Operations & BMS',
      links: [
        { label: 'Smart Energy Grid', path: '/operations/energy-grid', icon: <TrendingUp size={14} />, desc: 'Solar & chiller setpoints' },
        { label: 'BMS Sensor Matrix', path: '/operations/bms-sensors', icon: <Radio size={14} />, desc: '80+ IoT environmental telemetry' },
        { label: 'Emergency Command Center', path: '/operations/emergency-command', icon: <ShieldCheck size={14} />, desc: 'Life safety & mass PA speech' },
        { label: 'CCTV 4K Security Matrix', path: '/operations/cctv-matrix', icon: <Tv size={14} />, desc: 'PTZ surveillance gimbal controls' },
        { label: 'Guard Tour Dispatch', path: '/operations/guard-patrol', icon: <ShieldCheck size={14} />, desc: 'NFC patrol tag verification' },
        { label: 'Housekeeping & Robotics', path: '/operations/housekeeping-audit', icon: <Droplets size={14} />, desc: 'Autonomous scrubber telemetry' },
        { label: 'Autonomous AMR Fleet SCADA', path: '/operations/robotics-fleet', icon: <Radio size={14} />, desc: 'Cleaning bots, drones & rovers' },
        { label: 'Subterranean Loading Docks', path: '/operations/dock-loading', icon: <Truck size={14} />, desc: 'Heavy freight bay schedule' },
        { label: 'Vertical Transport & Lifts', path: '/operations/vertical-transport', icon: <Layers size={14} />, desc: 'Escalator brake load diagnostics' },
        { label: 'DOOH 4K LED Billboards', path: '/operations/signage-ads', icon: <Tv size={14} />, desc: 'Signage ad slot contracts' },
        { label: 'Tenant Fit-Out Permits', path: '/operations/fitout-permits', icon: <Wrench size={14} />, desc: 'Hoarding & hot-work permits' },
        { label: 'Capital Asset CMMS', path: '/operations/facilities-assets', icon: <Building size={14} />, desc: 'Depreciation & reliability logs' },
        { label: 'Overhead Ultrasonic PGS', path: '/operations/parking-guidance', icon: <Radio size={14} />, desc: 'Stall occupancy RGB LEDs' },
        { label: 'Water Utility Infrastructure', path: '/operations/water-utility', icon: <Droplets size={14} />, desc: 'Stormwater & RO plant SCADA' },
        { label: 'Indoor 5G DAS Telecom', path: '/operations/telecom-network', icon: <Wifi size={14} />, desc: 'Small cell & dark fiber ring' }
      ]
    },
    {
      group: 'Financial Accounting & Management',
      links: [
        { label: 'GAAP Accounting Ledger', path: '/finance/accounting-ledger', icon: <CreditCard size={14} />, desc: 'Double-entry journal postings' },
        { label: 'Vendor Procurement Hub', path: '/finance/procurement', icon: <Truck size={14} />, desc: 'Purchase orders & vendor SLAs' },
        { label: 'Tenant Commercial Leasing', path: '/manager/leasing', icon: <Building size={14} />, desc: 'GLA breakpoints & turnover rent' },
        { label: 'Visual Merchandising Audits', path: '/manager/compliance-audits', icon: <CheckCircle2 size={14} />, desc: 'Retail store compliance scoring' },
        { label: 'Spatial Footfall Heatmap', path: '/analytics/footfall-heatmap', icon: <Compass size={14} />, desc: 'Multi-floor spatial density' },
        { label: 'Econometric Forecasting', path: '/analytics/predictive-forecasting', icon: <TrendingUp size={14} />, desc: '12-month tenant revenue curve' },
        { label: 'Basket Cross-Affinity AI', path: '/analytics/tenant-affinity', icon: <TrendingUp size={14} />, desc: 'Cross-shopping correlation' },
        { label: 'Executive ESG Sustainability', path: '/analytics/esg', icon: <Building size={14} />, desc: 'GRESB & LEED Platinum audits' }
      ]
    }
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Enterprise Master Command Directory" size="xl">
      <div className="space-y-6 max-h-[75vh] overflow-y-auto pr-2 text-xs">
        {categories.map((cat, idx) => (
          <div key={idx} className="space-y-3">
            <h4 className="font-extrabold text-[#D4AF37] uppercase tracking-wider text-[11px] pb-1 border-b border-[#333333]">
              {cat.group}
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {cat.links.map((link, lIdx) => (
                <Link
                  key={lIdx}
                  to={link.path}
                  onClick={onClose}
                  className="p-3 rounded-xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/50 hover:bg-[#242424] transition space-y-1 block group"
                >
                  <div className="flex items-center gap-2 font-bold text-[#F5F5F5] group-hover:text-[#D4AF37]">
                    <span className="text-[#D4AF37]">{link.icon}</span>
                    <span>{link.label}</span>
                  </div>
                  <p className="text-[10px] text-[#888888] leading-tight">{link.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
}
