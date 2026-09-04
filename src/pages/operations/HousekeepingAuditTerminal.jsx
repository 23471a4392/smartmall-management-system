import React, { useState } from 'react';
import {
  Sparkles,
  Droplets,
  CheckCircle2,
  AlertTriangle,
  Download,
  RotateCcw,
  Bot,
  Sliders,
  Clock,
  MapPin,
  Plus,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useMallOperations } from '../../context/MallOperationsContext';

export default function HousekeepingAuditTerminal() {
  const { showToast } = useNotification();
  const { sendDepartmentNotification } = useMallOperations();

  const [restrooms, setRestrooms] = useState([
    {
      id: 'RR-L1-NORTH',
      zone: 'Level 1 North Luxury Restroom Suite',
      soapLevelPct: 88,
      paperTowelLevelPct: 92,
      sanitizerLevelPct: 85,
      cleanlinessScore: 98,
      lastInspected: '14:20',
      inspector: 'Maria Gomez (Lead Housekeeper)',
      status: 'Immaculate / Certified'
    },
    {
      id: 'RR-L2-GALLERIA',
      zone: 'Level 2 TechHub & Fashion Restroom Suite',
      soapLevelPct: 62,
      paperTowelLevelPct: 45,
      sanitizerLevelPct: 70,
      cleanlinessScore: 94,
      lastInspected: '13:50',
      inspector: 'Carlos Ruiz',
      status: 'Clean (Replenish Paper Soon)'
    },
    {
      id: 'RR-L3-FOOD',
      zone: 'Level 3 Food Court Family Restroom Suite',
      soapLevelPct: 34,
      paperTowelLevelPct: 28,
      sanitizerLevelPct: 40,
      cleanlinessScore: 89,
      lastInspected: '14:05',
      inspector: 'Carlos Ruiz',
      status: 'REPLENISHMENT REQUIRED'
    },
    {
      id: 'RR-B1-VALET',
      zone: 'Basement 1 Valet Portal Lavatory',
      soapLevelPct: 90,
      paperTowelLevelPct: 95,
      sanitizerLevelPct: 90,
      cleanlinessScore: 99,
      lastInspected: '14:15',
      inspector: 'Maria Gomez',
      status: 'Immaculate / Certified'
    }
  ]);

  const [scrubBots, setScrubBots] = useState([
    {
      id: 'SCRUB-01',
      name: 'ScrubBot Atrium Prime',
      batteryPct: 84,
      cleanWaterTankLiters: 48,
      recoveryTankLevelPct: 35,
      sqMetersScrubbedToday: 6800,
      status: 'Active Scrubbing (Level 1 Atrium)',
      padPressureKg: 35
    },
    {
      id: 'SCRUB-02',
      name: 'ScrubBot Promenade',
      batteryPct: 91,
      cleanWaterTankLiters: 55,
      recoveryTankLevelPct: 15,
      sqMetersScrubbedToday: 4200,
      status: 'Active Scrubbing (Level 2 Arcades)',
      padPressureKg: 35
    }
  ]);

  const [selectedRestroom, setSelectedRestroom] = useState(null);
  const [cleanlinessScore, setCleanlinessScore] = useState(95);

  const [spillModalOpen, setSpillModalOpen] = useState(false);
  const [spillLocation, setSpillLocation] = useState('Level 3 Food Court near Panda Express');
  const [spillType, setSpillType] = useState('Beverage / Soda Liquid Spill');

  const handleAuditSubmit = (e) => {
    e.preventDefault();
    if (!selectedRestroom) return;

    setRestrooms((prev) =>
      prev.map((r) =>
        r.id === selectedRestroom.id
          ? {
              ...r,
              cleanlinessScore: Number(cleanlinessScore),
              lastInspected: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              status: cleanlinessScore >= 90 ? 'Immaculate / Certified' : 'Re-Cleaning Scheduled'
            }
          : r
      )
    );

    setSelectedRestroom(null);
    showToast(
      `Logged certified cleanliness inspection of ${cleanlinessScore}% for ${selectedRestroom.zone}!`,
      'success',
      'Audit Recorded'
    );
  };

  const handleReplenishDispensers = (restroomId) => {
    setRestrooms((prev) =>
      prev.map((r) =>
        r.id === restroomId
          ? {
              ...r,
              soapLevelPct: 100,
              paperTowelLevelPct: 100,
              sanitizerLevelPct: 100,
              status: 'Immaculate / Certified'
            }
          : r
      )
    );

    showToast(`Touchless soap, towels & sanitizer restocked to 100% in ${restroomId}!`, 'success', 'Dispensers Full');
  };

  const handleDispatchSpillCrew = (e) => {
    e.preventDefault();

    sendDepartmentNotification({
      targetRole: 'housekeeping_staff',
      title: `URGENT SPILL DISPATCH: ${spillType}`,
      message: `Slip hazard reported at ${spillLocation}. Wet floor caution signage and mop crew mobilized.`,
      module: 'Housekeeping',
      customerName: 'Customer Safety Reporter',
      referenceId: `SPL-${Math.floor(100 + Math.random() * 900)}`,
      priority: 'Urgent',
      link: '/staff/housekeeping',
      type: 'service'
    });

    setSpillModalOpen(false);
    showToast(`Wet floor crew mobilized to ${spillLocation}! Slip signs dispatched.`, 'warning', 'Spill Crew Mobilized');
  };

  const handleExportCSV = () => {
    const headers = 'Restroom Suite,Soap %,Towels %,Sanitizer %,Clean Score %,Last Inspected,Status\n';
    const rows = restrooms
      .map((r) => `"${r.zone}",${r.soapLevelPct}%,${r.paperTowelLevelPct}%,${r.sanitizerLevelPct}%,${r.cleanlinessScore}%,"${r.lastInspected}","${r.status}"`)
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_housekeeping_audit_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded Housekeeping Sanitation Audit CSV.', 'success', 'Audit Exported');
  };

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Sparkles size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Environmental Hygiene & Robotics
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Housekeeping Sanitation & Autonomous Scrubbers
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Touchless restroom dispenser IoT telemetry, autonomous robotic scrubber fleet tracking, and rapid slip hazard response dispatch.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setSpillModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs transition shadow-sm flex items-center gap-1.5"
          >
            <AlertTriangle size={14} />
            <span>Dispatch Spill Clean Crew</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/40 text-xs font-bold transition flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Sanitation Audit</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Average Hygiene Score"
          value="95.0%"
          change="Certified Hospital-Grade"
          icon={<ShieldCheck size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Robots Scrubbed Today"
          value="11,000 m²"
          change="Dual Autonomous Rovers"
          icon={<Bot size={18} />}
          color="gold"
        />
        <MetricCard
          title="Restrooms Monitored"
          value={`${restrooms.length} Suites`}
          change="IoT Dispenser Sensors"
          icon={<Droplets size={18} />}
          color="primary"
        />
        <MetricCard
          title="Spill Response Time"
          value="2.1 Mins"
          change="Rapid Mop Deployment"
          icon={<Clock size={18} />}
          color="emerald"
        />
      </div>

      {/* Autonomous Floor Scrubbers Telemetry */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Bot size={16} className="text-cyan-400" />
              <span>Autonomous Robotic Floor Scrubbers (Fleet Telemetry)</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Heavy-duty scrubbers with dual disc brushes and vacuum squeegee dryers</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {scrubBots.map((bot) => (
            <div
              key={bot.id}
              className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-3 transition flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-[#F5F5F5]">{bot.name}</h4>
                  <span className="text-[9px] font-black bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded-full">
                    {bot.status}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-[11px] pt-1 border-t border-[#2B2B2B]">
                  <div>
                    <span className="text-[#666666] block text-[10px]">Battery:</span>
                    <span className="font-bold text-emerald-400">{bot.batteryPct}% Nominal</span>
                  </div>
                  <div>
                    <span className="text-[#666666] block text-[10px]">Clean Water:</span>
                    <span className="font-bold text-cyan-400">{bot.cleanWaterTankLiters} Liters</span>
                  </div>
                  <div>
                    <span className="text-[#666666] block text-[10px]">Area Cleaned:</span>
                    <span className="font-bold text-[#D4AF37]">{bot.sqMetersScrubbedToday.toLocaleString()} m²</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Restroom Suites Telemetry Grid */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Droplets size={16} className="text-[#D4AF37]" />
              <span>Mall Restroom Suites & IoT Dispenser Telemetry</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Optical sensor monitoring for soap, paper towels, and antimicrobial foam</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {restrooms.map((rr) => (
            <div
              key={rr.id}
              className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-3 transition flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-xs text-[#F5F5F5]">{rr.zone}</h4>
                  <span
                    className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${
                      rr.status.includes('REPLENISHMENT')
                        ? 'bg-amber-600 text-white animate-pulse'
                        : 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/40'
                    }`}
                  >
                    {rr.status}
                  </span>
                </div>

                {/* Dispensers Level Bars */}
                <div className="space-y-1.5 text-[11px] pt-1 border-t border-[#2B2B2B]">
                  <div>
                    <div className="flex justify-between text-[#888888] mb-0.5 text-[10px]">
                      <span>Soap Cartridge:</span>
                      <span className="font-bold text-[#F5F5F5]">{rr.soapLevelPct}%</span>
                    </div>
                    <div className="w-full bg-[#2B2B2B] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-cyan-400 h-full rounded-full" style={{ width: `${rr.soapLevelPct}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[#888888] mb-0.5 text-[10px]">
                      <span>Paper Towel Roll:</span>
                      <span className="font-bold text-[#F5F5F5]">{rr.paperTowelLevelPct}%</span>
                    </div>
                    <div className="w-full bg-[#2B2B2B] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${rr.paperTowelLevelPct}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[#888888] mb-0.5 text-[10px]">
                      <span>Sanitizer Foam:</span>
                      <span className="font-bold text-[#F5F5F5]">{rr.sanitizerLevelPct}%</span>
                    </div>
                    <div className="w-full bg-[#2B2B2B] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-[#D4AF37] h-full rounded-full" style={{ width: `${rr.sanitizerLevelPct}%` }} />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-[#888888] pt-1">
                  <span>Score: <b className="text-emerald-400">{rr.cleanlinessScore}%</b></span>
                  <span>Inspected: {rr.lastInspected}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-[#2B2B2B]">
                <button
                  onClick={() => {
                    setSelectedRestroom(rr);
                    setCleanlinessScore(rr.cleanlinessScore);
                  }}
                  className="flex-1 py-1.5 rounded-xl bg-[#242424] hover:bg-[#2B2B2B] text-[#B8B8B8] hover:text-[#F5F5F5] border border-[#383838] text-xs font-bold transition flex items-center justify-center gap-1"
                >
                  <Sliders size={12} />
                  <span>Log Audit</span>
                </button>

                <button
                  onClick={() => handleReplenishDispensers(rr.id)}
                  className="px-3 py-1.5 rounded-xl bg-[#242424] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/30 text-xs font-bold transition flex items-center gap-1"
                >
                  <RotateCcw size={12} />
                  <span>Restock</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Restroom Audit Modal */}
      {selectedRestroom && (
        <Modal
          isOpen={!!selectedRestroom}
          onClose={() => setSelectedRestroom(null)}
          title={`Log Sanitation Inspection — ${selectedRestroom.zone}`}
          size="sm"
        >
          <form onSubmit={handleAuditSubmit} className="space-y-4 text-xs">
            <div>
              <div className="flex justify-between text-[#888888] mb-1">
                <span>Cleanliness Rating (%):</span>
                <span className="font-bold text-[#D4AF37]">{cleanlinessScore}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="100"
                value={cleanlinessScore}
                onChange={(e) => setCleanlinessScore(Number(e.target.value))}
                className="w-full accent-[#D4AF37]"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedRestroom(null)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Record Audit
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Spill Emergency Modal */}
      {spillModalOpen && (
        <Modal
          isOpen={spillModalOpen}
          onClose={() => setSpillModalOpen(false)}
          title="Dispatch Urgent Spill Clean Crew"
          size="sm"
        >
          <form onSubmit={handleDispatchSpillCrew} className="space-y-4 text-xs">
            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Spill Category / Substance
              </label>
              <select
                value={spillType}
                onChange={(e) => setSpillType(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              >
                <option value="Beverage / Soda Liquid Spill">Beverage / Soda Liquid Spill</option>
                <option value="Food Sauce / Grease Drop">Food Sauce / Grease Drop</option>
                <option value="Broken Glass Cosmetic Bottle">Broken Glass Cosmetic Bottle</option>
                <option value="Rainwater Ingress at Entrance">Rainwater Ingress at Entrance</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Location in Mall
              </label>
              <input
                type="text"
                required
                value={spillLocation}
                onChange={(e) => setSpillLocation(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSpillModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs transition"
              >
                Dispatch Mop Crew & Cones
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
