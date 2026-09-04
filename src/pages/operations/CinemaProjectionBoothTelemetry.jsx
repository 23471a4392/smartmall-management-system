import React, { useState } from 'react';
import {
  Film,
  Tv,
  Activity,
  CheckCircle2,
  Clock,
  Download,
  RotateCcw,
  Sliders,
  ShieldCheck,
  Zap,
  Volume2,
  Key,
  Play
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import { useNotification } from '../../context/NotificationContext';

export default function CinemaProjectionBoothTelemetry() {
  const { showToast } = useNotification();

  const [projectors, setProjectors] = useState([
    {
      id: 'PRJ-IMAX-01',
      auditorium: 'Auditorium 1 — Grand IMAX Laser',
      model: 'Christie CP4450-RGB Pure Laser Projector',
      laserHours: 4210,
      maxLaserHours: 30000,
      liquidCoolingTempC: 21.4,
      lumensOutput: 55000,
      audioProcessor: 'Dolby Atmos CP950 (64-Channel)',
      audioDecibelsDb: 84.5,
      dcpIngestStatus: 'KDM Cryptographic Key Active (Dune Part Two)',
      status: 'Broadcasting in 4K Laser'
    },
    {
      id: 'PRJ-DOLBY-02',
      auditorium: 'Auditorium 2 — Dolby Cinema Prime',
      model: 'Dual Christie 4K Laser HDR Setup',
      laserHours: 2890,
      maxLaserHours: 30000,
      liquidCoolingTempC: 22.1,
      lumensOutput: 48000,
      audioProcessor: 'Dolby Atmos CP950 (64-Channel)',
      audioDecibelsDb: 82.0,
      dcpIngestStatus: 'KDM Key Active (Gladiator II)',
      status: 'Broadcasting in 4K Laser'
    }
  ]);

  const [calibratingId, setCalibratingId] = useState(null);

  const handleAudioCalibration = (prjId, aud) => {
    setCalibratingId(prjId);
    showToast(`Broadcasting pink noise burst in ${aud}... Calibrating 64-channel Dolby Atmos array.`, 'info', 'Calibration Started');

    setTimeout(() => {
      setCalibratingId(null);
      showToast(`Acoustic pink noise test PASSED for ${aud}! Decibel level equalized at 85.0 dBC reference level.`, 'success', 'Audio Equalized');
    }, 1800);
  };

  const handleExportCSV = () => {
    const headers = 'Projector ID,Auditorium,Model,Laser Hours,Chiller Temp C,Lumens,Audio Processor,Status\n';
    const rows = projectors
      .map((p) => `"${p.id}","${p.auditorium}","${p.model}",${p.laserHours},${p.liquidCoolingTempC}°C,${p.lumensOutput},"${p.audioProcessor}","${p.status}"`)
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_projection_telemetry_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded Cinema Projection & Dolby Atmos Telemetry CSV.', 'success', 'Telemetry Exported');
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
              CineMax Projection Booth Master Control
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            IMAX Laser Projector & Dolby Atmos Telemetry
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Pure laser RGB engine telemetry, closed-loop liquid cooling temperatures, Dolby CP950 acoustic calibration, and SMPTE digital package decryption.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Booth Telemetry</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Active Projectors"
          value="12 Laser Units"
          change="All Christie RGB Pure Laser"
          icon={<Tv size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Avg Chiller Loop Temp"
          value="21.8°C"
          change="Optimal Laser Stability"
          icon={<Activity size={18} />}
          color="primary"
        />
        <MetricCard
          title="Dolby Reference Level"
          value="85.0 dBC"
          change="SMPTE Cinema Standard"
          icon={<Volume2 size={18} />}
          color="gold"
        />
        <MetricCard
          title="KDM Decryption Keys"
          value="100% Valid"
          change="Zero Expired Key Blocks"
          icon={<Key size={18} />}
          color="emerald"
        />
      </div>

      {/* Projector Racks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projectors.map((prj) => (
          <div
            key={prj.id}
            className="p-5 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-4 transition flex flex-col justify-between shadow-sm"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono font-black text-xs text-[#D4AF37] bg-[#242424] px-2.5 py-0.5 rounded border border-[#C9A227]/30">
                  {prj.id}
                </span>
                <span className="text-[9px] font-black bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded-full uppercase">
                  {prj.status}
                </span>
              </div>

              <h4 className="font-bold text-sm text-[#F5F5F5]">{prj.auditorium}</h4>
              <p className="text-[11px] text-[#888888]">{prj.model}</p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs pt-1 border-t border-[#2B2B2B]">
                <div className="p-2 rounded-xl bg-[#242424] border border-[#383838]">
                  <span className="text-[10px] text-[#888888] block">Laser Lumens:</span>
                  <span className="font-bold text-[#D4AF37]">{prj.lumensOutput.toLocaleString()} Lumens</span>
                </div>
                <div className="p-2 rounded-xl bg-[#242424] border border-[#383838]">
                  <span className="text-[10px] text-[#888888] block">Chiller Liquid:</span>
                  <span className="font-bold text-cyan-400">{prj.liquidCoolingTempC}°C Nominal</span>
                </div>
                <div className="p-2 rounded-xl bg-[#242424] border border-[#383838]">
                  <span className="text-[10px] text-[#888888] block">Laser Engine Life:</span>
                  <span className="font-bold text-emerald-400">{((prj.laserHours / prj.maxLaserHours) * 100).toFixed(1)}% Used</span>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-[#242424] border border-[#383838] text-[11px] space-y-0.5">
                <div>Processor: <b className="text-[#F5F5F5]">{prj.audioProcessor}</b></div>
                <div>Decryption: <b className="text-emerald-400 font-mono">{prj.dcpIngestStatus}</b></div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-[#2B2B2B]">
              <button
                disabled={calibratingId === prj.id}
                onClick={() => handleAudioCalibration(prj.id, prj.auditorium)}
                className="w-full py-2.5 rounded-xl bg-[#242424] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/30 text-xs font-bold transition flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                {calibratingId === prj.id ? (
                  <>
                    <RotateCcw size={13} className="animate-spin" />
                    <span>Equalizing Dolby Atmos 64-Channel Array...</span>
                  </>
                ) : (
                  <>
                    <Volume2 size={13} />
                    <span>Run Audio Calibration & Pink Noise Sweep</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
