import React from 'react';
import { Link } from 'react-router-dom';
import { Store, MapPin, Clock, Star, Tag, ArrowRight, Phone } from 'lucide-react';
import StarRating from '../common/StarRating';

export default function StoreCard({ store }) {
  return (
    <div className="group bg-[#242424] rounded-2xl border border-[#383838] hover:border-[#C9A227]/40 overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Banner */}
      <div className="relative h-32 overflow-hidden bg-[#1C1C1C]">
        <img
          src={store.banner}
          alt={store.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Floor Slot Tag */}
        <span className="absolute top-2.5 left-2.5 bg-[#121212]/85 backdrop-blur-md text-[#F5F5F5] border border-[#383838] text-[10px] font-bold px-2 py-0.5 rounded-lg flex items-center gap-1">
          <MapPin size={11} className="text-[#D4AF37]" />
          <span>{store.slotNumber} ({store.floor.split(' ')[0]})</span>
        </span>

        {/* Active Offers Badge */}
        {store.activeOffersCount > 0 && (
          <span className="absolute top-2.5 right-2.5 bg-[#C9A227] text-[#121212] text-[10px] font-black px-2 py-0.5 rounded-md flex items-center gap-1 shadow">
            <Tag size={10} />
            <span>{store.activeOffersCount} Offers</span>
          </span>
        )}

        {/* Store Logo floating over banner edge */}
        <div className="absolute -bottom-4 left-4 w-12 h-12 rounded-xl overflow-hidden border-2 border-[#242424] shadow-md bg-[#1C1C1C]">
          <img src={store.logo} alt={`${store.name} logo`} className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Content */}
      <div className="pt-6 p-4 flex-1 flex flex-col justify-between space-y-2.5">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#D4AF37]">
              {store.category}
            </span>
            <StarRating rating={store.rating} reviewCount={store.reviewCount} size={11} />
          </div>

          <Link to={`/stores/${store.id}`} className="block mt-1">
            <h3 className="text-sm font-bold text-[#F5F5F5] group-hover:text-[#D4AF37] transition">
              {store.name}
            </h3>
          </Link>

          <p className="text-xs text-[#888888] line-clamp-2 mt-1 leading-relaxed">
            {store.description}
          </p>
        </div>

        {/* Opening hours & CTA */}
        <div className="pt-2.5 border-t border-[#333333] flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[11px] text-[#888888]">
            <Clock size={12} className="text-[#D4AF37]" />
            <span className="truncate max-w-[120px]">{store.openingHours.split('(')[0]}</span>
          </div>

          <Link
            to={`/stores/${store.id}`}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#D4AF37] hover:text-[#F5F5F5] transition"
          >
            <span>Visit Store</span>
            <ArrowRight size={12} className="group-hover:translate-x-0.5 transition transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
