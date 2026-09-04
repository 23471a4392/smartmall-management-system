import './setup.js';
import { describe, it } from 'node:test';
import assert from 'node:assert';
import { WAYFINDING_LOCATIONS } from '../src/services/digitalWayfindingService.js';
import { TELECOM_CELL_NODES, FIBER_CIRCUITS } from '../src/services/mallTelecomNetworkService.js';
import { CINEMA_SHOWTIMES, CONCESSION_ITEMS } from '../src/services/mallCinemaBoxOfficeService.js';

describe('Wayfinding, Telecom Network & Cinema Box Office Services', () => {
  it('should verify digital wayfinding indoor landmarks and coordinates', () => {
    assert.ok(Array.isArray(WAYFINDING_LOCATIONS));
    assert.ok(WAYFINDING_LOCATIONS.length >= 10);
    
    WAYFINDING_LOCATIONS.forEach(loc => {
      assert.ok(loc.id, 'Location must have an ID');
      assert.ok(loc.name, 'Location must have a name');
      assert.ok(loc.floor, 'Location must have a floor');
    });
  });

  it('should verify telecom 5G DAS nodes and fiber circuits', () => {
    assert.ok(Array.isArray(TELECOM_CELL_NODES));
    assert.ok(Array.isArray(FIBER_CIRCUITS));
    assert.ok(TELECOM_CELL_NODES.length >= 4);
    assert.ok(FIBER_CIRCUITS.length >= 2);

    const primaryFiber = FIBER_CIRCUITS.find(c => c.circuitId === 'CIR-PRIMARY-10G');
    assert.ok(primaryFiber);
    assert.strictEqual(primaryFiber.bandwidthGbps, 10);
  });

  it('should verify cinema auditoriums and concessions catalog', () => {
    assert.ok(Array.isArray(CINEMA_SHOWTIMES));
    assert.ok(Array.isArray(CONCESSION_ITEMS));
    assert.ok(CINEMA_SHOWTIMES.length >= 2);
    assert.ok(CONCESSION_ITEMS.length >= 4);
  });
});
