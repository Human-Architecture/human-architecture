(() => {
  const english = new URLSearchParams(location.search).get('lang') === 'en';
  const copy = english ? {
    title: 'Book or enquire | Human Architecture',
    unavailable: 'Direct online payment is not available for this format right now. You can send an enquiry below and will receive an email acknowledgement.',
    loading: 'Checking secure payment availability…',
    sending: 'Sending your enquiry…',
    required: 'Please complete your name, email and a short message.',
    error: 'Your enquiry could not be sent right now. Please try again later or email hello@human-architecture.info.'
  } : {
    title: 'Buchen oder anfragen | Human Architecture',
    unavailable: 'Die direkte Online-Zahlung ist für dieses Format gerade nicht verfügbar. Du kannst unten eine Anfrage senden und erhältst eine Eingangsbestätigung per E-Mail.',
    loading: 'Sichere Zahlung wird geprüft …',
    sending: 'Deine Anfrage wird gesendet …',
    required: 'Bitte fülle Name, E-Mail-Adresse und eine kurze Nachricht aus.',
    error: 'Deine Anfrage konnte gerade nicht versendet werden. Bitte versuche es später erneut oder schreibe an hello@human-architecture.info.'
  };
  const directOffers = new Set(['current_sky', 'personal_pattern', 'astrological_foundations', 'codex_2027_entry']);
  const form = document.querySelector('#booking-enquiry');
  const offer = document.querySelector('#offer');
  const direct = document.querySelector('#direct-payment');
  const enquiry = document.querySelector('#enquiry-panel');
  const status = document.querySelector('#form-status');
  const paymentLink = document.querySelector('#payment-link');
  document.documentElement.lang = english ? 'en' : 'de';
  document.title = copy.title;
  document.querySelectorAll('[data-de],[data-en]').forEach(node => {
    if (node.classList.contains('legal')) return;
    const translation = node.dataset[english ? 'en' : 'de'];
    if (!translation) return;
    if (translation.includes('<')) node.innerHTML = translation;
    else node.textContent = translation;
  });
  document.querySelector('.legal').innerHTML = english
    ? 'By sending, you confirm that you have read the <a href="/datenschutz/" target="_blank" rel="noopener">privacy information</a>. The acknowledgement is not a booking or appointment confirmation.'
    : 'Mit dem Senden bestätigst du, dass du die <a href="/datenschutz/" target="_blank" rel="noopener">Datenschutzhinweise</a> gelesen hast. Diese Eingangsbestätigung ist keine Buchungs- oder Terminbestätigung.';
  document.querySelectorAll('[data-de-placeholder],[data-en-placeholder]').forEach(node => { node.placeholder = node.dataset[english ? 'enPlaceholder' : 'dePlaceholder']; });
  document.querySelectorAll('optgroup').forEach(group => { group.label = group.dataset[english ? 'enLabel' : 'deLabel']; });
  document.querySelectorAll('option[data-de],option[data-en]').forEach(node => { node.textContent = node.dataset[english ? 'en' : 'de']; });
  const requested = new URLSearchParams(location.search).get('offer');
  if (requested && [...offer.options].some(option => option.value === requested)) offer.value = requested;
  const refresh = async () => {
    const isDirect = directOffers.has(offer.value);
    direct.hidden = !isDirect;
    enquiry.hidden = isDirect;
    status.textContent = '';
    if (!isDirect) return;
    status.textContent = copy.loading;
    try {
      const response = await fetch('/api/body-language-booking?codex=status');
      const result = await response.json();
      if (!result.available) {
        direct.hidden = true;
        enquiry.hidden = false;
        status.textContent = copy.unavailable;
        return;
      }
      paymentLink.href = `/codex/book/?offer=${encodeURIComponent(offer.value)}&lang=${english ? 'en' : 'de'}`;
      status.textContent = '';
    } catch (_) {
      direct.hidden = true;
      enquiry.hidden = false;
      status.textContent = copy.unavailable;
    }
  };
  offer.addEventListener('change', refresh);
  refresh();
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (directOffers.has(offer.value)) return;
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();
    if (!offer.value || !name || !email || !message) { status.textContent = copy.required; return; }
    const submit = form.querySelector('button[type="submit"]');
    submit.disabled = true;
    status.textContent = copy.sending;
    try {
      const result = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
        name, email, organisation: form.elements.organisation.value.trim(),
        context: `Booking enquiry: ${offer.options[offer.selectedIndex].textContent}`,
        message, sensitiveDataChoice: 'no-special-category', locale: english ? 'en' : 'de'
      }) }).then(async response => {
        const data = await response.json().catch(() => ({}));
        if (!response.ok || data.success !== true) throw new Error(data.message || copy.error);
        return data;
      });
      status.textContent = result.message;
      form.reset();
      direct.hidden = true;
      enquiry.hidden = false;
    } catch (error) { status.textContent = error.message || copy.error; }
    finally { submit.disabled = false; }
  });
})();
