function enhanceEventsPage() {
  const lead = document.querySelector('.events-lead');
  if (!lead || document.querySelector('.events-orientation')) return;
  const german = new URLSearchParams(window.location.search).get('lang') === 'de';

  lead.textContent = german
    ? 'Hier findest du aktuelle Einstiegspunkte in Human Architecture und Mihira Ceremonia: Räume, um die Arbeit praktisch kennenzulernen – mit klarem Datum, Ort und nächstem Schritt. Zu jedem Format erhältst du vor einer verbindlichen Bestellung die passenden Informationen schriftlich.'
    : 'These are live entry points into Human Architecture and Mihira Ceremonia: spaces to meet the work in practice, with a clear date, setting and next step. Before a binding order, you receive the relevant information for the format in writing.';

  const orientation = document.createElement('section');
  orientation.className = 'events-orientation';
  orientation.setAttribute('aria-label', german ? 'So nutzt du diese Seite' : 'How to use this page');
  orientation.innerHTML = german
    ? '<div><strong>01 / WÄHLE</strong><span>Finde das Format, das zu deiner aktuellen Frage, deinem Körper oder deiner Neugier passt.</span></div><div><strong>02 / INFORMIERE DICH</strong><span>Öffne die Eventseite für Einführung, Zeiten, Ort und alle Details zur Teilnahme.</span></div><div><strong>03 / ANFRAGEN</strong><span>Frage deinen Platz oder Gutschein an. Den verbindlichen Rahmen erhältst du vor einer Bestellung schriftlich.</span></div>'
    : '<div><strong>01 / CHOOSE</strong><span>Find the format that fits your present question, body or curiosity.</span></div><div><strong>02 / REVIEW</strong><span>Open the event page for the full introduction, timing, place and participation details.</span></div><div><strong>03 / ENQUIRE</strong><span>Request your place or voucher. You receive the binding framework in writing before placing an order.</span></div>';
  lead.insertAdjacentElement('afterend', orientation);

  const eventJourneys = [
    {
      selector: '.event-card--body-language',
      info: '/body-language/',
      book: '/body-language/book/',
      voucher: '/gutscheine/?voucher=body_language#anfrage',
      labels: german
        ? ['BODY LANGUAGE entdecken', 'Platz anfragen', 'BODY LANGUAGE als Gutschein anfragen']
        : ['Explore BODY LANGUAGE', 'Request a place', 'Request a BODY LANGUAGE voucher']
    },
    {
      selector: '.event-card--astrology',
      info: '/kurse/westliche-astrologie/',
      book: '/kurse/westliche-astrologie/#anmeldung',
      voucher: '/gutscheine/?voucher=astrology#anfrage',
      labels: german
        ? ['Kurs entdecken', 'Platz anfragen', 'Kurs als Gutschein anfragen']
        : ['Explore the course', 'Request a place', 'Request a course voucher']
    },
    {
      selector: '.event-card--deep-rest',
      info: '/events/deep-rest/',
      book: '/events/deep-rest/book/?ticket=single&lang=de',
      voucher: '/gutscheine/?voucher=deep_rest#anfrage',
      labels: german
        ? ['DEEP REST entdecken', 'Platz direkt buchen', 'DEEP REST als Gutschein anfragen']
        : ['Explore DEEP REST', 'Book a place', 'Request a DEEP REST voucher']
    }
  ];

  eventJourneys.forEach(({ selector, info, book, voucher, labels }) => {
    const actions = document.querySelector(`${selector} .event-actions`);
    if (!actions) return;
    actions.replaceChildren();
    [[info, labels[0], 'secondary'], [book, labels[1], ''], [voucher, labels[2], 'secondary']].forEach(([href, label, variant]) => {
      const link = document.createElement('a');
      link.className = `event-action ${variant}`.trim();
      link.href = href;
      link.textContent = label;
      actions.append(link);
    });
  });

  const eventList = document.querySelector('.events-list');
  if (eventList && !document.querySelector('.events-participation-policy')) {
    const policy = document.createElement('aside');
    policy.className = 'events-note events-participation-policy';
    policy.innerHTML = german
      ? '<strong>Vor einer verbindlichen Bestellung</strong> Verfügbarkeit, Angebot, Zahlungsweg sowie die für deinen Kauf geltenden Informationen werden für das konkrete Format schriftlich bestätigt. <a href="mailto:hello@human-architecture.info?subject=Event%20anfragen">Event anfragen</a>.'
      : '<strong>Before a binding order</strong> Availability, the offer, payment route and the information applicable to your purchase are confirmed in writing for the specific format. <a href="mailto:hello@human-architecture.info?subject=Event%20enquiry">Enquire about an event</a>.';
    eventList.insertAdjacentElement('afterend', policy);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', enhanceEventsPage, { once: true });
} else {
  enhanceEventsPage();
}
