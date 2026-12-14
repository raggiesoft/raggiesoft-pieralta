/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/client.js
 * Property: https://pieralta.raggiesoft.com (Castèld de Pieralta Visitor Portal)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   Progressive-enhancement script for `pieralta.raggiesoft.com`:
 *     1. Daylight / Auto / Evening Lamp Switcher (`rs_pieralta_lamp_mode`).
 *     2. Persistent Language Memory & Cross-Portal `.raggiesoft.com` Sync
 *        between `pieralta.raggiesoft.com` and `valdaura.raggiesoft.com`, plus
 *        Browser-Language Recommendation Highlighter on the `Valdauràn` banner.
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
  var SHARED_LOCALE_KEY = 'rs_valdaura_locale';

  var VALID_SITE_LOCALES = {
    'x-valdauran': 1,
    'en-gb': 1,
    'en-us': 1,
    'en-ca': 1,
    de: 1,
    fr: 1,
    'fr-ca': 1,
    la: 1
  };

  var ALL_NETWORK_LOCALES = {
    'x-valdauran': 1,
    'en-gb': 1,
    'en-us': 1,
    'en-ca': 1,
    de: 1,
    fr: 1,
    'fr-ca': 1,
    cs: 1,
    la: 1
  };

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

  /* --------------------------------------------------------------------------
   * 2. PERSISTENT LANGUAGE MEMORY & `.raggiesoft.com` CROSS-PORTAL SYNC
   * --------------------------------------------------------------------------
   * Checks the shared `.raggiesoft.com` cookie FIRST (so switching languages on
   * `valdaura.raggiesoft.com` is immediately respected here on `pieralta`), and
   * falls back to `localStorage` for offline or localhost preview sessions.
   * -------------------------------------------------------------------------- */
  function purgeLegacyHostCookie() {
    try {
      var curHost = (window.location.hostname || '').toLowerCase();
      if (curHost.slice(-15) === '.raggiesoft.com') {
        document.cookie = SHARED_LOCALE_KEY + '=; Path=/; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT';
        document.cookie = SHARED_LOCALE_KEY + '=; Path=/; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; Secure';
      }
    } catch (e0) {}
  }

  function readCookieLocale() {
    purgeLegacyHostCookie();
    try {
      var parts = (document.cookie || '').split(';');
      for (var i = 0; i < parts.length; i++) {
        var kv = parts[i].trim();
        if (kv.indexOf(SHARED_LOCALE_KEY + '=') === 0) {
          var val = decodeURIComponent(kv.slice(SHARED_LOCALE_KEY.length + 1)).toLowerCase();
          if (ALL_NETWORK_LOCALES[val]) return val;
        }
      }
    } catch (e) {
      /* Safe fallback if cookies are disabled. */
    }
    return '';
  }

  function readSavedSiteLocale() {
    var fromCookie = readCookieLocale();
    if (fromCookie) return fromCookie;
    try {
      var fromStorage = (window.localStorage.getItem(SHARED_LOCALE_KEY) || '').toLowerCase();
      if (ALL_NETWORK_LOCALES[fromStorage]) return fromStorage;
    } catch (e) {
      /* Safe fallback in private browsing modes. */
    }
    return '';
  }

  function writeSavedSiteLocale(code) {
    var normalized = String(code || '').toLowerCase();
    if (!ALL_NETWORK_LOCALES[normalized]) return;
    purgeLegacyHostCookie();
    try {
      var host = (window.location.hostname || '').toLowerCase();
      var isSharedDomain = host === 'raggiesoft.com' || host.slice(-15) === '.raggiesoft.com';
      var domainAttr = isSharedDomain ? '; Domain=.raggiesoft.com' : '';
      var secureAttr = window.location.protocol === 'https:' ? '; Secure' : '';
      document.cookie =
        SHARED_LOCALE_KEY +
        '=' +
        encodeURIComponent(normalized) +
        domainAttr +
        '; Path=/; Max-Age=31536000; SameSite=Lax' +
        secureAttr;
    } catch (e) {
      /* Ignore cookie restrictions on file:// previews. */
    }
    try {
      window.localStorage.setItem(SHARED_LOCALE_KEY, normalized);
    } catch (e2) {
      /* Ignore private-browsing storage limits. */
    }
  }

  function stripLocalePathSegment(pathname) {
    var clean = pathname || '/';
    var m = clean.match(/^\/([a-z]{2}(?:-[a-z]{2})?|x-valdauran)(\/.*)?$/i);
    if (m && ALL_NETWORK_LOCALES[m[1].toLowerCase()]) {
      return m[2] || '';
    }
    return clean === '/' ? '' : clean;
  }

  function localizePortalUrl(rawHref, preferredLocale) {
    if (!rawHref || !preferredLocale || !ALL_NETWORK_LOCALES[preferredLocale]) return rawHref;
    try {
      var u = new window.URL(rawHref, window.location.origin);
      var h = u.hostname.toLowerCase().replace(/^www\./, '');
      var p = u.pathname || '/';
      if (h === 'raggiesoft.com') {
        if (p.indexOf('/assets/') === 0 || p === '/sitemap.xml' || p === '/robots.txt') return rawHref;
        var hubSub = stripLocalePathSegment(p);
        u.pathname = preferredLocale === 'en-us' ? (hubSub || '/') : ('/' + preferredLocale + hubSub);
        return u.toString();
      }
      if (h !== 'valdaura.raggiesoft.com' && h !== 'pieralta.raggiesoft.com') {
        return rawHref;
      }
      if (!VALID_SITE_LOCALES[preferredLocale]) return rawHref;
      if (p.indexOf('/api/') === 0 || p.indexOf('/assets/') === 0 || p === '/sw.js' || p === '/404.html') {
        return rawHref;
      }
      var portalSub = stripLocalePathSegment(p);
      u.pathname = '/' + preferredLocale + portalSub;
      return u.toString();
    } catch (e) {
      return rawHref;
    }
  }

  function getAuthoritativeLocale() {
    var saved = readSavedSiteLocale();
    if (saved && ALL_NETWORK_LOCALES[saved]) return saved;
    var explicitCode = (document.documentElement.getAttribute('data-site-locale') || '').toLowerCase();
    if (VALID_SITE_LOCALES[explicitCode]) return explicitCode;
    return '';
  }

  function syncCrossPortalLinks() {
    var activeLocale = getAuthoritativeLocale();
    if (!activeLocale) return;

    var anchors = document.querySelectorAll(
      'a[href^="https://valdaura.raggiesoft.com"], a[href^="https://pieralta.raggiesoft.com"], a[href^="https://raggiesoft.com"]'
    );
    for (var i = 0; i < anchors.length; i++) {
      var a = anchors[i];
      if (a.hasAttribute('data-set-locale') || a.hasAttribute('data-switch-locale') || a.hasAttribute('data-rs-net-lang')) continue;
      var cur = a.getAttribute('href') || '';
      var next = localizePortalUrl(cur, activeLocale);
      if (next && next !== cur) {
        a.setAttribute('href', next);
      }
    }
  }

  function reconcileOpenTabLocale() {
    var saved = readSavedSiteLocale();
    if (!saved || !VALID_SITE_LOCALES[saved]) return;
    if (window.location.pathname === '/404.html') return;
    var explicitNow = (document.documentElement.getAttribute('data-site-locale') || '').toLowerCase() || 'x-valdauran';
    if (explicitNow !== saved) {
      var sub = stripLocalePathSegment(window.location.pathname);
      var dest = '/' + saved + sub;
      if (window.location.pathname !== dest) {
        window.location.replace(dest + (window.location.search || '') + (window.location.hash || ''));
      }
    }
  }

  function initSharedLocaleMemory() {
    var existing = readSavedSiteLocale();
    if (existing) {
      writeSavedSiteLocale(existing);
    } else {
      var explicitCode = (document.documentElement.getAttribute('data-site-locale') || '').toLowerCase();
      if (VALID_SITE_LOCALES[explicitCode]) {
        writeSavedSiteLocale(explicitCode);
      }
    }

    function recordChoiceFromEvent(ev) {
      var link = ev.target && ev.target.closest ? ev.target.closest('[data-set-locale]') : null;
      if (link) {
        writeSavedSiteLocale(link.getAttribute('data-set-locale') || '');
      }
    }

    document.addEventListener('click', recordChoiceFromEvent, true);
    document.addEventListener('auxclick', recordChoiceFromEvent, true);

    window.addEventListener('pageshow', reconcileOpenTabLocale);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') reconcileOpenTabLocale();
    });

    syncCrossPortalLinks();
    window.addEventListener('load', syncCrossPortalLinks);
    document.addEventListener('pointerover', function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href*="raggiesoft.com"]') : null;
      if (a && !a.hasAttribute('data-set-locale') && !a.hasAttribute('data-switch-locale') && !a.hasAttribute('data-rs-net-lang')) {
        var pref = getAuthoritativeLocale();
        if (pref) {
          var cur = a.getAttribute('href') || '';
          var next = localizePortalUrl(cur, pref);
          if (next && next !== cur) a.setAttribute('href', next);
        }
      }
    });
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
      if (tag === 'la' || tag.indexOf('la-') === 0) return 'la';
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

  /* 5. Live "Today at the Fortress" Seasonal Calendar & Route C1 Gate Widget */
  function initFortressLiveStatus() {
    var box = document.querySelector('[data-fortress-status]');
    if (!box) return;

    var ledEl = document.getElementById('fortress-live-led');
    var headEl = document.getElementById('fortress-live-headline');
    var sumEl = document.getElementById('fortress-live-summary');
    var btns = box.querySelectorAll('[data-status-btn]');
    if (!ledEl || !headEl || !sumEl || !btns.length) return;

    function selectMode(modeId) {
      for (var i = 0; i < btns.length; i++) {
        var btn = btns[i];
        var match = btn.getAttribute('data-status-btn') === modeId;
        btn.setAttribute('aria-pressed', match ? 'true' : 'false');
        if (match) {
          ledEl.textContent = btn.getAttribute('data-status-led') || '';
          headEl.textContent =
            (btn.getAttribute('data-status-label') || '') +
            ' · ' +
            (btn.getAttribute('data-status-hours') || '');
          sumEl.textContent = btn.getAttribute('data-status-summary') || '';
        }
      }
    }

    /* Detect today's actual calendar mode automatically on first load */
    var now = new Date();
    var m = now.getMonth() + 1; /* 1..12 */
    var d = now.getDate();
    var dow = now.getDay(); /* 0=Sun, 1=Mon .. 6=Sat */
    var autoMode = 'main';

    if ((m === 12 && d >= 24) || m === 1 || m === 2 || m === 3) {
      autoMode = 'winter';
    } else if (m === 12 && dow === 1 && d >= 8 && d <= 14) {
      autoMode = 'sensory';
    } else if (m === 12 && (dow === 5 || dow === 6 || dow === 0)) {
      autoMode = 'advent';
    } else if (dow === 1 && m >= 5 && m <= 10 && d <= 7) {
      autoMode = 'sensory';
    } else if (dow === 1) {
      autoMode = 'maintenance';
    }

    selectMode(autoMode);

    for (var b = 0; b < btns.length; b++) {
      btns[b].addEventListener('click', function (ev) {
        selectMode(ev.currentTarget.getAttribute('data-status-btn') || 'main');
      });
    }
  }

  /* 6. Souvenir Sanctuary Pass Personalizer (`/visit`) */
  function initSouvenirPass() {
    var box = document.querySelector('[data-souvenir-pass]');
    if (!box) return;

    var guestIn = document.getElementById('souvenir-guest-input');
    var tierSel = document.getElementById('souvenir-tier-select');
    var outGuest = document.getElementById('souvenir-out-guest');
    var outTier = document.getElementById('souvenir-out-tier');
    if (!guestIn || !tierSel || !outGuest || !outTier) return;

    function syncTicket() {
      var val = String(guestIn.value || '').trim();
      outGuest.textContent = val || guestIn.defaultValue || 'Sanctuary Guest';
      outTier.textContent = tierSel.value || '';
    }

    guestIn.addEventListener('input', syncTicket);
    tierSel.addEventListener('change', syncTicket);
  }

  /* 7. Interactive 75-cm Virtual Vitrine Explorer (`La Galaria del Tesòr`) */
  function initVitrineExplorer() {
    var box = document.querySelector('[data-vitrine-explorer]');
    if (!box) return;

    var codeEl = document.getElementById('vitrine-active-code');
    var titleEl = document.getElementById('vitrine-active-title');
    var bodyEl = document.getElementById('vitrine-active-body');
    var btns = box.querySelectorAll('[data-vitrine-btn]');
    if (!codeEl || !titleEl || !bodyEl || !btns.length) return;

    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function (ev) {
        var picked = ev.currentTarget;
        var id = picked.getAttribute('data-vitrine-btn');
        for (var j = 0; j < btns.length; j++) {
          btns[j].setAttribute('aria-pressed', btns[j].getAttribute('data-vitrine-btn') === id ? 'true' : 'false');
        }
        codeEl.textContent = (picked.getAttribute('data-vitrine-code') || '') + ' · 75 cm';
        titleEl.textContent = picked.getAttribute('data-vitrine-title') || '';
        bodyEl.textContent = picked.getAttribute('data-vitrine-body') || '';
      });
    }
  }

  /* 8. Interactive 750 m Walkable Spur & Step-Free Ridge Elevation Map */
  function initRidgeMap() {
    var maps = document.querySelectorAll('[data-ridge-map]');
    if (!maps.length) return;

    for (var m = 0; m < maps.length; m++) {
      (function (box) {
        var elevEl = box.querySelector('#ridge-active-elev');
        var titleEl = box.querySelector('#ridge-active-title');
        var detailEl = box.querySelector('#ridge-active-detail');
        var btns = box.querySelectorAll('[data-ridge-stop]');
        if (!elevEl || !titleEl || !detailEl || !btns.length) return;

        for (var i = 0; i < btns.length; i++) {
          btns[i].addEventListener('click', function (ev) {
            var picked = ev.currentTarget;
            var id = picked.getAttribute('data-ridge-stop');
            for (var j = 0; j < btns.length; j++) {
              btns[j].setAttribute('aria-pressed', btns[j].getAttribute('data-ridge-stop') === id ? 'true' : 'false');
            }
            elevEl.textContent = picked.getAttribute('data-stop-elev') || '';
            titleEl.textContent = picked.getAttribute('data-stop-title') || '';
            detailEl.textContent = picked.getAttribute('data-stop-detail') || '';
          });
        }
      })(maps[m]);
    }
  }

  initLampSwitcher();
  initSharedLocaleMemory();
  initLocalePicker();
  initBrowserSwitchBanner();
  initCheckpointEraToggle();
  initFortressLiveStatus();
  initSouvenirPass();
  initVitrineExplorer();
  initRidgeMap();
})();
