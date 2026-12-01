(() => {
  const root = document.documentElement;
  const languageButtons = [...document.querySelectorAll('[data-language]')];

  const setLanguage = (language, updateUrl = true) => {
    const lang = language === 'en' ? 'en' : 'de';
    root.lang = lang;
    document.querySelectorAll('[data-de][data-en]').forEach((element) => {
      element.textContent = element.dataset[lang];
    });
    document.querySelectorAll('[data-de-placeholder][data-en-placeholder]').forEach((element) => {
      element.placeholder = element.dataset[`${lang}Placeholder`];
    });
    languageButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.language === lang)));
    document.title = lang === 'en'
      ? 'RETURN · Breathwork, Yoga Nidra & Deep Rest | Mihira Ceremonia'
      : 'RETURN · Breathwork, Yoga Nidra & Deep Rest | Mihira Ceremonia';
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = lang === 'en'
      ? 'RETURN is a guided group experience for breath, body awareness, regulation, Yoga Nidra and deep rest—available for future public dates and private groups.'
      : 'RETURN ist eine geführte Gruppenerfahrung für Atem, Körperwahrnehmung, Regulation, Yoga Nidra und tiefe Ruhe – für künftige öffentliche Termine und private Gruppen.';
    if (updateUrl) {
      const url = new URL(window.location.href);
      if (lang === 'en') url.searchParams.set('lang', 'en'); else url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    }
  };

  languageButtons.forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.language)));
  const requestedLanguage = new URLSearchParams(location.search).get('lang');
  setLanguage(requestedLanguage === 'en' ? 'en' : 'de', false);

  const sound = document.querySelector('#return-sound');
  const soundToggle = document.querySelector('[data-sound-toggle]');
  const soundLabel = document.querySelector('[data-sound-label]');
  if (sound && soundToggle && soundLabel) {
    // Browsers require an interaction before sound can start. After the first intentional
    // page interaction, the atmosphere begins softly; the control remains an immediate off switch.
    sound.volume = 0.13;
    const syncSoundToggle = (isPlaying) => {
      soundToggle.setAttribute('aria-pressed', String(isPlaying));
      soundToggle.classList.toggle('is-playing', isPlaying);
      soundLabel.textContent = isPlaying
        ? (root.lang === 'en' ? 'Sound off' : 'Klang aus')
        : (root.lang === 'en' ? 'Begin with sound' : 'Mit Klang beginnen');
    };

    let interactionHandled = false;
    const removeArrivalListeners = () => {
      window.removeEventListener('pointerdown', beginFromArrival);
      window.removeEventListener('keydown', beginFromArrival);
    };
    const beginSound = async () => {
      if (interactionHandled || !sound.paused) return;
      interactionHandled = true;
      removeArrivalListeners();
      try {
        await sound.play();
        syncSoundToggle(true);
      } catch {
        syncSoundToggle(false);
      }
    };
    const beginFromArrival = (event) => {
      if (event.target instanceof Element && event.target.closest('[data-sound-toggle]')) return;
      beginSound();
    };
    window.addEventListener('pointerdown', beginFromArrival);
    window.addEventListener('keydown', beginFromArrival);

    soundToggle.addEventListener('pointerdown', () => {
      interactionHandled = true;
      removeArrivalListeners();
    });
    soundToggle.addEventListener('click', async () => {
      if (sound.paused) {
        try {
          await sound.play();
          syncSoundToggle(true);
        } catch {
          syncSoundToggle(false);
        }
      } else {
        sound.pause();
        syncSoundToggle(false);
      }
    });
    languageButtons.forEach((button) => button.addEventListener('click', () => syncSoundToggle(!sound.paused)));
  }

  const serialize = (form) => {
    const data = Object.fromEntries(new FormData(form).entries());
    form.querySelectorAll('input[type="checkbox"]').forEach((input) => { data[input.name] = input.checked; });
    data.language = root.lang;
    return data;
  };

  const submitForm = (form, endpoint, messages) => {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const status = form.querySelector('.form-status');
      const button = form.querySelector('.submit-button');
      if (!form.reportValidity()) return;
      status.className = 'form-status';
      status.textContent = root.lang === 'en' ? 'Sending…' : 'Wird gesendet…';
      button.disabled = true;
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(serialize(form))
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || !result.ok) throw new Error(result.error || 'Submission failed');
        status.className = 'form-status success';
        status.textContent = root.lang === 'en' ? messages.en : messages.de;
        form.reset();
        if (result.cashOnArrival) {
          status.textContent = root.lang === 'en'
            ? `Registration received. Please bring ${result.cashAmount} in cash to RETURN on the evening.`
            : `Anmeldung erhalten. Bitte bringe ${result.cashAmount} zur RETURN Session am Abend passend in bar mit.`;
        } else if (result.paymentUrl) {
          status.textContent = root.lang === 'en'
            ? 'Your enquiry is received. We confirm availability, the binding framework and the next step with you in writing.'
            : 'Deine Anfrage ist eingegangen. Verfügbarkeit, verbindlichen Rahmen und nächsten Schritt bestätigen wir dir schriftlich.';
        }
      } catch (error) {
        status.className = 'form-status error';
        status.textContent = root.lang === 'en'
          ? 'This could not be sent. Please email hello@human-architecture.info.'
          : 'Das konnte nicht gesendet werden. Bitte schreibe an hello@human-architecture.info.';
      } finally {
        button.disabled = false;
      }
    });
  };

  const organizationForm = document.querySelector('#organization-form');
  if (organizationForm) submitForm(organizationForm, '/api/return-partner', {
    de: 'Danke. Wir prüfen deine Anfrage und melden uns mit einer Empfehlung für Format, Aufbau und nächsten Schritt.',
    en: 'Thank you. We will review your enquiry and respond with a recommendation for format, structure and next step.'
  });
})();
