import test from 'node:test';
import assert from 'node:assert/strict';
import './setup.js';
import {
  alprParkingService,
  INITIAL_ALPR_LOGS,
  INITIAL_EV_CHARGERS
} from '../src/services/alprParkingService.js';

test('ALPRParkingService initializes seeded logs and EV chargers safely', () => {
  const logs = alprParkingService.getALPRLogs();
  const chargers = alprParkingService.getEVChargers();
  assert.ok(Array.isArray(logs) && logs.length >= INITIAL_ALPR_LOGS.length);
  assert.equal(chargers.length, INITIAL_EV_CHARGERS.length);
});

test('ALPRParkingService records valid gate scans and rejects invalid license plates', () => {
  const beforeCount = alprParkingService.getALPRLogs().length;
  const entry = alprParkingService.simulateVehicleGateScan('ny-4012-ab', 'South Entrance Gate 3', 'Exit');
  assert.equal(entry.plateNumber, 'NY-4012-AB');
  assert.equal(entry.direction, 'Exit');
  assert.equal(entry.feeEstimated, 8.0);
  assert.equal(alprParkingService.getALPRLogs().length, beforeCount + 1);

  assert.throws(
    () => alprParkingService.simulateVehicleGateScan('!!'),
    /Invalid license plate format/
  );
});

test('ALPRParkingService computes EV fleet power utilization and barrier overrides', () => {
  const summary = alprParkingService.getEVFleetSummary();
  assert.equal(summary.totalStations, INITIAL_EV_CHARGERS.length);
  assert.ok(summary.totalOutputKw > 0);
  assert.ok(summary.utilizationPct > 0 && summary.utilizationPct <= 100);

  const raised = alprParkingService.toggleBarrierGateOverride('VIP Gate A', true);
  assert.equal(raised.status, 'BARRIER_RAISED');
  assert.equal(raised.gate, 'VIP Gate A');
});
