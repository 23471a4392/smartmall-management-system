import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Layers,
  MapPin,
  Search,
  Store,
  Info,
  CreditCard,
  Car,
  Sparkles,
  Heart,
  Package,
  Wrench,
  Footprints,
  ArrowUpCircle,
  Home,
  Dumbbell,
  Zap,
  Utensils,
  Film,
  Gamepad2,
  BookOpen
} from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';

export default function InteractiveFloorMap() {
  const { floors, stores } = useStoreData();
  const [activeFloorIndex, setActiveFloorIndex] = useState(0);
  const [hoveredStore, setHoveredStore] = useState(null);
  const [selectedStoreModal, setSelectedStoreModal] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const currentFloor = floors[activeFloorIndex] || floors[0];

  const amenityIcons = {
    Info: <Info size={14} className="text-blue-500" />,
    CreditCard: <CreditCard size={14} className="text-emerald-500" />,
    Car: <Car size={14} className="text-amber-500" />,
    Sparkles: <Sparkles size={14} className="text-pink-500" />,
    Heart: <Heart size={14} className="text-rose-500" />,
    Package: <Package size={14} className="text-purple-500" />,
    Wrench: <Wrench size={14} className="text-slate-500" />,
    Footprints: <Footprints size={14} className="text-orange-500" />,
    ArrowUpCircle: <ArrowUpCircle size={14} className="text-cyan-500" />,
    Home: <Home size={14} className="text-amber-600" />,
    Dumbbell: <Dumbbell size={14} className="text-red-500" />,
    Zap: <Zap size={14} className="text-yellow-500" />,
    Utensils: <Utensils size={14} className="text-emerald-600" />,
    Film: <Film size={14} className="text-indigo-500" />,
    Gamepad2: <Gamepad2 size={14} className="text-rose-600" />,
    BookOpen: <BookOpen size={14} className="text-blue-600" />
  };

  // Filtered store highlights based on map search
  const filteredFloorStores = (currentFloor.stores || []).filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.slot.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6">
      {/* Floor Selection Tabs & Search */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 w-full lg:w-auto">
          {floors.map((floor, idx) => (
            <button
              key={floor.floorId}
              onClick={() => setActiveFloorIndex(idx)}
              className={`px-4 py-2.5 rounded-2xl font-bold text-xs whitespace-nowrap transition flex items-center gap-2 ${
                activeFloorIndex === idx
                  ? 'bg-primary-600 text-white shadow-md shadow-primary-600/20 ring-2 ring-primary-500/30'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Layers size={14} />
              <span>{floor.name.split('—')[0].trim()}</span>
            </button>
          ))}
        </div>

        {/* Search store on current floor */}
        <div className="relative w-full lg:w-72">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search stores or slots on this floor..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 outline-none focus:border-primary-500"
          />
        </div>
      </div>

      {/* Floor Header Details */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
            <span>{currentFloor.name}</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {currentFloor.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 rounded-full font-bold">
            {currentFloor.occupiedSlots} / {currentFloor.totalStores} Stores Active
          </span>
        </div>
      </div>

      {/* Main Grid: Interactive Floor Map SVG + Amenities Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* SVG Interactive Blueprint */}
        <div className="lg:col-span-3 bg-slate-950 rounded-3xl p-6 relative overflow-hidden border border-slate-800 min-h-[420px] flex flex-col justify-between shadow-2xl">
          {/* Blueprint Grid Lines Background */}
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]" />

          {/* Mall Outline Graphic */}
          <div className="relative z-10 w-full aspect-[16/9] max-h-[380px]">
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full drop-shadow-[0_0_15px_rgba(12,143,233,0.15)]"
            >
              {/* Outer Mall Perimeter */}
              <rect
                x="5"
                y="5"
                width="90"
                height="90"
                rx="8"
                fill="#0f172a"
                stroke="#334155"
                strokeWidth="1.2"
                strokeDasharray="2,2"
              />

              {/* Central Walkway / Atrium Core */}
              <circle cx="50" cy="50" r="14" fill="#1e293b" stroke="#0284c7" strokeWidth="0.8" />
              <text x="50" y="49" fill="#38bdf8" fontSize="2.8" fontWeight="bold" textAnchor="middle">
                CENTRAL ATRIUM
              </text>
              <text x="50" y="53" fill="#94a3b8" fontSize="2" textAnchor="middle">
                Lifts & Concierge
              </text>

              {/* Floor Store Slots */}
              {(currentFloor.stores || []).map((store) => {
                const isHovered = hoveredStore?.slot === store.slot;
                const isMatchingSearch = searchQuery === '' || store.name.toLowerCase().includes(searchQuery.toLowerCase());

                return (
                  <g
                    key={store.slot}
                    className="cursor-pointer transition-all duration-300 group"
                    onMouseEnter={() => setHoveredStore(store)}
                    onMouseLeave={() => setHoveredStore(null)}
                    onClick={() => {
                      if (store.id) {
                        navigate(`/stores/${store.id}`);
                      }
                    }}
                  >
                    {/* Store Bay Rect */}
                    <rect
                      x={store.x}
                      y={store.y}
                      width={store.width}
                      height={store.height}
                      rx="3"
                      fill={isHovered ? '#0284c7' : isMatchingSearch ? store.color : '#334155'}
                      fillOpacity={isHovered ? '0.95' : isMatchingSearch ? '0.75' : '0.2'}
                      stroke={isHovered ? '#38bdf8' : '#64748b'}
                      strokeWidth={isHovered ? '1.5' : '0.8'}
                      className="transition duration-300 transform group-hover:scale-[1.02]"
                    />

                    {/* Slot Label */}
                    <text
                      x={store.x + store.width / 2}
                      y={store.y + store.height / 2 - 2}
                      fill="#ffffff"
                      fontSize="2.6"
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {store.slot}
                    </text>
                    <text
                      x={store.x + store.width / 2}
                      y={store.y + store.height / 2 + 2.5}
                      fill="#e2e8f0"
                      fontSize="2.1"
                      textAnchor="middle"
                      className="truncate"
                    >
                      {store.name.length > 15 ? store.name.slice(0, 13) + '..' : store.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Interactive Hover Tooltip Bar */}
          <div className="relative z-10 bg-slate-900/90 backdrop-blur-md rounded-2xl p-3 border border-slate-800 flex items-center justify-between mt-2">
            {hoveredStore ? (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-primary-600 text-white flex items-center justify-center font-bold text-xs">
                  <Store size={16} />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-white flex items-center gap-1.5">
                    <span>{hoveredStore.name}</span>
                    <span className="text-[10px] bg-primary-950 text-primary-400 px-1.5 py-0.2 rounded border border-primary-800">
                      Slot: {hoveredStore.slot}
                    </span>
                  </h4>
                  <p className="text-[11px] text-slate-400">{hoveredStore.category} • Click to visit store boutique</p>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400 flex items-center gap-2">
                <Info size={14} className="text-primary-400" />
                <span>Hover over any store bay on the map to inspect boutique details and slot number.</span>
              </p>
            )}

            <span className="text-[11px] font-bold text-primary-400 hidden sm:block">
              {currentFloor.floorNumber === 0 ? 'Ground Atrium' : `Level ${currentFloor.floorNumber}`}
            </span>
          </div>
        </div>

        {/* Right Sidebar: Amenities & Directory List */}
        <div className="space-y-4">
          {/* Floor Amenities */}
          <div className="bg-slate-50 dark:bg-slate-800/60 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-4 space-y-3">
            <h4 className="font-bold text-xs text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles size={14} className="text-primary-500" />
              <span>Floor Amenities & Facilities</span>
            </h4>

            <div className="space-y-2">
              {(currentFloor.amenities || []).map((amenity, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 shadow-sm"
                >
                  <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-700 shrink-0">
                    {amenityIcons[amenity.icon] || <Info size={14} />}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                      {amenity.name}
                    </p>
                    <p className="text-[10px] text-slate-400">{amenity.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Floor Store List */}
          <div className="bg-slate-50 dark:bg-slate-800/60 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-4 space-y-3">
            <h4 className="font-bold text-xs text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <Store size={14} className="text-primary-500" />
              <span>Store Directory on This Floor</span>
            </h4>

            <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
              {(currentFloor.stores || []).map((s) => (
                <Link
                  key={s.slot}
                  to={`/stores/${s.id || ''}`}
                  onMouseEnter={() => setHoveredStore(s)}
                  onMouseLeave={() => setHoveredStore(null)}
                  className="flex items-center justify-between p-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-primary-50 dark:hover:bg-primary-950/40 border border-slate-100 dark:border-slate-700/50 text-xs transition group"
                >
                  <div className="truncate pr-2">
                    <p className="font-semibold text-slate-800 dark:text-slate-200 group-hover:text-primary-600 dark:group-hover:text-primary-400 truncate">
                      {s.name}
                    </p>
                    <span className="text-[10px] text-slate-400">{s.category}</span>
                  </div>
                  <span className="font-bold text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 shrink-0">
                    {s.slot}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
