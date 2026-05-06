/**
 * script.js
 * Handles the envelope open animation, read delay,
 * body fade-out, and redirect to welcome.html.
 */

(function () {
  'use strict';

  const wrapper  = document.getElementById('envelopeWrapper');
  const envelope = document.getElementById('envelope');

  if (!wrapper || !envelope) return; // safety guard (not on welcome page)

  let hasOpened = false;

  wrapper.addEventListener('click', function handleClick() {
    if (hasOpened) return;
    hasOpened = true;

    // 1. Mark wrapper as opened (fades the hint text)
    wrapper.classList.add('opened');

    // 2. Trigger the CSS open animations (flap + letter slide)
    envelope.classList.add('is-open');

    // 3. After 2.5 s (letter visible) → start body fade-out
    setTimeout(function () {
      document.body.classList.add('fade-out');

      // 4. After the 1 s fade-out transition completes → redirect
      setTimeout(function () {
        window.location.href = 'welcome.html';
      }, 1000);

    }, 2500);
  });

})();
