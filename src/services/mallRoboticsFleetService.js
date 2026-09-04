/**
 * SmartMall Autonomous Robotics Fleet Management & Telemetry Service
 * Autonomous Floor Scrubbing Bots, Security Patrol Drones, and Concierge Delivery Rovers
 */

export const ROBOT_TYPES = {
  SCRUBBER: 'Autonomous Floor Scrubber',
  SECURITY_DRONE: 'Aerial Patrol Drone',
  DELIVERY_ROVER: 'Indoor Delivery Rover',
  CONCIERGE_BOT: 'Interactive Guidance Bot'
};

export const ROBOT_STATUSES = {
  ACTIVE: 'Patrolling / Task Active',
  CHARGING: 'Docked at Charging Station',
  MAINTENANCE: 'Maintenance / Diagnostic Mode',
  RETURNING: 'Returning to Base Station',
  EMERGENCY_STOP: 'Emergency E-Stop Engaged'
};

export const INITIAL_ROBOT_FLEET = [
  {
    id: 'BOT-SCRUB-01',
    name: 'ScrubBot Alpha',
    type: ROBOT_TYPES.SCRUBBER,
    floor: 'L1',
    assignedZone: 'Level 1 - Grand Central Atrium',
    batteryPct: 88,
    waterTankPct: 74,
    detergentPct: 82,
    cleanedAreaSqM: 3420,
    lidarStatus: 'Nominal 360° FOV',
    currentSpeedMps: 0.8,
    status: ROBOT_STATUSES.ACTIVE,
    coordinates: { x: 42.5, y: 68.2 },
    currentTask: 'Sanitizing Main Promenade Corridor'
  },
  {
    id: 'BOT-SCRUB-02',
    name: 'ScrubBot Beta',
    type: ROBOT_TYPES.SCRUBBER,
    floor: 'L2',
    assignedZone: 'Level 2 - High Street Fashion Galleria',
    batteryPct: 94,
    waterTankPct: 90,
    detergentPct: 88,
    cleanedAreaSqM: 4150,
    lidarStatus: 'Nominal 360° FOV',
    currentSpeedMps: 0.9,
    status: ROBOT_STATUSES.ACTIVE,
    coordinates: { x: 55.1, y: 34.8 },
    currentTask: 'Buffing Marble Flooring around Skybridge'
  },
  {
    id: 'BOT-ROVER-01',
    name: 'MallBot Courier 1',
    type: ROBOT_TYPES.DELIVERY_ROVER,
    floor: 'L3',
    assignedZone: 'Level 3 - Food Court to Cinema',
    batteryPct: 62,
    payloadKg: 4.8,
    maxPayloadKg: 25.0,
    deliveriesCompleted: 38,
    lidarStatus: 'Stereo Depth Active',
    currentSpeedMps: 1.2,
    status: ROBOT_STATUSES.ACTIVE,
    coordinates: { x: 78.4, y: 52.0 },
    currentTask: 'Delivering Gourmet Bento to Cinema Suite 3'
  },
  {
    id: 'BOT-DRONE-01',
    name: 'AeroGuard SkyWatch',
    type: ROBOT_TYPES.SECURITY_DRONE,
    floor: 'L1-L3 Atrium',
    assignedZone: 'Central Oculus Vertical Void',
    batteryPct: 45,
    altitudeM: 14.5,
    thermalCameraActive: true,
    lidarStatus: 'Optical Flow Stable',
    currentSpeedMps: 2.1,
    status: ROBOT_STATUSES.ACTIVE,
    coordinates: { x: 50.0, y: 50.0 },
    currentTask: 'Aerial Skylight Structural Inspection'
  },
  {
    id: 'BOT-GUIDE-01',
    name: 'ConciergeBot Neo',
    type: ROBOT_TYPES.CONCIERGE_BOT,
    floor: 'L1',
    assignedZone: 'North Entrance Information Desk',
    batteryPct: 100,
    screenActive: true,
    interactionsToday: 142,
    lidarStatus: 'Voice & Gesture Tracking',
    currentSpeedMps: 0.0,
    status: ROBOT_STATUSES.CHARGING,
    coordinates: { x: 22.0, y: 15.0 },
    currentTask: 'Docked / Welcoming Guests at Main Foyer'
  }
];

class MallRoboticsFleetService {
  constructor() {
    this.storageKey = 'smartmall_robotics_fleet_db';
    this.init();
  }

  init() {
    if (typeof localStorage !== 'undefined') {
      if (!localStorage.getItem(this.storageKey)) {
        localStorage.setItem(this.storageKey, JSON.stringify(INITIAL_ROBOT_FLEET));
      }
    }
  }

  getFleet() {
    if (typeof localStorage !== 'undefined') {
      try {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : INITIAL_ROBOT_FLEET;
      } catch (e) {
        console.error('Error loading robotics fleet', e);
        return INITIAL_ROBOT_FLEET;
      }
    }
    return INITIAL_ROBOT_FLEET;
  }

  saveFleet(fleet) {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(this.storageKey, JSON.stringify(fleet));
    }
  }

  dispatchTask(botId, newTask) {
    const fleet = this.getFleet();
    const updated = fleet.map(bot => {
      if (bot.id === botId) {
        return {
          ...bot,
          currentTask: newTask,
          status: ROBOT_STATUSES.ACTIVE
        };
      }
      return bot;
    });
    this.saveFleet(updated);
    return updated;
  }

  returnToDock(botId) {
    const fleet = this.getFleet();
    const updated = fleet.map(bot => {
      if (bot.id === botId) {
        return {
          ...bot,
          currentTask: 'Returning to Automated Fast-Charging Bay',
          status: ROBOT_STATUSES.RETURNING
        };
      }
      return bot;
    });
    this.saveFleet(updated);
    return updated;
  }

  triggerEmergencyStop() {
    const fleet = this.getFleet();
    const updated = fleet.map(bot => ({
      ...bot,
      currentSpeedMps: 0.0,
      status: ROBOT_STATUSES.EMERGENCY_STOP,
      currentTask: 'EMERGENCY STOP HALTED - Safety Brakes Engaged'
    }));
    this.saveFleet(updated);
    return updated;
  }

  resumeAllRobots() {
    const fleet = this.getFleet();
    const updated = fleet.map(bot => ({
      ...bot,
      status: ROBOT_STATUSES.ACTIVE,
      currentTask: 'Autonomous Patrol & Task Resumed'
    }));
    this.saveFleet(updated);
    return updated;
  }
}

export const mallRoboticsFleetService = new MallRoboticsFleetService();
export default mallRoboticsFleetService;
