(() => {
  const german = new URLSearchParams(location.search).get('lang') !== 'en';
  const copy = german ? {
    offers: { current_sky: 'Current Sky · €29', personal_pattern: 'Personal Pattern · €49', astrological_foundations: 'Astrologische Grundlagen · €59', codex_2027_entry: 'Codex 2027 · €222' },
    summaries: { current_sky: 'Persönliche PDF-Ausarbeitung · Lieferung innerhalb von fünf Werktagen · Gesamtpreis 29 €', personal_pattern: 'Persönliche schriftliche Ausarbeitung · Lieferung innerhalb von sieben Werktagen · Gesamtpreis 49 €', astrological_foundations: 'Persönliche schriftliche Ausarbeitung · Lieferung innerhalb von sieben Werktagen · Gesamtpreis 59 €', codex_2027_entry: 'Schriftliche Jahresausarbeitung · Lieferung vor Beginn des Jahres 2027 · Gesamtpreis 222 €' },
    unavailable: 'Die Online-Buchung ist gerade nicht verfügbar. Bitte versuche es später erneut oder schreibe an hello@human-architecture.info.',
    unavailableNow: 'Der sichere Checkout ist gerade nicht verfügbar. Bitte schreibe an hello@human-architecture.info.',
    cancelled: 'Die Zahlung wurde abgebrochen. Du kannst es erneut versuchen, wenn du bereit bist.',
    error: 'Die Zahlung konnte nicht bestätigt werden. Bitte versuche es erneut oder kontaktiere uns.',
    opening: 'Sichere Zahlung wird geöffnet …', missing: 'Bitte wähle zuerst eine der Einstiegslesungen.',
    directNotOpen: 'Direkte Buchung ist noch nicht geöffnet. Bitte schreibe an hello@human-architecture.info.'
  } : {
    offers: { current_sky: 'The Current Sky · €29', personal_pattern: 'The Personal Pattern · €49', astrological_foundations: 'Astrological Foundations · €59', codex_2027_entry: 'Codex 2027 · €222' },
    summaries: { current_sky: 'Personal PDF reading · delivered within five working days · total price €29', personal_pattern: 'Personal written reading · delivered within seven working days · total price €49', astrological_foundations: 'Personal written reading · delivered within seven working days · total price €59', codex_2027_entry: 'Written annual reading · delivered before the start of 2027 · total price €222' },
    unavailable: 'Online booking is not available right now. Please try again later or contact hello@human-architecture.info.',
    unavailableNow: 'Secure checkout is not available right now. Please contact hello@human-architecture.info.',
    cancelled: 'The payment was cancelled. You can try again when you are ready.',
    error: 'The payment could not be verified. Please try again or contact us.',
    opening: 'Opening secure payment…', missing: 'Please choose one of the introductory readings first.',
    directNotOpen: 'Direct booking is not open yet. Please contact us at hello@human-architecture.info.'
  };
  const params = new URLSearchParams(location.search);
  const key = params.get('offer');
  const promo = (params.get('promo') || '').toUpperCase();
  const form = document.querySelector('#booking-form');
  const message = document.querySelector('#form-message');

  const legalLinks = document.createElement('p');
  legalLinks.className = 'cr-draft';
  legalLinks.innerHTML = german
    ? 'Vor dem Weitergehen zur Zahlung: <a href="/impressum/" target="_blank" rel="noopener">Anbieterangaben</a> · <a href="/datenschutz/" target="_blank" rel="noopener">Datenschutzhinweise</a> · <a href="/widerruf/" target="_blank" rel="noopener">Informationen zum Widerruf</a>'
    : 'Before continuing to payment: <a href="/impressum/" target="_blank" rel="noopener">provider details</a> · <a href="/datenschutz/" target="_blank" rel="noopener">privacy information</a> · <a href="/widerruf/" target="_blank" rel="noopener">withdrawal information</a>';
  form.querySelector('button').before(legalLinks);

  if (german) {
    document.documentElement.lang = 'de';
    document.title = 'Sichere Codex-Buchung | Human Architecture';
    document.querySelector('.cr-brand').textContent = 'Mihira Ceremonia · Der Codex';
    document.querySelector('.cr-back').textContent = '← Zurück zum Codex';
    document.querySelector('.cr-kicker').textContent = 'SICHERE BUCHUNG';
    document.querySelector('h1').innerHTML = 'BEGINNE MIT DER<br>PASSENDEN INFORMATIONSTIEFE.';
    document.querySelector('#intake-note').textContent = 'Nach erfolgreicher Zahlung erhältst du deinen privaten Intake-Link. Bitte sende Geburtsdaten nicht per E-Mail.';
    document.querySelector('#orientation-note').innerHTML = 'Noch unsicher, welches Format passt? <a href="/orientierung/?lang=de">Nutze zuerst den kurzen Orientierungfragebogen.</a> Er fragt nicht nach Geburtsdaten.';
    const labels = form.querySelectorAll('label');
    labels[0].childNodes[0].nodeValue = 'Vollständiger Name';
    labels[1].childNodes[0].nodeValue = 'E-Mail-Adresse';
    labels[2].querySelector('span').innerHTML = 'Ich habe die <a href="/datenschutz/" target="_blank" rel="noopener">Datenschutzhinweise</a>, das <a href="/impressum/" target="_blank" rel="noopener">Impressum</a> und die <a href="/widerruf/" target="_blank" rel="noopener">Information zum Widerruf</a> gelesen. Meine Angaben dürfen zur Durchführung dieser Buchung verarbeitet werden.';
    form.querySelector('button').textContent = 'Zahlungspflichtig bestellen · PayPal';
    const steps = document.querySelectorAll('.cr-facts li');
    steps[0].innerHTML = '<b>Schritt 1</b>Sichere Zahlung';
    steps[1].innerHTML = '<b>Schritt 2</b>Privater Intake-Link per E-Mail';
    steps[2].innerHTML = '<b>Schritt 3</b>Schriftliche Ausarbeitung per E-Mail';
  } else {
    document.documentElement.lang = 'en';
    document.title = 'Secure Codex booking | Human Architecture';
    document.querySelector('.cr-brand').textContent = 'MIHIRA CEREMONIA · THE CODEX';
    document.querySelector('.cr-back').textContent = '← Back to the Codex';
    document.querySelector('.cr-kicker').textContent = 'SECURE DIRECT BOOKING';
    document.querySelector('h1').innerHTML = 'CHOOSE YOUR<br>CLEAR ENTRY POINT.';
    document.querySelector('#intake-note').textContent = 'After successful payment, you will receive your private intake link by email. Please do not send birth data by email.';
    document.querySelector('#orientation-note').innerHTML = 'Not sure which format fits? <a href="/orientierung/?lang=en">Use the short orientation guide first.</a> It does not ask for birth data.';
    const labels = form.querySelectorAll('label');
    labels[0].childNodes[0].nodeValue = 'Full name';
    labels[1].childNodes[0].nodeValue = 'Email address for your private intake link';
    labels[2].querySelector('span').innerHTML = 'I have read the <a href="/datenschutz/" target="_blank" rel="noopener">privacy information</a>, <a href="/impressum/" target="_blank" rel="noopener">provider details</a> and the <a href="/widerruf/" target="_blank" rel="noopener">withdrawal information</a>. My details may be processed to fulfil this booking.';
    form.querySelector('button').textContent = 'Place order with obligation to pay · PayPal';
    const steps = document.querySelectorAll('.cr-facts li');
    steps[0].innerHTML = '<b>Step 1</b>Secure PayPal payment';
    steps[1].innerHTML = '<b>Step 2</b>Private intake link by email';
    steps[2].innerHTML = '<b>Step 3</b>Written reading by email';
  }

  if (!copy.offers[key]) { form.hidden = true; message.textContent = copy.missing; return; }
  if (key === 'codex_2027_entry') {
    const label = document.createElement('label');
    label.innerHTML = german
      ? 'Oktober-Code <small>(optional)</small><input name="promo_code" autocomplete="off" maxlength="40">'
      : 'October code <small>(optional)</small><input name="promo_code" autocomplete="off" maxlength="40">';
    form.querySelector('.cr-check').before(label);
    label.querySelector('input').value = promo;
  }
  document.querySelector('#offer-name').textContent = key === 'codex_2027_entry' && promo === 'MELMIHIRA27'
    ? (german ? 'Codex 2027 · Oktober-Einstieg €111' : 'Codex 2027 · €111 October entry')
    : copy.offers[key];
  document.querySelector('#order-summary').textContent = copy.summaries[key];
  if (params.get('payment') === 'cancelled') message.textContent = copy.cancelled;
  if (params.get('payment') === 'error') message.textContent = copy.error;
  const submit = form.querySelector('button');

  fetch('/api/body-language-booking?codex=status').then(response => response.json()).then(result => {
    if (result.available) return;
    submit.disabled = true; message.textContent = copy.unavailable;
  }).catch(() => { submit.disabled = true; message.textContent = copy.unavailableNow; });

  form.addEventListener('submit', async event => {
    event.preventDefault(); message.textContent = copy.opening; submit.disabled = true;
    try {
      const data = new FormData(form);
      const response = await fetch('/api/body-language-booking', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ codex_booking: true, name: data.get('name'), email: data.get('email'), privacy: data.get('privacy') === 'on', promo_code: data.get('promo_code'), offer: key, locale: german ? 'de' : 'en' }) });
      const result = await response.json();
      if (!response.ok || !result.approvalUrl) throw new Error(result.message || copy.error);
      location.assign(result.approvalUrl);
    } catch (error) {
      message.textContent = error.message === 'Direct booking is not open yet. Please contact us at hello@human-architecture.info.' ? copy.directNotOpen : error.message;
      submit.disabled = false;
    }
  });
})();
