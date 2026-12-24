import test from 'node:test';
import assert from 'node:assert/strict';
import { clearArrestEvent, deliverPendingArrestEvent } from '../arrest-events.js';

const event = { id: 'event-1', roundId: '123456:4', characterId: 'animal-fox', startsAt: 1234 };

test('resume delivery targets only the reconnecting socket and preserves the arrest event', () => {
  const room = { code: '123456', round: 4, phase: 'result', arrestEvent: event };
  const received = [];
  const reconnectingSocket = { emit: (...args) => received.push(args) };
  assert.equal(deliverPendingArrestEvent(room, reconnectingSocket), true);
  assert.deepEqual(received, [['arrestEvent', event]]);
  assert.equal(room.arrestEvent, event);
});

test('pending event is not delivered outside its current result round', () => {
  const room = { code: '123456', round: 5, phase: 'result', arrestEvent: event };
  let count = 0;
  const socket = { emit: () => count++ };
  assert.equal(deliverPendingArrestEvent(room, socket), false);
  room.round = 4;
  room.phase = 'describe';
  assert.equal(deliverPendingArrestEvent(room, socket), false);
  assert.equal(count, 0);
});

test('new round clears the previous arrest event', () => {
  const room = { arrestEvent: event };
  clearArrestEvent(room);
  assert.equal(room.arrestEvent, null);
});
