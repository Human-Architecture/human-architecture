document.addEventListener('DOMContentLoaded', () => {
  const finder = document.querySelector('.codex-finder');
  if (!finder) return;

  const choices = Array.from(finder.querySelectorAll('[data-codex-choice]'));
  const scopeChoices = Array.from(finder.querySelectorAll('[data-codex-scope]'));
  const results = Array.from(finder.querySelectorAll('[data-codex-result]'));
  const scope = finder.querySelector('.codex-finder__scope');
  const reset = finder.querySelector('[data-codex-reset]');
  const steps = Array.from(finder.querySelectorAll('.codex-finder__steps li'));
  let selectedChoice = null;
  let selectedScope = null;

  const orientation = finder.querySelector('[data-codex-result="orientation"]');
  const prompt = finder.querySelector('[data-codex-finder-prompt]');
  const selection = finder.querySelector('[data-codex-selection]');

  const setSelection = (choice) => {
    if (!selection) return;
    const label = choice?.querySelector('strong')?.textContent?.trim();
    if (!label) {
      selection.hidden = true;
      selection.textContent = '';
      return;
    }
    const isGerman = document.documentElement.lang === 'de';
    selection.textContent = isGerman ? `Ausgewählt: ${label}` : `Selected: ${label}`;
    selection.hidden = false;
  };

  const refreshSelection = () => {
    const choice = choices.find((item) => item.dataset.codexChoice === selectedChoice);
    setSelection(choice || null);
  };

  document.querySelectorAll('[data-language]').forEach((button) => {
    button.addEventListener('click', () => window.setTimeout(refreshSelection, 0));
  });

  const updateSteps = (activeStep) => {
    steps.forEach((step, index) => {
      step.classList.toggle('is-current', index === activeStep - 1);
      step.classList.toggle('is-complete', index < activeStep - 1);
    });
  };

  const clearResults = () => {
    results.forEach((result) => {
      result.hidden = true;
    });
  };

  const showResult = () => {
    clearResults();
    if (!selectedChoice || !selectedScope) return;
    if (prompt) prompt.hidden = true;
    const resultKey = selectedScope === 'clarify' ? 'orientation' : selectedChoice;
    const result = resultKey === 'orientation'
      ? orientation
      : finder.querySelector(`[data-codex-result="${resultKey}"]`);
    if (result) result.hidden = false;
    if (reset) reset.hidden = false;
    updateSteps(3);
  };

  choices.forEach((choice) => {
    choice.addEventListener('click', () => {
      selectedChoice = choice.dataset.codexChoice;
      selectedScope = null;
      choices.forEach((item) => item.setAttribute('aria-pressed', String(item === choice)));
      setSelection(choice);
      scopeChoices.forEach((item) => item.setAttribute('aria-pressed', 'false'));
      clearResults();
      if (reset) reset.hidden = true;

      if (selectedChoice === 'orientation') {
        selectedScope = 'clarify';
        if (scope) scope.hidden = true;
        if (prompt) prompt.hidden = true;
        showResult();
        finder.querySelector('[data-codex-result]:not([hidden])')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return;
      }

      if (scope) scope.hidden = false;
      if (prompt) prompt.hidden = false;
      updateSteps(2);
      scope?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });

  scopeChoices.forEach((scopeChoice) => {
    scopeChoice.addEventListener('click', () => {
      if (!selectedChoice) return;
      selectedScope = scopeChoice.dataset.codexScope;
      scopeChoices.forEach((item) => item.setAttribute('aria-pressed', String(item === scopeChoice)));
      showResult();
      finder.querySelector('[data-codex-result]:not([hidden])')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });

  reset?.addEventListener('click', () => {
    selectedChoice = null;
    selectedScope = null;
    choices.forEach((item) => item.setAttribute('aria-pressed', 'false'));
    setSelection(null);
    scopeChoices.forEach((item) => item.setAttribute('aria-pressed', 'false'));
    clearResults();
    if (scope) scope.hidden = true;
    if (prompt) prompt.hidden = true;
    reset.hidden = true;
    updateSteps(1);
    finder.querySelector('.codex-finder__question')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});
