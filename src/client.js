/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/client.js
 * Property: https://pieralta.raggiesoft.com (Castèld de Pieralta Visitor Portal)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   Progressive-enhancement script for `pieralta.raggiesoft.com`:
 *     1. Daylight / Auto / Evening Lamp Switcher (`rs_pieralta_lamp_mode`).
 *     2. Browser-Language Recommendation Highlighter on the native `Valdauràn`
 *        one-click flag switch banner (zero forced redirects!).
 *     3. Interactive `1988 Cold War Watch` vs. `2003 Preserved Museum Plaza`
 *        camera-locked comparison toggle on `/checkpoint-delta` (`autoplay: false`).
 *     4. Accessible Desktop Flag Language Picker Popover (`[data-locale-picker]`)
 *        with `aria-expanded`, `Escape` focus restoration, and outside-click dismiss
 *        (while expanding inline as a 2-column touch grid inside mobile drawers).
 * ============================================================================
 */
(function () {
  'use strict';

  document.documentElement.setAttribute('data-js-ready', 'true');

  var LAMP_STORAGE_KEY = 'rs_pieralta_lamp_mode';

  function getSavedLampMode() {
    try {
      var saved = window.localStorage.getItem(LAMP_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    } catch (err) {
      /* Ignore private-browsing storage limits. */
    }
    return 'auto';
  }

  function setLampMode(mode) {
    var normalized = mode === 'light' || mode === 'dark' ? mode : 'auto';
    document.documentElement.setAttribute('data-lamp-mode', normalized);
    try {
      if (normalized === 'auto') {
        window.localStorage.removeItem(LAMP_STORAGE_KEY);
      } else {
        window.localStorage.setItem(LAMP_STORAGE_KEY, normalized);
      }
    } catch (err) {
      /* Safe no-op. */
    }

    var buttons = document.querySelectorAll('[data-lamp-btn]');
    for (var i = 0; i < buttons.length; i++) {
      var active = buttons[i].getAttribute('data-lamp-btn') === normalized;
      buttons[i].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  function initLampSwitcher() {
    setLampMode(getSavedLampMode());
    var buttons = document.querySelectorAll('[data-lamp-btn]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function (ev) {
        setLampMode(ev.currentTarget.getAttribute('data-lamp-btn') || 'auto');
      });
    }
  }

  function detectPreferredLocaleCode() {
    var rawList =
      (window.navigator && window.navigator.languages && window.navigator.languages.length
        ? window.navigator.languages
        : [window.navigator ? window.navigator.language : 'en-GB']) || ['en-GB'];

    for (var i = 0; i < rawList.length; i++) {
      var tag = String(rawList[i] || '').toLowerCase();
      if (!tag) continue;
      if (tag === 'fr-ca' || tag.indexOf('fr-ca') === 0) return 'fr-ca';
      if (tag.indexOf('fr') === 0) return 'fr';
      if (tag.indexOf('de') === 0) return 'de';
      if (tag === 'en-ca' || tag.indexOf('en-ca') === 0) return 'en-ca';
      if (tag === 'en-us' || tag.indexOf('en-us') === 0) return 'en-us';
      if (tag.indexOf('en') === 0) return 'en-gb';
    }
    return 'en-gb';
  }

  function initBrowserSwitchBanner() {
    var banner = document.querySelector('[data-locale-switch-banner]');
    if (!banner) return;

    var preferred = detectPreferredLocaleCode();
    var recommendedLabel = banner.getAttribute('data-recommended-text') || '★';
    var chip = banner.querySelector('[data-switch-locale="' + preferred + '"]');
    if (!chip) return;

    chip.classList.add('is-recommended');
    var badge = document.createElement('span');
    badge.className = 'recommended-pill';
    badge.textContent = recommendedLabel;
    chip.appendChild(badge);
  }

  function initCheckpointEraToggle() {
    var buttons = document.querySelectorAll('[data-era-btn]');
    var panels = document.querySelectorAll('[data-era-panel]');
    if (!buttons.length || !panels.length) return;

    function selectEra(era) {
      for (var i = 0; i < buttons.length; i++) {
        var match = buttons[i].getAttribute('data-era-btn') === era;
        buttons[i].setAttribute('aria-pressed', match ? 'true' : 'false');
      }
      for (var p = 0; p < panels.length; p++) {
        var show = panels[p].getAttribute('data-era-panel') === era;
        panels[p].classList.toggle('hidden', !show);
      }
    }

    selectEra('2003');
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].addEventListener('click', function (ev) {
        selectEra(ev.currentTarget.getAttribute('data-era-btn') || '2003');
      });
    }
  }

  /* Accessible Desktop Flag Language Popover Controller:
   * - Clicking `[data-locale-picker-btn]` toggles `.is-open` and `aria-expanded`.
   * - Clicking outside `[data-locale-picker]` or pressing `Escape` closes the menu
   *   and returns keyboard focus cleanly to the trigger button. */
  function initLocalePicker() {
    var picker = document.querySelector('[data-locale-picker]');
    var btn = document.querySelector('[data-locale-picker-btn]');
    if (!picker || !btn) return;

    function closePicker(restoreFocus) {
      if (!picker.classList.contains('is-open')) return;
      picker.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      if (restoreFocus && typeof btn.focus === 'function') {
        btn.focus();
      }
    }

    btn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      var willOpen = !picker.classList.contains('is-open');
      picker.classList.toggle('is-open', willOpen);
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });

    document.addEventListener('click', function (ev) {
      if (!picker.contains(ev.target)) {
        closePicker(false);
      }
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' || ev.key === 'Esc') {
        closePicker(true);
      }
    });
  }

  initLampSwitcher();
  initLocalePicker();
  initBrowserSwitchBanner();
  initCheckpointEraToggle();
})();
