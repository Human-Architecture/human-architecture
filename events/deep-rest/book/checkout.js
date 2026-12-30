(() => {
  const form = document.querySelector('#checkout');
  const status = document.querySelector('#status');
  const labels = { single: ['Einzelplatz', '1 Platz', '29 € gesamt'], pair: ['Bring a Friend', '2 Plätze', '50 € gesamt'] };
  const params = new URLSearchParams(location.search);
  const selected = params.get('ticket');
  if (labels[selected]) form.elements.ticket.value = selected;
  function update() {
    const value = form.elements.ticket.value;
    const [label, places, price] = labels[value];
    document.querySelector('#ticket-label').textContent = label;
    document.querySelector('#ticket-places').textContent = places;
    document.querySelector('#ticket-price').textContent = price;
  }
  form.querySelectorAll('[name=ticket]').forEach(input => input.addEventListener('change', update));
  update();
  const state = params.get('payment');
  if (state === 'cancelled') status.textContent = 'Die Zahlung wurde noch nicht abgeschlossen. Dein Platz wurde nicht bestätigt.';
  if (state === 'full') { status.className = 'status error'; status.textContent = 'Deine Buchung konnte nicht automatisch bestätigt werden. Falls du die Zahlung bei PayPal abgeschlossen hast, zahle bitte nicht erneut. Schreibe an hello@human-architecture.info, damit wir Zahlung und Platz persönlich prüfen können.'; }
  if (state === 'error') { status.className = 'status error'; status.textContent = 'Die Buchung konnte nicht automatisch geprüft werden. Falls du die Zahlung bei PayPal abgeschlossen hast, zahle bitte nicht erneut. Schreibe an hello@human-architecture.info, damit wir den Vorgang prüfen können.'; }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const button = form.querySelector('button');
    button.disabled = true;
    status.className = 'status'; status.textContent = 'Deine Buchung wird vorbereitet …';
    try {
      const values = new FormData(form);
      const response = await fetch('/api/event-booking', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ticket: values.get('ticket'), name: values.get('name'), email: values.get('email'), lang: 'de' }) });
      const body = await response.json().catch(() => ({}));
      if (!response.ok || !body.approvalUrl) throw new Error(body.error || 'Die Buchung konnte nicht vorbereitet werden.');
      location.assign(body.approvalUrl);
    } catch (error) {
      status.className = 'status error'; status.textContent = error.message || 'Die Buchung konnte nicht vorbereitet werden.';
      button.disabled = false;
    }
  });
})();
