import React, { useState } from 'react';
import {
  Headphones,
  Play,
  Pause,
  Volume2,
  MapPin,
  Clock,
  Sparkles,
  CheckCircle2,
  RotateCcw,
  Sliders,
  Compass,
  ArrowRight,
  Download,
  Share2,
  BookOpen
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import { useNotification } from '../../context/NotificationContext';

export default function MallCuratedAudioWalk() {
  const { showToast } = useNotification();

  const [waypoints] = useState([
    {
      id: 'WP-01',
      title: 'The Grand Oculus & Biophilic Atrium',
      location: 'Ground Floor Central Atrium',
      durationMinutes: 4.5,
      narratorNote: 'Learn how 12,000 sq ft of self-cleaning structural glass brings natural sunlight down through three levels.',
      architecturalEra: 'Modernist Neo-Classical',
      audioTheme: 'Echoes of Glass & Sky'
    },
    {
      id: 'WP-02',
      title: 'The Kinetic Gold Chandelier',
      location: 'Level 2 Luxury Promenade',
      durationMinutes: 3.2,
      narratorNote: '480 individual motorized brass discs creating a hypnotic oceanic wave every 15 minutes on the hour.',
      architecturalEra: 'Kinetic Contemporary Art',
      audioTheme: 'Chimes of Perpetual Motion'
    },
    {
      id: 'WP-03',
      title: 'The Secret Terraced Garden & Living Green Wall',
      location: 'Level 3 East Wing',
      durationMinutes: 5.0,
      narratorNote: 'Discover 45 species of rare indoor orchids and air-purifying ferns watered entirely by closed-loop graywater.',
      architecturalEra: 'Biophilic Vertical Botanic',
      audioTheme: 'Forest Mist & Natural Cascades'
    },
    {
      id: 'WP-04',
      title: 'The Historic Clock Tower & Vintage Horology',
      location: 'Level 1 North Entrance',
      durationMinutes: 3.8,
      narratorNote: 'Hand-crafted Swiss escapement mechanism ringing antique carillon bells tuned to concert pitch.',
      architecturalEra: 'Art Deco Precision Horology',
      audioTheme: 'Pendulum of Centuries'
    }
  ]);

  const [activeWaypoint, setActiveWaypoint] = useState(waypoints[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progressSeconds, setProgressSeconds] = useState(45);
  const [narratorVoice, setNarratorVoice] = useState('Lady Genevieve (Bespoke British Concierge)');
  const [ambientSound, setAmbientSound] = useState('Gentle Atrium Waterfall & Cello');

  const handleTogglePlay = () => {
    const nextState = !isPlaying;
    setIsPlaying(nextState);
    if (nextState) {
      showToast(`Now Playing: "${activeWaypoint.title}" narrated by ${narratorVoice.split(' ')[0]}.`, 'info', 'Audio Tour Playing');
    } else {
      showToast('Audio narration paused.', 'info', 'Audio Paused');
    }
  };

  const handleSelectWaypoint = (wp) => {
    setActiveWaypoint(wp);
    setIsPlaying(true);
    setProgressSeconds(0);
    showToast(`Loaded waypoint: ${wp.title}! Audio starting...`, 'success', 'Waypoint Loaded');
  };

  const handleExportAudioGuide = () => {
    const guideText = waypoints
      .map(
        (w) =>
          `[${w.id}] ${w.title.toUpperCase()}\nLocation: ${w.location}\nDuration: ${w.durationMinutes} min\nStyle: ${w.architecturalEra}\nNotes: ${w.narratorNote}\n`
      )
      .join('\n---\n\n');

    const blob = new Blob([guideText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_audio_tour_${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    showToast('Downloaded SmartMall Architectural Audio Tour Guidebook!', 'success', 'Guidebook Exported');
  };

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Headphones size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Immersive Spatial Soundscapes
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Curated Architectural Audio Walk & Spatial Soundscapes
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Headphone-guided acoustic walking journey through the architectural marvels, kinetic sculptures, glass oculus dome, and secret botanical courtyards of SmartMall.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleExportAudioGuide}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Download Tour Guidebook</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Tour Duration"
          value="22 Minutes"
          change="Leisurely 4-Stop Loop"
          icon={<Clock size={18} />}
          color="gold"
        />
        <MetricCard
          title="Audio Format"
          value="Binaural 3D"
          change="Spatial Headphone Audio"
          icon={<Headphones size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Architectural Stops"
          value={`${waypoints.length} Landmarks`}
          change="Curated by Design Historians"
          icon={<Compass size={18} />}
          color="primary"
        />
        <MetricCard
          title="Patron Rating"
          value="4.9 / 5.0"
          change="Over 3,400 Reviews"
          icon={<CheckCircle2 size={18} />}
          color="emerald"
        />
      </div>

      {/* Interactive Spatial Player */}
      <div className="bg-[#242424] rounded-3xl border border-[#383838] p-6 shadow-2xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#333333]">
          <div className="space-y-1">
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Now Playing: Stop {activeWaypoint.id}
            </span>
            <h2 className="text-xl font-black text-[#F5F5F5]">{activeWaypoint.title}</h2>
            <p className="text-xs text-[#888888] flex items-center gap-1">
              <MapPin size={12} className="text-[#D4AF37]" />
              <span>{activeWaypoint.location}</span>
            </p>
          </div>

          {/* Narrator Voice Selection */}
          <div className="bg-[#1C1C1C] p-2 rounded-2xl border border-[#383838] text-xs">
            <span className="text-[10px] text-[#888888] uppercase block mb-1">Select Narrator Voice:</span>
            <select
              value={narratorVoice}
              onChange={(e) => setNarratorVoice(e.target.value)}
              className="bg-transparent text-[#D4AF37] font-bold text-xs outline-none cursor-pointer"
            >
              <option value="Lady Genevieve (Bespoke British Concierge)">Lady Genevieve (British Concierge)</option>
              <option value="Marc-Antoine (Parisian Haute Couture Curator)">Marc-Antoine (Parisian Curator)</option>
              <option value="Dr. Elena Vance (Architectural Historian)">Dr. Elena Vance (Historian)</option>
            </select>
          </div>
        </div>

        {/* Narrative Description */}
        <p className="text-xs text-[#B8B8B8] leading-relaxed italic bg-[#1C1C1C] p-4 rounded-2xl border border-[#333333]">
          "{activeWaypoint.narratorNote}"
        </p>

        {/* Animated Sound Waveform Simulation */}
        <div className="space-y-2">
          <div className="flex items-center justify-center gap-1 h-12 py-1">
            {[40, 65, 85, 30, 95, 60, 45, 75, 90, 35, 55, 80, 100, 70, 40, 85, 60, 90, 50, 70, 30, 80, 95, 60, 45].map(
              (height, i) => (
                <div
                  key={i}
                  className={`w-1 rounded-full transition-all duration-300 ${
                    isPlaying ? 'bg-gradient-to-t from-[#C9A227] to-[#D4AF37]' : 'bg-[#383838]'
                  }`}
                  style={{
                    height: isPlaying ? `${Math.max(15, (height * (1 + Math.sin(i + progressSeconds * 0.2))) / 2)}%` : '15%'
                  }}
                />
              )
            )}
          </div>

          <div className="flex items-center justify-between text-[10px] text-[#888888] font-mono">
            <span>01:15</span>
            <span>0{Math.floor(activeWaypoint.durationMinutes)}:30</span>
          </div>
        </div>

        {/* Player Controls */}
        <div className="flex items-center justify-center gap-4 pt-2">
          <button
            onClick={handleTogglePlay}
            className="w-14 h-14 rounded-full bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-black font-black flex items-center justify-center shadow-gold transition transform hover:scale-105"
          >
            {isPlaying ? <Pause size={22} /> : <Play size={22} className="ml-1" />}
          </button>
        </div>
      </div>

      {/* Waypoint Stops Directory */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Compass size={16} className="text-[#D4AF37]" />
              <span>Architectural Audio Tour Waypoint Stops</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Tap any landmark stop to load narration and spatial acoustics</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {waypoints.map((wp) => (
            <div
              key={wp.id}
              onClick={() => handleSelectWaypoint(wp)}
              className={`p-4 rounded-2xl border cursor-pointer transition flex flex-col justify-between space-y-3 ${
                activeWaypoint.id === wp.id
                  ? 'bg-[#1C1C1C] border-[#C9A227] shadow-gold'
                  : 'bg-[#1C1C1C] border-[#333333] hover:border-[#C9A227]/40'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-black text-xs text-[#D4AF37] bg-[#242424] px-2.5 py-0.5 rounded border border-[#C9A227]/30">
                    {wp.id}
                  </span>
                  <span className="text-[10px] text-[#888888] font-bold">{wp.durationMinutes} Mins Audio</span>
                </div>

                <h4 className="font-bold text-sm text-[#F5F5F5]">{wp.title}</h4>
                <p className="text-[11px] text-[#888888]">{wp.location}</p>
                <p className="text-[10px] text-[#D4AF37]">Design: {wp.architecturalEra}</p>
              </div>

              <div className="flex items-center justify-between text-[10px] text-[#666666] pt-2 border-t border-[#2B2B2B]">
                <span>Theme: {wp.audioTheme}</span>
                <span className="text-[#D4AF37] font-bold flex items-center gap-1">
                  <span>Listen Now</span>
                  <ArrowRight size={10} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
