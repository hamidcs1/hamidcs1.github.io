/**
 * assets/js/logo.js
 *
 * Terminal File-Path Logo Animation for hamidcs1 portfolio.
 *
 * How it works:
 * 1. Checks if the user prefers reduced motion (if so, skips animation).
 * 2. Gets the target logo text for the current page from the data-logo attribute.
 * 3. Reads the previous page's logo text from sessionStorage.
 * 4. Compares old and new text, finds the common prefix, backspaces the difference,
 *    and types out the new part like a terminal path (e.g. hamidcs1/Projects/a5_).
 * 5. Saves the new text to sessionStorage for the next page click.
 */

(function () {
  // Find the logo link and the inner text container
  var logoLink = document.getElementById('logo');
  var textEl = document.getElementById('logo-text');

  if (!logoLink || !textEl) return;

  // The final text this page should display (e.g. "hamidcs1/Projects/a5")
  var target = logoLink.getAttribute('data-logo') || 'hamidcs1';

  // Prevent clicking logo on the home page from needlessly reloading
  logoLink.addEventListener('click', function (e) {
    var path = window.location.pathname;
    if (path === '/' || path === '/index.html' || path === '') {
      e.preventDefault();
    }
  });

  // If user prefers reduced motion, show final text immediately without animation
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    textEl.textContent = target;
    sessionStorage.setItem('hamid_last_logo', target);
    return;
  }

  // Get the logo text from the previous page in this session
  var previous = sessionStorage.getItem('hamid_last_logo');

  // Case 1: First visit in session (no previous page stored)
  // Type out from nothing: "_", "h_", "ha_" ... up to target
  if (previous === null) {
    textEl.textContent = '';
    var typeIndex = 0;
    var firstTypeTimer = setInterval(function () {
      typeIndex++;
      textEl.textContent = target.slice(0, typeIndex);
      if (typeIndex >= target.length) {
        clearInterval(firstTypeTimer);
        sessionStorage.setItem('hamid_last_logo', target);
      }
    }, 65);
    return;
  }

  // Case 2: Same page or target already matches
  if (previous === target) {
    textEl.textContent = target;
    return;
  }

  // Case 3: Moving between pages (e.g. "hamidcs1/Projects" -> "hamidcs1/About")
  // Find how many characters match from the beginning (common prefix)
  var commonLen = 0;
  var maxLen = Math.min(previous.length, target.length);
  while (commonLen < maxLen && previous[commonLen] === target[commonLen]) {
    commonLen++;
  }

  // Start with the previous page's logo text
  textEl.textContent = previous;
  var currentLen = previous.length;

  // Step A: Backspace only the characters that differ
  var backspaceTimer = setInterval(function () {
    if (currentLen > commonLen) {
      currentLen--;
      textEl.textContent = previous.slice(0, currentLen);
    } else {
      clearInterval(backspaceTimer);

      // Step B: Pause briefly, then type the new characters
      setTimeout(function () {
        var typeTimer = setInterval(function () {
          if (currentLen < target.length) {
            currentLen++;
            textEl.textContent = target.slice(0, currentLen);
          } else {
            clearInterval(typeTimer);
            // Save current logo text for the next navigation
            sessionStorage.setItem('hamid_last_logo', target);
          }
        }, 65); // Typing speed: 65ms per character
      }, 70);
    }
  }, 40); // Backspace speed: 40ms per character (slightly faster)
})();
