document.addEventListener('DOMContentLoaded', () => {
  const german = new URLSearchParams(window.location.search).get('lang') === 'de';
  const header = document.querySelector('.topbar');
  if (header && !header.querySelector('.events-language')) {
    const language = document.createElement('nav');
    language.className = 'events-language';
    language.setAttribute('aria-label', 'Language');
    language.innerHTML = `<a href="/events/"${german ? '' : ' aria-current="page"'}>EN</a><a href="/events/?lang=de"${german ? ' aria-current="page"' : ''}>DE</a>`;
    header.appendChild(language);
  }

  if (!german) return;

  document.documentElement.lang = 'de';
  document.title = 'Kommende Events | Human Architecture';
  const set = (selector, text) => {
    const element = document.querySelector(selector);
    if (element) element.textContent = text;
  };
  set('.skip', 'Direkt zu den kommenden Events');
  set('.topbar nav a[aria-current="page"]', 'Kommende Events');
  set('.topbar nav a[href="/search/"]', 'Suche');
  const search = document.querySelector('.site-search input');
  if (search) search.placeholder = 'Website durchsuchen';
  set('.site-search button', 'Suchen');
  set('.events-eyebrow', 'HUMAN ARCHITECTURE / KOMMENDE EVENTS');
  set('.events-wrap h1', 'Eine klare Einladung.');
  set('.events-lead', 'Hier findest du den nächsten öffentlichen Einstieg und fortlaufende Formate. Für eine verbindliche Buchung werden Datum, Uhrzeit, Ort und Preis immer vorab klar bestätigt.');
  document.querySelectorAll('.events-orientation div').forEach((item, index) => {
    const copy = [
      ['01 / ENTDECKEN', 'Öffne das Event für Atmosphäre, praktische Details und Hinweise zur Teilnahme.'],
      ['02 / ENTSCHEIDEN', 'Wähle ein Ticket erst, wenn Datum, Ort, Preis und Rahmen für dich klar sind.'],
      ['03 / WEITERGEHEN', 'Für fortlaufende Formate nutze die Angebotsübersicht oder die geführte Orientierung.']
    ][index];
    if (!copy) return;
    item.querySelector('strong').textContent = copy[0];
    item.querySelector('span').textContent = copy[1];
  });

  const journeys = {
    'event-card--deep-rest': {
      detail: 'DEEP REST · BREATHWORK · YOGA NIDRA · HANDPAN',
      title: 'Drei Elemente. Ein weiter Vormittag.',
      description: 'Atemübungen, Yoga Nidra und Live-Handpan-Klang in einer kleinen, gehaltenen Gruppe im ZEN CENTER, Regensburg.',
      actions: ['DEEP REST direkt buchen', 'DEEP REST entdecken', 'DEEP REST als Gutschein anfragen'],
      date: ['NÄCHSTE FLEX-SESSION', '31', 'Jan', 'Sonntag · 2027'],
      meta: ['Sonntag, 31. Januar 2027 · 10:00–12:00 Uhr', 'ZEN CENTER, Regensburg', '29 € für einen Platz · 50 € für zwei Plätze', 'Kleine Gruppe · Direktbuchung mit PayPal']
    },
    'event-card--ha-workshop': {
      detail: 'HUMAN ARCHITECTURE · KÖRPER, MUSTER & KONTEXT',
      title: 'HUMAN CONNECTION · Die Kunst, wirklich zuzuhören und einander bewusst zu begegnen.',
      description: 'Ein zweistündiger Erfahrungsraum für achtsames Zuhören, persönliche Grenzen und bewusste Begegnung. Mit angeleiteter Reflexion und Übungen erkunden wir, was Verbindung im Alltag unterstützen kann.',
      actions: ['Human Connection entdecken', 'Teilnahme anfragen'],
      date: ['SIGNATURE EXPERIENCE', '13', 'Feb', 'Samstag · 2027'],
      meta: ['Samstag, 13. Februar 2027 · 14:00–16:00 Uhr', 'ZEN CENTER, Regensburg', '45 € für einen Platz · 80 € für zwei Plätze', 'Allein oder gemeinsam · Teilnahme und Teilen sind freiwillig']
    },
    'event-card--art-of-touch': {
      detail: 'THE ART OF TOUCH · PRÄSENZ, CONSENT & PROFESSIONELLE BERÜHRUNG',
      title: 'Professionelle Berührung beginnt mit Klarheit.',
      description: 'Ein eintägiger Lernraum für Praktiker:innen und Begleiter:innen, die über körperbasierte Praxis, Bewegung, Begleitung oder angeleitete Berührung mit Menschen arbeiten.',
      actions: ['Interesse vormerken', 'BODY LANGUAGE entdecken'],
      date: ['TAGESWORKSHOP FÜR PROFESSIONELLE', 'Spät', 'Sommer', '2027'],
      meta: ['Spätsommer 2027 · Datum folgt', 'Für Praktiker:innen und Begleiter:innen', 'Consent, Kommunikation, Aufmerksamkeit, Grenzen und angemessener professioneller Rahmen', 'Keine therapeutische oder medizinische Qualifikation']
    }
  };

  Object.entries(journeys).forEach(([className, copy]) => {
    const card = document.querySelector(`.${className}`);
    if (!card) return;
    const detail = card.querySelector('.event-detail small');
    const title = card.querySelector('.event-detail h2');
    const description = card.querySelector('.event-detail > p');
    if (detail) detail.textContent = copy.detail;
    if (title) title.textContent = copy.title;
    if (description) description.textContent = copy.description;
    card.querySelectorAll('.event-action').forEach((action, index) => {
      if (copy.actions[index]) action.textContent = copy.actions[index];
      if (className === 'event-card--ha-workshop') action.href = index === 0 ? '/events/human-connection/?lang=de' : '/book/?offer=human-architecture-workshop&lang=de';
    });
    if (copy.date) {
      const date = card.querySelector('.event-date');
      if (date) {
        const [label, day, month, year] = copy.date;
        const labelElement = date.querySelector('span');
        const dayElement = date.querySelector('strong');
        const yearElement = date.querySelector('p');
        if (labelElement) labelElement.textContent = label;
        if (dayElement) dayElement.innerHTML = `${day}<br>${month}`;
        if (yearElement) yearElement.textContent = year;
      }
    }
    if (copy.meta) card.querySelectorAll('.event-meta li').forEach((item, index) => {
      if (copy.meta[index]) item.textContent = copy.meta[index];
    });
  });

  const note = document.querySelector('.events-note');
  if (note) note.innerHTML = '<strong>Suchst du ein ganzjähriges Format?</strong> BODY LANGUAGE und Westliche Astrologie werden auf Anfrage statt als feste Event-Tickets angeboten. <a href="/body-language/#anfrage">BODY LANGUAGE anfragen</a> · <a href="/kurse/westliche-astrologie/#interesse">Interesse für Westliche Astrologie vormerken</a>.';
  const labels = ['Alle Angebote ansehen', 'Passenden Einstieg finden', 'Format hosten'];
  document.querySelectorAll('.events-nav a').forEach((link, index) => { if (labels[index]) link.textContent = labels[index]; });
});
