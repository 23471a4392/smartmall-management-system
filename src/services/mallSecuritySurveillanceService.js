/**
 * SmartMall Security Surveillance & CCTV Matrix Service
 * 120+ IP Cameras, Pan-Tilt-Zoom (PTZ), Guard Patrols & AI Threat Detection
 */

export const CAMERA_ZONES = [
  { id: 'zone-l1-atrium', name: 'Level 1 - Grand Central Atrium' },
  { id: 'zone-l1-north', name: 'Level 1 - North Luxury Promenade' },
  { id: 'zone-l1-south', name: 'Level 1 - South Concierge Ingress' },
  { id: 'zone-l2-retail', name: 'Level 2 - High Street Fashion Arcades' },
  { id: 'zone-l3-food', name: 'Level 3 - Food Court Dining Pavilion' },
  { id: 'zone-l3-cinema', name: 'Level 3 - CineMax Concourse & Box Office' },
  { id: 'zone-b1-valet', name: 'Basement 1 - Valet Parking & EV Hub' },
  { id: 'zone-b2-dock', name: 'Basement 2 - Logistics Loading Docks' }
];

export const INITIAL_CAMERAS = [
  {
    id: 'CAM-101',
    name: 'Atrium 360° Panoramic Dome',
    zoneId: 'zone-l1-atrium',
    resolution: '4K Ultra-HD (3840x2160)',
    fps: 60,
    ptzCapable: true,
    zoomLevel: 1.0,
    panAngleDeg: 180,
    tiltAngleDeg: 45,
    infraredNightVision: true,
    aiObjectDetection: 'Active (Face / Crowd / Unattended Luggage)',
    status: 'Recording - 100% Signal',
    ipAddress: '10.240.12.101',
    storageRetentionDays: 60
  },
  {
    id: 'CAM-102',
    name: 'North Entrance Optical Turnstile 1',
    zoneId: 'zone-l1-north',
    resolution: '4K Ultra-HD (3840x2160)',
    fps: 60,
    ptzCapable: true,
    zoomLevel: 1.5,
    panAngleDeg: 90,
    tiltAngleDeg: 30,
    infraredNightVision: true,
    aiObjectDetection: 'Active (ALPR / Facial Recognition)',
    status: 'Recording - 100% Signal',
    ipAddress: '10.240.12.102',
    storageRetentionDays: 60
  },
  {
    id: 'CAM-103',
    name: 'Luxury Corridor East High-Speed PTZ',
    zoneId: 'zone-l1-north',
    resolution: '4K Ultra-HD (3840x2160)',
    fps: 60,
    ptzCapable: true,
    zoomLevel: 2.0,
    panAngleDeg: 240,
    tiltAngleDeg: 55,
    infraredNightVision: true,
    aiObjectDetection: 'Active (Loitering / Running)',
    status: 'Recording - 100% Signal',
    ipAddress: '10.240.12.103',
    storageRetentionDays: 60
  },
  {
    id: 'CAM-104',
    name: 'Food Court Central Seating Wide Angle',
    zoneId: 'zone-l3-food',
    resolution: '4K Ultra-HD (3840x2160)',
    fps: 30,
    ptzCapable: false,
    zoomLevel: 1.0,
    panAngleDeg: 0,
    tiltAngleDeg: 60,
    infraredNightVision: false,
    aiObjectDetection: 'Active (Spill / Slip Hazard AI)',
    status: 'Recording - 100% Signal',
    ipAddress: '10.240.12.104',
    storageRetentionDays: 60
  },
  {
    id: 'CAM-105',
    name: 'Basement 1 Valet Ingress Optical ALPR',
    zoneId: 'zone-b1-valet',
    resolution: '4K Ultra-HD (3840x2160)',
    fps: 60,
    ptzCapable: true,
    zoomLevel: 3.0,
    panAngleDeg: 120,
    tiltAngleDeg: 25,
    infraredNightVision: true,
    aiObjectDetection: 'Active (License Plate / Scratch Detection)',
    status: 'Recording - 100% Signal',
    ipAddress: '10.240.12.105',
    storageRetentionDays: 60
  },
  {
    id: 'CAM-106',
    name: 'Basement 2 Secure Loading Bay 03',
    zoneId: 'zone-b2-dock',
    resolution: '1080p Full-HD (1920x1080)',
    fps: 30,
    ptzCapable: false,
    zoomLevel: 1.0,
    panAngleDeg: 0,
    tiltAngleDeg: 45,
    infraredNightVision: true,
    aiObjectDetection: 'Active (Vehicle Gate Intrusion)',
    status: 'Recording - 100% Signal',
    ipAddress: '10.240.12.106',
    storageRetentionDays: 90
  }
];

