(() => {
  const root = document.documentElement;
  const languageButtons = [...document.querySelectorAll('[data-language]')];
  let language = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'de';

  const setLanguage = (next, updateUrl = true) => {
    language = next === 'en' ? 'en' : 'de';
    root.lang = language;
    document.querySelectorAll('[data-de][data-en]').forEach((element) => { element.textContent = element.dataset[language]; });
    document.querySelectorAll('[data-de-placeholder][data-en-placeholder]').forEach((element) => { element.placeholder = element.dataset[`${language}Placeholder`]; });
    languageButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
    document.title = language === 'en'
      ? 'Understand Western Astrology | Foundational Course | Human Architecture®'
      : 'Westliche Astrologie verstehen | Grundlagenkurs | Human Architecture®';
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = language === 'en'
      ? 'A structured foundational course covering planets, signs, houses, aspects and reading Western natal charts.'
      : 'Ein strukturierter Grundlagenkurs zu Planeten, Zeichen, Häusern, Aspekten und dem Lesen westlicher Geburtshoroskope.';
    if (updateUrl) {
      const url = new URL(location.href);
      if (language === 'en') url.searchParams.set('lang', 'en'); else url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    }
  };

  languageButtons.forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.language)));
  setLanguage(language, false);

  const form = document.querySelector('#astrology-interest-form');
  if (!form) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity() || form.elements.website.value) return;
    const status = form.querySelector('.form-status');
    const button = form.querySelector('.submit-button');
    const data = new FormData(form);
    const interest = data.get('interest').trim();
    const note = data.get('message').trim();
    const message = [
      language === 'en' ? `Interest: ${interest}` : `Interesse: ${interest}`,
      note || (language === 'en' ? 'No additional note provided.' : 'Keine zusätzliche Notiz angegeben.')
    ].join('\n\n');

    status.className = 'form-status';
    status.textContent = language === 'en' ? 'Sending…' : 'Wird gesendet…';
    button.disabled = true;
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name: data.get('name').trim(),
          email: data.get('email').trim(),
          organisation: '',
          context: language === 'en' ? 'Western Astrology course interest' : 'Interesse: Westliche Astrologie Grundlagenkurs',
          message,
          sensitiveDataChoice: 'no-special-category'
        })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.success) throw new Error(result.message || 'Submission failed');
      status.className = 'form-status success';
      status.textContent = language === 'en'
        ? 'Thank you. Your interest has been received. We will share a clear next step when a suitable course format is available.'
        : 'Danke. Dein Interesse ist eingegangen. Sobald ein passender Kursrahmen verfügbar ist, teilen wir dir den klaren nächsten Schritt mit.';
      form.reset();
    } catch (error) {
      status.className = 'form-status error';
      status.textContent = language === 'en'
        ? 'Your enquiry could not be sent. Please email hello@human-architecture.info.'
        : 'Deine Anfrage konnte nicht gesendet werden. Bitte schreibe an hello@human-architecture.info.';
    } finally {
      button.disabled = false;
    }
  });
})();
