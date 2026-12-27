document.addEventListener('DOMContentLoaded', () => {
  const q = new URLSearchParams(location.search);
  const isNewPage = document.body.classList.contains('ha-growth');
  // Language controls are navigation controls, never form submissions.
  document.querySelectorAll('button[data-language]:not([type])').forEach(button => { button.type = 'button'; });
  const allowedSources = new Set(['angebote','familien','babymesse','gutscheine','codex','sessions','gruender','mihira-ceremonia','kooperationen','organizations','mensch-und-tier','reitsport','schools','women-in-tech','events','body-language']);
  const source = allowedSources.has(q.get('source')) ? q.get('source') : (document.body.dataset.page || 'website');
  let language = q.get('lang') === 'en' ? 'en' : (document.documentElement.lang || 'de');
  document.querySelectorAll('.ha-menu nav').forEach(nav => {
    if (!nav.querySelector('a[href^="/angebote/"]')) {
      const entry = document.createElement('a');
      entry.href = '/angebote/'; entry.className = 'ha-nav-link';
      entry.dataset.de = 'Angebote & Orientierung'; entry.dataset.en = 'Offers & orientation';
      entry.textContent = language === 'en' ? entry.dataset.en : entry.dataset.de;
      nav.prepend(entry);
    }
    if (!nav.querySelector('[data-global-orientation-link]')) {
      const source = (document.body.dataset.page || location.pathname.split('/').filter(Boolean)[0] || 'website').replace(/[^a-z0-9-]/gi, '').slice(0, 48) || 'website';
      const guide = document.createElement('a');
      guide.href = `/orientierung/?${new URLSearchParams({ lang: language === 'en' ? 'en' : 'de', source })}`;
      guide.className = 'ha-nav-link';
      guide.dataset.globalOrientationLink = '';
      guide.dataset.de = 'Passenden Einstieg finden';
      guide.dataset.en = 'Find your next step';
      guide.textContent = language === 'en' ? guide.dataset.en : guide.dataset.de;
      nav.append(guide);
    }
  });
  // The method page is the site's shared explanatory anchor. Its label must
  // describe that role consistently, rather than suggesting that it belongs
  // only to one language or one visitor path.
  document.querySelectorAll('a[href*="what-is-human-architecture"]').forEach(link => {
    link.dataset.de = 'Human Architecture verstehen';
    link.dataset.en = 'Understand Human Architecture';
    link.textContent = language === 'en' ? link.dataset.en : link.dataset.de;
  });
  if (document.body.dataset.page === 'kooperationen') {
    const heroLinks = document.querySelector('.partnership-hero .ha-hero-links');
    if (heroLinks && !heroLinks.querySelector('[href="/kooperationen/coaches/"]')) {
      const coachEnquiry = document.createElement('a');
      coachEnquiry.className = 'ha-text-link';
      coachEnquiry.href = '/kooperationen/coaches/';
      coachEnquiry.dataset.de = 'Für Coaches & Praktiker:innen';
      coachEnquiry.dataset.en = 'For coaches & practitioners';
      coachEnquiry.textContent = language === 'en' ? coachEnquiry.dataset.en : coachEnquiry.dataset.de;
      heroLinks.append(coachEnquiry);
    }
  }
  const choices = {mama:'Mama Bodywork',baby:'Baby Codex — 189 €',familie:'Mama × Baby / Familien-Codex',codex:'Persönlicher Codex',persoenlich:'Persönliche Session',deep_rest:'DEEP REST · Sound Journey & Handpan',codex_2027:'Codex 2027 annual compass',offen:'Beratung zur Gutscheinwahl'};
  // Voucher requests remain enquiries until the legal release checklist for
  // vouchers and the selected underlying offer has been signed off.
  const voucherPayments = {};
  const voucher = document.getElementById('voucher-choice');
  const voucherLink = document.querySelector('.ha-voucher-link');

  if (document.body.classList.contains('method-page')) {
    const existingFounderCss = [...document.querySelectorAll('link[rel="stylesheet"]')].find(link => link.href.includes('founder-update.css'));
    if (existingFounderCss) existingFounderCss.href = '/founder-update.css?v=11';
    else {
      const founderStyles = document.createElement('link');
      founderStyles.rel = 'stylesheet';
      founderStyles.href = '/founder-update.css?v=11';
      document.head.appendChild(founderStyles);
    }

    const methodHero = document.querySelector('.method-hero__inner');
    const methodDefinition = methodHero?.querySelector('p strong');
    const methodContext = methodDefinition?.closest('p')?.nextElementSibling;
    if (methodDefinition) {
      methodDefinition.textContent = 'Human Architecture is a structural system for considering how individual needs, bodily experience and context shape decisions, relationships and real-world execution.';
    }
    if (methodContext?.tagName === 'P') {
      methodContext.innerHTML = 'Developed by Mel Mihira, it is organised into three distinct domains: <strong>Blueprint, Body &amp; Regulation, and Identity &amp; Transition</strong>.';
    }

    const founder = document.getElementById('founder');
    if (founder) {
      let figure = founder.querySelector('.method-founder-figure');
      if (!figure) {
        figure = document.createElement('figure');
        figure.className = 'method-founder-figure';
        figure.innerHTML = '<img src="/assets/portraits/mel-organizations-founder-warm-v3.png" alt="Mel Mihira, Founder and System Architect of Human Architecture" width="1086" height="1448" loading="lazy"><figcaption>Mel Mihira · Founder &amp; System Architect</figcaption>';
        founder.querySelector('h2')?.after(figure);
      }
      const founderImg = figure.querySelector('img');
      if (founderImg) founderImg.src = '/assets/portraits/mel-organizations-founder-warm-v3.png';

      // The public method page uses the composed founder portrait only. An
      // informal secondary image would dilute the calm, professional context.
      if (false && document.body.dataset.showFounderLightness === 'true' && !founder.querySelector('.method-founder-lightness')) {
        const panel = document.createElement('div');
        panel.className = 'method-founder-lightness';
        panel.innerHTML = '<figure><div class="method-founder-lightness__image"><img src="data:image/jpeg;base64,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" alt="Mel Mihira laughing while holding a banana like a telephone" loading="lazy"></div></figure><blockquote><p>There is more than one angle on every reality. Let’s explore the lens through which you experience yours.</p><footer>Human Architecture</footer></blockquote></div>';
        const valuesLink = founder.querySelector('a[href*="values"]')?.closest('p');
        if (valuesLink) valuesLink.before(panel);
        else founder.appendChild(panel);
      }

      if (!founder.querySelector('.method-founder-links')) {
        const nextSteps = document.createElement('nav');
        nextSteps.className = 'method-founder-links';
        nextSteps.setAttribute('aria-label', 'Continue exploring Mel Mihira’s work');
        nextSteps.innerHTML = '<span class="method-founder-links__label">Continue exploring</span><a href="/mihira-ceremonia/">Explore Mihira Ceremonia <span aria-hidden="true">→</span></a><a href="/mihira-ceremonia/mel/#western-chart">View Mel’s personal chart <span aria-hidden="true">→</span></a>';
        founder.appendChild(nextSteps);
      }
    }
  }

  if (location.pathname === '/angebote/' || location.pathname === '/angebote/index.html') {
    const offerHeroLead = document.querySelector('.ha-hero .ha-lead');
    const offerEntryIntro = document.querySelector('#vertiefen > p:not(.ha-eyebrow)');
    if (offerHeroLead) {
      offerHeroLead.dataset.de = 'Wähle den Kontext, in dem du gerade arbeitest. Jede Seite macht Zweck, Umfang und den nächsten Schritt vor einer Anfrage sichtbar.';
      offerHeroLead.dataset.en = 'Choose the context you are working in. Every route makes purpose, scope and the next step visible before an enquiry.';
      offerHeroLead.textContent = language === 'en' ? offerHeroLead.dataset.en : offerHeroLead.dataset.de;
    }
    if (offerEntryIntro) {
      offerEntryIntro.dataset.de = 'Beginne mit dem Kontext. Jedes Format benennt Zweck, Umfang, Preis und den nächsten Schritt klar, bevor du anfragst oder buchst.';
      offerEntryIntro.dataset.en = 'Begin with the context. Every format states purpose, scope, fee and the next step clearly before you enquire or book.';
      offerEntryIntro.textContent = language === 'en' ? offerEntryIntro.dataset.en : offerEntryIntro.dataset.de;
    }
  }

  const founderPlaceholder = document.querySelector('#about .about__portrait-placeholder');
  if (founderPlaceholder) {
    const figure = document.createElement('figure');
    figure.className = 'about__portrait reveal is-visible';
    figure.innerHTML = '<img src="/assets/portraits/mel-organizations-founder-warm-v3.png" alt="Mel Mihira, Founder and System Architect of Human Architecture" width="1086" height="1448" loading="lazy"><figcaption data-en="Mel Mihira · Founder &amp; System Architect" data-de="Mel Mihira · Gründerin &amp; Systemarchitektin">Mel Mihira · Founder &amp; System Architect</figcaption>';
    founderPlaceholder.replaceWith(figure);
  }

  const aboutSection = document.querySelector('#about');
  if (aboutSection) {
    const eyebrow = aboutSection.querySelector('.eyebrow');
    const title = aboutSection.querySelector('#about-title');
    const lead = aboutSection.querySelector('.lead');
    if (eyebrow) { eyebrow.dataset.en = 'Founder & Origin'; eyebrow.dataset.de = 'Gründerin & Entstehung'; eyebrow.textContent = language === 'de' ? eyebrow.dataset.de : eyebrow.dataset.en; }
    if (title) { title.dataset.en = 'Human Architecture begins with the human — and was built by Mel Mihira around that principle.'; title.dataset.de = 'Human Architecture beginnt beim Menschen – und wurde von Mel Mihira genau um dieses Prinzip herum entwickelt.'; title.textContent = language === 'de' ? title.dataset.de : title.dataset.en; }
    if (lead) { lead.dataset.en = 'Mel Mihira developed Human Architecture as a structural system for considering individual needs, lived embodiment and human context without reducing a person to a single method.'; lead.dataset.de = 'Mel Mihira entwickelte Human Architecture als strukturelles System, das individuelle Bedürfnisse, gelebte Verkörperung und menschlichen Kontext berücksichtigt – ohne einen Menschen auf eine einzelne Methode zu reduzieren.'; lead.textContent = language === 'de' ? lead.dataset.de : lead.dataset.en; }
  }

  // Keep the organisation pathway simple: three flagship experiences lead the
  // decision. Yoga or guided movement can be tailored inside the agreed
  // experience, rather than creating a fourth competing route.
  if (document.body.dataset.page === 'organizations') {
    if (!document.getElementById('corporate-hosted-layout')) {
      const hostedLayout = document.createElement('style');
      hostedLayout.id = 'corporate-hosted-layout';
      hostedLayout.textContent = '@media (min-width:901px){.org-page #erlebnisformate .org-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.org-page #erlebnisformate .org-card{min-height:17rem}}';
      document.head.appendChild(hostedLayout);
    }
    const founderImage = document.querySelector('#begleitung .org-founder');
    if (founderImage) {
      founderImage.src = '/assets/portraits/mel-organizations-founder-warm-v3.png';
      founderImage.alt = 'Mel Mihira, Founder and System Architect of Human Architecture';
      founderImage.width = 1086;
      founderImage.height = 1448;
      founderImage.style.objectPosition = 'center center';
    }
    const experienceGrid = document.querySelector('#erlebnisformate .org-grid');
    const experienceHeading = document.querySelector('#erlebnisformate h2');
    const experienceIntro = document.querySelector('#erlebnisformate .org-intro');
    if (experienceHeading) {
      experienceHeading.dataset.de = 'Drei klar unterscheidbare Formate für Teamtage, Offsites und interne Events.';
      experienceHeading.dataset.en = 'Three distinct formats for team days, offsites and hosted events.';
      experienceHeading.textContent = language === 'en' ? experienceHeading.dataset.en : experienceHeading.dataset.de;
    }
    if (experienceIntro) {
      experienceIntro.dataset.de = 'Wählt BODY LANGUAGE für Bewegung und persönliche Trainingspraxis, RETURN für Atemarbeit und Yoga Nidra oder DEEP REST für Yoga Nidra mit optional Live-Handpan. Yoga und angeleitete Bewegung können dort, wo sie dem Anlass dienen, als passender Baustein integriert werden. Diese Formate sind keine HR-Analyse und keine Leistungsbewertung: Teilnahme, Bewegung und persönliche Reflexion bleiben freiwillig. Wir klären Ziel, Gruppe, Raum, Zugänglichkeit und Ablauf vorab schriftlich.';
      experienceIntro.dataset.en = 'Choose BODY LANGUAGE for movement and personal practice, RETURN for breathwork and Yoga Nidra, or DEEP REST for Yoga Nidra with optional live handpan. Yoga and guided movement can be included where they serve the occasion. These formats are not HR analysis or performance assessment: participation, movement and personal reflection remain voluntary. We agree purpose, group, space, accessibility and delivery in writing before booking.';
      experienceIntro.textContent = language === 'en' ? experienceIntro.dataset.en : experienceIntro.dataset.de;
    }
    const experienceCard = experienceGrid?.querySelector('.org-card:nth-child(3)');
    const number = experienceCard?.querySelector('.org-card__num');
    const title = experienceCard?.querySelector('h3');
    const copy = experienceCard?.querySelector('p');
    const link = experienceCard?.querySelector('a');
    if (number && title && copy && link) {
      number.dataset.de = '03 · YOGA NIDRA & KLANG';
      number.dataset.en = '03 · YOGA NIDRA & SOUND';
      title.dataset.de = 'DEEP REST';
      title.dataset.en = 'DEEP REST';
      copy.dataset.de = 'Eine ruhige Gruppenerfahrung mit Yoga Nidra und optional Live-Handpan-Klang. Geeignet als bewusster Abschluss, Ankommen oder Übergang innerhalb eines Teamtags, Offsites oder Retreats.';
      copy.dataset.en = 'A calm group experience with Yoga Nidra and optional live handpan sound. Suitable as a deliberate close, arrival or transition within a team day, offsite or retreat.';
      link.href = '/events/deep-rest/';
      link.dataset.de = 'DEEP REST kennenlernen';
      link.dataset.en = 'Explore DEEP REST';
      [number, title, copy, link].forEach(element => {
        element.textContent = language === 'en' ? element.dataset.en : element.dataset.de;
      });
    }
    const enquiry = document.querySelector('#erlebnisformate .org-actions a');
    if (enquiry) {
      const makeMailto = (subject, body) => `mailto:hello@human-architecture.info?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      enquiry.dataset.hrefDe = makeMailto(
        'Anfrage · Eventformat für Organisationen',
        'Organisation:\nGewünschtes Format (BODY LANGUAGE / RETURN / DEEP REST / noch offen):\nGruppe und Anlass:\nOrt und gewünschter Zeitraum:\nErwarteter Rahmen (z. B. Teamtag, Offsite, internes Event):\nOptional: Bewegung oder Yoga als Baustein erwünscht?\n'
      );
      enquiry.dataset.hrefEn = makeMailto(
        'Enquiry · Hosted experience for an organisation',
        'Organisation:\nPreferred format (BODY LANGUAGE / RETURN / DEEP REST / not yet decided):\nGroup and occasion:\nLocation and preferred timeframe:\nExpected setting (e.g. team day, offsite, internal event):\nOptional: Would movement or yoga be helpful within the format?\n'
      );
      enquiry.href = language === 'en' ? enquiry.dataset.hrefEn : enquiry.dataset.hrefDe;
    }
  }

  // The sessions overview has many valid formats. Make the first decision about
  // the visitor's intention, then keep each individual choice connected to a
  // prepared enquiry rather than asking them to decode the entire price list.
  if (document.body.dataset.page === 'sessions') {
    const sessionOverview = document.getElementById('schwerpunkte');
    if (sessionOverview && !document.querySelector('.ha-session-decision-guide')) {
      const guide = document.createElement('section');
      guide.className = 'ha-session-decision-guide';
      guide.setAttribute('aria-labelledby', 'session-decision-title');
      guide.innerHTML = `
        <p class="ha-eyebrow" data-de="DEIN AUSGANGSPUNKT" data-en="YOUR STARTING POINT">DEIN AUSGANGSPUNKT</p>
        <h2 id="session-decision-title" data-de="Du musst die Methode nicht selbst auswählen." data-en="You do not need to choose the method yourself.">Du musst die Methode nicht selbst auswählen.</h2>
        <p data-de="Beginne bei dem, was du gerade brauchst. Öffne bei jeder Session zuerst Mehr über diese Session, wenn du Ablauf und Rahmen genauer verstehen möchtest. Danach kannst du gezielt anfragen – oder dein Anliegen zuerst beschreiben." data-en="Begin with what you need right now. Open More about this session on any option when you want to understand its process and scope first. Then enquire specifically—or simply describe your situation first.">Beginne bei dem, was du gerade brauchst. Öffne bei jeder Session zuerst Mehr über diese Session, wenn du Ablauf und Rahmen genauer verstehen möchtest. Danach kannst du gezielt anfragen – oder dein Anliegen zuerst beschreiben.</p>
        <div class="ha-session-question" role="group" aria-labelledby="session-guide-focus">
          <p id="session-guide-focus" class="ha-card-kicker" data-de="01 · WAS WÜRDE DIR JETZT AM MEISTEN HELFEN?" data-en="01 · WHAT WOULD BE MOST HELPFUL RIGHT NOW?">01 · WAS WÜRDE DIR JETZT AM MEISTEN HELFEN?</p>
          <div class="ha-session-decision-grid">
            <button type="button" data-session-focus="struktur" aria-pressed="false" data-de="Klarheit über meinen Fokus" data-en="Clarity about my focus">Klarheit über meinen Fokus</button>
            <button type="button" data-session-focus="koerperarbeit" aria-pressed="false" data-de="Vereinbarte Körperarbeit oder Massage" data-en="Agreed bodywork or massage">Vereinbarte Körperarbeit oder Massage</button>
            <button type="button" data-session-focus="regulation" aria-pressed="false" data-de="Ruhe, Atem oder Wahrnehmung" data-en="Rest, breath or awareness">Ruhe, Atem oder Wahrnehmung</button>
            <button type="button" data-session-focus="bewegung" aria-pressed="false" data-de="Bewegung alltagstauglich integrieren" data-en="Integrate movement into everyday life">Bewegung alltagstauglich integrieren</button>
          </div>
        </div>
        <div class="ha-session-question" role="group" aria-labelledby="session-guide-readiness">
          <p id="session-guide-readiness" class="ha-card-kicker" data-de="02 · WAS BRAUCHST DU ALS NÄCHSTES?" data-en="02 · WHAT DO YOU NEED NEXT?">02 · WAS BRAUCHST DU ALS NÄCHSTES?</p>
          <div class="ha-session-readiness">
            <button type="button" data-session-readiness="explore" aria-pressed="false" data-de="Ich möchte zuerst die passenden Session-Optionen ansehen." data-en="I want to view the fitting session options first.">Ich möchte zuerst die passenden Session-Optionen ansehen.</button>
            <button type="button" data-session-readiness="clarify" aria-pressed="false" data-de="Ich möchte meinen Rahmen vor einer Buchung erst persönlich klären." data-en="I want to clarify my scope personally before booking.">Ich möchte meinen Rahmen vor einer Buchung erst persönlich klären.</button>
          </div>
        </div>
        <div class="ha-session-guide-result" aria-live="polite" hidden></div>
        <p class="ha-session-decision-note" data-de="Dieser Guide dient der Orientierung, nicht einer medizinischen Einschätzung. Bei akuten oder ungeklärten Beschwerden ist zunächst eine geeignete Fachperson die richtige Anlaufstelle." data-en="This guide is for orientation, not medical assessment. For acute or unexplained symptoms, an appropriate healthcare professional should be your first point of contact.">Dieser Guide dient der Orientierung, nicht einer medizinischen Einschätzung. Bei akuten oder ungeklärten Beschwerden ist zunächst eine geeignete Fachperson die richtige Anlaufstelle.</p>
        <aside class="ha-session-calendar" aria-label="Dezember-Termine / December appointments">
          <p class="ha-eyebrow" data-de="DEZEMBER · VOR ORT IN REGENSBURG" data-en="DECEMBER · IN PERSON IN REGENSBURG">DEZEMBER · VOR ORT IN REGENSBURG</p>
          <h3 data-de="Mittwochs Zeit für deinen Körper reservieren." data-en="Reserve dedicated time for your body on Wednesdays.">Mittwochs Zeit für deinen Körper reservieren.</h3>
          <p data-de="Persönliche 60-Minuten-Sessions werden nach Anfrage individuell vereinbart. Wir klären zuerst Zeit, Schwerpunkt, Rahmen und Gesamtpreis transparent mit dir." data-en="Personal 60-minute sessions are arranged individually after an enquiry. We first clarify timing, focus, setting and total price with you transparently.">Persönliche 60-Minuten-Sessions werden nach Anfrage individuell vereinbart. Wir klären zuerst Zeit, Schwerpunkt, Rahmen und Gesamtpreis transparent mit dir.</p>
          <a class="ha-button" href="mailto:hello@human-architecture.info?subject=Session%20%7C%20Terminanfrage" data-de="Terminrahmen anfragen" data-en="Request an appointment framework">Terminrahmen anfragen</a>
          <p class="ha-session-calendar__step" data-de="Nach deiner Anfrage erhältst du eine schriftliche Rückmeldung zu Verfügbarkeit, Ablauf und den nächsten Schritten." data-en="After your enquiry, you receive a written response on availability, process and the next steps.">Nach deiner Anfrage erhältst du eine schriftliche Rückmeldung zu Verfügbarkeit, Ablauf und den nächsten Schritten.</p>
        </aside>
      `;
      sessionOverview.before(guide);

      const focusButtons = Array.from(guide.querySelectorAll('[data-session-focus]'));
      const readinessButtons = Array.from(guide.querySelectorAll('[data-session-readiness]'));
      const result = guide.querySelector('.ha-session-guide-result');
      const labels = {
        struktur: { de: 'Strukturelle Grundlage', en: 'Structural foundation', href: '#struktur' },
        koerperarbeit: { de: 'Körperarbeit & Integration', en: 'Bodywork & integration', href: '#koerperarbeit' },
        regulation: { de: 'Regulation & Wahrnehmung', en: 'Regulation & awareness', href: '#regulation' },
        bewegung: { de: 'Bewegung & Integration', en: 'Movement & integration', href: '#bewegung' }
      };
      let selectedFocus = null;
      let selectedReadiness = null;
      const renderSessionResult = () => {
        if (!selectedFocus || !selectedReadiness || !result) return;
        const selected = labels[selectedFocus];
        const isEnglish = language === 'en';
        const title = selectedReadiness === 'clarify'
          ? (isEnglish ? 'Clarify the frame before you book.' : 'Kläre den Rahmen, bevor du buchst.')
          : (isEnglish ? `Begin with ${selected.en}.` : `Beginne mit ${selected.de}.`);
        const copy = selectedReadiness === 'clarify'
          ? (isEnglish ? `You selected ${selected.en.toLowerCase()}. Send a short enquiry and we will clarify fit, consent, setting and the next practical step before any booking.` : `Du hast ${selected.de} gewählt. Sende eine kurze Anfrage; Passung, Einverständnis, Rahmen und der nächste praktische Schritt werden vor einer Buchung geklärt.`)
          : (isEnglish ? `The overview below shows the sessions within ${selected.en.toLowerCase()}. You can review process, duration and final price before deciding whether to enquire.` : `In der Übersicht unten findest du die Sessions innerhalb von ${selected.de}. Du kannst Ablauf, Dauer und Endpreis ansehen, bevor du entscheidest, ob du anfragen möchtest.`);
        const action = selectedReadiness === 'clarify'
          ? `<a class="ha-button" href="#anfragen">${isEnglish ? 'Clarify my session' : 'Meine Session klären'}</a>`
          : `<a class="ha-button" href="${selected.href}">${isEnglish ? 'View suitable sessions' : 'Passende Sessions ansehen'}</a>`;
        result.innerHTML = `<p class="ha-card-kicker">${isEnglish ? 'YOUR NEXT CLEAR STEP' : 'DEIN NÄCHSTER KLARER SCHRITT'}</p><h3>${title}</h3><p>${copy}</p>${action}`;
        result.hidden = false;
      };
      focusButtons.forEach(button => button.addEventListener('click', () => {
        selectedFocus = button.dataset.sessionFocus;
        focusButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        renderSessionResult();
      }));
      readinessButtons.forEach(button => button.addEventListener('click', () => {
        selectedReadiness = button.dataset.sessionReadiness;
        readinessButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        renderSessionResult();
      }));
      document.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => {
        window.setTimeout(renderSessionResult, 0);
      }));
    }

    const sessionExplanations = {
      'Strukturelle Analyse': {
        de: 'Eine orientierende Session, wenn du zuerst verstehen möchtest, was du im Alltag oder beim Bewegen wahrnimmst. Wir halten fest, welcher Schwerpunkt für dich sinnvoll ist; daraus entsteht keine medizinische Diagnose.',
        en: 'An orienting session for when you first want to understand what you notice in everyday life or movement. We identify a useful focus together; this is not a medical diagnosis.'
      },
      'Strukturelle manuelle Körperarbeit': {
        de: 'Für vereinbarte Berührung und sanfte Mobilisation. Vor Beginn klären wir Bereiche, Position, Druck und dein Einverständnis; währenddessen kannst du alles jederzeit verändern.',
        en: 'For agreed touch and gentle mobilisation. Before starting, we clarify areas, position, pressure and consent; you can change any of these at any time.'
      },
      'Fasziales Scraping': {
        de: 'Eine instrumentengestützte Form der Körperarbeit. Ablauf, mögliche vorübergehende Hautspuren und die Frage, ob dieser Ansatz gerade passend ist, werden vorher transparent besprochen.',
        en: 'A tool-assisted form of bodywork. The process, possible temporary skin marks and whether this approach fits your situation are discussed transparently beforehand.'
      },
      'Chi Nei Tsang': {
        de: 'Eine körperorientierte Session mit Fokus auf den Bauchraum. Wir sprechen vorab über Berührung, Intensität und mögliche Gründe, diesen Bereich nicht einzubeziehen.',
        en: 'A body-focused session centred on the abdominal area. We discuss touch, intensity and any reason not to include this area beforehand.'
      },
      'Craniosacrale Körperarbeit': {
        de: 'Ein ruhiger, sanfter Berührungsrahmen mit Raum für Wahrnehmung und Entspannung. Er dient nicht der Behandlung neurologischer oder anderer Erkrankungen.',
        en: 'A calm, gentle touch-based setting with room for awareness and rest. It is not treatment for neurological or other conditions.'
      },
      'Massage': {
        de: 'Manuelle Körperarbeit für einen gemeinsam gewählten Bereich. Du bestimmst mit, welche Intensität sich stimmig anfühlt und welche Bereiche nicht einbezogen werden sollen.',
        en: 'Hands-on bodywork for an area chosen together. You help determine the intensity that feels right and any areas that should not be included.'
      },
      'Cupping': {
        de: 'Eine Anwendung an vorab vereinbarten Bereichen. Wir besprechen Ablauf, mögliche Hautspuren und ob die Anwendung für dich gerade in Frage kommt.',
        en: 'An application to areas agreed in advance. We discuss the process, possible skin marks and whether it is appropriate for you at this time.'
      },
      'Breathwork': {
        de: 'Angeleitete Atem- und Wahrnehmungsübungen in einem abgestimmten Tempo. Vorher wird geklärt, welche Technik und welcher Rahmen zu dir passen.',
        en: 'Guided breathing and awareness practices at an agreed pace. We clarify beforehand which technique and scope fit you.'
      },
      'Yoga Nidra': {
        de: 'Eine angeleitete Ruhepraxis im Liegen oder einer anderen passenden Position. Du musst nichts leisten; wir finden eine Lagerung, in der du gut bleiben kannst.',
        en: 'A guided rest practice lying down or in another suitable position. There is nothing to perform; we find a position you can comfortably stay in.'
      },
      'Klangsession': {
        de: 'Ein ruhiger Raum für Klang und Wahrnehmung. Instrumente, Lautstärke, Position und der gewünschte Rahmen werden vorab gemeinsam abgestimmt.',
        en: 'A calm space for sound and awareness. Instruments, volume, position and the desired scope are agreed together beforehand.'
      },
      'Strukturelle Yoga-Integration': {
        de: 'Individuell angeleitete Bewegung mit Fokus auf Mobilität, Koordination und alltagstaugliche Praxis. Übungen werden an deinen aktuellen Rahmen angepasst.',
        en: 'Individually guided movement focused on mobility, coordination and practical everyday use. Movements are adapted to your current context.'
      },
      'Calamus Ceremony': {
        de: 'Ein eigener, bewusst abgegrenzter Rahmen mit äußerlicher botanischer Anwendung. Bestandteile, Hautkontakt, Ablauf und Eignung werden vor einer Buchung ausführlich erklärt.',
        en: 'A separate, deliberately bounded format involving external botanical application. Components, skin contact, process and suitability are explained in detail before booking.'
      },
      'Human Architecture® Intensive': {
        de: 'Ein längerer Termin für ein Anliegen, das mehr Zeit und einen klar abgestimmten Rahmen braucht. Welche Ansätze verbunden werden und ob ein Codex sinnvoll ist, klären wir im Vorgespräch.',
        en: 'An extended appointment for a situation that needs more time and a clearly agreed scope. We clarify in advance which approaches may be combined and whether a Codex is useful.'
      }
    };

    document.querySelectorAll('.ha-session-row').forEach(row => {
      if (row.querySelector('.ha-session-request')) return;
      const title = row.querySelector('h4');
      if (!title) return;
      const name = title.textContent.trim();
      const content = sessionExplanations[name];
      const copy = row.querySelector('div');
      if (content && copy) {
        const details = document.createElement('details');
        details.className = 'ha-session-more';
        details.innerHTML = `<summary data-de="Mehr über diese Session" data-en="More about this session">Mehr über diese Session</summary><p data-de="${content.de}" data-en="${content.en}">${language === 'en' ? content.en : content.de}</p>${row.closest('#koerperarbeit') ? '<a class="ha-session-info-link" href="/sessions/koerperarbeit/" data-de="Ablauf, Einverständnis &amp; praktische Informationen" data-en="Process, consent &amp; practical information">Ablauf, Einverständnis &amp; praktische Informationen</a>' : ''}`;
        copy.appendChild(details);
      }
      const link = document.createElement('a');
      link.className = 'ha-session-request ha-text-link';
      link.href = `mailto:hello@human-architecture.info?subject=${encodeURIComponent(`Anfrage: ${name}`)}&body=${encodeURIComponent(`Ich interessiere mich für ${name}.\n\nMein Anliegen / meine Frage:\n\nGewünschter Zeitraum:\n\n` )}`;
      link.dataset.de = 'Diese Session anfragen';
      link.dataset.en = 'Enquire about this session';
      link.textContent = language === 'en' ? link.dataset.en : link.dataset.de;
      copy?.appendChild(link);
    });
  }

  if (document.body.dataset.page === 'mihira-ceremonia') {
    const guide = document.querySelector('.ha-mihira-guide');
    if (guide) {
      const focusButtons = Array.from(guide.querySelectorAll('[data-mihira-focus]'));
      const readinessButtons = Array.from(guide.querySelectorAll('[data-mihira-readiness]'));
      const result = guide.querySelector('.ha-mihira-guide-result');
      let selectedFocus = null;
      let selectedReadiness = null;
      const renderMihiraResult = () => {
        if (!selectedFocus || !selectedReadiness || !result) return;
        const isEnglish = language === 'en';
        const deeperPage = selectedFocus === 'transition' ? '/mihira-ceremonia/mentoring/' : '/mihira-ceremonia/experience/';
        const title = selectedReadiness === 'clarify'
          ? (isEnglish ? 'Clarify the setting together.' : 'Kläre den Rahmen gemeinsam.')
          : (isEnglish ? 'Begin with the practice and its possible formats.' : 'Beginne bei der Praxis und ihren möglichen Formaten.');
        const copy = selectedReadiness === 'clarify'
          ? (isEnglish ? 'A first conversation can clarify whether the scope, timing and form of support fit your situation. An enquiry is not a booking.' : 'In einem ersten Gespräch kann geklärt werden, ob Umfang, Zeitpunkt und Form der Begleitung zu deiner Situation passen. Eine Anfrage ist keine Buchung.')
          : (isEnglish ? 'The deeper page explains the approach and available formats so you can decide at your own pace which next step feels right.' : 'Die vertiefende Seite erklärt Ansatz und mögliche Formate, damit du in deinem Tempo entscheiden kannst, welcher nächste Schritt stimmig ist.');
        const action = selectedReadiness === 'clarify'
          ? `<a class="ha-button" href="#anfragen">${isEnglish ? 'Clarify my situation' : 'Mein Anliegen klären'}</a>`
          : `<a class="ha-button" href="${deeperPage}?lang=${isEnglish ? 'en' : 'de'}">${isEnglish ? 'Explore the practice' : 'Die Praxis vertiefen'}</a>`;
        result.innerHTML = `<p class="ha-card-kicker">${isEnglish ? 'YOUR NEXT CLEAR STEP' : 'DEIN NÄCHSTER KLARER SCHRITT'}</p><h3>${title}</h3><p>${copy}</p>${action}`;
        result.hidden = false;
      };
      focusButtons.forEach(button => button.addEventListener('click', () => {
        selectedFocus = button.dataset.mihiraFocus;
        focusButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        renderMihiraResult();
      }));
      readinessButtons.forEach(button => button.addEventListener('click', () => {
        selectedReadiness = button.dataset.mihiraReadiness;
        readinessButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        renderMihiraResult();
      }));
      document.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => {
        window.setTimeout(renderMihiraResult, 0);
      }));
    }
  }

  if (location.pathname.includes('/sessions/koerperarbeit/') && !document.querySelector('.ha-session-calendar')) {
    const enquiry = document.getElementById('anfragen');
    if (enquiry) {
      const calendar = document.createElement('aside');
      calendar.className = 'ha-session-calendar';
      calendar.innerHTML = `
        <p class="ha-eyebrow" data-de="DEZEMBER · VOR ORT IN REGENSBURG" data-en="DECEMBER · IN PERSON IN REGENSBURG">DEZEMBER · VOR ORT IN REGENSBURG</p>
        <h3 data-de="Eine persönliche Session in Ruhe anfragen." data-en="Enquire about a personal session at your own pace.">Eine persönliche Session in Ruhe anfragen.</h3>
        <p data-de="Persönliche 60-Minuten-Sessions werden nach Anfrage individuell vereinbart. Wir klären zuerst Zeit, Schwerpunkt, Rahmen und Gesamtpreis transparent mit dir." data-en="Personal 60-minute sessions are arranged individually after an enquiry. We first clarify timing, focus, setting and total price with you transparently.">Persönliche 60-Minuten-Sessions werden nach Anfrage individuell vereinbart. Wir klären zuerst Zeit, Schwerpunkt, Rahmen und Gesamtpreis transparent mit dir.</p>
          <a class="ha-button" href="mailto:hello@human-architecture.info?subject=Session%20%7C%20Terminanfrage" data-de="Terminrahmen anfragen" data-en="Request an appointment framework">Terminrahmen anfragen</a>
        <p class="ha-session-calendar__step" data-de="Nach deiner Anfrage erhältst du eine schriftliche Rückmeldung zu Verfügbarkeit, Ablauf und den nächsten Schritten." data-en="After your enquiry, you receive a written response on availability, process and the next steps.">Nach deiner Anfrage erhältst du eine schriftliche Rückmeldung zu Verfügbarkeit, Ablauf und den nächsten Schritten.</p>
      `;
      enquiry.querySelector('p')?.after(calendar);
    }
  }

  document.querySelectorAll('footer').forEach(footer => {
    if (footer.closest('blockquote')) return;
    if (footer.querySelector('a[href*="impressum"]')) return;
    const legal = document.createElement('nav');
    legal.className = 'ha-legal-links';
    legal.setAttribute('aria-label', 'Rechtliche Navigation');
    const legalHref = route => location.protocol === 'file:' ? new URL(`../${route}/index.html`, document.baseURI).href : `/${route}/`;
    legal.innerHTML = `<a href="${legalHref('impressum')}">Impressum</a><a href="${legalHref('datenschutz')}">Datenschutz</a>`;
    footer.appendChild(legal);
  });

  function enquiryUrl(context, offer) {
    const target = new URL('../index.html', document.baseURI);
    if (location.protocol !== 'file:') target.pathname = '/';
    target.search = new URLSearchParams({context,offer,source,lang:language}).toString();
    target.hash = 'contact';
    return target.href;
  }
  // Detail pages should always offer a calm way back to orientation.  The
  // flagship pages already contain their own decision guides, so adding a
  // second questionnaire there would create competing next steps.
  const orientationRailExclusions = new Set([
    '/', '/angebote', '/orientierung', '/sessions', '/codex',
    '/mihira-ceremonia', '/gutscheine', '/events/deep-rest',
    '/impressum', '/datenschutz', '/widerruf', '/rechtliches',
    '/vertraege', '/custom-gpt-terms'
  ]);
  const normalizedPath = location.pathname.replace(/index\.html$/, '').replace(/\/$/, '') || '/';
  // A few public domain pages use their own editorial hero names, but should
  // offer the same clear route back to orientation.
  const hero = document.querySelector('.ha-hero, .org-hero, .school-hero');
  const isDocumentPage = document.body.classList.contains('legal-page') || document.body.classList.contains('withdrawal-page');
  if (isNewPage && hero && !isDocumentPage && !orientationRailExclusions.has(normalizedPath) && !document.querySelector('[data-clarity-rail]')) {
    const rail = document.createElement('aside');
    rail.className = 'ha-clarity-rail';
    rail.dataset.clarityRail = '';
    rail.setAttribute('aria-label', language === 'en' ? 'Orientation' : 'Orientierung');
    rail.innerHTML = `
      <div class="ha-clarity-rail__copy">
        <p class="ha-clarity-rail__eyebrow" data-de="ORIENTIERUNG" data-en="ORIENTATION">ORIENTIERUNG</p>
        <h2 data-de="Du musst den passenden Weg nicht allein auswählen." data-en="You do not need to choose the right path alone.">Du musst den passenden Weg nicht allein auswählen.</h2>
        <p data-de="Wenn du noch zwischen Angeboten abwägst, führt dich der Wegweiser in wenigen Schritten zu einem sinnvollen Ausgangspunkt – ohne Buchung und ohne persönliche Angaben." data-en="If you are still weighing options, the guide helps you find a useful starting point in a few considered steps — without booking or sharing personal details.">Wenn du noch zwischen Angeboten abwägst, führt dich der Wegweiser in wenigen Schritten zu einem sinnvollen Ausgangspunkt – ohne Buchung und ohne persönliche Angaben.</p>
      </div>
      <a class="ha-clarity-rail__action" href="/orientierung/?${new URLSearchParams({ lang: language === 'en' ? 'en' : 'de', source })}" data-de="Passenden Einstieg finden →" data-en="Find your next step →">${language === 'en' ? 'Find your next step →' : 'Passenden Einstieg finden →'}</a>
    `;
    hero.after(rail);
  }

  // Mihira Ceremonia is a distinct mentoring path. Name the situations it can
  // hold before asking a visitor to choose a paid scope, while keeping clinical
  // and addiction-related care clearly outside the offer.
  if (isNewPage && (normalizedPath === '/mihira-ceremonia/mentoring' || location.pathname.includes('/mihira-ceremonia/mentoring/')) && !document.querySelector('#mentoring-focus')) {
    const offers = document.getElementById('angebote');
    if (offers) {
      const focus = document.createElement('section');
      focus.className = 'ha-section ha-focus-areas';
      focus.id = 'mentoring-focus';
      focus.innerHTML = `
        <p class="ha-eyebrow" data-de="MÖGLICHE FOKUSFELDER" data-en="POSSIBLE FOCUS AREAS">MÖGLICHE FOKUSFELDER</p>
        <h2 data-de="Wenn ein Übergang konkrete Aufmerksamkeit braucht." data-en="When a transition needs deliberate attention.">Wenn ein Übergang konkrete Aufmerksamkeit braucht.</h2>
        <p class="ha-entry-intro" data-de="Mentoring ist sinnvoll, wenn du nicht nach einer fertigen Lösung suchst, sondern einen klaren Rahmen für einen realen nächsten Schritt. Wir klären zuerst, ob das Anliegen und der Rahmen zusammenpassen." data-en="Mentoring is useful when you are not looking for a ready-made solution, but for a clear frame around a real next step. First, we clarify whether the concern and the scope fit together.">Mentoring ist sinnvoll, wenn du nicht nach einer fertigen Lösung suchst, sondern einen klaren Rahmen für einen realen nächsten Schritt. Wir klären zuerst, ob das Anliegen und der Rahmen zusammenpassen.</p>
        <div class="ha-focus-grid ha-focus-grid--three">
          <article class="ha-focus-card"><span>01</span><h3 data-de="Beziehung, Grenzen &amp; Gespräch" data-en="Relationships, boundaries &amp; conversation">Beziehung, Grenzen &amp; Gespräch</h3><p data-de="Für eine Beziehung oder Verbindung, in der ein Gespräch, eine Grenze oder ein nächster Schritt bewusster werden soll." data-en="For a relationship or connection where a conversation, boundary or next step needs more deliberate attention.">Für eine Beziehung oder Verbindung, in der ein Gespräch, eine Grenze oder ein nächster Schritt bewusster werden soll.</p></article>
          <article class="ha-focus-card"><span>02</span><h3 data-de="Übergang, Rolle &amp; Neuausrichtung" data-en="Transition, role &amp; reorientation">Übergang, Rolle &amp; Neuausrichtung</h3><p data-de="Für eine Veränderung in Arbeit, Familie oder persönlicher Rolle, die einen tragfähigen, alltagsnahen Rahmen braucht." data-en="For a change in work, family or personal role that needs a workable, everyday frame.">Für eine Veränderung in Arbeit, Familie oder persönlicher Rolle, die einen tragfähigen, alltagsnahen Rahmen braucht.</p></article>
          <article class="ha-focus-card"><span>03</span><h3 data-de="Gewohnheiten &amp; persönliche Zusagen" data-en="Habits &amp; personal commitments">Gewohnheiten &amp; persönliche Zusagen</h3><p data-de="Für eine Veränderung, die du ernsthaft verfolgen möchtest – etwa im Umgang mit Zeit, Routinen oder einem persönlichen Vorhaben." data-en="For a change you want to pursue seriously—such as how you use time, routines or a personal commitment.">Für eine Veränderung, die du ernsthaft verfolgen möchtest – etwa im Umgang mit Zeit, Routinen oder einem persönlichen Vorhaben.</p></article>
        </div>
        <p class="ha-focus-note" data-de="Mentoring ist keine medizinische, psychotherapeutische oder suchtbezogene Behandlung. Bei Gewichts-, Ess- oder Rauchthemen kann es eine ergänzende Reflexion über Alltag und Entscheidungen sein; für Diagnostik, Behandlung oder Rauchstopp-Unterstützung braucht es qualifizierte Fachhilfe." data-en="Mentoring is not medical, psychotherapeutic or addiction treatment. For weight, eating or smoking concerns, it can be a complementary reflection on everyday life and decisions; diagnosis, treatment and smoking-cessation support require qualified professional care.">Mentoring ist keine medizinische, psychotherapeutische oder suchtbezogene Behandlung. Bei Gewichts-, Ess- oder Rauchthemen kann es eine ergänzende Reflexion über Alltag und Entscheidungen sein; für Diagnostik, Behandlung oder Rauchstopp-Unterstützung braucht es qualifizierte Fachhilfe.</p>
      `;
      offers.before(focus);
    }
  }

  // Individual work needs a clear, observable frame.  It is distinct from
  // clinical care, team assessment and work with minors: the visitor can see
  // what belongs in the room, what is held confidentially and what follows.
  if (isNewPage && document.body.dataset.page === 'familien' && !document.querySelector('#individual-pathways')) {
    const familyAnchor = document.getElementById('schenken');
    if (familyAnchor) {
      const section = document.createElement('section');
      section.className = 'ha-section ha-individual-pathways';
      section.id = 'individual-pathways';
      section.innerHTML = `
        <p class="ha-eyebrow" data-de="INDIVIDUELLER RAHMEN" data-en="INDIVIDUAL FRAME">INDIVIDUELLER RAHMEN</p>
        <h2 data-de="Wenn ein persönliches Thema einen klaren nächsten Schritt braucht." data-en="When a personal concern needs a clear next step.">Wenn ein persönliches Thema einen klaren nächsten Schritt braucht.</h2>
        <p class="ha-entry-intro" data-de="Manchmal geht es nicht um die ganze Familie, sondern um einen konkreten Moment: den eigenen Standpunkt aussprechen, eine Grenze setzen, um Unterstützung bitten oder eine Entscheidung vorbereiten. Wir beginnen bei einer realen Situation und klären, welches Format dafür passend und verantwortbar ist." data-en="Sometimes the concern is not the whole family but one concrete moment: voicing your position, setting a boundary, asking for support or preparing a decision. We begin with a real situation and clarify which format is appropriate and responsible for it.">Manchmal geht es nicht um die ganze Familie, sondern um einen konkreten Moment: den eigenen Standpunkt aussprechen, eine Grenze setzen, um Unterstützung bitten oder eine Entscheidung vorbereiten. Wir beginnen bei einer realen Situation und klären, welches Format dafür passend und verantwortbar ist.</p>
        <div class="ha-focus-grid ha-focus-grid--three">
          <article class="ha-focus-card"><span>01</span><h3 data-de="Eigener Standpunkt" data-en="Your own position">Eigener Standpunkt</h3><p data-de="Selbstbewusstsein meinen wir hier ganz konkret: wahrnehmen, was dir wichtig ist, es in Worte fassen und in einer passenden Situation vertreten – ohne eine bestimmte Wirkung versprechen zu müssen." data-en="Here, self-confidence means something practical: noticing what matters to you, putting it into words and representing it in an appropriate situation—without promising a particular outcome.">Selbstbewusstsein meinen wir hier ganz konkret: wahrnehmen, was dir wichtig ist, es in Worte fassen und in einer passenden Situation vertreten – ohne eine bestimmte Wirkung versprechen zu müssen.</p></article>
          <article class="ha-focus-card"><span>02</span><h3 data-de="Selbstwert &amp; Grenzen" data-en="Self-worth &amp; boundaries">Selbstwert &amp; Grenzen</h3><p data-de="Nicht als Versprechen, Selbstwert zu „reparieren“, sondern als Arbeitsfrage: Welche Bedürfnisse, Grenzen und Beiträge behandelst du in deinen Entscheidungen als relevant – und was wäre ein kleiner, stimmiger nächster Schritt?" data-en="Not as a promise to “fix” self-worth, but as a working question: which needs, boundaries and contributions do you treat as relevant in your decisions—and what would be one small, fitting next step?">Nicht als Versprechen, Selbstwert zu „reparieren“, sondern als Arbeitsfrage: Welche Bedürfnisse, Grenzen und Beiträge behandelst du in deinen Entscheidungen als relevant – und was wäre ein kleiner, stimmiger nächster Schritt?</p></article>
          <article class="ha-focus-card"><span>03</span><h3 data-de="Alltag &amp; Umsetzung" data-en="Everyday action">Alltag &amp; Umsetzung</h3><p data-de="Am Ende steht keine Deutung über dich, sondern eine überprüfbare Vereinbarung mit dir selbst: ein Gespräch, eine Bitte, eine Grenze oder ein Versuch im Alltag. Was davon bleibt, entscheidest du selbst." data-en="The result is not an interpretation of you, but a testable agreement with yourself: a conversation, a request, a boundary or an everyday experiment. You decide what remains with you.">Am Ende steht keine Deutung über dich, sondern eine überprüfbare Vereinbarung mit dir selbst: ein Gespräch, eine Bitte, eine Grenze oder ein Versuch im Alltag. Was davon bleibt, entscheidest du selbst.</p></article>
        </div>
        <aside class="ha-individual-pathways__note"><h3 data-de="Für Kinder und Jugendliche" data-en="For children and young people">Für Kinder und Jugendliche</h3><p data-de="Bei Minderjährigen beginnt der Rahmen mit den Sorgeberechtigten bzw. der verantwortlichen Institution. Human Architecture erstellt keine individuellen Kinderprofile und ersetzt keine Beratung, Diagnostik oder Behandlung. Für Gruppen arbeiten wir altersgerecht an Beteiligung, Sprache für Bedürfnisse, Grenzen und Miteinander; persönliche oder belastende Anliegen gehören in die passende fachliche Unterstützung." data-en="For minors, the frame starts with the parent or guardian and the responsible institution. Human Architecture does not create individual child profiles and does not replace counselling, assessment or treatment. In groups, we work in age-appropriate ways with participation, language for needs, boundaries and getting along; personal or distressing concerns belong with appropriate qualified support.">Bei Minderjährigen beginnt der Rahmen mit den Sorgeberechtigten bzw. der verantwortlichen Institution. Human Architecture erstellt keine individuellen Kinderprofile und ersetzt keine Beratung, Diagnostik oder Behandlung. Für Gruppen arbeiten wir altersgerecht an Beteiligung, Sprache für Bedürfnisse, Grenzen und Miteinander; persönliche oder belastende Anliegen gehören in die passende fachliche Unterstützung.</p><a class="ha-text-link" href="/kooperationen/kindergruppen/" data-de="Rahmen für Kindergruppen ansehen" data-en="View the framework for children’s groups">Rahmen für Kindergruppen ansehen</a></aside>
        <a class="ha-button" href="/?context=codex&amp;offer=Pers%C3%B6nliche+Kl%C3%A4rung&amp;source=familien&amp;lang=de#contact" data-de="Persönliches Anliegen klären" data-en="Clarify a personal concern">Persönliches Anliegen klären</a>
      `;
      familyAnchor.before(section);
    }
  }

  // The Body of Business is deliberately placed between the flagship workshop
  // and the individual-in-team safeguards. It expands the workshop's logic
  // without turning personal reflection into an HR assessment.
  if (isNewPage && document.body.dataset.page === 'organizations' && !document.querySelector('#body-of-business')) {
    const bodyOfBusinessAnchor = document.getElementById('beispiel');
    if (bodyOfBusinessAnchor) {
      const section = document.createElement('section');
      section.className = 'org-section org-body-of-business';
      section.id = 'body-of-business';
      section.setAttribute('aria-labelledby', 'body-of-business-title');
      section.innerHTML = `
        <div class="org-wrap">
          <div class="org-body-of-business__intro">
            <p class="org-kicker" data-de="DER BODY OF BUSINESS" data-en="THE BODY OF BUSINESS">DER BODY OF BUSINESS</p>
            <h2 id="body-of-business-title" data-de="Arbeit wirkt auf mehreren Ebenen zugleich." data-en="Work operates across several levels at once.">Arbeit wirkt auf mehreren Ebenen zugleich.</h2>
            <p class="org-intro" data-de="Eine wiederkehrende Teamfrage ist selten nur eine Frage von Kommunikation. Sie zeigt sich im Menschen, in Regulation, Beziehungen, Teamdynamik und den Bedingungen der Organisation. Der Body of Business macht diese Ebenen sichtbar, damit aus Deutung konkrete Arbeitsvereinbarungen werden können." data-en="A recurring team issue is rarely only a communication issue. It appears in the person, regulation, relationships, team dynamics and the organization’s conditions. The Body of Business makes these levels visible so that interpretation can become practical working agreements.">Eine wiederkehrende Teamfrage ist selten nur eine Frage von Kommunikation. Sie zeigt sich im Menschen, in Regulation, Beziehungen, Teamdynamik und den Bedingungen der Organisation. Der Body of Business macht diese Ebenen sichtbar, damit aus Deutung konkrete Arbeitsvereinbarungen werden können.</p>
          </div>
          <div class="org-body-levels" role="list" aria-label="Five interconnected levels">
            <article role="listitem"><span>01</span><h3 data-de="Individuum" data-en="Individual">Individuum</h3><p data-de="Arbeitsbedingungen, Aufmerksamkeit, Entscheidungswege und persönliche Grenzen." data-en="Working conditions, attention, decision-making and personal boundaries.">Arbeitsbedingungen, Aufmerksamkeit, Entscheidungswege und persönliche Grenzen.</p></article>
            <article role="listitem"><span>02</span><h3 data-de="Körper &amp; Regulation" data-en="Body &amp; regulation">Körper &amp; Regulation</h3><p data-de="Belastung, Fokus, Tempo und Erholung als nicht-klinischer Arbeitskontext." data-en="Load, focus, pace and recovery as a non-clinical work context.">Belastung, Fokus, Tempo und Erholung als nicht-klinischer Arbeitskontext.</p></article>
            <article role="listitem"><span>03</span><h3 data-de="Beziehungen" data-en="Relationships">Beziehungen</h3><p data-de="Vertrauen, Erwartungen, Rückmeldung und der Umgang mit Reibung." data-en="Trust, expectations, feedback and how friction is handled.">Vertrauen, Erwartungen, Rückmeldung und der Umgang mit Reibung.</p></article>
            <article role="listitem"><span>04</span><h3 data-de="Team" data-en="Team">Team</h3><p data-de="Rollen, Übergaben, Entscheidungsrechte und gemeinsame Arbeitsrhythmen." data-en="Roles, handovers, decision rights and shared working rhythms.">Rollen, Übergaben, Entscheidungsrechte und gemeinsame Arbeitsrhythmen.</p></article>
            <article role="listitem"><span>05</span><h3 data-de="Organisation" data-en="Organization">Organisation</h3><p data-de="Strukturen, Prioritäten und Rahmenbedingungen, die Zusammenarbeit ermöglichen oder erschweren." data-en="Structures, priorities and conditions that enable or constrain collaboration.">Strukturen, Prioritäten und Rahmenbedingungen, die Zusammenarbeit ermöglichen oder erschweren.</p></article>
          </div>
          <p class="org-body-of-business__caption" data-de="Die Ebenen sind verbunden: Ein Arbeitsproblem wird nicht vorschnell einer einzelnen Person zugeschrieben." data-en="The levels are connected: a work issue is not prematurely assigned to one person.">Die Ebenen sind verbunden: Ein Arbeitsproblem wird nicht vorschnell einer einzelnen Person zugeschrieben.</p>
          <div class="org-body-of-business__method">
            <div><p class="org-kicker" data-de="UNSER ARBEITSWEG" data-en="HOW WE WORK">UNSER ARBEITSWEG</p><h3 data-de="Von einer konkreten Frage zu überprüfbaren nächsten Schritten." data-en="From a specific question to testable next steps.">Von einer konkreten Frage zu überprüfbaren nächsten Schritten.</h3></div>
            <ol>
              <li><strong data-de="Klärung" data-en="Clarify">Klärung</strong><span data-de="Arbeitsfrage, Beteiligte, Grenzen und Erfolgskriterien gemeinsam festlegen." data-en="Agree the question, relevant people, boundaries and criteria for review.">Arbeitsfrage, Beteiligte, Grenzen und Erfolgskriterien gemeinsam festlegen.</span></li>
              <li><strong data-de="Wahrnehmen" data-en="Notice">Wahrnehmen</strong><span data-de="Beobachtbare Situationen, Muster und Perspektiven entlang der fünf Ebenen sammeln." data-en="Collect observable situations, patterns and perspectives across the five levels.">Beobachtbare Situationen, Muster und Perspektiven entlang der fünf Ebenen sammeln.</span></li>
              <li><strong data-de="Übersetzen" data-en="Translate">Übersetzen</strong><span data-de="Unterschiede in Rollen, Informationen, Übergaben oder Entscheidungswege übersetzen." data-en="Translate differences into roles, information, handovers or decision paths.">Unterschiede in Rollen, Informationen, Übergaben oder Entscheidungswege übersetzen.</span></li>
              <li><strong data-de="Erproben" data-en="Test">Erproben</strong><span data-de="Wenige, konkrete Vereinbarungen im echten Arbeitsalltag testen." data-en="Test a small number of concrete agreements in real work.">Wenige, konkrete Vereinbarungen im echten Arbeitsalltag testen.</span></li>
              <li><strong data-de="Auswerten" data-en="Evaluate">Auswerten</strong><span data-de="Am vereinbarten Reviewpunkt prüfen, was tragfähig ist, was angepasst wird und was offen bleibt." data-en="At the agreed review point, examine what holds, what is adjusted and what remains open.">Am vereinbarten Reviewpunkt prüfen, was tragfähig ist, was angepasst wird und was offen bleibt.</span></li>
            </ol>
          </div>
          <div class="org-body-solutions"><p class="org-kicker" data-de="CORPORATE SOLUTIONS" data-en="CORPORATE SOLUTIONS">CORPORATE SOLUTIONS</p><div><article><h3 data-de="Leadership &amp; Rollen" data-en="Leadership &amp; roles">Leadership &amp; Rollen</h3><p data-de="Entscheidungsräume, Delegation und Verantwortung klären." data-en="Clarify decision space, delegation and responsibility.">Entscheidungsräume, Delegation und Verantwortung klären.</p></article><article><h3 data-de="Team &amp; Schnittstellen" data-en="Teams &amp; interfaces">Team &amp; Schnittstellen</h3><p data-de="Zusammenarbeit, Übergaben und Reibung arbeitsnah bearbeiten." data-en="Work on collaboration, handovers and friction close to everyday practice.">Zusammenarbeit, Übergaben und Reibung arbeitsnah bearbeiten.</p></article><article><h3 data-de="Veränderung &amp; Integration" data-en="Change &amp; integration">Veränderung &amp; Integration</h3><p data-de="Neue Vereinbarungen über einen definierten Zeitraum erproben und überprüfen." data-en="Test and review new agreements over a defined period.">Neue Vereinbarungen über einen definierten Zeitraum erproben und überprüfen.</p></article></div></div>
          <aside class="org-body-of-business__note"><h3 data-de="Systemische Organisationsaufstellung – wenn sie zur Frage passt" data-en="Systemic organizational constellation work – when it fits the question">Systemische Organisationsaufstellung – wenn sie zur Frage passt</h3><p data-de="Sie kann als ergänzende, moderierte Reflexionsmethode genutzt werden, um Beziehungen, Rollen oder Spannungen aus unterschiedlichen Perspektiven zu betrachten. Sie ersetzt keine Organisationsdiagnostik, Mediation, Therapie oder personalbezogene Entscheidung. Ob sie passend ist, wird vorab mit dem Auftrag geklärt." data-en="It can be used as a complementary facilitated reflection method to look at relationships, roles or tensions from different perspectives. It does not replace organizational diagnosis, mediation, therapy or people-related decision-making. Whether it fits is agreed with the client beforehand.">Sie kann als ergänzende, moderierte Reflexionsmethode genutzt werden, um Beziehungen, Rollen oder Spannungen aus unterschiedlichen Perspektiven zu betrachten. Sie ersetzt keine Organisationsdiagnostik, Mediation, Therapie oder personalbezogene Entscheidung. Ob sie passend ist, wird vorab mit dem Auftrag geklärt.</p></aside>
        </div>
      `;
      bodyOfBusinessAnchor.before(section);
    }
  }

  if (isNewPage && document.body.dataset.page === 'organizations' && !document.querySelector('#individual-in-team')) {
    const teamAnchor = document.getElementById('beispiel');
    if (teamAnchor) {
      const section = document.createElement('section');
      section.className = 'org-section org-individual-in-team';
      section.id = 'individual-in-team';
      section.innerHTML = `
        <div class="org-wrap">
          <p class="org-kicker" data-de="DAS INDIVIDUUM IM TEAM" data-en="THE INDIVIDUAL IN A TEAM">DAS INDIVIDUUM IM TEAM</p>
          <h2 data-de="Persönliche Klarheit ist kein Personalurteil." data-en="Personal clarity is not a personnel judgement.">Persönliche Klarheit ist kein Personalurteil.</h2>
          <p class="org-intro" data-de="Teamarbeit wird besser, wenn Menschen ihre Arbeitsbedingungen, Grenzen und Entscheidungswege benennen können. Das ist keine Bewertung einer Person und kein Instrument für Auswahl, Leistung oder Entwicklungsgespräche." data-en="Teamwork improves when people can name their working conditions, boundaries and decision paths. This is not an evaluation of a person and not a tool for selection, performance or development reviews.">Teamarbeit wird besser, wenn Menschen ihre Arbeitsbedingungen, Grenzen und Entscheidungswege benennen können. Das ist keine Bewertung einer Person und kein Instrument für Auswahl, Leistung oder Entwicklungsgespräche.</p>
          <div class="org-grid">
            <article class="org-card"><span class="org-card__num">01 · SELBSTKLARHEIT</span><h3 data-de="Was eine Person selbst klärt" data-en="What a person clarifies for themselves">Was eine Person selbst klärt</h3><p data-de="Zum Beispiel: Welche Information brauche ich? Wann spreche ich einen Engpass an? Was hilft mir, eine Entscheidung vorzubereiten? Die persönliche Arbeitskarte gehört der jeweiligen Person." data-en="For example: What information do I need? When do I raise a capacity concern? What helps me prepare a decision? The Personal Work Map belongs to that person.">Zum Beispiel: Welche Information brauche ich? Wann spreche ich einen Engpass an? Was hilft mir, eine Entscheidung vorzubereiten? Die persönliche Arbeitskarte gehört der jeweiligen Person.</p></article>
            <article class="org-card"><span class="org-card__num">02 · TEAMVEREINBARUNG</span><h3 data-de="Was das Team gemeinsam nutzt" data-en="What the team uses together">Was das Team gemeinsam nutzt</h3><p data-de="Nur das, was Menschen freiwillig als arbeitsrelevant teilen möchten, wird in konkrete Teamvereinbarungen übersetzt: Übergaben, Entscheidungen, Feedback oder Erreichbarkeit." data-en="Only what people voluntarily choose to share as work-relevant is translated into concrete team agreements: handovers, decisions, feedback or availability.">Nur das, was Menschen freiwillig als arbeitsrelevant teilen möchten, wird in konkrete Teamvereinbarungen übersetzt: Übergaben, Entscheidungen, Feedback oder Erreichbarkeit.</p></article>
            <article class="org-card"><span class="org-card__num">03 · VERTRAULICHKEIT</span><h3 data-de="Was bei der Person bleibt" data-en="What stays with the person">Was bei der Person bleibt</h3><p data-de="Individuelle Reflexionen, Notizen und persönliche Deutungen werden nicht an Führungskräfte oder HR weitergegeben. Die Organisation erhält nur den vorab vereinbarten, gemeinsamen Rahmen und freigegebene Ergebnisse." data-en="Individual reflections, notes and personal interpretations are not passed to managers or HR. The organisation receives only the jointly agreed frame and released outcomes.">Individuelle Reflexionen, Notizen und persönliche Deutungen werden nicht an Führungskräfte oder HR weitergegeben. Die Organisation erhält nur den vorab vereinbarten, gemeinsamen Rahmen und freigegebene Ergebnisse.</p></article>
          </div>
          <p class="org-note" data-de="Wenn bei einer Person eine persönliche, gesundheitliche oder psychische Belastung im Vordergrund steht, ist Human Architecture nicht der richtige Behandlungsrahmen. Wir benennen diese Grenze offen und verweisen auf passende qualifizierte Unterstützung." data-en="When a person’s primary concern is personal, health-related or psychological strain, Human Architecture is not the appropriate treatment setting. We name that boundary clearly and refer to suitable qualified support.">Wenn bei einer Person eine persönliche, gesundheitliche oder psychische Belastung im Vordergrund steht, ist Human Architecture nicht der richtige Behandlungsrahmen. Wir benennen diese Grenze offen und verweisen auf passende qualifizierte Unterstützung.</p>
        </div>
      `;
      teamAnchor.before(section);
    }
  }

  // Bespoke cooperation needs a clearer decision path than a generic contact
  // button. Each field states what establishes fit, preserves professional
  // boundaries and ends in a scoped enquiry rather than a misleading checkout.
  if (isNewPage && document.body.dataset.page === 'kooperationen' && !document.querySelector('#partnership-next-steps')) {
    const partnershipFields = [
      ['bildung', 'Bildung und Jugend', 'Education and Youth',
        'Woran wir die Passung erkennen', 'Ein Bildungsformat ist sinnvoll, wenn die Einrichtung einen klaren Lernanlass benennt und die Verantwortung für Teilnahme, Aufsicht und Schutz trägt.', ['Altersgruppe und konkreter Rahmen', 'was die Gruppe am Ende besser einordnen oder besprechen können soll', 'wer Einwilligung, Aufsicht und einen sicheren Ansprechweg verantwortet'], 'Bildungskooperation konkret anfragen',
        'How we establish fit', 'An education format is useful when the institution can name a clear learning purpose and holds responsibility for participation, supervision and safeguarding.', ['the age group and setting', 'what the group should be better able to understand or discuss afterwards', 'who is responsible for consent, supervision and a safe point of contact'], 'Enquire about an education partnership'],
      ['familien', 'Frauen und Familien', 'Women and Families',
        'Was eine gute Verbindung ausmacht', 'Eine Familienkooperation bleibt klar, wenn Empfehlungen freiwillig sind, Fachrollen sichtbar bleiben und persönliche Informationen bei den Familien bleiben.', ['welche Übergangsphase oder welches Angebot ergänzt werden soll', 'ob es um Empfehlung, einen Impuls, einen Gutschein oder ein gemeinsames Format geht', 'wie Familien frei entscheiden und direkt mit Human Architecture Kontakt aufnehmen können'], 'Familienkooperation besprechen',
        'What makes a sound connection', 'A family partnership stays clear when referrals are voluntary, professional roles remain visible and personal information stays with the families.', ['which transition or existing offer should be complemented', 'whether the idea is a referral, an impulse, a voucher or a shared format', 'how families can choose freely and contact Human Architecture directly'], 'Discuss a family partnership'],
      ['bewegung', 'Bewegung und Praxis', 'Movement and Practice',
        'So bleibt die Praxis im Mittelpunkt', 'Wir verbinden uns mit vorhandener Bewegungsexpertise. Training, technische Anleitung und gesundheitsbezogene Entscheidungen bleiben bei den jeweils zuständigen Fachpersonen.', ['welche Situation im Training oder Alltag der Gruppe genauer betrachtet werden soll', 'welche Fachrollen bereits im Raum sind', 'wie Beobachtung, Teilnahme und Rückmeldung klar und freiwillig gestaltet werden'], 'Praxis-Kooperation konkret anfragen',
        'Keeping practice at the centre', 'We connect with existing movement expertise. Training, technical guidance and health-related decisions remain with the responsible professionals.', ['which situation in training or group life needs closer attention', 'which professional roles are already present', 'how observation, participation and feedback are made clear and voluntary'], 'Enquire about a practice partnership'],
      ['gesundheit', 'Gesundheit und Wohlbefinden', 'Health and Wellbeing',
        'Der passende, nicht-klinische Rahmen', 'Wir klären vorab, ob ein ergänzendes Reflexions- oder Bildungsformat sinnvoll ist. Medizinische, therapeutische und diagnostische Fragen bleiben außerhalb dieses Angebots.', ['welche nicht-klinische Fragestellung im Vordergrund steht', 'welche Fachgrenzen und Verweiswege bereits definiert sind', 'wie Interessierte freiwillig und datensparsam Kontakt aufnehmen'], 'Ergänzendes Format anfragen',
        'The appropriate non-clinical frame', 'We clarify in advance whether a complementary reflection or education format is useful. Medical, therapeutic and diagnostic questions remain outside this offer.', ['which non-clinical question is central', 'which professional boundaries and referral routes are already defined', 'how interested people can make contact voluntarily and with minimal data'], 'Enquire about a complementary format'],
      ['arbeit', 'Arbeit und Führung', 'Work and Leadership',
        'Zusammenarbeit ohne Personenbewertung', 'Bei Organisationen beginnen wir mit einer konkreten Arbeitsfrage. Persönliche Reflexion wird nicht zu HR-Daten, Leistungsbeurteilung oder Auswahlentscheidung.', ['welche Arbeitsfrage, Entscheidung oder Schnittstelle im Fokus steht', 'wer Auftrag, Teilnahme und vertrauliche Grenzen verantwortet', 'woran die Zusammenarbeit nach einem vereinbarten Zeitraum überprüft wird'], 'Arbeits- oder Führungsformat anfragen',
        'Collaboration without judging people', 'With organisations, we begin with a concrete work question. Personal reflection does not become HR data, performance assessment or a selection decision.', ['which work question, decision or interface is in focus', 'who is responsible for the brief, participation and confidentiality boundaries', 'how the work will be reviewed after an agreed period'], 'Enquire about a work or leadership format'],
      ['institutionen', 'Institutionen und Kultur', 'Institutions and Culture',
        'Vom Thema zu einem verantwortbaren Format', 'Für Institutionen, Kultur und Community entwickeln wir keine fertige Schablone. Wir beginnen mit der öffentlichen oder internen Frage, dem Publikum und einem realistischen Rahmen.', ['welche Frage, Perspektive oder Begegnung das Format eröffnen soll', 'ob der Rahmen öffentlich, intern oder kuratiert ist und wer ihn verantwortet', 'welche Zeit, Zugänglichkeit, Kommunikation und Mittel dafür tatsächlich zur Verfügung stehen'], 'Institutionelles Format anfragen',
        'From a theme to a responsible format', 'For institutions, culture and community, we do not apply a ready-made template. We begin with the public or internal question, the audience and a realistic frame.', ['which question, perspective or encounter the format should open', 'whether the setting is public, internal or curated and who is responsible for it', 'which time, accessibility, communication and resources are genuinely available'], 'Enquire about an institutional format']
    ];
    partnershipFields.forEach(([id, deOffer, enOffer, deTitle, deCopy, dePoints, deAction, enTitle, enCopy, enPoints, enAction]) => {
      const section = document.getElementById(id);
      if (!section || section.querySelector('.partnership-deepening')) return;
      const english = language === 'en';
      const title = english ? enTitle : deTitle;
      const copy = english ? enCopy : deCopy;
      const action = english ? enAction : deAction;
      const pointMarkup = dePoints.map((point, index) => `<li data-de="${point}" data-en="${enPoints[index]}">${english ? enPoints[index] : point}</li>`).join('');
      const deEnquiry = new URL(enquiryUrl('partnership', deOffer));
      const enEnquiry = new URL(enquiryUrl('partnership', enOffer));
      deEnquiry.searchParams.set('lang', 'de');
      enEnquiry.searchParams.set('lang', 'en');
      const panel = document.createElement('div');
      panel.className = 'partnership-deepening';
      panel.innerHTML = `<details><summary><span data-de="Vertiefen" data-en="Go deeper">${english ? 'Go deeper' : 'Vertiefen'}</span><strong data-de="${deTitle}" data-en="${enTitle}">${title}</strong></summary><div class="partnership-deepening__body"><p data-de="${deCopy}" data-en="${enCopy}">${copy}</p><ul>${pointMarkup}</ul></div></details><a class="ha-text-link" href="${english ? enEnquiry.href : deEnquiry.href}" data-href-de="${deEnquiry.href}" data-href-en="${enEnquiry.href}" data-de="${deAction} →" data-en="${enAction} →">${action} →</a>`;
      const actionButton = section.querySelector('.ha-button:last-of-type');
      if (actionButton) actionButton.after(panel); else section.append(panel);
    });
    const enquiry = document.getElementById('anfrage');
    if (enquiry) {
      const note = document.createElement('p');
      note.id = 'partnership-next-steps';
      note.className = 'partnership-enquiry__note';
      note.dataset.de = 'Kooperationen werden individuell abgestimmt. Deshalb beginnt jede Zusammenarbeit mit einer Anfrage und einer schriftlichen Klärung von Umfang, Verantwortlichkeiten, Termin und Kosten – nicht mit einem automatischen Online-Kauf.';
      note.dataset.en = 'Partnerships are individually scoped. Every collaboration therefore begins with an enquiry and written clarification of scope, responsibilities, timing and fees—not with an automatic online purchase.';
      note.textContent = language === 'en' ? note.dataset.en : note.dataset.de;
      enquiry.querySelector('.partnership-message')?.prepend(note);
    }
  }

  function updateVoucher(){
    if(!voucher || !voucherLink) return;
    const paymentUrl = voucherPayments[voucher.value];
    voucherLink.href = paymentUrl || enquiryUrl('voucher',choices[voucher.value]);
    voucherLink.dataset.de = paymentUrl ? 'Sicher bezahlen & Gutschein anfordern' : 'Unverbindlich anfragen';
    voucherLink.dataset.en = paymentUrl ? 'Pay securely & request voucher' : 'Send a non-binding enquiry';
    voucherLink.textContent = language === 'en' ? voucherLink.dataset.en : voucherLink.dataset.de;
  }
  function setLanguage(lang){
    language = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-de][data-en]').forEach(el => {el.textContent=el.dataset[lang];});
    document.querySelectorAll('[data-clarity-rail]').forEach(el => el.setAttribute('aria-label', lang === 'en' ? 'Orientation' : 'Orientierung'));
    document.querySelectorAll('[data-language]').forEach(el => el.setAttribute('aria-pressed',String(el.dataset.language === lang)));
    document.querySelectorAll('a[data-href-de][data-href-en]').forEach(el => { el.setAttribute('href', el.dataset['href'+(lang === 'en' ? 'En' : 'De')]); });
    document.querySelectorAll('a[href]').forEach(el=>{
      const raw=el.getAttribute('href');
      if(!raw || raw.startsWith('#') || /^(mailto:|tel:)/.test(raw))return;
      const u=new URL(el.href,document.baseURI);
      if(u.origin===location.origin && !u.pathname.includes('/what-is-human-architecture/')){u.searchParams.set('lang',lang);el.href=u.href;}
    });
    updateVoucher();
  }

  if(isNewPage){
    document.querySelectorAll('[data-language]').forEach(el => el.addEventListener('click',()=>setLanguage(el.dataset.language)));
    if(location.protocol==='file:')document.querySelectorAll('a[href]').forEach(el=>{
      const raw=el.getAttribute('href');
      if(!raw || raw.startsWith('#') || /^(https?:|mailto:|tel:)/.test(raw))return;
      const u=new URL(raw,document.baseURI);
      if(u.pathname.endsWith('/'))u.pathname+='index.html';
      el.href=u.href;
    });
    if(voucher){
      if(Object.hasOwn(choices,q.get('voucher')))voucher.value=q.get('voucher');
      voucher.addEventListener('change',updateVoucher);
      document.querySelectorAll('a[href*="voucher="]').forEach(el=>{ const u=new URL(el.href);u.searchParams.set('source',source);el.href=u.href; });
    }
    setLanguage(language);
  } else {
    if(location.protocol==='file:') {
      const nested=document.body.classList.contains('method-page') || location.pathname.includes('/babymesse/');
      const root=new URL(nested?'../':'./',document.baseURI);
      document.querySelectorAll('a[href^="/"]').forEach(el=>{
        const raw=el.getAttribute('href');if(raw.startsWith('//'))return;
        const parsed=new URL(raw,'https://preview.invalid');
        let route=parsed.pathname.slice(1);if(!route || route.endsWith('/'))route+='index.html';
        el.href=new URL(route+parsed.search+parsed.hash,root).href;
      });
    }
    if(q.get('lang'))document.querySelector('.lang-button[data-lang="'+(q.get('lang')==='de'?'de':'en')+'"]')?.click();
    const select=document.getElementById('context');
    const message=document.getElementById('message');
    const context=q.get('context');
    if(select && [...select.options].some(o=>o.value===context))select.value=context;
    const offer=(q.get('offer') || '').replace(/[\r\n<>]/g,' ').slice(0,120);
    if(message && !message.value && offer){
      message.value=language==='de' ? 'Ich interessiere mich für: '+offer+'.\nBitte sendet mir Informationen zu Umfang, Preis und Verfügbarkeit.\n\nMein Anliegen: \n\nGefunden über: '+source : 'I am interested in: '+offer+'.\nPlease share the scope, price and availability.\n\nMy enquiry: \n\nFound through: '+source;
    }
  }
});
