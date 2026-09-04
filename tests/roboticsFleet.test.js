import './setup.js';
import { describe, it } from 'node:test';
import assert from 'node:assert';
import { INITIAL_ROBOT_FLEET, ROBOT_TYPES, ROBOT_STATUSES } from '../src/services/mallRoboticsFleetService.js';

describe('Autonomous Mobile Robotics (AMR) Fleet SCADA Service', () => {
  it('should initialize multi-robot fleet with valid types and battery levels', () => {
    assert.ok(Array.isArray(INITIAL_ROBOT_FLEET));
    assert.ok(INITIAL_ROBOT_FLEET.length >= 5);

    INITIAL_ROBOT_FLEET.forEach(bot => {
      assert.ok(bot.id, 'Robot must have an ID');
      assert.ok(bot.name, 'Robot must have a name');
      assert.ok(bot.batteryPct >= 0 && bot.batteryPct <= 100, 'Battery must be between 0 and 100');
      assert.ok(bot.coordinates.x >= 0 && bot.coordinates.y >= 0, 'Coordinates must be valid');
    });
  });

  it('should verify robot types and statuses definitions', () => {
    assert.strictEqual(ROBOT_TYPES.SCRUBBER, 'Autonomous Floor Scrubber');
    assert.strictEqual(ROBOT_TYPES.DELIVERY_ROVER, 'Indoor Delivery Rover');
    assert.strictEqual(ROBOT_STATUSES.EMERGENCY_STOP, 'Emergency E-Stop Engaged');
  });
});
