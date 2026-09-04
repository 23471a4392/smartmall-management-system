import './setup.js';
import { describe, it } from 'node:test';
import assert from 'node:assert';
import { ZONES, SENSOR_TYPES, SENSOR_STATUSES } from '../src/services/mallIoTDataService.js';

describe('SmartMall IoT BMS SCADA Telemetry Engine', () => {
  it('should verify all 9 facility zones are initialized with telemetry', () => {
    assert.ok(Array.isArray(ZONES));
    assert.strictEqual(ZONES.length, 9);
    
    const atrium = ZONES.find(z => z.id === 'zone-l1-atrium');
    assert.ok(atrium);
    assert.strictEqual(atrium.name, 'Level 1 - Grand Central Atrium');
  });

  it('should verify sensor types and status definitions', () => {
    assert.strictEqual(SENSOR_TYPES.TEMPERATURE, 'temperature');
    assert.strictEqual(SENSOR_TYPES.AQI, 'air_quality_index');
    assert.strictEqual(SENSOR_STATUSES.OPTIMAL, 'Optimal');
    assert.strictEqual(SENSOR_STATUSES.CRITICAL, 'Critical');
  });
});
