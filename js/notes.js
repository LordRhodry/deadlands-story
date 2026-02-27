/* Player Notes — auto-save to localStorage with debounce */
(function () {
  const DEBOUNCE_MS = 500;
  const timers = {};

  document.querySelectorAll('.player-notes').forEach(function (section) {
    const card = section.closest('.character-card');
    if (!card || !card.id) return;

    const key = 'botb-notes-' + card.id;
    const textarea = section.querySelector('textarea');
    const indicator = section.querySelector('.notes-saved');
    const toggle = section.querySelector('.notes-toggle');

    // Load saved notes
    var saved = localStorage.getItem(key);
    if (saved) textarea.value = saved;

    // Collapsible toggle
    toggle.addEventListener('click', function () {
      section.classList.toggle('open');
    });

    // Auto-save on input
    textarea.addEventListener('input', function () {
      clearTimeout(timers[key]);
      timers[key] = setTimeout(function () {
        localStorage.setItem(key, textarea.value);
        indicator.classList.add('visible');
        setTimeout(function () {
          indicator.classList.remove('visible');
        }, 1200);
      }, DEBOUNCE_MS);
    });
  });
})();
