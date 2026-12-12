const crypto = require('node:crypto');

const EVENT_KEY = 'deep-rest-2026-12-11';
const CAPACITY = 18;
const EVENT = Object.freeze({
  title: 'DEEP REST · Breathwork, Yoga Nidra & Live-Handpan',
  date: '2026-12-11',
  startsAt: '18:00',
  endsAt: '19:30',
  venue: 'ZEN CENTER, Regensburg'
});
// The December 2026 event has concluded.  Keep the historical booking record
// intact, but never accept a new payment against that completed date.
const EVENT_COMPLETED = true;
const OPTIONS = Object.freeze({
  single: { cents: 2800, seats: 1, de: 'Einzelplatz', en: 'Single ticket' },
  pair: { cents: 5000, seats: 2, de: 'Bring a Friend · zwei Plätze', en: 'Bring a Friend · two places' }
});

function databaseUrl() { return process.env.HA_POSTGRES_URL || process.env.POSTGRES_URL || process.env.DATABASE_URL || ''; }
function sql() {
  const url = databaseUrl();
  if (!url) throw new Error('Database is not connected');
  const { neon } = require('@neondatabase/serverless');
  return neon(url);
}
function paymentTools() { return require('./body-language-booking'); }
function directBookingEnabled() {
  return !EVENT_COMPLETED
    && process.env.LEGAL_PAYMENT_RELEASED === 'true'
    && process.env.LEGAL_RELEASE_EVENTS === 'true'
    && process.env.DEEP_REST_BOOKING_ENABLED === 'true';
}
function clean(value, max = 240) { return typeof value === 'string' ? value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, max) : ''; }
function validEmail(value) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value); }
function option(key) { return OPTIONS[key] || null; }
function formatAmount(cents, locale = 'de') { return new Intl.NumberFormat(locale === 'en' ? 'en-GB' : 'de-DE', { style: 'currency', currency: 'EUR' }).format(cents / 100); }
function checkoutPath(locale = 'de', state = '') { return `/events/deep-rest/book/${state ? `?${state}&` : '?'}lang=${locale === 'en' ? 'en' : 'de'}`; }

async function ensureSchema() {
  const query = sql();
  await query`CREATE TABLE IF NOT EXISTS event_bookings (
    id uuid PRIMARY KEY,
    event_key text NOT NULL,
    locale text NOT NULL DEFAULT 'de',
    participant_name text NOT NULL,
    email text NOT NULL,
    ticket_option text NOT NULL,
    amount_cents integer NOT NULL,
    seats integer NOT NULL,
    status text NOT NULL DEFAULT 'pending_payment',
    reservation_expires_at timestamptz,
    paypal_order_id text UNIQUE,
    paypal_capture_id text UNIQUE,
    confirmed_at timestamptz,
    confirmation_email_sent_at timestamptz,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
  )`;
  await query`CREATE INDEX IF NOT EXISTS event_bookings_event_status_idx ON event_bookings(event_key, status)`;
  await query`ALTER TABLE event_bookings ADD COLUMN IF NOT EXISTS confirmation_email_sent_at timestamptz`;
}

async function createPendingBooking({ name, email, ticketOption, locale }) {
  const selected = option(ticketOption);
  if (!selected) throw new Error('Choose a valid ticket.');
  const participantName = clean(name, 120);
  const participantEmail = clean(email, 240).toLowerCase();
  if (!participantName || !validEmail(participantEmail)) throw new Error('Please provide your name and a valid email address.');
  const id = crypto.randomUUID();
  const query = sql();
  const rows = await query`
    WITH locked AS (SELECT pg_advisory_xact_lock(hashtext(${EVENT_KEY}))),
    used AS (
      SELECT COALESCE(SUM(seats) FILTER (WHERE status = 'confirmed' OR (status = 'pending_payment' AND reservation_expires_at > now())), 0)::int AS seats
      FROM event_bookings, locked WHERE event_key = ${EVENT_KEY}
    )
    INSERT INTO event_bookings (id,event_key,locale,participant_name,email,ticket_option,amount_cents,seats,status,reservation_expires_at)
    SELECT ${id}::uuid,${EVENT_KEY},${locale === 'en' ? 'en' : 'de'},${participantName},${participantEmail},${ticketOption},${selected.cents},${selected.seats},'pending_payment',now() + interval '20 minutes'
    FROM used WHERE used.seats + ${selected.seats} <= ${CAPACITY}
    RETURNING *`;
  return rows[0] || null;
}

async function createPayPalOrder({ booking, req }) {
  const { paypalRequest, requestBase } = paymentTools();
  const base = requestBase(req);
  const order = await paypalRequest('/v2/checkout/orders', {
    method: 'POST',
    headers: { 'PayPal-Request-Id': booking.id },
    body: JSON.stringify({
      intent: 'CAPTURE',
      purchase_units: [{
        reference_id: booking.id,
        custom_id: booking.id,
        description: `${EVENT.title} · ${booking.seats === 1 ? '1 place' : '2 places'} · 11 December 2026`,
        amount: { currency_code: 'EUR', value: (booking.amount_cents / 100).toFixed(2) }
      }],
      application_context: {
        brand_name: 'Human Architecture',
        landing_page: 'LOGIN',
        user_action: 'PAY_NOW',
        return_url: `${base}/api/event-paypal-return?booking=${booking.id}&lang=${booking.locale}`,
        cancel_url: `${base}${checkoutPath(booking.locale, `ticket=${booking.ticket_option}&payment=cancelled`)}`
      }
    })
  });
  const approve = order.links?.find(link => link.rel === 'approve')?.href;
  if (!order.id || !approve) throw new Error('PayPal checkout could not be started.');
  const query = sql();
  await query`UPDATE event_bookings SET paypal_order_id=${order.id}, updated_at=now() WHERE id=${booking.id}::uuid`;
  return { id: order.id, approve };
}