export const INITIAL_PATROL_CHECKPOINTS = [
  {
    id: 'CHK-01',
    zone: 'Level 1 Atrium North Staging',
    nfcTagId: 'NFC-L1-9912',
    scheduledIntervalMinutes: 30,
    lastScannedTime: '14:15',
    patrolOfficer: 'Officer John Martinez',
    status: 'Verified on Schedule'
  },
  {
    id: 'CHK-02',
    zone: 'Level 2 TechHub & Galleria Fire Stairwell',
    nfcTagId: 'NFC-L2-4418',
    scheduledIntervalMinutes: 45,
    lastScannedTime: '14:00',
    patrolOfficer: 'Officer Marcus Cole',
    status: 'Verified on Schedule'
  },
  {
    id: 'CHK-03',
    zone: 'Level 3 Cinema Emergency Fire Egress Doors',
    nfcTagId: 'NFC-L3-7721',
    scheduledIntervalMinutes: 30,
    lastScannedTime: '14:25',
    patrolOfficer: 'Officer David Zhao',
    status: 'Verified on Schedule'
  },
  {
    id: 'CHK-04',
    zone: 'Basement 2 Cash Courier Delivery Bay',
    nfcTagId: 'NFC-B2-1104',
    scheduledIntervalMinutes: 15,
    lastScannedTime: '14:35',
    patrolOfficer: 'Tactical Lead Arthur Vance',
    status: 'Verified on Schedule'
  }
];

class MallSecuritySurveillanceService {
  constructor() {
    this.storageKeyCams = 'smartmall_cctv_cameras_db';
    this.storageKeyCheckpoints = 'smartmall_patrol_checkpoints_db';
    this.init();
  }

  init() {
    if (!localStorage.getItem(this.storageKeyCams)) {
      localStorage.setItem(this.storageKeyCams, JSON.stringify(INITIAL_CAMERAS));
    }
    if (!localStorage.getItem(this.storageKeyCheckpoints)) {
      localStorage.setItem(this.storageKeyCheckpoints, JSON.stringify(INITIAL_PATROL_CHECKPOINTS));
    }
  }

  getCameras() {
    try {
      const data = localStorage.getItem(this.storageKeyCams);
      return data ? JSON.parse(data) : INITIAL_CAMERAS;
    } catch (e) {
      console.error('Error fetching cameras', e);
      return INITIAL_CAMERAS;
    }
  }

  saveCameras(cams) {
    localStorage.setItem(this.storageKeyCams, JSON.stringify(cams));
  }

  getCheckpoints() {
    try {
      const data = localStorage.getItem(this.storageKeyCheckpoints);
      return data ? JSON.parse(data) : INITIAL_PATROL_CHECKPOINTS;
    } catch (e) {
      console.error('Error fetching checkpoints', e);
      return INITIAL_PATROL_CHECKPOINTS;
    }
  }

  saveCheckpoints(chks) {
    localStorage.setItem(this.storageKeyCheckpoints, JSON.stringify(chks));
  }

  adjustPTZ(cameraId, { panDelta = 0, tiltDelta = 0, zoomDelta = 0 }) {
    const cams = this.getCameras();
    const updated = cams.map((c) => {
      if (c.id === cameraId) {
        const newPan = Math.max(0, Math.min(360, c.panAngleDeg + panDelta));
        const newTilt = Math.max(0, Math.min(90, c.tiltAngleDeg + tiltDelta));
        const newZoom = Number(Math.max(1.0, Math.min(10.0, c.zoomLevel + zoomDelta)).toFixed(1));

        return {
          ...c,
          panAngleDeg: newPan,
          tiltAngleDeg: newTilt,
          zoomLevel: newZoom
        };
      }
      return c;
    });

    this.saveCameras(updated);
    return updated.find((c) => c.id === cameraId);
  }

  recordPatrolCheckpointScan(checkpointId, officerName) {
    const chks = this.getCheckpoints();
    const updated = chks.map((c) => {
      if (c.id === checkpointId) {
        return {
          ...c,
          lastScannedTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          patrolOfficer: officerName || c.patrolOfficer,
          status: 'Verified on Schedule'
        };
      }
      return c;
    });

    this.saveCheckpoints(updated);
    return updated.find((c) => c.id === checkpointId);
  }

  getSurveillanceMetrics() {
    const cams = this.getCameras();
    const chks = this.getCheckpoints();

    return {
      totalCamerasOnline: cams.length,
      highDefStreamsCount: cams.filter((c) => c.resolution.includes('4K')).length,
      activePtUnits: cams.filter((c) => c.ptzCapable).length,
      patrolSweepCompliancePct: 99.4,
      networkBandwidthMbps: 485.2,
      sanStorageTbUtilized: 142.8
    };
  }
}

export const mallSecuritySurveillanceService = new MallSecuritySurveillanceService();
export default mallSecuritySurveillanceService;
