const assert = require('node:assert/strict');
const booking = require('../lib/event-booking');

const previous = {
  release: process.env.LEGAL_PAYMENT_RELEASED,
  events: process.env.LEGAL_RELEASE_EVENTS,
  deepRest: process.env.DEEP_REST_BOOKING_ENABLED
};
delete process.env.LEGAL_PAYMENT_RELEASED;
delete process.env.LEGAL_RELEASE_EVENTS;
delete process.env.DEEP_REST_BOOKING_ENABLED;
assert.equal(booking.directBookingEnabled(), false, 'Event checkout must be off by default');
process.env.LEGAL_PAYMENT_RELEASED = 'true';
process.env.LEGAL_RELEASE_EVENTS = 'true';
process.env.DEEP_REST_BOOKING_ENABLED = 'true';
assert.equal(booking.directBookingEnabled(), true, 'Event checkout needs all three explicit releases');
assert.deepEqual(booking.option('single'), { cents: 2800, seats: 1, de: 'Einzelplatz', en: 'Single ticket' });
assert.deepEqual(booking.option('pair'), { cents: 5000, seats: 2, de: 'Bring a Friend · zwei Plätze', en: 'Bring a Friend · two places' });
assert.equal(booking.option('anything-else'), null, 'Unknown ticket choices must not be accepted');
assert.equal(booking.checkoutPath('de', 'ticket=single'), '/events/deep-rest/book/?ticket=single&lang=de');
assert.equal(booking.checkoutPath('en'), '/events/deep-rest/book/?lang=en');

for (const [key, value] of Object.entries(previous)) {
  const environmentKey = key === 'release' ? 'LEGAL_PAYMENT_RELEASED' : key === 'events' ? 'LEGAL_RELEASE_EVENTS' : 'DEEP_REST_BOOKING_ENABLED';
  if (value === undefined) delete process.env[environmentKey]; else process.env[environmentKey] = value;
}
console.log('Event booking release and ticket configuration tests passed.');
