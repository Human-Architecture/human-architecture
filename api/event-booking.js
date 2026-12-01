const { ensureSchema, directBookingEnabled, clean, createPendingBooking, createPayPalOrder, option, formatAmount, EVENT, CAPACITY } = require('../lib/event-booking');

module.exports = async function handler(req, res) {
  const locale = clean(req.method === 'GET' ? req.query?.lang : req.body?.lang, 2) === 'en' ? 'en' : 'de';
  if (req.method === 'GET') {
    const ticket = option(clean(req.query?.ticket, 40));
    return res.status(200).json({ ok: true, enabled: directBookingEnabled(), event: EVENT, capacity: CAPACITY, ticket: ticket ? { amount: formatAmount(ticket.cents, locale), seats: ticket.seats } : null });
  }
  if (req.method !== 'POST') { res.setHeader('Allow', 'GET, POST'); return res.status(405).json({ error: 'Method not allowed' }); }
  if (!directBookingEnabled()) return res.status(503).json({ error: locale === 'de' ? 'Die direkte Online-Buchung wird gerade final vorbereitet. Bitte nutze die Anfrage per E-Mail.' : 'Direct online booking is being finalised. Please use the email enquiry.' });
  try {
    await ensureSchema();
    const booking = await createPendingBooking({ name: req.body?.name, email: req.body?.email, ticketOption: clean(req.body?.ticket, 40), locale });
    if (!booking) return res.status(409).json({ error: locale === 'de' ? 'Für diese Ticketwahl sind aktuell keine Plätze mehr verfügbar.' : 'There are no places currently available for this ticket choice.' });
    const order = await createPayPalOrder({ booking, req });
    return res.status(201).json({ ok: true, approvalUrl: order.approve });
  } catch (error) {
    console.error('Event booking start failed', error);
    return res.status(400).json({ error: error.message || 'The booking could not be started.' });
  }
};
