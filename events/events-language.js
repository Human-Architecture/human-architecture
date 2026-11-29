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
  set('.events-lead', 'Hier erscheinen nur bestätigte, datierte öffentliche Formate. Weitere Human-Architecture-Angebote bleiben über ihre eigenen, klaren Anfragewege ganzjährig erreichbar.');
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
      title: 'Drei Elemente. Ein unbeschwerter Abend.',
      description: 'Geführtes Breathwork, Yoga Nidra und Live-Handpan-Sound in einer kleinen, gehaltenen Gruppe.',
      actions: ['DEEP REST entdecken', 'Als Gutschein schenken']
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
    });
  });

  const note = document.querySelector('.events-note');
  if (note) note.innerHTML = '<strong>Suchst du ein ganzjähriges Format?</strong> BODY LANGUAGE und Westliche Astrologie werden auf Anfrage statt als feste Event-Tickets angeboten. <a href="/body-language/#anfrage">BODY LANGUAGE anfragen</a> · <a href="/kurse/westliche-astrologie/#interesse">Interesse für Westliche Astrologie vormerken</a>.';
  const labels = ['Alle Angebote ansehen', 'Passenden Einstieg finden', 'Format hosten'];
  document.querySelectorAll('.events-nav a').forEach((link, index) => { if (labels[index]) link.textContent = labels[index]; });
});
