import React, { useState } from 'react';
import Breadcrumb from '../../components/common/Breadcrumb';
import CinemaShowtimes from '../../components/mall/CinemaShowtimes';
import { Film, Gamepad2, Ticket, Sparkles, Trophy, Music, Clock } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';

export default function Entertainment() {
  const { showToast } = useNotification();
  const [activeTab, setActiveTab] = useState('cinema'); // 'cinema' | 'gaming' | 'bowling'

  const handleBookAttraction = (title, price) => {
    showToast(`Booked ${title} pass! Present digital code at Level 3 Reception.`, 'success', 'Pass Confirmed');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      <Breadcrumb items={[{ label: 'Entertainment & IMAX Cinema' }]} />

      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-purple-100 dark:bg-purple-950/80 text-purple-600 dark:text-purple-400">
              <Film size={20} />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              CineMax Multiplex & Entertainment Zone
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Third Floor entertainment mega-hub featuring IMAX 4K laser cinema, virtual reality arena, hyper-bowling, and kids adventure zone.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setActiveTab('cinema')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'cinema'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-purple-600'
            }`}
          >
            <Film size={14} />
            <span>IMAX Cinema</span>
          </button>
          <button
            onClick={() => setActiveTab('gaming')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'gaming'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-purple-600'
            }`}
          >
            <Gamepad2 size={14} />
            <span>VR & Arcade</span>
          </button>
          <button
            onClick={() => setActiveTab('bowling')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'bowling'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-purple-600'
            }`}
          >
            <Trophy size={14} />
            <span>Bowling Alley</span>
          </button>
        </div>
      </div>

      {/* Cinema Tab */}
      {activeTab === 'cinema' && <CinemaShowtimes />}

      {/* Gaming Tab */}
      {activeTab === 'gaming' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-950 text-white rounded-3xl p-6 border border-slate-800 space-y-4 flex flex-col justify-between shadow-xl">
              <div className="space-y-2">
                <span className="bg-purple-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase">
                  VR Holodeck
                </span>
                <h3 className="text-xl font-black">Hyper-Immersion 360° VR Arena</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Wireless full-body haptic feedback suits with 8K eye-tracking VR headsets. Up to 4 players team co-op.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <span className="text-base font-black text-white">$25.00 <span className="text-[10px] text-slate-400">/ 30 mins</span></span>
                <button
                  onClick={() => handleBookAttraction('Hyper-Immersion VR Arena Pass', '$25')}
                  className="bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold px-4 py-2 rounded-xl transition"
                >
                  Book Session
                </button>
              </div>
            </div>

            <div className="bg-slate-950 text-white rounded-3xl p-6 border border-slate-800 space-y-4 flex flex-col justify-between shadow-xl">
              <div className="space-y-2">
                <span className="bg-pink-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase">
                  Arcade Mega Pass
                </span>
                <h3 className="text-xl font-black">Tokyo Retro & Modern Arcade (100 Credits)</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  100+ Japanese rhythm machines, Mario Kart DX multi-cabs, air hockey, and prize claw machines.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <span className="text-base font-black text-white">$30.00 <span className="text-[10px] text-slate-400">/ 100 Credits</span></span>
                <button
                  onClick={() => handleBookAttraction('Tokyo Arcade 100 Credits Pass', '$30')}
                  className="bg-pink-600 hover:bg-pink-500 text-white text-xs font-bold px-4 py-2 rounded-xl transition"
                >
                  Get Arcade Card
                </button>
              </div>
            </div>

            <div className="bg-slate-950 text-white rounded-3xl p-6 border border-slate-800 space-y-4 flex flex-col justify-between shadow-xl">
              <div className="space-y-2">
                <span className="bg-indigo-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase">
                  F1 Simulator
                </span>
                <h3 className="text-xl font-black">Full-Motion Hydraulic F1 Rig (15 Mins)</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Direct-drive force feedback wheel, triple 4K displays, and 6-axis hydraulic motion chassis.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <span className="text-base font-black text-white">$20.00 <span className="text-[10px] text-slate-400">/ 15 mins</span></span>
                <button
                  onClick={() => handleBookAttraction('F1 Hydraulic Rig Pass', '$20')}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-4 py-2 rounded-xl transition"
                >
                  Book Lap
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bowling Tab */}
      {activeTab === 'bowling' && (
        <div className="bg-white dark:bg-slate-800/80 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-8 space-y-6 shadow-sm">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-black text-purple-600 dark:text-purple-400 uppercase tracking-widest">
              Neon Cosmic Bowling
            </span>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">
              12 VIP Brunswick Synthetic Bowling Lanes
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Featuring interactive augmented-reality lane projectors, automated digital scoring, shoe rentals, and in-lane food & beverage delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100 dark:border-slate-700">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 space-y-1">
              <span className="text-xs text-slate-400">Single Game Pass</span>
              <div className="text-lg font-black text-slate-900 dark:text-white">$12.00 / person</div>
              <p className="text-[10px] text-slate-500">Includes shoe rental</p>
              <button
                onClick={() => handleBookAttraction('Single Bowling Game', '$12')}
                className="w-full mt-3 bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 rounded-xl text-xs transition"
              >
                Book Lane
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 space-y-1">
              <span className="text-xs text-slate-400">1-Hour VIP Lane (Up to 6 Players)</span>
              <div className="text-lg font-black text-slate-900 dark:text-white">$55.00 / hour</div>
              <p className="text-[10px] text-slate-500">Includes 6x shoe rentals + nachos</p>
              <button
                onClick={() => handleBookAttraction('1-Hour VIP Bowling Lane', '$55')}
                className="w-full mt-3 bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 rounded-xl text-xs transition"
              >
                Book 1-Hour Lane
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 space-y-1">
              <span className="text-xs text-slate-400">Cosmic Night Party Package</span>
              <div className="text-lg font-black text-slate-900 dark:text-white">$120.00 / 2 hours</div>
              <p className="text-[10px] text-slate-500">2 hours lane + pizza & sodas</p>
              <button
                onClick={() => handleBookAttraction('Cosmic Party Package', '$120')}
                className="w-full mt-3 bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 rounded-xl text-xs transition"
              >
                Book Party
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
