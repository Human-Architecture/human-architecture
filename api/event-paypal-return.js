const { ensureSchema, captureReturn, checkoutPath } = require('../lib/event-booking');

function redirect(res, location) { res.statusCode = 303; res.setHeader('Location', location); res.end(); }
module.exports = async function handler(req, res) {
  const bookingId = typeof req.query?.booking === 'string' ? req.query.booking : '';
  const orderId = typeof req.query?.token === 'string' ? req.query.token : '';
  const locale = req.query?.lang === 'en' ? 'en' : 'de';
  if (!bookingId || !orderId) return redirect(res, checkoutPath(locale, 'payment=error'));
  try {
    await ensureSchema();
    const booking = await captureReturn({ bookingId, orderId });
    return redirect(res, `/events/deep-rest/confirmed/?lang=${booking.locale === 'en' ? 'en' : 'de'}`);
  } catch (error) {
    console.error('Event PayPal return failed', error);
    const state = /fully booked/i.test(error.message) ? 'payment=full' : 'payment=error';
    return redirect(res, checkoutPath(locale, state));
  }
};
