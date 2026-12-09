import test from 'node:test';
import assert from 'node:assert/strict';
import './setup.js';
import {
  valetParkingService,
  VALET_STATUSES,
  INITIAL_VALET_TICKETS
} from '../src/services/valetParkingService.js';

test('ValetParkingService initializes seeded tickets and validates intake fields', () => {
  const initial = valetParkingService.getValetTickets();
  assert.ok(initial.length >= INITIAL_VALET_TICKETS.length);

  assert.throws(
    () => valetParkingService.intakeVehicle({ customerName: '', vehicleModel: 'Audi Q8', licensePlate: 'CA-1122-XY' }),
    /Customer name is required/
  );
  assert.throws(
    () => valetParkingService.intakeVehicle({ customerName: 'Aria Lin', vehicleModel: 'Audi Q8', licensePlate: '!' }),
    /Invalid license plate format/
  );
});

test('ValetParkingService manages full intake -> retrieval -> curbside -> handover lifecycle', () => {
  const created = valetParkingService.intakeVehicle({
    customerName: 'Aria Lin',
    vehicleModel: 'Audi RS e-tron GT',
    licensePlate: 'tx-8812-ev'
  });
  assert.equal(created.licensePlate, 'TX-8812-EV');
  assert.equal(created.status, VALET_STATUSES.PARKED);

  const retrieved = valetParkingService.requestRetrieval(created.ticketNumber);
  assert.equal(retrieved.status, VALET_STATUSES.RETRIEVAL_REQUESTED);

  const curbside = valetParkingService.markAtCurbside(created.ticketNumber);
  assert.equal(curbside.status, VALET_STATUSES.AT_CURBSIDE);

  const completed = valetParkingService.completeHandover(created.ticketNumber);
  assert.equal(completed.status, VALET_STATUSES.COMPLETED);

  assert.equal(valetParkingService.requestRetrieval('VLT-NONEXISTENT'), null);

  const summary = valetParkingService.getValetSummary();
  assert.ok(summary.completedCount >= 1);
  assert.ok(summary.totalFeeRevenue > 0);
});