async function confirmBooking({ bookingId, paypalOrderId, paypalCaptureId }) {
  const query = sql();
  const rows = await query`
    WITH booking AS (
      SELECT * FROM event_bookings WHERE id = ${bookingId}::uuid AND event_key = ${EVENT_KEY}
    ), locked AS (SELECT pg_advisory_xact_lock(hashtext(${EVENT_KEY}))),
    used AS (
      SELECT COALESCE(SUM(seats) FILTER (WHERE status = 'confirmed' AND id <> ${bookingId}::uuid), 0)::int AS seats
      FROM event_bookings, locked WHERE event_key = ${EVENT_KEY}
    )
    UPDATE event_bookings AS target
    SET status='confirmed', paypal_order_id=${paypalOrderId}, paypal_capture_id=${paypalCaptureId}, confirmed_at=COALESCE(confirmed_at,now()), updated_at=now()
    FROM booking, used
    WHERE target.id = booking.id
      AND (target.status='confirmed' OR (target.status='pending_payment' AND target.reservation_expires_at > now() AND used.seats + target.seats <= ${CAPACITY}))
    RETURNING target.*`;
  return rows[0] || null;
}

function confirmationText(booking) {
  const english = booking.locale === 'en';
  const label = OPTIONS[booking.ticket_option]?.[english ? 'en' : 'de'] || booking.ticket_option;
  const reference = booking.id.slice(0, 8).toUpperCase();
  if (english) return {
    subject: 'DEEP REST: your place is confirmed',
    text: `Hello ${booking.participant_name},\n\nyour payment has been received and your ${booking.seats === 1 ? 'place is' : 'places are'} confirmed.\n\n${EVENT.title}\nFriday, 11 December 2026 · ${EVENT.startsAt}–${EVENT.endsAt}\n${EVENT.venue}\n${label}\nPaid: ${formatAmount(booking.amount_cents, 'en')}\nBooking reference: ${reference}\n\nPlease keep this email as your booking confirmation. For questions about your booking, contact hello@human-architecture.info and include the reference above.\n\nHuman Architecture`
  };
  return {
    subject: 'DEEP REST: Dein Platz ist bestätigt',
    text: `Hallo ${booking.participant_name},\n\ndeine Zahlung ist eingegangen und dein ${booking.seats === 1 ? 'Platz ist' : 'Plätze sind'} verbindlich bestätigt.\n\n${EVENT.title}\nFreitag, 11. Dezember 2026 · ${EVENT.startsAt}–${EVENT.endsAt} Uhr\n${EVENT.venue}\n${label}\nBezahlt: ${formatAmount(booking.amount_cents, 'de')}\nBuchungsreferenz: ${reference}\n\nBitte bewahre diese E-Mail als Buchungsbestätigung auf. Bei Fragen zu deiner Buchung schreibe an hello@human-architecture.info und nenne die Referenz oben.\n\nHuman Architecture`
  };
}

async function sendConfirmationOnce(booking) {
  const query = sql();
  const claimed = await query`UPDATE event_bookings SET confirmation_email_sent_at=now() WHERE id=${booking.id}::uuid AND confirmation_email_sent_at IS NULL RETURNING *`;
  if (!claimed[0]) return false;
  try {
    const { sendEmail } = paymentTools();
    await sendEmail({ to: booking.email, ...confirmationText(booking) });
    return true;
  } catch (error) {
    await query`UPDATE event_bookings SET confirmation_email_sent_at=NULL WHERE id=${booking.id}::uuid`;
    throw error;
  }
}

async function captureReturn({ bookingId, orderId }) {
  const { paypalRequest } = paymentTools();
  const query = sql();
  const rows = await query`SELECT * FROM event_bookings WHERE id=${bookingId}::uuid AND event_key=${EVENT_KEY} AND paypal_order_id=${orderId}`;
  const booking = rows[0];
  if (!booking) throw new Error('Payment session not found');
  let order = await paypalRequest(`/v2/checkout/orders/${orderId}`);
  const unit = order.purchase_units?.[0];
  if (unit?.custom_id !== bookingId || unit?.amount?.currency_code !== 'EUR' || unit?.amount?.value !== (booking.amount_cents / 100).toFixed(2)) throw new Error('Payment verification failed');
  if (order.status === 'APPROVED') order = await paypalRequest(`/v2/checkout/orders/${orderId}/capture`, { method: 'POST', body: '{}' });
  const captureId = order.purchase_units?.[0]?.payments?.captures?.[0]?.id;
  if (order.status !== 'COMPLETED' || !captureId) throw new Error('Payment was not completed');
  const confirmed = await confirmBooking({ bookingId, paypalOrderId: orderId, paypalCaptureId: captureId });
  if (!confirmed) throw new Error('The event is now fully booked');
  try { await sendConfirmationOnce(confirmed); } catch (error) { console.error('DEEP REST confirmation email retry needed', error); }
  return confirmed;
}

module.exports = { EVENT_KEY, CAPACITY, EVENT, EVENT_COMPLETED, OPTIONS, sql, ensureSchema, directBookingEnabled, clean, validEmail, option, formatAmount, checkoutPath, createPendingBooking, createPayPalOrder, confirmBooking, sendConfirmationOnce, captureReturn };
