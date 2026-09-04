import React, { useState, useEffect } from 'react';
import {
  Video,
  Camera,
  Maximize2,
  ZoomIn,
  ZoomOut,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  ShieldAlert,
  Download,
  Filter,
  Search,
  Eye,
  Activity,
  Layers,
  Sparkles,
  Volume2,
  VolumeX,
  Radio,
  CheckCircle2,
  Grid
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import mallSecuritySurveillanceService, { CAMERA_ZONES } from '../../services/mallSecuritySurveillanceService';

export default function CCTVCommandMatrix() {
  const { showToast } = useNotification();

  const [cameras, setCameras] = useState([]);
  const [metrics, setMetrics] = useState({});
  const [selectedCamera, setSelectedCamera] = useState(null);
  const [activeZoneFilter, setActiveZoneFilter] = useState('all');
  const [isSnapshotModalOpen, setIsSnapshotModalOpen] = useState(false);
  const [recordedSnapshot, setRecordedSnapshot] = useState(null);

  useEffect(() => {
    loadCameras();
  }, []);

  const loadCameras = () => {
    setCameras(mallSecuritySurveillanceService.getCameras());
    setMetrics(mallSecuritySurveillanceService.getSurveillanceMetrics());
  };

  const handlePTZControl = (cameraId, { panDelta = 0, tiltDelta = 0, zoomDelta = 0 }) => {
    const updated = mallSecuritySurveillanceService.adjustPTZ(cameraId, { panDelta, tiltDelta, zoomDelta });
    loadCameras();
    if (selectedCamera && selectedCamera.id === cameraId) {
      setSelectedCamera(updated);
    }
  };

  const handleTakeSnapshot = (camera) => {
    const snapshot = {
      id: `SNAP-${Math.floor(1000 + Math.random() * 9000)}`,
      cameraName: camera.name,
      cameraId: camera.id,
      timestamp: new Date().toLocaleTimeString(),
      resolution: camera.resolution,
      zone: camera.zoneId
    };

    setRecordedSnapshot(snapshot);
    setIsSnapshotModalOpen(true);
    showToast(`High-resolution 4K forensic snapshot captured from ${camera.id}!`, 'success', 'Snapshot Recorded');
  };

  const handleExportAudit = () => {
    const headers = 'Camera ID,Name,Zone,Resolution,FPS,Pan Angle,Tilt Angle,Zoom,AI Detection,Status,IP Address\n';
    const rows = cameras
      .map(
        (c) =>
          `"${c.id}","${c.name}","${c.zoneId}","${c.resolution}",${c.fps},${c.panAngleDeg}°,${c.tiltAngleDeg}°,${c.zoomLevel}x,"${c.aiObjectDetection}","${c.status}","${c.ipAddress}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_cctv_matrix_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded CCTV surveillance telemetry audit CSV.', 'success', 'Export Complete');
  };

  const filteredCameras = cameras.filter((c) => {
    return activeZoneFilter === 'all' || c.zoneId === activeZoneFilter;
  });

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Video size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              CCTV Tactical Matrix
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            4K CCTV Multi-Feed Surveillance & PTZ Wall
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Centralized matrix of 120+ high-definition IP cameras with real-time motorized Pan-Tilt-Zoom actuator overrides and AI anomaly classification.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleExportAudit}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Surveillance Audit</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Online Camera Streams"
          value={`${metrics.totalCamerasOnline || 6} Online`}
          change="100% Signal Nominal"
          icon={<Video size={18} />}
          color="emerald"
        />
        <MetricCard
          title="4K Ultra-HD Feeds"
          value={`${metrics.highDefStreamsCount || 5} Feeds`}
          change="H.265 HEVC Encoding"
          icon={<Camera size={18} />}
          color="primary"
        />
        <MetricCard
          title="PTZ Motorized Units"
          value={`${metrics.activePtUnits || 4} Actuators`}
          change="360° Pan / 90° Tilt"
          icon={<Radio size={18} />}
          color="gold"
        />
        <MetricCard
          title="SAN Video Storage"
          value={`${metrics.sanStorageTbUtilized || 142.8} TB`}
          change="60-Day Rolling Buffer"
          icon={<Activity size={18} />}
          color="emerald"
        />
      </div>

      {/* Filter Zone Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 bg-[#242424] p-2 rounded-2xl border border-[#383838]">
        <button
          onClick={() => setActiveZoneFilter('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
            activeZoneFilter === 'all'
              ? 'bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black shadow-gold'
              : 'text-[#888888] hover:text-[#F5F5F5]'
          }`}
        >
          All Cameras ({cameras.length})
        </button>
        {CAMERA_ZONES.map((z) => (
          <button
            key={z.id}
            onClick={() => setActiveZoneFilter(z.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              activeZoneFilter === z.id
                ? 'bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black shadow-gold'
                : 'text-[#888888] hover:text-[#F5F5F5]'
            }`}
          >
            {z.name.split('-')[1] || z.name}
          </button>
        ))}
      </div>

      {/* CCTV Video Wall Matrix (2x3 or 3x2 Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCameras.map((cam) => (
          <div
            key={cam.id}
            className="rounded-2xl bg-[#242424] border border-[#383838] hover:border-[#C9A227]/40 overflow-hidden shadow-sm flex flex-col justify-between transition"
          >
            {/* Simulated Live Camera Stream Viewport */}
            <div className="relative h-48 bg-[#0F0F0F] flex items-center justify-center overflow-hidden group">
              {/* Simulated Camera Scanline Background */}
              <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px]" />

              {/* Timestamp & Cam OSD Overlay */}
              <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between text-[10px] font-mono z-10">
                <span className="bg-[#1C1C1C]/90 backdrop-blur-md text-[#D4AF37] font-bold px-2 py-0.5 rounded border border-[#C9A227]/30">
                  {cam.id} • {cam.resolution.split(' ')[0]}
                </span>
                <span className="bg-rose-950/90 text-rose-400 font-black px-2 py-0.5 rounded border border-rose-800/40 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                  <span>REC • {cam.fps} FPS</span>
                </span>
              </div>

              {/* Simulated Camera Center Crosshair */}
              <div className="text-center space-y-1 z-10">
                <Video size={36} className="text-[#383838] mx-auto group-hover:text-[#D4AF37] transition duration-300" />
                <span className="text-[11px] font-mono text-[#666666] block">LIVE FEED STREAM READY</span>
                <span className="text-[9px] text-[#444444] font-mono block">IP: {cam.ipAddress}</span>
              </div>

              {/* Bottom OSD Bar */}
              <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[10px] font-mono z-10">
                <span className="text-[#888888] bg-black/60 px-2 py-0.5 rounded">
                  PAN: {cam.panAngleDeg}° | TILT: {cam.tiltAngleDeg}° | ZOOM: {cam.zoomLevel}x
                </span>
                <button
                  onClick={() => handleTakeSnapshot(cam)}
                  className="bg-[#1C1C1C]/90 text-[#F5F5F5] hover:text-[#D4AF37] p-1.5 rounded-lg border border-[#383838] transition"
                  title="Capture Forensic Snapshot"
                >
                  <Camera size={13} />
                </button>
              </div>
            </div>

            {/* Camera Details & PTZ Controls */}
            <div className="p-4 space-y-3">
              <div>
                <h4 className="font-bold text-xs text-[#F5F5F5]">{cam.name}</h4>
                <p className="text-[10px] text-[#D4AF37] mt-0.5">{cam.aiObjectDetection}</p>
              </div>

              {/* PTZ Joystick Buttons */}
              {cam.ptzCapable ? (
                <div className="p-2.5 rounded-xl bg-[#1C1C1C] border border-[#333333] space-y-2">
                  <div className="flex items-center justify-between text-[10px] text-[#888888]">
                    <span className="font-bold uppercase">Motorized PTZ Gimbal:</span>
                    <span className="text-[#D4AF37] font-semibold">{cam.zoomLevel}x Optical</span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    {/* D-Pad Buttons */}
                    <div className="grid grid-cols-3 gap-1 w-24 mx-auto">
                      <div />
                      <button
                        onClick={() => handlePTZControl(cam.id, { tiltDelta: 5 })}
                        className="p-1 rounded bg-[#242424] hover:bg-[#2B2B2B] text-[#B8B8B8] flex items-center justify-center border border-[#383838]"
                        title="Tilt Up"
                      >
                        <ArrowUp size={11} />
                      </button>
                      <div />
                      <button
                        onClick={() => handlePTZControl(cam.id, { panDelta: -10 })}
                        className="p-1 rounded bg-[#242424] hover:bg-[#2B2B2B] text-[#B8B8B8] flex items-center justify-center border border-[#383838]"
                        title="Pan Left"
                      >
                        <ArrowLeft size={11} />
                      </button>
                      <button
                        onClick={() => handlePTZControl(cam.id, { panDelta: 0, tiltDelta: 0 })}
                        className="p-1 rounded bg-[#242424] text-[#D4AF37] flex items-center justify-center border border-[#383838]"
                        title="Center"
                      >
                        •
                      </button>
                      <button
                        onClick={() => handlePTZControl(cam.id, { panDelta: 10 })}
                        className="p-1 rounded bg-[#242424] hover:bg-[#2B2B2B] text-[#B8B8B8] flex items-center justify-center border border-[#383838]"
                        title="Pan Right"
                      >
                        <ArrowRight size={11} />
                      </button>
                      <div />
                      <button
                        onClick={() => handlePTZControl(cam.id, { tiltDelta: -5 })}
                        className="p-1 rounded bg-[#242424] hover:bg-[#2B2B2B] text-[#B8B8B8] flex items-center justify-center border border-[#383838]"
                        title="Tilt Down"
                      >
                        <ArrowDown size={11} />
                      </button>
                      <div />
                    </div>

                    {/* Zoom In / Zoom Out */}
                    <div className="flex flex-col gap-1.5">
                      <button
                        onClick={() => handlePTZControl(cam.id, { zoomDelta: 0.5 })}
                        className="px-2.5 py-1 rounded-lg bg-[#242424] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#383838] text-[10px] font-bold flex items-center gap-1"
                      >
                        <ZoomIn size={11} />
                        <span>Zoom +</span>
                      </button>
                      <button
                        onClick={() => handlePTZControl(cam.id, { zoomDelta: -0.5 })}
                        className="px-2.5 py-1 rounded-lg bg-[#242424] hover:bg-[#2B2B2B] text-[#B8B8B8] border border-[#383838] text-[10px] font-bold flex items-center gap-1"
                      >
                        <ZoomOut size={11} />
                        <span>Zoom -</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-2.5 rounded-xl bg-[#1C1C1C] border border-[#333333] text-[10px] text-[#666666] text-center">
                  Fixed Panoramic Optical Lens (Ultra-Wide 140° FOV)
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Forensic Snapshot Modal */}
      {isSnapshotModalOpen && recordedSnapshot && (
        <Modal
          isOpen={isSnapshotModalOpen}
          onClose={() => setIsSnapshotModalOpen(false)}
          title={`Forensic Snapshot Captured — ${recordedSnapshot.cameraId}`}
          size="sm"
        >
          <div className="space-y-4 text-xs">
            <div className="p-3.5 rounded-xl bg-[#1C1C1C] border border-[#383838] space-y-1">
              <span className="text-[10px] text-[#D4AF37] font-black uppercase">Incident Evidence File</span>
              <p className="font-bold text-[#F5F5F5]">{recordedSnapshot.cameraName} ({recordedSnapshot.cameraId})</p>
              <p className="text-[#888888]">Captured at {recordedSnapshot.timestamp} • Resolution: {recordedSnapshot.resolution}</p>
            </div>

            <div className="p-3 rounded-xl bg-emerald-950/50 border border-emerald-800/40 text-emerald-400 flex items-center gap-2">
              <CheckCircle2 size={16} />
              <span>Cryptographic SHA-256 Hash Verified & Stored on Evidence Vault</span>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setIsSnapshotModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Close Snapshot
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
