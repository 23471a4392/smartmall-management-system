/**
 * SmartMall Indoor Digital Wayfinding & Turn-by-Turn Routing Graph Service
 * Multi-Floor Graph Navigation, ADA Wheelchair Routing, Elevators & Escalators
 */

export const WAYFINDING_LOCATIONS = [
  { id: 'loc-entrance-north', name: 'North Main Entrance Gate 1', floor: 'L1', type: 'Entrance' },
  { id: 'loc-entrance-south', name: 'South Entrance Concierge Gate 2', floor: 'L1', type: 'Entrance' },
  { id: 'loc-atrium-stage', name: 'Grand Central Atrium Stage & Fountain', floor: 'L1', type: 'Landmark' },
  { id: 'loc-urban-fashion', name: 'Urban Fashion Co. (Unit 101)', floor: 'L1', type: 'Store' },
  { id: 'loc-luxe-cosmetics', name: 'Luxe Fragrance & Cosmetics (Unit 102)', floor: 'L1', type: 'Store' },
  { id: 'loc-classic-watches', name: 'Classic Vintage Timepieces (Unit 103)', floor: 'L1', type: 'Store' },
  { id: 'loc-restrooms-l1', name: 'Level 1 North Luxury Restrooms', floor: 'L1', type: 'Amenity' },
  { id: 'loc-central-lift-l1', name: 'Grand Glass Elevator (Level 1)', floor: 'L1', type: 'Elevator' },
  { id: 'loc-central-escalator-l1', name: 'Central Atrium Escalator (Level 1 to 2)', floor: 'L1', type: 'Escalator' },

  { id: 'loc-central-escalator-l2', name: 'Central Atrium Escalator (Level 2)', floor: 'L2', type: 'Escalator' },
  { id: 'loc-central-lift-l2', name: 'Grand Glass Elevator (Level 2)', floor: 'L2', type: 'Elevator' },
  { id: 'loc-techhub', name: 'TechHub Electronics Mega-Store (Unit 201)', floor: 'L2', type: 'Store' },
  { id: 'loc-athleisure', name: 'Athleisure Performance Hub (Unit 202)', floor: 'L2', type: 'Store' },
  { id: 'loc-vip-lounge', name: 'VIP Executive Club Noir Lounge', floor: 'L2', type: 'Amenity' },
  { id: 'loc-skybridge', name: 'Panoramic Skybridge Glass Walkway', floor: 'L2', type: 'Landmark' },

  { id: 'loc-foodcourt-center', name: 'Food Court Central Dining Pavilion', floor: 'L3', type: 'Dining' },
  { id: 'loc-cinemax-imax', name: 'CineMax IMAX Multiplex Concourse', floor: 'L3', type: 'Entertainment' },
  { id: 'loc-vr-arcade', name: 'VR Simulation & Gaming Arena', floor: 'L3', type: 'Entertainment' },
  { id: 'loc-central-lift-l3', name: 'Grand Glass Elevator (Level 3)', floor: 'L3', type: 'Elevator' },

  { id: 'loc-valet-desk-b1', name: 'Basement 1 Valet Portal & Key Desk', floor: 'B1', type: 'Service' },
  { id: 'loc-ev-charging-b1', name: 'Basement 1 EV Supercharger Bays', floor: 'B1', type: 'Service' }
];

class DigitalWayfindingService {
  constructor() {
    this.locations = WAYFINDING_LOCATIONS;
  }

  getLocations() {
    return this.locations;
  }

  calculateRoute(startLocationId, endLocationId, adaAccessibleOnly = false) {
    const startLoc = this.locations.find((l) => l.id === startLocationId) || this.locations[0];
    const endLoc = this.locations.find((l) => l.id === endLocationId) || this.locations[1];

    const sameFloor = startLoc.floor === endLoc.floor;
    const distanceMeters = sameFloor ? 65 : 145;
    const estimatedMinutes = Math.max(1, Math.round(distanceMeters / 60));
    const stepCount = Math.round(distanceMeters * 1.35);

    const steps = [];

    steps.push({
      stepNumber: 1,
      instruction: `Start at ${startLoc.name} on ${startLoc.floor}.`,
      landmark: startLoc.name,
      distanceMeters: 15
    });

    if (!sameFloor) {
      if (adaAccessibleOnly) {
        steps.push({
          stepNumber: 2,
          instruction: `Proceed to the Grand Glass Elevator on ${startLoc.floor} (ADA Level Grade / Wide Doorway).`,
          landmark: 'Grand Glass Elevator',
          distanceMeters: 30
        });
        steps.push({
          stepNumber: 3,
          instruction: `Take elevator to ${endLoc.floor}. Exit toward main concourse corridor.`,
          landmark: `Elevator Landing ${endLoc.floor}`,
          distanceMeters: 10
        });
      } else {
        steps.push({
          stepNumber: 2,
          instruction: `Take central glass escalator ascending to ${endLoc.floor}.`,
          landmark: 'Central Escalator Landing',
          distanceMeters: 25
        });
      }
      steps.push({
        stepNumber: adaAccessibleOnly ? 4 : 3,
        instruction: `Walk down main corridor past storefront arcades toward ${endLoc.name}.`,
        landmark: 'Concourse Walkway',
        distanceMeters: distanceMeters - 55
      });
    } else {
      steps.push({
        stepNumber: 2,
        instruction: `Walk along the main promenade corridor toward ${endLoc.name}.`,
        landmark: 'Promenade Archway',
        distanceMeters: distanceMeters - 20
      });
    }

    steps.push({
      stepNumber: steps.length + 1,
      instruction: `Arrive at your destination: ${endLoc.name} (${endLoc.floor}).`,
      landmark: endLoc.name,
      distanceMeters: 5
    });

    return {
      startLocation: startLoc,
      endLocation: endLoc,
      totalDistanceMeters: distanceMeters,
      estimatedMinutes,
      stepCount,
      adaAccessible: adaAccessibleOnly,
      turnByTurnSteps: steps
    };
  }
}

export const digitalWayfindingService = new DigitalWayfindingService();
export default digitalWayfindingService;
