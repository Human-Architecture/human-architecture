(function () {
  const guide = document.querySelector('.orientation-panel');
  if (guide) {
    guide.id = 'guide';
    if (window.location.hash === '#guide') {
      requestAnimationFrame(() => guide.scrollIntoView({ block: 'start' }));
    }
  }
  const form = document.querySelector('[data-orientation-form]');
  const result = document.querySelector('[data-orientation-result]');
  const title = document.querySelector('[data-result-title]');
  const summary = document.querySelector('[data-result-summary]');
  const link = document.querySelector('[data-result-link]');
  const label = document.querySelector('[data-result-label]');
  const toggle = document.querySelector('[data-language-toggle]');
  const textarea = document.querySelector('#orientation-message');
  let language = new URLSearchParams(window.location.search).get('lang') === 'de' || document.documentElement.lang === 'de' ? 'de' : 'en';
  const source = new URLSearchParams(window.location.search).get('source') || '';
  const sourceContexts = Object.freeze({
    angebote: { en: 'all offers', de: 'alle Angebote' },
    codex: { en: 'The Codex', de: 'den Codex' },
    sessions: { en: 'sessions', de: 'Sessions' },
    'mihira-ceremonia': { en: 'Mihira Ceremonia', de: 'Mihira Ceremonia' },
    familien: { en: 'families & parents', de: 'Familien & Eltern' },
    organizations: { en: 'teams & organisations', de: 'Teams & Organisationen' },
    kooperationen: { en: 'partnerships', de: 'Kooperationen' },
    'mensch-und-tier': { en: 'people & animals', de: 'Mensch & Tier' },
    reitsport: { en: 'equestrian work', de: 'Pferde & Reitsport' },
    events: { en: 'public events', de: 'öffentliche Termine' },
    'body-language': { en: 'the human system', de: 'das menschliche System' },
    gruender: { en: 'founders & leaders', de: 'Gründung & Führung' },
    gutscheine: { en: 'gift vouchers', de: 'Gutscheine' },
    babymesse: { en: 'family offers', de: 'Familienangebote' },
    schools: { en: 'schools', de: 'Schulen' },
    'women-in-tech': { en: 'Women in Tech', de: 'Women in Tech' }
  });

  function setBilingualText(selector, en, de) {
    const element = document.querySelector(selector);
    if (!element) return;
    element.dataset.en = en;
    element.dataset.de = de;
  }

  function applyClarityCopy() {
    setBilingualText('.orientation-lead', 'Name the context. The orientation guide maps it to one relevant Human Architecture pathway, with a defined scope and next step.', 'Benenne den Kontext. Der Orientierungsguide ordnet ihn einem passenden Human-Architecture-Weg mit klarem Umfang und nächstem Schritt zu.');
    setBilingualText('.orientation-panel__intro h2', 'What needs to become clear now?', 'Was soll jetzt klarer werden?');
    setBilingualText('.orientation-panel__intro h2 + p', 'One or two sentences are enough. You receive one proposed route, not a diagnosis or prescription.', 'Ein oder zwei Sätze reichen. Du erhältst einen vorgeschlagenen Weg — keine Diagnose und keine Vorgabe.');
    setBilingualText('.orientation-privacy', 'Do not enter medical, therapeutic, birth-chart or other highly sensitive information, or data about other people. Depending on the secure guide configuration, your short text is mapped locally or processed through OpenAI’s API solely to generate this non-binding orientation response.', 'Bitte gib keine medizinischen, therapeutischen, Geburts- oder sonstigen besonders sensiblen Angaben und keine Daten anderer Personen ein. Je nach sicherer Konfiguration wird dein kurzer Text lokal zugeordnet oder ausschließlich zur Erstellung dieser unverbindlichen Orientierung über die OpenAI-API verarbeitet.');
    setBilingualText('#paths-title', 'Choose the route you already recognise.', 'Wähle den Weg, den du bereits erkennst.');
  }

  function addSourceContext() {
    const context = sourceContexts[source];
    const intro = document.querySelector('.orientation-panel__intro');
    if (!context || !intro || intro.querySelector('[data-orientation-source]')) return;

    const hint = document.createElement('p');
    hint.className = 'orientation-context';
    hint.dataset.orientationSource = '';
    hint.dataset.en = `You are exploring ${context.en}. This guide can still point you to another route if that is clearer for your current question.`;
    hint.dataset.de = `Du erkundest gerade ${context.de}. Dieser Guide kann dich trotzdem zu einem anderen Weg führen, wenn er für dein aktuelles Anliegen klarer passt.`;
    hint.textContent = hint.dataset[language];
    intro.prepend(hint);
  }

  function renderProcess() {
    const intro = document.querySelector('.orientation-panel__intro');
    if (!intro || intro.querySelector('[data-orientation-process]')) return;

    if (!document.querySelector('[data-orientation-process-style]')) {
      const style = document.createElement('style');
      style.dataset.orientationProcessStyle = '';
      style.textContent = '.orientation-process{list-style:none;display:grid;gap:0;max-width:440px;margin:32px 0 0;padding:0;border-top:1px solid rgba(6,52,66,.18)}.orientation-process li{display:grid;grid-template-columns:34px minmax(0,1fr);gap:12px;padding:13px 0;border-bottom:1px solid rgba(6,52,66,.14)}.orientation-process span{color:var(--gold);font-size:11px;font-weight:700;letter-spacing:.14em;line-height:1.55}.orientation-process strong{display:block;color:var(--ink);font:400 clamp(1.05rem,1.4vw,1.2rem)/1.15 var(--serif)}.orientation-process small{display:block;margin-top:4px;color:var(--muted);font-size:12px;line-height:1.55}@media(max-width:800px){.orientation-process{max-width:none;margin-top:28px}}';
      document.head.append(style);
    }

    const process = document.createElement('ol');
    process.className = 'orientation-process';
    process.dataset.orientationProcess = '';
    process.setAttribute('aria-label', language === 'de' ? 'So funktioniert der Guide' : 'How the guide works');
    process.innerHTML = `
      <li><span>01</span><div><strong data-en="Name the context" data-de="Benenne den Kontext">Name the context</strong><small data-en="One or two sentences are enough." data-de="Ein oder zwei Sätze reichen.">One or two sentences are enough.</small></div></li>
      <li><span>02</span><div><strong data-en="Choose what is closest" data-de="Wähle, was am nächsten liegt">Choose what is closest</strong><small data-en="Use the optional choices if they are clearer than writing." data-de="Nutze die optionalen Auswahlfelder, wenn sie klarer sind als ein Text.">Use the optional choices if they are clearer than writing.</small></div></li>
      <li><span>03</span><div><strong data-en="Review one route" data-de="Prüfe einen Weg">Review one route</strong><small data-en="See the relevant format and its practical scope before you enquire or book." data-de="Sieh dir das passende Format und seinen praktischen Rahmen an, bevor du anfragst oder buchst.">See the relevant format and its practical scope before you enquire or book.</small></div></li>`;
    intro.append(process);
  }

  function translate() {
    document.documentElement.lang = language;
    document.querySelectorAll('[data-en][data-de]').forEach((element) => {
      element.textContent = element.dataset[language];
    });
    const privacy = document.querySelector('.orientation-privacy');
    if (privacy) {
      privacy.querySelectorAll('[data-privacy-link]').forEach((existingLink) => existingLink.remove());
      privacy.append(' ');
      const privacyLink = document.createElement('a');
      privacyLink.dataset.privacyLink = '';
      privacyLink.href = '/datenschutz/';
      privacyLink.target = '_blank';
      privacyLink.rel = 'noopener';
      privacyLink.textContent = language === 'de' ? 'Datenschutzerklärung lesen' : 'Read the Privacy Notice';
      privacy.append(privacyLink, '.');
    }
    const process = document.querySelector('[data-orientation-process]');
    if (process) process.setAttribute('aria-label', language === 'de' ? 'So funktioniert der Guide' : 'How the guide works');
    document.querySelectorAll('[data-en-placeholder][data-de-placeholder]').forEach((element) => {
      element.placeholder = element.dataset[`${language === 'de' ? 'de' : 'en'}Placeholder`];
    });
    const selectedType = document.querySelector('input[name="guide-type"]:checked')?.value;
    const typeCopy = document.querySelector('[data-type-lens-copy]');
    if (selectedType && typeCopy && typeLenses[selectedType]) {
      typeCopy.textContent = typeLenses[selectedType][language].prompt;
    }
    toggle.textContent = language === 'en' ? 'DE' : 'EN';
    toggle.setAttribute('aria-label', language === 'en' ? 'Auf Deutsch wechseln' : 'Switch to English');
  }

  function showError(message) {
    title.textContent = language === 'de' ? 'Noch kein passender Einstieg' : 'No matching entry point yet';
    summary.textContent = message;
    link.href = localizedHref('/angebote/');
    label.textContent = language === 'de' ? 'Alle Angebote ansehen' : 'Explore all offers';
    link.removeAttribute('target');
    result.hidden = false;
    result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  const guidedRoutes = {
    codex: {
      href: '/codex/',
      label: { en: 'Explore The Codex', de: 'Den Codex entdecken' },
      title: { en: 'Begin with your personal framework', de: 'Beginne mit deinem persönlichen Rahmen' },
      summary: { en: 'The Codex is a clear first route when you want to understand recurring patterns, decisions or the wider context of your life more precisely.', de: 'Der Codex ist ein klarer erster Weg, wenn du wiederkehrende Muster, Entscheidungen oder deinen weiteren Lebenskontext präziser verstehen möchtest.' }
    },
    sessions: {
      href: '/sessions/',
      label: { en: 'Explore sessions', de: 'Sessions entdecken' },
      title: { en: 'Explore a body-centred route', de: 'Erkunde einen körpernahen Weg' },
      summary: { en: 'A session is the more relevant place to begin when your question is connected to body, regulation or a personal in-person format.', de: 'Eine Session ist der passendere Einstieg, wenn dein Anliegen mit Körper, Regulation oder einem persönlichen Präsenzformat verbunden ist.' }
    },
    mihira: {
      href: '/mihira-ceremonia/',
      label: { en: 'Explore Mihira Ceremonia', de: 'Mihira Ceremonia entdecken' },
      title: { en: 'A considered space for transition', de: 'Ein bewusster Raum für Übergang' },
      summary: { en: 'Mihira Ceremonia is the more fitting route when identity, relationship or a meaningful transition needs a held, deliberate frame.', de: 'Mihira Ceremonia ist der passendere Weg, wenn Identität, Beziehung oder ein bedeutsamer Übergang einen gehaltenen, bewussten Rahmen brauchen.' }
    },
    families: {
      href: '/familien/',
      label: { en: 'Explore families & parents', de: 'Familien & Eltern entdecken' },
      title: { en: 'A route for family context', de: 'Ein Weg für den Familienkontext' },
      summary: { en: 'For a question involving family life, parenting or a young person, the families route gives the clearest overview of the relevant formats.', de: 'Bei einem Anliegen rund um Familienalltag, Elternschaft oder junge Menschen bietet der Familienbereich den klarsten Überblick über passende Formate.' }
    },
    organizations: {
      href: '/organizations/',
      label: { en: 'For teams & organisations', de: 'Für Teams & Organisationen' },
      title: { en: 'A route for a shared work context', de: 'Ein Weg für einen gemeinsamen Arbeitskontext' },
      summary: { en: 'For a team, leadership or organisational question, the organisations route is the clearest place to understand the available shared formats.', de: 'Bei einem Team-, Führungs- oder Organisationsanliegen ist der Organisationsbereich der klarste Ort, um die verfügbaren gemeinsamen Formate zu verstehen.' }
    },
    animals: {
      href: '/mensch-und-tier/',
      label: { en: 'Explore people & animals', de: 'Mensch & Tier entdecken' },
      title: { en: 'A route for life with animals', de: 'Ein Weg für das Leben mit Tieren' },
      summary: { en: 'For a question about everyday life with an animal or an equestrian context, the people & animals route gives the clearest overview of the relevant formats.', de: 'Bei einem Anliegen rund um das Leben mit einem Tier oder den Reitsport bietet der Bereich Mensch & Tier den klarsten Überblick über passende Formate.' }
    },
    events: {
      href: '/events/',
      label: { en: 'View upcoming dates', de: 'Nächste Termine ansehen' },
      title: { en: 'A public way to begin', de: 'Ein öffentlicher Einstieg' },
      summary: { en: 'A public event is a clear way to get to know a format in a shared setting. The events page shows the current dates and practical details.', de: 'Ein öffentlicher Termin ist ein klarer Weg, ein Format in einem gemeinsamen Rahmen kennenzulernen. Auf der Terminseite findest du aktuelle Daten und praktische Informationen.' }
    }
  };

  function localizedHref(href) {
    const destination = new URL(href, window.location.origin);
    if (destination.origin === window.location.origin) destination.searchParams.set('lang', language);
    return destination.origin === window.location.origin
      ? `${destination.pathname}${destination.search}${destination.hash}`
      : href;
  }

  function localDirection(message) {
    const text = message.toLowerCase();
    const has = (terms) => terms.some((term) => text.includes(term));
    let route = null;
    if (has(['team', 'organisation', 'organization', 'leadership', 'führung', 'unternehmen', 'workplace'])) route = 'organizations';
    else if (has(['familie', 'family', 'parent', 'eltern', 'mama', 'baby', 'kind', 'child', 'jugend'])) route = 'families';
    else if (has(['pferd', 'horse', 'reiten', 'equestrian', 'hund', 'dog', 'katze', 'cat', 'tier', 'animal'])) route = 'animals';
    else if (has(['event', 'workshop', 'termin', 'date', 'deep rest', 'body language', 'astrology'])) route = 'events';
    else if (has(['ceremony', 'ceremonia', 'transition', 'übergang', 'trauer', 'grief', 'hochzeit', 'wedding', 'identity', 'identität'])) route = 'mihira';
    else if (has(['massage', 'bodywork', 'körper', 'körperarbeit', 'touch', 'berührung', 'regulation', 'regulierung', 'in-person', 'vor ort'])) route = 'sessions';
    else if (has(['pattern', 'muster', 'understand', 'verstehen', 'codex', 'self', 'selbst', 'relationship', 'beziehung'])) route = 'codex';
    return route ? { route, ...guidedRoutes[route] } : null;
  }

  function renderQuestionnaire() {
    const labelNode = form.querySelector('label[for="orientation-message"]');
    if (!labelNode || form.querySelector('[data-orientation-questionnaire]')) return;
    const questionnaire = document.createElement('div');
    questionnaire.className = 'orientation-questionnaire';
    questionnaire.dataset.orientationQuestionnaire = '';
    questionnaire.innerHTML = `
      <p class="orientation-questionnaire__intro"><span data-en="Or choose the path that feels closest" data-de="Oder wähle den Weg, der deinem Anliegen am nächsten ist">Or choose the path that feels closest</span></p>
      <fieldset><legend><span data-en="1 · What is most present?" data-de="1 · Was ist gerade am präsentesten?">1 · What is most present?</span></legend>
        <div class="orientation-choice-grid">
          <label><input type="radio" name="guide-focus" value="codex"><span data-en="A recurring pattern or question about myself" data-de="Ein wiederkehrendes Muster oder eine Frage zu mir selbst">A recurring pattern or question about myself</span></label>
          <label><input type="radio" name="guide-focus" value="sessions"><span data-en="My body, regulation or a personal session" data-de="Mein Körper, Regulation oder eine persönliche Session">My body, regulation or a personal session</span></label>
          <label><input type="radio" name="guide-focus" value="mihira"><span data-en="Identity, relationship or a meaningful transition" data-de="Identität, Beziehung oder ein bedeutsamer Übergang">Identity, relationship or a meaningful transition</span></label>
          <label><input type="radio" name="guide-focus" value="families"><span data-en="Family life, parenting or a young person" data-de="Familienalltag, Elternschaft oder ein junger Mensch">Family life, parenting or a young person</span></label>
          <label><input type="radio" name="guide-focus" value="organizations"><span data-en="A team, leadership or organisational question" data-de="Eine Team-, Führungs- oder Organisationsfrage">A team, leadership or organisational question</span></label>
          <label><input type="radio" name="guide-focus" value="animals"><span data-en="Life with an animal or an equestrian question" data-de="Das Leben mit einem Tier oder eine Reitsportfrage">Life with an animal or an equestrian question</span></label>
          <label><input type="radio" name="guide-focus" value="events"><span data-en="A workshop, public event or shared introduction" data-de="Ein Workshop, öffentlicher Termin oder gemeinsamer Einstieg">A workshop, public event or shared introduction</span></label>
        </div>
      </fieldset>
      <fieldset><legend><span data-en="2 · Where does this belong?" data-de="2 · In welchem Kontext liegt es?">2 · Where does this belong?</span></legend>
        <div class="orientation-choice-grid orientation-choice-grid--compact">
          <label><input type="radio" name="guide-setting" value="personal"><span data-en="My personal life" data-de="Mein persönliches Leben">My personal life</span></label>
          <label><input type="radio" name="guide-setting" value="family"><span data-en="My family or partnership" data-de="Meine Familie oder Partnerschaft">My family or partnership</span></label>
          <label><input type="radio" name="guide-setting" value="work"><span data-en="My work or team" data-de="Meine Arbeit oder mein Team">My work or team</span></label>
        </div>
      </fieldset>`;
    labelNode.before(questionnaire);
  }

  // Human Design type is an optional reflection language, never a diagnosis
  // or a shortcut to a fixed offer.  Visitors first select the real context
  // in which the question lives; type then helps them phrase the inquiry.
  const typeLenses = Object.freeze({
    generator: {
      en: { name: 'Generator', prompt: 'Look at what you are committing your energy to, what genuinely sustains you, and where daily rhythm or repeated obligations have become unclear.' },
      de: { name: 'Generator', prompt: 'Betrachte, wofür du deine Energie zusagst, was dich wirklich trägt und wo Tagesrhythmus oder wiederkehrende Verpflichtungen unklar geworden sind.' }
    },
    manifesting_generator: {
      en: { name: 'Manifesting Generator', prompt: 'Look at pace, several simultaneous interests, sequencing and the point at which a quick change of direction needs a clearer agreement with yourself or others.' },
      de: { name: 'Manifestierender Generator', prompt: 'Betrachte Tempo, mehrere gleichzeitige Interessen, Reihenfolge und den Punkt, an dem ein schneller Richtungswechsel eine klarere Vereinbarung mit dir oder anderen braucht.' }
    },
    projector: {
      en: { name: 'Projector', prompt: 'Look at role, recognition, boundaries and the conditions under which your perspective can be brought into a conversation or working context clearly.' },
      de: { name: 'Projektor:in', prompt: 'Betrachte Rolle, Anerkennung, Grenzen und die Bedingungen, unter denen du deine Perspektive klar in ein Gespräch oder einen Arbeitskontext einbringen kannst.' }
    },
    manifestor: {
      en: { name: 'Manifestor', prompt: 'Look at initiative, autonomy, impact and how a new direction can be communicated without turning every step into a justification.' },
      de: { name: 'Manifestor:in', prompt: 'Betrachte Initiative, Autonomie, Wirkung und wie eine neue Richtung kommuniziert werden kann, ohne jeden Schritt rechtfertigen zu müssen.' }
    },
    reflector: {
      en: { name: 'Reflector', prompt: 'Look at environment, rhythm, decision space and which people or places make it easier to notice what is actually workable for you.' },
      de: { name: 'Reflektor:in', prompt: 'Betrachte Umfeld, Rhythmus, Entscheidungsraum und welche Menschen oder Orte dir helfen, wahrzunehmen, was für dich tatsächlich tragfähig ist.' }
    }
  });

  function renderTypeLens() {
    const questionnaire = form?.querySelector('[data-orientation-questionnaire]');
    if (!questionnaire || questionnaire.querySelector('[data-type-lens]')) return;
    if (!document.getElementById('orientation-type-lens-style')) {
      const style = document.createElement('style');
      style.id = 'orientation-type-lens-style';
      style.textContent = '.orientation-type-lens{min-width:0;margin:0;padding:0 0 23px;border:0;border-bottom:1px solid rgba(6,52,66,.2)}.orientation-type-lens legend{margin:0 0 10px;color:var(--ink);font-size:12px;font-weight:600;letter-spacing:.1em;text-transform:uppercase}.orientation-type-lens__intro{max-width:60ch;margin:0 0 14px;color:var(--ink-soft);font-size:12px;line-height:1.58}.orientation-choice-grid--types{grid-template-columns:repeat(3,minmax(0,1fr))}.orientation-choice-grid--types label{min-height:50px}.orientation-type-lens__result{margin-top:14px;padding:14px 16px;border-left:2px solid var(--gold);background:rgba(255,253,248,.7)}.orientation-type-lens__result p{margin:0;color:var(--ink-soft);font-size:13px;line-height:1.62}.orientation-type-lens__result[hidden]{display:none}@media(max-width:620px){.orientation-choice-grid--types{grid-template-columns:1fr}}';
      document.head.appendChild(style);
    }
    const typeLens = document.createElement('fieldset');
    typeLens.className = 'orientation-type-lens';
    typeLens.dataset.typeLens = '';
    typeLens.innerHTML = `
      <legend><span data-en="Optional · I already know my Human Design type" data-de="Optional · Ich kenne meinen Human-Design-Typ">Optional · I already know my Human Design type</span></legend>
      <p class="orientation-type-lens__intro" data-en="Choose it only if it is already useful to you. Your type does not decide the offer; your real situation does." data-de="Wähle ihn nur, wenn er für dich bereits eine hilfreiche Sprache ist. Dein Typ entscheidet nicht über das Angebot; deine reale Situation tut es.">Choose it only if it is already useful to you. Your type does not decide the offer; your real situation does.</p>
      <div class="orientation-choice-grid orientation-choice-grid--types">
        <label><input type="radio" name="guide-type" value="generator"><span>Generator</span></label>
        <label><input type="radio" name="guide-type" value="manifesting_generator"><span data-en="Manifesting Generator" data-de="Manifestierender Generator">Manifesting Generator</span></label>
        <label><input type="radio" name="guide-type" value="projector"><span data-en="Projector" data-de="Projektor:in">Projector</span></label>
        <label><input type="radio" name="guide-type" value="manifestor"><span data-en="Manifestor" data-de="Manifestor:in">Manifestor</span></label>
        <label><input type="radio" name="guide-type" value="reflector"><span data-en="Reflector" data-de="Reflektor:in">Reflector</span></label>
      </div>
      <div class="orientation-type-lens__result" data-type-lens-result hidden aria-live="polite"><p data-type-lens-copy></p></div>`;
    questionnaire.prepend(typeLens);
    typeLens.addEventListener('change', () => {
      const key = typeLens.querySelector('input[name="guide-type"]:checked')?.value;
      const lens = typeLenses[key]?.[language];
      const result = typeLens.querySelector('[data-type-lens-result]');
      const copy = typeLens.querySelector('[data-type-lens-copy]');
      if (!lens || !result || !copy) return;
      copy.textContent = lens.prompt;
      result.hidden = false;
    });
  }

  function questionnaireDirection() {
    const focus = form.querySelector('input[name="guide-focus"]:checked')?.value;
    const setting = form.querySelector('input[name="guide-setting"]:checked')?.value;
    if (!focus || !setting) return null;
    const route = setting === 'work'
      ? 'organizations'
      : setting === 'family' && ['codex', 'sessions', 'mihira', 'families'].includes(focus)
        ? 'families'
        : focus;
    return guidedRoutes[route] ? { route, ...guidedRoutes[route] } : null;
  }

  function showGuidance(direction) {
    title.textContent = direction.title[language];
    summary.textContent = direction.summary[language];
    link.href = localizedHref(direction.href);
    label.textContent = direction.label[language];
    link.removeAttribute('target');
    link.removeAttribute('rel');
    result.hidden = false;
    result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  applyClarityCopy();
  addSourceContext();
  renderProcess();
  renderQuestionnaire();
  renderTypeLens();
  document.querySelectorAll('[data-suggestion-en]').forEach((button) => {
    button.addEventListener('click', () => {
      textarea.value = button.dataset[`suggestion${language === 'de' ? 'De' : 'En'}`];
      textarea.focus();
    });
  });

  toggle.addEventListener('click', () => {
    language = language === 'en' ? 'de' : 'en';
    translate();
  });

  document.querySelector('[data-orientation-reset]').addEventListener('click', () => {
    result.hidden = true;
    form.reset();
    textarea.focus();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const message = textarea.value.trim();
    const selectedDirection = questionnaireDirection();
    if (!message && !selectedDirection) {
      showError(language === 'de' ? 'Beschreibe dein Anliegen kurz oder beantworte die beiden Fragen.' : 'Briefly describe your context or answer the two questions.');
      return;
    }

    if (selectedDirection && !message) {
      showGuidance(selectedDirection);
      return;
    }
    if (message.length < 8) {
      showError(language === 'de' ? 'Beschreibe deinen Kontext bitte in einem kurzen Satz.' : 'Please describe your context in one short sentence.');
      return;
    }

    const submit = form.querySelector('button[type=submit]');
    const original = submit.innerHTML;
    submit.disabled = true;
    submit.textContent = language === 'de' ? 'Orientierung wird erstellt …' : 'Mapping your direction …';
    try {
      const response = await fetch('/api/contact?orientation=1', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, language, website: form.website.value })
      });
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error(data.error || 'Unavailable');
      title.textContent = data.title;
      summary.textContent = data.summary;
      link.href = localizedHref(data.href);
      label.textContent = data.label;
      if (data.external) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      } else {
        link.removeAttribute('target');
        link.removeAttribute('rel');
      }
      result.hidden = false;
      result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } catch (error) {
      const fallbackDirection = selectedDirection || localDirection(message);
      if (fallbackDirection) {
        showGuidance(fallbackDirection);
      } else {
        showError(language === 'de' ? 'Dein Anliegen braucht etwas mehr Raum. Sieh dir die Angebote an oder beschreibe es in einem kurzen Satz anders.' : 'Your context may need a little more space. Explore the offers or describe it again in one short sentence.');
      }
    } finally {
      submit.disabled = false;
      submit.innerHTML = original;
    }
  });

  translate();
}());
