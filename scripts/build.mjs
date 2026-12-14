#!/usr/bin/env node
/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: scripts/build.mjs
 * Property: https://pieralta.raggiesoft.com (Castèld de Pieralta Visitor Portal)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (HOW THIS 7-LOCALE TOURIST & MUSEUM SSG WORKS):
 *   Compiles `pieralta.raggiesoft.com` into 40 pre-rendered HTML5 routes +
 *   `404.html`, `sitemap.xml`, `robots.txt`, IndexNow verification, and
 *   `/api/sanctuary.json` inside `./dist/`:
 *     - Bare root (`/`, `/visit`, `/castle-and-treasury`, `/sanctuary`,
 *       `/checkpoint-delta`) opens `<body>` in 100% Native `Valdauràn` with
 *       a one-click browser-matched flag switch banner AND clean English
 *       OpenGraph social share cards in `<head>`!
 *     - `/x-valdauran` (and subpages) serves 100% Native `Valdauràn` in BOTH
 *       `<body>` AND `<head>` OpenGraph social cards!
 *     - `/en-gb`, `/en-us`, `/en-ca`, `/de`, `/fr`, and `/fr-ca` serve full
 *       localized `<body>` and localized `<head>` social cards!
 * ============================================================================
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { FACTS, IMAGES, ORIGINS } from '../src/data/facts.mjs';
import {
  FORTRESS_STATUS_MODES,
  RIDGE_MAP_STOPS,
  RIDGE_MAP_UI,
  SIEGECRAFT_PLAQUE,
  STATUS_AND_PASS_UI,
  TREASURY_UI,
  TREASURY_VITRINES
} from '../src/data/castle-exhibits.mjs';
import { validateValdauranStrings } from '../src/data/valdauran-linter.mjs';
import {
  FLAG_SVGS,
  flattenLocaleTree,
  LOCALE_DEFINITIONS,
  LOCALES_BY_CODE
} from '../src/locales/index.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const srcRoot = path.join(projectRoot, 'src');
const distRoot = path.join(projectRoot, 'dist');
const localAssetsRoot = path.resolve(projectRoot, '../../../raggiesoft-assets');

const SITE_ORIGIN = ORIGINS.pieralta;
const CDN_ORIGIN = ORIGINS.assets;
const INDEXNOW_KEY = '726167676965736f6674696e6465786e';
const NETWORK_ASSET_VERSION = '20261214a';
const GA_MEASUREMENT_ID = 'G-P9RG9JVYB6';
const BUILD_ISO_DATE = new Date().toISOString().slice(0, 10);

const BANNED_CONSUMER_JARGON_REGEX =
  /\b(?:AMD64|ARM64|x86_64|Inno\s+Setup|WebVTT|HUMAN_VERIFIED|Named\s+Pipes|Zero-Database|Flat-File|WCAG|Section\s+508|localStorage|prefers-color-scheme|Choose\s+Your\s+Own\s+Adventure|CYOA)\b|\.vtt\b/i;

const BANNED_SPARKLE_REGEX =
  /(?:\bph-(?:sparkles?|magic-wand)\b|\bfa-(?:[a-z0-9-]+-)?sparkles?\b|\bfa-stars\b|\bbi-stars\b|\blucide-sparkles?\b|\u2728)/u;

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function clampMetaText(raw, maxLen) {
  const clean = String(raw ?? '').replace(/\s+/g, ' ').trim();
  if (escapeHtml(clean).length <= maxLen) {
    return clean;
  }
  let target = maxLen - 1;
  while (target > 10) {
    const sliced = clean.slice(0, target);
    const lastSpace = sliced.lastIndexOf(' ');
    const base = lastSpace > Math.floor(target * 0.55) ? sliced.slice(0, lastSpace) : sliced;
    const candidate = `${base.replace(/[.,;:—–-\s]+$/, '')}…`;
    if (escapeHtml(candidate).length <= maxLen) {
      return candidate;
    }
    target -= 3;
  }
  return clean.slice(0, maxLen - 1) + '…';
}

function interpolateFacts(node, contextPath = 'root') {
  if (typeof node === 'string') {
    return node.replace(/\{([a-zA-Z0-9_]+)\}/g, (full, key) => {
      if (!(key in FACTS)) {
        throw new Error(`Unresolved placeholder "${full}" at ${contextPath}`);
      }
      return FACTS[key];
    });
  }
  if (Array.isArray(node)) {
    return node.map((item, idx) => interpolateFacts(item, `${contextPath}[${idx}]`));
  }
  if (typeof node === 'object' && node !== null) {
    const out = {};
    for (const [k, v] of Object.entries(node)) {
      out[k] = interpolateFacts(v, `${contextPath}.${k}`);
    }
    return out;
  }
  return node;
}

function buildLocalizedHref(_urlPrefix, routeSlug) {
  return !routeSlug || routeSlug === '/' ? '/' : routeSlug;
}

/**
 * Builds a clean, slug-free cross-portal URL to `valdaura.raggiesoft.com` (or
 * back to `pieralta.raggiesoft.com`). Nginx resolves the visitor's active
 * language directly from the shared `.raggiesoft.com` cookie (`rs_valdaura_locale`).
 */
function buildSisterHref(sisterOrigin, _urlPrefix, routeSlug = '/') {
  const pathPart = buildLocalizedHref('', routeSlug);
  return pathPart === '/' ? sisterOrigin : `${sisterOrigin}${pathPart}`;
}

// ----------------------------------------------------------------------------
// PAGE RENDERERS (`/`, `/visit`, `/castle-and-treasury`, `/sanctuary`, `/checkpoint-delta`)
// ----------------------------------------------------------------------------
function renderLiveStatusBanner(localeCode) {
  const ui = STATUS_AND_PASS_UI[localeCode] || STATUS_AND_PASS_UI['en-gb'];
  const defaultMode = FORTRESS_STATUS_MODES[0];
  const modeButtonsHtml = FORTRESS_STATUS_MODES.map((m, idx) => {
    const label = m.labels[localeCode] || m.labels['en-gb'];
    const summary = m.summaries[localeCode] || m.summaries['en-gb'];
    return `<button type="button" class="status-mode-pill" data-status-btn="${escapeHtml(m.id)}" data-status-led="${escapeHtml(m.led)}" data-status-hours="${escapeHtml(m.hours)}" data-status-label="${escapeHtml(label)}" data-status-summary="${escapeHtml(summary)}" aria-pressed="${idx === 0 ? 'true' : 'false'}">${escapeHtml(label)}</button>`;
  }).join('');

  return `
    <section class="section-block" aria-labelledby="live-status-heading">
      <div class="era-comparison-box" data-fortress-status>
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.4rem;">
          <span class="section-kicker" style="margin:0;">${escapeHtml(ui.statusKicker)}</span>
          <span id="fortress-live-led" class="led-headcode">${escapeHtml(defaultMode.led)}</span>
        </div>
        <h2 id="live-status-heading" class="section-title" style="margin-bottom:0.3rem;">${escapeHtml(ui.statusTitle)}</h2>
        <p id="fortress-live-headline" style="font-weight:800;font-size:1.05rem;color:var(--accent-pine);margin:0 0 0.35rem;" aria-live="polite">${escapeHtml(defaultMode.labels[localeCode] || defaultMode.labels['en-gb'])} · ${escapeHtml(defaultMode.hours)}</p>
        <p id="fortress-live-summary" style="color:var(--ink-secondary);margin:0 0 0.95rem;" aria-live="polite">${escapeHtml(defaultMode.summaries[localeCode] || defaultMode.summaries['en-gb'])}</p>
        <span class="stat-label" style="margin-bottom:0.4rem;">${escapeHtml(ui.previewModesLabel)}</span>
        <div class="status-modes-row" role="group" aria-label="${escapeHtml(ui.previewModesLabel)}">
          ${modeButtonsHtml}
        </div>
      </div>
    </section>`;
}

function renderRidgeElevationMap(localeCode) {
  const ui = RIDGE_MAP_UI[localeCode] || RIDGE_MAP_UI['en-gb'];
  const firstStop = RIDGE_MAP_STOPS[0];
  const stopButtonsHtml = RIDGE_MAP_STOPS.map((st, idx) => {
    const title = st.titles[localeCode] || st.titles['en-gb'];
    const detail = st.details[localeCode] || st.details['en-gb'];
    return `<button type="button" class="ridge-stop-btn" data-ridge-stop="${escapeHtml(st.id)}" data-stop-elev="${escapeHtml(st.elev)}" data-stop-title="${escapeHtml(title)}" data-stop-detail="${escapeHtml(detail)}" aria-pressed="${idx === 0 ? 'true' : 'false'}"><span class="ridge-stop-elev">${escapeHtml(st.elev)}</span><strong class="ridge-stop-code">${escapeHtml(st.code)}</strong></button>`;
  }).join('');

  return `
    <section class="section-block" aria-labelledby="ridge-map-heading">
      <div class="era-comparison-box" data-ridge-map>
        <span class="section-kicker">${escapeHtml(ui.kicker)}</span>
        <h2 id="ridge-map-heading" class="section-title" style="margin-bottom:0.35rem;">${escapeHtml(ui.title)}</h2>
        <p class="section-lead" style="margin-bottom:1rem;">${escapeHtml(ui.lead)}</p>
        <div class="ridge-stops-grid" role="group" aria-label="${escapeHtml(ui.title)}">
          ${stopButtonsHtml}
        </div>
        <div class="ridge-detail-panel" aria-live="polite">
          <span id="ridge-active-elev" class="led-headcode">${escapeHtml(firstStop.elev)}</span>
          <h3 id="ridge-active-title" class="castle-card-title" style="margin:0.45rem 0 0.35rem;">${escapeHtml(firstStop.titles[localeCode] || firstStop.titles['en-gb'])}</h3>
          <p id="ridge-active-detail" style="margin:0;color:var(--ink-secondary);">${escapeHtml(firstStop.details[localeCode] || firstStop.details['en-gb'])}</p>
        </div>
      </div>
    </section>`;
}

function renderHomePage(t, urlPrefix, localeCode = 'en-gb') {
  const passUi = STATUS_AND_PASS_UI[localeCode] || STATUS_AND_PASS_UI['en-gb'];
  const dictHref = `${buildSisterHref(ORIGINS.valdaura, urlPrefix, '/learn')}#learner-dictionary`;
  const factsHtml = t.home.quickFacts
    .map(
      (f) => `
        <article class="stat-card">
          <span class="stat-label">${escapeHtml(f.label)}</span>
          <strong class="stat-value">${escapeHtml(f.value)}</strong>
          <p class="stat-detail">${escapeHtml(f.detail)}</p>
        </article>`
    )
    .join('');

  const highlightImages = [
    IMAGES.memorialLanterns,
    IMAGES.tunnelAndHoistLift,
    IMAGES.orchardResidence2003,
    IMAGES.checkpoint2003
  ];

  const highlightsHtml = t.home.highlights
    .map(
      (h, idx) => `
        <article class="castle-card">
          <img src="${escapeHtml(highlightImages[idx] || IMAGES.casteldAerial)}" width="1200" height="675" loading="lazy" alt="${escapeHtml(h.title)}" />
          <div class="castle-card-body">
            <span class="section-kicker">${escapeHtml(h.kicker)}</span>
            <h3 class="castle-card-title">${escapeHtml(h.title)}</h3>
            <p>${escapeHtml(h.body)}</p>
            <div class="cta-row" style="margin-top:auto;padding-top:0.5rem;">
              <a class="btn-surface" href="${escapeHtml(buildLocalizedHref(urlPrefix, h.href))}">${escapeHtml(h.linkText)}</a>
            </div>
          </div>
        </article>`
    )
    .join('');

  return `
    <section class="hero-castle" aria-labelledby="hero-heading">
      <div>
        <span class="eyebrow-badge">${escapeHtml(t.home.eyebrow)}</span>
        <h1 id="hero-heading" class="hero-title">${escapeHtml(t.home.heroTitle)}</h1>
        <p class="hero-lead">${escapeHtml(t.home.heroLead)}</p>
        <div class="cta-row">
          <a class="btn-brass" href="${escapeHtml(buildLocalizedHref(urlPrefix, '/visit'))}">${escapeHtml(t.home.ctaPlanVisit)}</a>
          <a class="btn-outline-light" href="${escapeHtml(buildLocalizedHref(urlPrefix, '/castle-and-treasury'))}">${escapeHtml(t.home.ctaTreasury)}</a>
          <a class="btn-outline-light" href="${escapeHtml(buildLocalizedHref(urlPrefix, '/checkpoint-delta'))}">${escapeHtml(t.home.ctaCheckpoint)}</a>
        </div>
      </div>
      <figure class="hero-frame">
        <img src="${escapeHtml(IMAGES.casteldAerial)}" width="1200" height="675" fetchpriority="high" alt="${escapeHtml(FACTS.castleName)} — Serene Alpine Forested Limestone Ridge" />
        <figcaption>${escapeHtml(FACTS.castleName)} — ${escapeHtml(FACTS.castleAreaHa)} across a ${escapeHtml(FACTS.cliffHeightM)} Alpine limestone spur.</figcaption>
      </figure>
    </section>

    ${renderLiveStatusBanner(localeCode)}

    <section class="section-block" aria-labelledby="quick-facts-heading">
      <div class="section-header">
        <h2 id="quick-facts-heading" class="section-title">${escapeHtml(t.home.quickFactsTitle)}</h2>
      </div>
      <div class="stats-grid">
        ${factsHtml}
      </div>
    </section>

    <section class="section-block" aria-labelledby="highlights-heading">
      <div class="section-header">
        <h2 id="highlights-heading" class="section-title">${escapeHtml(t.home.highlightsTitle)}</h2>
      </div>
      <div class="cards-grid-2">
        ${highlightsHtml}
      </div>
    </section>

    <section class="section-block" aria-labelledby="dict-bridge-heading">
      <div class="sanctuary-callout">
        <h2 id="dict-bridge-heading" class="section-title" style="font-size:1.35rem;">${escapeHtml(passUi.dictCalloutTitle)}</h2>
        <p style="margin:0 0 0.85rem;color:var(--ink-secondary);">${escapeHtml(passUi.dictCalloutBody)}</p>
        <a class="btn-pine" href="${escapeHtml(dictHref)}">${escapeHtml(passUi.dictCalloutCta)}</a>
      </div>
    </section>

    <section class="section-block" aria-labelledby="novel-companion-heading">
      <div class="book-companion-panel">
        <a href="${escapeHtml(ORIGINS.books)}/pieralta">
          <img class="book-cover-thumb" src="${escapeHtml(IMAGES.bookCover2x3)}" width="848" height="1264" loading="lazy" alt="The Keys to Pieralta — A Novel by Michael Ragsdale" />
        </a>
        <div>
          <span class="section-kicker">Ocean View Archives · Companion Novel &amp; Civic Portal</span>
          <h2 id="novel-companion-heading" class="section-title" style="margin-bottom:0.4rem;">The Keys to Pieralta</h2>
          <p style="color:var(--ink-secondary);margin:0 0 1rem;">${escapeHtml(t.meta.footerSummary)}</p>
          <div class="cta-row">
            <a class="btn-pine" href="${escapeHtml(ORIGINS.books)}/pieralta">${escapeHtml(t.nav.bookCta)}</a>
            <a class="btn-surface" href="${escapeHtml(buildSisterHref(ORIGINS.valdaura, urlPrefix, '/'))}">${escapeHtml(t.nav.republicCta)}</a>
          </div>
        </div>
      </div>
    </section>`;
}

function renderVisitPage(t, localeCode = 'en-gb') {
  const passUi = STATUS_AND_PASS_UI[localeCode] || STATUS_AND_PASS_UI['en-gb'];
  const seasonsHtml = t.visit.seasons
    .map(
      (s) => `
        <article class="castle-card">
          <div class="castle-card-body">
            <span class="section-kicker">${escapeHtml(s.badge)}</span>
            <h3 class="castle-card-title">${escapeHtml(s.heading)}</h3>
            <p><strong>${escapeHtml(s.hours)}</strong></p>
            <p>${escapeHtml(s.notes)}</p>
          </div>
        </article>`
    )
    .join('');

  const arrivalHtml = t.visit.arrivalOptions
    .map(
      (opt) => `
        <article class="castle-card">
          <div class="castle-card-body">
            <span class="section-kicker">${escapeHtml(opt.badge)}</span>
            <h3 class="castle-card-title">${escapeHtml(opt.title)}</h3>
            <strong class="stat-value" style="margin:0.15rem 0;">${escapeHtml(opt.price)}</strong>
            <p>${escapeHtml(opt.summary)}</p>
          </div>
        </article>`
    )
    .join('');

  return `
    <section class="hero-castle" aria-labelledby="visit-heading">
      <div>
        <span class="eyebrow-badge">${escapeHtml(t.visit.eyebrow)}</span>
        <h1 id="visit-heading" class="hero-title">${escapeHtml(t.visit.title)}</h1>
        <p class="hero-lead">${escapeHtml(t.visit.lead)}</p>
      </div>
      <figure class="hero-frame">
        <img src="${escapeHtml(IMAGES.memorialLanterns)}" width="1200" height="675" fetchpriority="high" alt="El Memoriàld de las Lanternas Scuras — Stop #1" />
        <figcaption>El Memoriàld de las Lanternas Scuras — ${escapeHtml(FACTS.martyrLanternCount)} darkened bronze lanterns (${escapeHtml(FACTS.lanternHeightCm)}).</figcaption>
      </figure>
    </section>

    ${renderLiveStatusBanner(localeCode)}

    <section class="section-block" aria-labelledby="stop-one-heading">
      <div class="sanctuary-callout is-sacred">
        <h2 id="stop-one-heading" class="section-title" style="font-size:1.45rem;">${escapeHtml(t.visit.stopOneTitle)}</h2>
        <span class="sacred-inscription" lang="x-valdauran" translate="no" class="notranslate">${escapeHtml(t.visit.stopOneInscription)}</span>
        <p style="margin:0;color:var(--ink-secondary);">${escapeHtml(t.visit.stopOneBody)}</p>
      </div>
    </section>

    <section class="section-block" aria-labelledby="calendar-heading">
      <div class="section-header">
        <h2 id="calendar-heading" class="section-title">${escapeHtml(t.visit.calendarTitle)}</h2>
      </div>
      <div class="cards-grid-3">
        ${seasonsHtml}
      </div>
    </section>

    <section class="section-block" aria-labelledby="getting-here-heading">
      <div class="section-header">
        <h2 id="getting-here-heading" class="section-title">${escapeHtml(t.visit.gettingHereTitle)}</h2>
        <p class="section-lead">${escapeHtml(t.visit.gettingHereLead)}</p>
      </div>
      <div class="cards-grid-2">
        ${arrivalHtml}
      </div>
    </section>

    <section class="section-block" aria-labelledby="dining-heading">
      <div class="sanctuary-callout">
        <h2 id="dining-heading" class="section-title" style="font-size:1.4rem;">${escapeHtml(t.visit.diningTitle)}</h2>
        <p style="margin:0;color:var(--ink-secondary);">${escapeHtml(t.visit.diningBody)}</p>
      </div>
    </section>

    <section class="section-block" aria-labelledby="souvenir-pass-heading">
      <div class="era-comparison-box" data-souvenir-pass>
        <span class="section-kicker">${escapeHtml(passUi.passKicker)}</span>
        <h2 id="souvenir-pass-heading" class="section-title" style="margin-bottom:0.35rem;">${escapeHtml(passUi.passTitle)}</h2>
        <p class="section-lead" style="margin-bottom:1rem;">${escapeHtml(passUi.passLead)}</p>

        <div class="pass-form-row">
          <div class="pass-field">
            <label for="souvenir-guest-input">${escapeHtml(passUi.guestNameLabel)}</label>
            <input id="souvenir-guest-input" class="pass-input" type="text" maxlength="48" value="${escapeHtml(passUi.guestNameDefault)}" autocomplete="off" />
          </div>
          <div class="pass-field">
            <label for="souvenir-tier-select">${escapeHtml(passUi.passTierLabel)}</label>
            <select id="souvenir-tier-select" class="pass-input">
              <option value="${escapeHtml(passUi.tierStandard)}" selected>${escapeHtml(passUi.tierStandard)}</option>
              <option value="${escapeHtml(passUi.tierSensory)}">${escapeHtml(passUi.tierSensory)}</option>
              <option value="${escapeHtml(passUi.tierCombo)}">${escapeHtml(passUi.tierCombo)}</option>
            </select>
          </div>
        </div>

        <div class="souvenir-ticket-card" aria-live="polite">
          <div class="souvenir-ticket-header">
            <div>
              <span class="led-headcode">PUORTA SEMPRE AVIÈRTA · 1274</span>
              <h3 class="castle-card-title" style="margin-top:0.4rem;">Castèld de Pieralta &amp; La Galaria del Tesòr</h3>
            </div>
            <img src="${escapeHtml(IMAGES.pieraltaShieldSvg)}" width="40" height="46" alt="" aria-hidden="true" />
          </div>
          <div class="souvenir-ticket-grid">
            <div>
              <span class="stat-label">${escapeHtml(passUi.guestNameLabel)}</span>
              <strong id="souvenir-out-guest" class="stat-value" style="font-size:1.15rem;">${escapeHtml(passUi.guestNameDefault)}</strong>
            </div>
            <div>
              <span class="stat-label">${escapeHtml(passUi.passTierLabel)}</span>
              <strong id="souvenir-out-tier" class="stat-value" style="font-size:1.02rem;">${escapeHtml(passUi.tierStandard)}</strong>
            </div>
          </div>
          <p class="souvenir-watermark">${escapeHtml(passUi.passWatermark)}</p>
        </div>
      </div>
    </section>`;
}

function renderCastlePage(t, localeCode = 'en-gb') {
  const trUi = TREASURY_UI[localeCode] || TREASURY_UI['en-gb'];
  const plaque = SIEGECRAFT_PLAQUE[localeCode] || SIEGECRAFT_PLAQUE['en-gb'];
  const firstVitrine = TREASURY_VITRINES[0];

  const vitrineTabsHtml = TREASURY_VITRINES.map((v, idx) => {
    const title = v.titles[localeCode] || v.titles['en-gb'];
    const body = v.bodies[localeCode] || v.bodies['en-gb'];
    return `<button type="button" class="vitrine-tab-btn" data-vitrine-btn="${escapeHtml(v.id)}" data-vitrine-code="${escapeHtml(v.chestCode)}" data-vitrine-title="${escapeHtml(title)}" data-vitrine-body="${escapeHtml(body)}" aria-pressed="${idx === 0 ? 'true' : 'false'}">${escapeHtml(v.chestCode)}</button>`;
  }).join('');
  const erasHtml = t.castle.eras
    .map(
      (e) => `
        <article class="castle-card">
          <div class="castle-card-body">
            <span class="section-kicker">${escapeHtml(e.era)}</span>
            <h3 class="castle-card-title">${escapeHtml(e.heading)}</h3>
            <p>${escapeHtml(e.body)}</p>
          </div>
        </article>`
    )
    .join('');

  return `
    <section class="hero-castle" aria-labelledby="castle-heading">
      <div>
        <span class="eyebrow-badge">${escapeHtml(t.castle.eyebrow)}</span>
        <h1 id="castle-heading" class="hero-title">${escapeHtml(t.castle.title)}</h1>
        <p class="hero-lead">${escapeHtml(t.castle.lead)}</p>
      </div>
      <figure class="hero-frame">
        <img src="${escapeHtml(IMAGES.baileysAndKeep)}" width="1200" height="675" fetchpriority="high" alt="Stepped Gothic Baileys & Tor Granda High Keep at Castèld de Pieralta" />
        <figcaption>La Cort Bassa, La Cort Mezana, La Cort Nòbla &amp; 11th-century Tor Granda.</figcaption>
      </figure>
    </section>

    <section class="section-block" aria-labelledby="eras-heading">
      <div class="section-header">
        <h2 id="eras-heading" class="section-title">${escapeHtml(t.castle.erasTitle)}</h2>
      </div>
      <div class="cards-grid-2">
        ${erasHtml}
      </div>
    </section>

    <section class="section-block" aria-labelledby="hoist-heading">
      <div class="cards-grid-2">
        <article class="castle-card">
          <img src="${escapeHtml(IMAGES.tunnelAndHoistLift)}" width="1200" height="675" loading="lazy" alt="Zero-Bolt 18 m Wine-Hoist Passenger Lift & Subterranean Limestone Tunnel" />
          <div class="castle-card-body">
            <h2 id="hoist-heading" class="castle-card-title">${escapeHtml(t.castle.hoistTitle)}</h2>
            <p>${escapeHtml(t.castle.hoistBody)}</p>
          </div>
        </article>
        <article class="castle-card">
          <img src="${escapeHtml(IMAGES.renaissanceLibrary)}" width="1200" height="675" loading="lazy" alt="La Galaria del Tesòr & 15,000-Volume Renaissance Archive Library" />
          <div class="castle-card-body">
            <h2 class="castle-card-title">${escapeHtml(t.castle.treasuryTitle)}</h2>
            <p>${escapeHtml(t.castle.treasuryBody)}</p>
          </div>
        </article>
      </div>
    </section>

    <section class="section-block" aria-labelledby="vitrine-explorer-heading">
      <div class="era-comparison-box" data-vitrine-explorer>
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.4rem;">
          <span class="section-kicker" style="margin:0;">${escapeHtml(trUi.kicker)}</span>
          <span class="led-headcode">${escapeHtml(trUi.sightlineBadge)}</span>
        </div>
        <h2 id="vitrine-explorer-heading" class="section-title" style="margin-bottom:0.35rem;">${escapeHtml(trUi.title)}</h2>
        <p class="section-lead" style="margin-bottom:1rem;">${escapeHtml(trUi.lead)}</p>

        <div class="status-modes-row" role="group" aria-label="${escapeHtml(trUi.title)}">
          ${vitrineTabsHtml}
        </div>

        <div class="ridge-detail-panel" aria-live="polite">
          <span id="vitrine-active-code" class="led-headcode">${escapeHtml(firstVitrine.chestCode)} · 75 cm</span>
          <h3 id="vitrine-active-title" class="castle-card-title" style="margin:0.45rem 0 0.35rem;">${escapeHtml(firstVitrine.titles[localeCode] || firstVitrine.titles['en-gb'])}</h3>
          <p id="vitrine-active-body" style="margin:0;color:var(--ink-secondary);">${escapeHtml(firstVitrine.bodies[localeCode] || firstVitrine.bodies['en-gb'])}</p>
        </div>
      </div>
    </section>

    ${renderRidgeElevationMap(localeCode)}

    <section class="section-block" aria-labelledby="siegecraft-plaque-heading">
      <div class="sanctuary-callout">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.35rem;">
          <span class="section-kicker" style="margin:0;">${escapeHtml(plaque.kicker)}</span>
          <span class="exhibit-stamp">${escapeHtml(plaque.stamp)}</span>
        </div>
        <h2 id="siegecraft-plaque-heading" class="section-title" style="font-size:1.38rem;">${escapeHtml(plaque.title)}</h2>
        <p style="margin:0;color:var(--ink-secondary);">${escapeHtml(plaque.body)}</p>
      </div>
    </section>`;
}

function renderSanctuaryPage(t) {
  const mondayItemsHtml = t.sanctuary.mondayFeatures
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join('');

  const wishItemsHtml = t.sanctuary.wishFeatures
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join('');

  return `
    <section class="hero-castle" aria-labelledby="sanctuary-heading">
      <div>
        <span class="eyebrow-badge">${escapeHtml(t.sanctuary.eyebrow)}</span>
        <h1 id="sanctuary-heading" class="hero-title">${escapeHtml(t.sanctuary.title)}</h1>
        <p class="hero-lead">${escapeHtml(t.sanctuary.lead)}</p>
      </div>
      <figure class="hero-frame">
        <img src="${escapeHtml(IMAGES.orchardResidence2003)}" width="1200" height="675" fetchpriority="high" alt="Rebuilt 2003 Alpine-Limestone Sanctuary Residence & Postern Orchard" />
        <figcaption>Puorta Sempre Avièrta — step-free Alpine limestone sanctuary stewardship.</figcaption>
      </figure>
    </section>

    <section class="section-block" aria-labelledby="monday-heading">
      <div class="sanctuary-callout">
        <span class="section-kicker">${escapeHtml(t.sanctuary.mondaySchedule)}</span>
        <h2 id="monday-heading" class="section-title" style="font-size:1.45rem;">${escapeHtml(t.sanctuary.mondayTitle)}</h2>
        <p style="margin:0;color:var(--ink-secondary);">${escapeHtml(t.sanctuary.mondayBody)}</p>
        <ul class="feature-checklist">
          ${mondayItemsHtml}
        </ul>
      </div>
    </section>

    <section class="section-block" aria-labelledby="wish-heading">
      <div class="sanctuary-callout is-sacred">
        <span class="section-kicker">${escapeHtml(t.sanctuary.wishBadge)}</span>
        <h2 id="wish-heading" class="section-title" style="font-size:1.45rem;">${escapeHtml(t.sanctuary.wishTitle)}</h2>
        <p style="margin:0;color:var(--ink-secondary);">${escapeHtml(t.sanctuary.wishBody)}</p>
        <ul class="feature-checklist">
          ${wishItemsHtml}
        </ul>
      </div>
    </section>`;
}

function renderCheckpointPage(t, localeCode = 'en-gb') {
  const exhibitsHtml = t.checkpoint.exhibits
    .map(
      (ex) => `
        <article class="castle-card">
          <div class="castle-card-body">
            <span class="section-kicker">${escapeHtml(ex.kicker)}</span>
            <h3 class="castle-card-title">${escapeHtml(ex.heading)}</h3>
            <p>${escapeHtml(ex.body)}</p>
          </div>
        </article>`
    )
    .join('');

  return `
    <section class="hero-castle" aria-labelledby="checkpoint-heading">
      <div>
        <span class="eyebrow-badge">${escapeHtml(t.checkpoint.eyebrow)}</span>
        <h1 id="checkpoint-heading" class="hero-title">${escapeHtml(t.checkpoint.title)}</h1>
        <p class="hero-lead">${escapeHtml(t.checkpoint.lead)}</p>
      </div>
      <figure class="hero-frame">
        <img src="${escapeHtml(IMAGES.checkpoint2003)}" width="1200" height="675" fetchpriority="high" alt="Checkpoint Delta 2003 Preserved Cold War Border Memorial Museum" />
        <figcaption>Checkpoint Delta (Puorta d’Orient) — ${escapeHtml(FACTS.checkpointDistanceKm)} east of ${escapeHtml(FACTS.castleName)}.</figcaption>
      </figure>
    </section>

    <div class="sanctuary-callout" role="note">
      <p style="margin:0;color:var(--ink-secondary);font-size:0.92rem;"><strong>${escapeHtml(t.checkpoint.framingNote)}</strong></p>
    </div>

    <section class="section-block" aria-labelledby="era-toggle-heading">
      <div class="era-comparison-box">
        <h2 id="era-toggle-heading" class="section-title" style="font-size:1.4rem;margin-bottom:0.85rem;">${escapeHtml(t.checkpoint.toggleTitle)}</h2>
        <div class="era-toggle-bar" role="group" aria-label="Checkpoint Delta historical era comparison">
          <button type="button" class="btn-surface" data-era-btn="2003" aria-pressed="true">${escapeHtml(t.checkpoint.toggle2003Btn)}</button>
          <button type="button" class="btn-surface" data-era-btn="1988" aria-pressed="false">${escapeHtml(t.checkpoint.toggle1988Btn)}</button>
        </div>

        <figure data-era-panel="2003" class="hero-frame" style="margin:0;">
          <img src="${escapeHtml(IMAGES.checkpoint2003)}" width="1200" height="675" loading="lazy" alt="Checkpoint Delta in 2003 — Preserved Western Plaza & Step-Free Museum Pavilion" />
          <figcaption>${escapeHtml(t.checkpoint.caption2003)}</figcaption>
        </figure>

        <figure data-era-panel="1988" class="hero-frame hidden" style="margin:0;">
          <img src="${escapeHtml(IMAGES.checkpoint1988)}" width="1200" height="675" loading="lazy" alt="Checkpoint Delta in 1988 — Late Cold War Standoff Facing Brod nad Lesy" />
          <figcaption>${escapeHtml(t.checkpoint.caption1988)}</figcaption>
        </figure>
      </div>
    </section>

    <section class="section-block" aria-labelledby="exhibits-heading">
      <div class="section-header">
        <h2 id="exhibits-heading" class="section-title">${escapeHtml(t.checkpoint.exhibitsTitle)}</h2>
      </div>
      <div class="cards-grid-2">
        ${exhibitsHtml}
      </div>
    </section>

    <section class="section-block" aria-labelledby="checkpoint-transit-heading">
      <div class="sanctuary-callout">
        <h2 id="checkpoint-transit-heading" class="section-title" style="font-size:1.35rem;">${escapeHtml(t.checkpoint.transitNoteTitle)}</h2>
        <p style="margin:0;color:var(--ink-secondary);">${escapeHtml(t.checkpoint.transitNoteBody)}</p>
      </div>
    </section>

    ${renderRidgeElevationMap(localeCode)}`;
}

function renderNotFoundPage(t) {
  return `
    <section class="sanctuary-callout" style="margin-top:1.5rem;">
      <span class="section-kicker">404 · Castèld de Pieralta</span>
      <h1 class="section-title">Puorta Non Trovada — Gate Not Found</h1>
      <p style="color:var(--ink-secondary);margin:0 0 1.15rem;">
        Return to the Castèld de Pieralta sanctuary guide, Checkpoint Delta Museum, or Republica de Valdaura.
      </p>
      <div class="cta-row">
        <a class="btn-pine" href="/">${escapeHtml(t.nav.home)}</a>
        <a class="btn-surface" href="/en-gb">English (UK)</a>
        <a class="btn-surface" href="/en-us">English (US)</a>
        <a class="btn-surface" href="${escapeHtml(ORIGINS.valdaura)}">${escapeHtml(t.nav.republicCta)}</a>
      </div>
    </section>`;
}

// ----------------------------------------------------------------------------
// SHARED MULTILINGUAL HTML5 SHELL
// ----------------------------------------------------------------------------
function renderDocumentShell({
  localeDef,
  urlPrefix,
  routeSlug,
  canonicalPath,
  bodyLocale,
  headSeoTitle,
  headSeoDesc,
  headOgLocale,
  ogImage,
  ogImageAlt,
  showSwitchBanner,
  robots = 'index, follow',
  indexable = true,
  jsonLdObject,
  cssHref,
  jsHref,
  mainHtml
}) {
  const safeTitle = clampMetaText(headSeoTitle, 60);
  const safeDesc = clampMetaText(headSeoDesc, 155);
  const canonicalUrl = `${SITE_ORIGIN}${canonicalPath}`;

  const translateAttrs = localeDef.suppressBrowserTranslate
    ? ' translate="no" class="notranslate"'
    : '';
  const googleNoTranslateMeta = localeDef.suppressBrowserTranslate
    ? '\n  <meta name="google" content="notranslate" />'
    : '';

  let hreflangLinksHtml = '';
  if (indexable) {
    const cleanRoutePath = buildLocalizedHref('', routeSlug);
    const alternates = [
      `<link rel="alternate" hreflang="x-default" href="${escapeHtml(`${SITE_ORIGIN}${cleanRoutePath}`)}" />`,
      ...LOCALE_DEFINITIONS.map(
        (d) =>
          `<link rel="alternate" hreflang="${escapeHtml(d.hreflang)}" href="${escapeHtml(`${SITE_ORIGIN}${cleanRoutePath}?lang=${encodeURIComponent(d.code)}`)}" />`
      )
    ];
    hreflangLinksHtml = '\n  ' + alternates.join('\n  ');
  }

  const jsonLdHtml = jsonLdObject
    ? `\n  <script type="application/ld+json">${JSON.stringify(jsonLdObject)}</script>`
    : '';

  const navRoutes = [
    { slug: '/', label: bodyLocale.nav.home },
    { slug: '/visit', label: bodyLocale.nav.visit },
    { slug: '/castle-and-treasury', label: bodyLocale.nav.castle },
    { slug: '/sanctuary', label: bodyLocale.nav.sanctuary },
    { slug: '/checkpoint-delta', label: bodyLocale.nav.checkpoint }
  ];

  const navLinksHtml = navRoutes
    .map((item) => {
      const href = buildLocalizedHref('', item.slug);
      const currentAttr = routeSlug === item.slug ? ' aria-current="page"' : '';
      return `<li><a class="nav-pill" href="${escapeHtml(href)}"${currentAttr}>${escapeHtml(item.label)}</a></li>`;
    })
    .join('');

  const effectiveSlug = routeSlug || '/';
  const explicitLocaleCode = indexable ? localeDef.code : '';
  const isRootDefaultAttr = showSwitchBanner ? ' data-is-root-default="true"' : '';

  const flagPillsHtml = LOCALE_DEFINITIONS.map((def) => {
    const switchHref = `${effectiveSlug}?lang=${encodeURIComponent(def.code)}`;
    const isCurrent = localeDef.code === def.code && !showSwitchBanner;
    return `<a class="flag-pill" data-set-locale="${escapeHtml(def.code)}" href="${escapeHtml(switchHref)}" lang="${escapeHtml(def.htmlLang)}" title="${escapeHtml(def.nativeName)}" aria-label="${escapeHtml(def.nativeName)}"${isCurrent ? ' aria-current="true"' : ''}>${FLAG_SVGS[def.code]}<span class="flag-pill-name">${escapeHtml(def.nativeName)}</span><span class="flag-pill-code">${escapeHtml(def.shortCode)}</span></a>`;
  }).join('');

  const switchBannerHtml = showSwitchBanner
    ? `
  <aside class="valdauran-switch-banner" data-locale-switch-banner data-recommended-text="★" aria-label="Language switch">
    <div class="valdauran-switch-inner">
      <span><strong>Valdauràn</strong> — ${escapeHtml(bodyLocale.meta.switchBannerLabel)}</span>
      <div class="switch-banner-flags">
        ${LOCALE_DEFINITIONS.filter((d) => d.code !== 'x-valdauran')
          .map((d) => {
            const chipSwitchHref = `${effectiveSlug}?lang=${encodeURIComponent(d.code)}`;
            return `<a class="switch-flag-chip" data-switch-locale="${escapeHtml(d.code)}" data-set-locale="${escapeHtml(d.code)}" href="${escapeHtml(chipSwitchHref)}" lang="${escapeHtml(d.htmlLang)}">${FLAG_SVGS[d.code]}<span>${escapeHtml(d.nativeName)}</span></a>`;
          })
          .join('')}
      </div>
    </div>
  </aside>`
    : '';

  return `<!DOCTYPE html>
<html lang="${escapeHtml(localeDef.htmlLang)}"${translateAttrs} data-lamp-mode="auto" data-site-locale="${escapeHtml(explicitLocaleCode)}"${isRootDefaultAttr}>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />${googleNoTranslateMeta}
  <title>${escapeHtml(safeTitle)}</title>
  <meta name="description" content="${escapeHtml(safeDesc)}" />
  <meta name="robots" content="${escapeHtml(robots)}" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />${hreflangLinksHtml}
  <link rel="icon" type="image/svg+xml" href="${escapeHtml(IMAGES.pieraltaShieldSvg)}" />

  <meta property="og:site_name" content="Castèld de Pieralta" />
  <meta property="og:locale" content="${escapeHtml(headOgLocale)}" />
  <meta property="og:logo" content="https://assets.raggiesoft.com/common/images/favicons/web-app-manifest-512x512.png" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${escapeHtml(safeTitle)}" />
  <meta property="og:description" content="${escapeHtml(safeDesc)}" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta property="og:image" content="${escapeHtml(ogImage)}" />
  <meta property="og:image:secure_url" content="${escapeHtml(ogImage)}" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${escapeHtml(ogImageAlt)}" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(safeTitle)}" />
  <meta name="twitter:description" content="${escapeHtml(safeDesc)}" />
  <meta name="twitter:image" content="${escapeHtml(ogImage)}" />
  <meta name="twitter:image:alt" content="${escapeHtml(ogImageAlt)}" />

  <script>
    (function () {
      var LOCALE_KEY = 'rs_valdaura_locale';
      var PORTAL_VALID = { 'x-valdauran': 1, 'en-gb': 1, 'en-us': 1, 'en-ca': 1, de: 1, fr: 1, 'fr-ca': 1, la: 1 };
      var NETWORK_VALID = { 'x-valdauran': 1, 'en-gb': 1, 'en-us': 1, 'en-ca': 1, de: 1, fr: 1, 'fr-ca': 1, cs: 1, la: 1 };
      var EXPLICIT = ${JSON.stringify(explicitLocaleCode)};
      var ROUTE_SLUG = ${JSON.stringify(effectiveSlug)};
      var IS_INDEXABLE = ${JSON.stringify(Boolean(indexable))};

      try {
        var curHost = (window.location.hostname || '').toLowerCase();
        if (curHost.slice(-15) === '.raggiesoft.com') {
          document.cookie = LOCALE_KEY + '=; Path=/; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT';
          document.cookie = LOCALE_KEY + '=; Path=/; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; Secure';
        }
      } catch (e0) {}

      function readCookieLocale() {
        try {
          var parts = (document.cookie || '').split(';');
          for (var i = 0; i < parts.length; i++) {
            var kv = parts[i].trim();
            if (kv.indexOf(LOCALE_KEY + '=') === 0) {
              var val = decodeURIComponent(kv.slice(LOCALE_KEY.length + 1)).toLowerCase();
              if (NETWORK_VALID[val]) return val;
            }
          }
        } catch (e) {}
        return '';
      }

      function readSavedLocale() {
        var fromCookie = readCookieLocale();
        if (fromCookie) return fromCookie;
        try {
          var fromStorage = (window.localStorage.getItem(LOCALE_KEY) || '').toLowerCase();
          if (NETWORK_VALID[fromStorage]) return fromStorage;
        } catch (e) {}
        return '';
      }

      function writeSavedLocale(code) {
        if (!NETWORK_VALID[code]) return;
        try {
          var host = (window.location.hostname || '').toLowerCase();
          var isShared = host === 'raggiesoft.com' || host.slice(-15) === '.raggiesoft.com';
          var dom = isShared ? '; Domain=.raggiesoft.com' : '';
          var sec = window.location.protocol === 'https:' ? '; Secure' : '';
          document.cookie = LOCALE_KEY + '=' + encodeURIComponent(code) + dom + '; Path=/; Max-Age=31536000; SameSite=Lax' + sec;
        } catch (e) {}
        try {
          window.localStorage.setItem(LOCALE_KEY, code);
        } catch (e2) {}
      }

      try {
        var m = window.localStorage.getItem('rs_pieralta_lamp_mode');
        if (m === 'light' || m === 'dark') {
          document.documentElement.setAttribute('data-lamp-mode', m);
        }
      } catch (e3) {}

      var requestedLang = '';
      var cleanSearch = window.location.search || '';
      try {
        if (cleanSearch) {
          var sp = new window.URLSearchParams(cleanSearch);
          var ql = (sp.get('lang') || sp.get('locale') || '').toLowerCase();
          if (NETWORK_VALID[ql]) {
            requestedLang = ql;
            sp.delete('lang');
            sp.delete('locale');
            var rem = sp.toString();
            cleanSearch = rem ? ('?' + rem) : '';
          }
        }
      } catch (e4) {}

      if (requestedLang) {
        writeSavedLocale(requestedLang);
        if (window.history && typeof window.history.replaceState === 'function') {
          window.history.replaceState(null, '', window.location.pathname + cleanSearch + (window.location.hash || ''));
        }
        if (IS_INDEXABLE && PORTAL_VALID[requestedLang] && (EXPLICIT !== requestedLang || ${JSON.stringify(Boolean(showSwitchBanner))})) {
          window.location.reload();
        }
        return;
      }

      var saved = readSavedLocale();
      if (saved && NETWORK_VALID[saved]) {
        writeSavedLocale(saved);
        if (IS_INDEXABLE && PORTAL_VALID[saved] && (EXPLICIT !== saved || (${JSON.stringify(Boolean(showSwitchBanner))} && saved === 'x-valdauran'))) {
          try {
            var guardKey = 'rs_pieralta_sync_' + saved + '_' + window.location.pathname;
            if (!window.sessionStorage.getItem(guardKey)) {
              window.sessionStorage.setItem(guardKey, '1');
              window.location.reload();
              return;
            }
          } catch (e5) {}
        } else {
          try {
            window.sessionStorage.removeItem('rs_pieralta_sync_' + saved + '_' + window.location.pathname);
          } catch (e6) {}
        }
      }
    })();
  </script>

  <link rel="stylesheet" href="${CDN_ORIGIN}/common/css/raggiesoft-network.css?v=${NETWORK_ASSET_VERSION}" />
  <link rel="stylesheet" href="${escapeHtml(cssHref)}" />${jsonLdHtml}
  <script async src="https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    (function () {
      var cfg = { anonymize_ip: true };
      var socialEvt = null;
      try {
        var u = new URL(window.location.href);
        var sp = u.searchParams;
        var ref = (document.referrer || '').toLowerCase();
        var fbSrc = ref.indexOf('instagram.com') !== -1 ? 'instagram' : (ref.indexOf('threads.net') !== -1 ? 'threads' : 'facebook');
        var clickMap = [['fbclid', fbSrc, 'social'], ['mibextid', 'facebook', 'social'], ['sfnsn', 'facebook', 'social'], ['fb_source', 'facebook', 'social'], ['fb_ref', 'facebook', 'social'], ['igshid', 'instagram', 'social'], ['igsh', 'instagram', 'social'], ['ttclid', 'tiktok', 'social'], ['li_fat_id', 'linkedin', 'social'], ['twclid', 'x', 'social'], ['rdt_cid', 'reddit', 'social'], ['msclkid', 'bing', 'cpc']];
        for (var i = 0; i < clickMap.length; i++) {
          if (sp.has(clickMap[i][0])) {
            if (!sp.has('utm_source')) cfg.campaign_source = clickMap[i][1];
            if (!sp.has('utm_medium')) cfg.campaign_medium = clickMap[i][2];
            if (!sp.has('utm_campaign')) cfg.campaign_name = clickMap[i][1] + '_share';
            socialEvt = { social_network: clickMap[i][1], click_id_param: clickMap[i][0], landing_path: u.pathname || '/' };
            break;
          }
        }
        var noiseKeys = ['fbclid', 'mibextid', 'sfnsn', 'fb_action_ids', 'fb_action_types', 'fb_source', 'fb_ref', 'igshid', 'igsh', 'ttclid', 'li_fat_id', 'twclid', 'rdt_cid', 'msclkid'];
        var stripped = false;
        for (var j = 0; j < noiseKeys.length; j++) { if (sp.has(noiseKeys[j])) { sp.delete(noiseKeys[j]); stripped = true; } }
        if (stripped) {
          var cleanQuery = sp.toString();
          var cleanRel = u.pathname + (cleanQuery ? '?' + cleanQuery : '') + u.hash;
          cfg.page_location = u.origin + cleanRel;
          var cleanBar = function () { try { if (window.history && typeof window.history.replaceState === 'function') window.history.replaceState(window.history.state, '', cleanRel); } catch (e2) {} };
          if (document.readyState === 'complete') cleanBar(); else window.addEventListener('load', cleanBar, { once: true });
        }
      } catch (e) {}
      gtag('config', '${GA_MEASUREMENT_ID}', cfg);
      if (socialEvt) gtag('event', 'social_click_arrival', socialEvt);
    })();
  </script>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>
  <nav class="rs-network-bar" aria-label="RaggieSoft Ecosystem Network">
    <div class="rs-network-bar-inner">
      <span class="rs-network-label">RaggieSoft Network:</span>
      <ul class="rs-network-links">
        <li><a href="https://raggiesoft.com">🌐 Hub</a></li>
        <li><a href="${escapeHtml(buildSisterHref(ORIGINS.pieralta, urlPrefix, '/'))}" aria-current="page" class="is-active">🏰 Pieralta</a></li>
        <li><a href="${escapeHtml(buildSisterHref(ORIGINS.valdaura, urlPrefix, '/'))}">🏔️ Valdaura</a></li>
        <li><a href="https://books.raggiesoft.com">📚 Books</a></li>
        <li><a href="https://lore.raggiesoft.com">📖 Lore</a></li>
        <li><a href="https://updates.raggiesoft.com">📰 Updates</a></li>
      </ul>
    </div>
  </nav>

  <div class="fictional-guardrail-ribbon" role="note">
    <div class="fictional-guardrail-inner">
      <span><span class="fictional-guardrail-badge">Fiction</span>${escapeHtml(bodyLocale.meta.fictionalRibbon)}</span>
      <a href="${escapeHtml(ORIGINS.books)}/pieralta">${escapeHtml(bodyLocale.nav.bookCta)} →</a>
    </div>
  </div>

  <header class="site-header" data-theme="dark">
    <div class="header-inner">
      <a class="brand-link" href="${escapeHtml(buildLocalizedHref(urlPrefix, '/'))}">
        <img class="brand-shield" src="${escapeHtml(IMAGES.pieraltaShieldSvg)}" width="24" height="28" alt="" aria-hidden="true" />
        <span class="brand-title">${escapeHtml(bodyLocale.meta.siteName)}</span>
      </a>

      <button
        type="button"
        class="rs-mobile-header-toggle"
        data-rs-mobile-toggle
        data-open-label="Open navigation menu"
        data-close-label="Close navigation menu"
        aria-expanded="false"
        aria-controls="header-navigation-panel"
        aria-label="Open navigation menu"
      >
        <svg class="rs-icon-bars" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true">
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
        <svg class="rs-icon-close" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>

      <div id="header-navigation-panel" class="header-nav-panel" data-rs-collapsible="true">
        <nav aria-label="Castle visitor navigation">
          <ul class="primary-nav-list">
            ${navLinksHtml}
          </ul>
        </nav>

        <div class="locale-picker" data-locale-picker>
          <button
            type="button"
            class="locale-picker-btn"
            data-locale-picker-btn
            aria-expanded="false"
            aria-controls="header-locale-menu"
            aria-label="Language: ${escapeHtml(localeDef.nativeName)}"
          >
            ${FLAG_SVGS[localeDef.code]}
            <span>${escapeHtml(localeDef.shortCode)}</span>
            <span class="locale-picker-caret" aria-hidden="true">▾</span>
          </button>
          <div id="header-locale-menu" class="locale-flag-bar" role="group" aria-label="Select language">
            ${flagPillsHtml}
          </div>
        </div>

        <div class="lamp-switcher" role="group" aria-label="Display lighting">
          <button type="button" class="lamp-btn" data-lamp-btn="light" aria-pressed="false">${escapeHtml(bodyLocale.nav.lampLight)}</button>
          <button type="button" class="lamp-btn" data-lamp-btn="auto" aria-pressed="true">${escapeHtml(bodyLocale.nav.lampAuto)}</button>
          <button type="button" class="lamp-btn" data-lamp-btn="dark" aria-pressed="false">${escapeHtml(bodyLocale.nav.lampDark)}</button>
        </div>
      </div>
    </div>
  </header>${switchBannerHtml}

  <main id="main-content" class="main-container" tabindex="-1">
    ${mainHtml}
  </main>

  <footer class="site-footer">
    <div class="footer-inner">
      <div>
        <strong>${escapeHtml(bodyLocale.meta.siteName)} (pieralta.raggiesoft.com)</strong> — ${escapeHtml(bodyLocale.meta.footerSummary)}
      </div>
      <div class="count-locale-note">
        ${escapeHtml(bodyLocale.meta.countLocaleBadge)}
      </div>
      <ul class="footer-links">
        <li><a href="${escapeHtml(buildLocalizedHref(urlPrefix, '/'))}">${escapeHtml(bodyLocale.nav.home)}</a></li>
        <li><a href="${escapeHtml(buildLocalizedHref(urlPrefix, '/visit'))}">${escapeHtml(bodyLocale.nav.visit)}</a></li>
        <li><a href="${escapeHtml(buildLocalizedHref(urlPrefix, '/castle-and-treasury'))}">${escapeHtml(bodyLocale.nav.castle)}</a></li>
        <li><a href="${escapeHtml(buildLocalizedHref(urlPrefix, '/sanctuary'))}">${escapeHtml(bodyLocale.nav.sanctuary)}</a></li>
        <li><a href="${escapeHtml(buildLocalizedHref(urlPrefix, '/checkpoint-delta'))}">${escapeHtml(bodyLocale.nav.checkpoint)}</a></li>
        <li><a href="${escapeHtml(buildSisterHref(ORIGINS.valdaura, urlPrefix, '/'))}">${escapeHtml(bodyLocale.nav.republicCta)}</a></li>
        <li><a href="${escapeHtml(buildSisterHref(ORIGINS.valdaura, urlPrefix, '/learn/lexicon'))}">Lexicòn Valdauràn</a></li>
        <li><a href="${escapeHtml(ORIGINS.books)}/pieralta">${escapeHtml(bodyLocale.nav.bookCta)}</a></li>
        <li><a href="https://raggiesoft.com">RaggieSoft Home</a></li>
        <li><a href="https://raggiesoft.com/about/privacy">Privacy Policy</a></li>
        <li><a href="https://raggiesoft.com/about/terms">Terms of Service</a></li>
      </ul>
      <p class="fictitious-disclaimer">
        ${escapeHtml(bodyLocale.meta.fictitiousNotice)} (Commercial licensing via <a href="https://raggiesoft.com/raggiesoft-media/licensing/commercial">RaggieSoft Media</a>.)
      </p>
    </div>
  </footer>

  <script src="${escapeHtml(jsHref)}" defer></script>
  <script src="${CDN_ORIGIN}/common/js/raggiesoft-network.js?v=${NETWORK_ASSET_VERSION}" defer></script>
</body>
</html>
`;
}

function auditRenderedHtml(html, outFile) {
  const visibleMarkup = html.replace(/<script[\s\S]*?<\/script>/gi, '');
  const jargonMatch = visibleMarkup.match(BANNED_CONSUMER_JARGON_REGEX);
  if (jargonMatch) {
    throw new Error(`Consumer jargon "${jargonMatch[0]}" detected in ${outFile}`);
  }
  const sparkleMatch = html.match(BANNED_SPARKLE_REGEX);
  if (sparkleMatch) {
    throw new Error(`Forbidden sparkle glyph "${sparkleMatch[0]}" detected in ${outFile}`);
  }
  if (!html.includes('raggiesoft-network.css') || !html.includes('raggiesoft-network.js')) {
    throw new Error(`Missing shared RaggieSoft network bar assets in ${outFile}`);
  }
  if (!html.includes('id="header-navigation-panel"')) {
    throw new Error(`Missing single-hamburger #header-navigation-panel in ${outFile}`);
  }
}

function buildSite() {
  fs.rmSync(distRoot, { recursive: true, force: true });
  fs.mkdirSync(path.join(distRoot, 'assets'), { recursive: true });
  fs.mkdirSync(path.join(distRoot, 'api'), { recursive: true });

  const rawCss = fs.readFileSync(path.join(srcRoot, 'styles.css'), 'utf8');
  const rawJs = fs.readFileSync(path.join(srcRoot, 'client.js'), 'utf8');

  const cssHash = crypto.createHash('sha256').update(rawCss).digest('hex').slice(0, 10);
  const jsHash = crypto.createHash('sha256').update(rawJs).digest('hex').slice(0, 10);

  const cssFileName = `styles.${cssHash}.css`;
  const jsFileName = `client.${jsHash}.js`;
  fs.writeFileSync(path.join(distRoot, 'assets', cssFileName), rawCss, 'utf8');
  fs.writeFileSync(path.join(distRoot, 'assets', jsFileName), rawJs, 'utf8');

  const cssHref = `/assets/${cssFileName}`;
  const jsHref = `/assets/${jsFileName}`;

  const interpolatedLocales = {};
  for (const [code, tree] of Object.entries(LOCALES_BY_CODE)) {
    interpolatedLocales[code] = interpolateFacts(tree, code);
  }

  const enGb = interpolatedLocales['en-gb'];
  const xValdauranDef = LOCALE_DEFINITIONS.find((d) => d.code === 'x-valdauran');

  const renderTargets = [
    {
      outPrefix: '',
      isRootDefault: true,
      localeDef: xValdauranDef,
      bodyLocale: interpolatedLocales['x-valdauran'],
      headLocale: enGb,
      headOgLocale: 'en_GB',
      showSwitchBanner: true
    },
    ...LOCALE_DEFINITIONS.map((def) => ({
      outPrefix: `/_locales/${def.code}`,
      isRootDefault: false,
      localeDef: def,
      bodyLocale: interpolatedLocales[def.code],
      headLocale: interpolatedLocales[def.code],
      headOgLocale: def.ogLocale,
      showSwitchBanner: false
    }))
  ];

  const routeSpecs = [
    {
      slug: '/',
      sectionKey: 'home',
      ogImage: IMAGES.ogHome,
      ogImageAlt: 'Castèld de Pieralta — Europe’s Best-Preserved Medieval Sanctuary Fortress',
      renderFn: (t, prefix, code) => renderHomePage(t, prefix, code)
    },
    {
      slug: '/visit',
      sectionKey: 'visit',
      ogImage: IMAGES.ogHome,
      ogImageAlt: 'Plan Your Visit to Castèld de Pieralta — Stop #1 Sacred Decorum & Free Route C1 Shuttle',
      renderFn: (t, _prefix, code) => renderVisitPage(t, code)
    },
    {
      slug: '/castle-and-treasury',
      sectionKey: 'castle',
      ogImage: IMAGES.ogHome,
      ogImageAlt: 'Five Architectural Eras, 18 m Wine-Hoist Lift & La Galaria del Tesòr',
      renderFn: (t, _prefix, code) => renderCastlePage(t, code)
    },
    {
      slug: '/sanctuary',
      sectionKey: 'sanctuary',
      ogImage: IMAGES.ogHome,
      ogImageAlt: 'El Diluns Sensa Barreras (Barrier-Free Mondays) & Fondaziòn Estèla d’Aur Wishes',
      renderFn: (t) => renderSanctuaryPage(t)
    },
    {
      slug: '/checkpoint-delta',
      sectionKey: 'checkpoint',
      ogImage: IMAGES.ogCheckpoint,
      ogImageAlt: 'Checkpoint Delta Cold War Border Memorial Museum & Preserve — Operated by Castèld de Pieralta',
      renderFn: (t, _prefix, code) => renderCheckpointPage(t, code)
    }
  ];

  validateValdauranStrings(
    flattenLocaleTree({
      statusModes: FORTRESS_STATUS_MODES.map((m) => ({
        l: m.labels['x-valdauran'],
        s: m.summaries['x-valdauran']
      })),
      passUi: STATUS_AND_PASS_UI['x-valdauran'],
      trUi: TREASURY_UI['x-valdauran'],
      vitrines: TREASURY_VITRINES.map((v) => ({
        t: v.titles['x-valdauran'],
        b: v.bodies['x-valdauran']
      })),
      ridgeUi: RIDGE_MAP_UI['x-valdauran'],
      ridgeStops: RIDGE_MAP_STOPS.map((r) => ({
        t: r.titles['x-valdauran'],
        d: r.details['x-valdauran']
      })),
      plaque: SIEGECRAFT_PLAQUE['x-valdauran']
    })
  );

  const sitemapUrls = [];

  for (const target of renderTargets) {
    for (const route of routeSpecs) {
      const canonicalPath = buildLocalizedHref('', route.slug);
      const diskPath = target.outPrefix
        ? `${target.outPrefix}${route.slug === '/' ? '' : route.slug}`
        : canonicalPath;
      const outFile =
        diskPath === '/'
          ? 'index.html'
          : `${diskPath.replace(/^\//, '')}/index.html`;

      const headSection = target.headLocale[route.sectionKey];
      const mainHtml = route.renderFn(target.bodyLocale, '', target.localeDef.code);

      const jsonLdObject =
        route.slug === '/'
          ? {
              '@context': 'https://schema.org',
              '@type': 'TouristAttraction',
              name: target.headLocale.meta.siteName,
              url: `${SITE_ORIGIN}${canonicalPath}`,
              inLanguage: target.localeDef.htmlLang,
              isAccessibleForFree: false,
              publicAccess: true,
              description: clampMetaText(headSection.seoDesc, 155)
            }
          : {
              '@context': 'https://schema.org',
              '@type': 'WebPage',
              name: clampMetaText(headSection.seoTitle, 60),
              url: `${SITE_ORIGIN}${canonicalPath}`,
              inLanguage: target.localeDef.htmlLang
            };

      const html = renderDocumentShell({
        localeDef: target.localeDef,
        urlPrefix: '',
        routeSlug: route.slug,
        canonicalPath,
        bodyLocale: target.bodyLocale,
        headSeoTitle: headSection.seoTitle,
        headSeoDesc: headSection.seoDesc,
        headOgLocale: target.headOgLocale,
        ogImage: route.ogImage,
        ogImageAlt: route.ogImageAlt,
        showSwitchBanner: target.showSwitchBanner,
        jsonLdObject,
        cssHref,
        jsHref,
        mainHtml
      });

      auditRenderedHtml(html, outFile);

      const fullOut = path.join(distRoot, outFile);
      fs.mkdirSync(path.dirname(fullOut), { recursive: true });
      fs.writeFileSync(fullOut, html, 'utf8');
      if (target.isRootDefault) {
        sitemapUrls.push(`${SITE_ORIGIN}${canonicalPath}`);
      }
    }

    if (!target.isRootDefault) {
      const loc404Html = renderDocumentShell({
        localeDef: target.localeDef,
        urlPrefix: '',
        routeSlug: '',
        canonicalPath: '/404.html',
        bodyLocale: target.bodyLocale,
        headSeoTitle: `404 — ${target.headLocale.meta.siteName}`,
        headSeoDesc: 'Page not found on pieralta.raggiesoft.com.',
        headOgLocale: target.headOgLocale,
        ogImage: IMAGES.ogHome,
        ogImageAlt: 'Castèld de Pieralta',
        showSwitchBanner: false,
        robots: 'noindex, follow',
        indexable: false,
        jsonLdObject: null,
        cssHref,
        jsHref,
        mainHtml: renderNotFoundPage(target.bodyLocale)
      });
      auditRenderedHtml(loc404Html, `${target.outPrefix.replace(/^\//, '')}/404.html`);
      const loc404Out = path.join(distRoot, target.outPrefix.replace(/^\//, ''), '404.html');
      fs.mkdirSync(path.dirname(loc404Out), { recursive: true });
      fs.writeFileSync(loc404Out, loc404Html, 'utf8');
    }
  }

  const notFoundHtml = renderDocumentShell({
    localeDef: xValdauranDef,
    urlPrefix: '',
    routeSlug: '',
    canonicalPath: '/404.html',
    bodyLocale: interpolatedLocales['x-valdauran'],
    headSeoTitle: '404 — Castèld de Pieralta',
    headSeoDesc: 'Page not found on pieralta.raggiesoft.com.',
    headOgLocale: 'en_GB',
    ogImage: IMAGES.ogHome,
    ogImageAlt: 'Castèld de Pieralta',
    showSwitchBanner: true,
    robots: 'noindex, follow',
    indexable: false,
    jsonLdObject: null,
    cssHref,
    jsHref,
    mainHtml: renderNotFoundPage(interpolatedLocales['x-valdauran'])
  });
  auditRenderedHtml(notFoundHtml, '404.html');
  fs.writeFileSync(path.join(distRoot, '404.html'), notFoundHtml, 'utf8');

  const apiPayload = {
    portal: SITE_ORIGIN,
    sisterRepublicPortal: ORIGINS.valdaura,
    novelUrl: `${ORIGINS.books}/pieralta`,
    steward: FACTS.countFullTitle,
    smokeFreeSanctuary: true,
    facts: FACTS,
    locales: LOCALE_DEFINITIONS.map((d) => ({
      code: d.code,
      nativeName: d.nativeName,
      urlPrefix: d.urlPrefix,
      officialStatus: d.officialStatus
    }))
  };
  fs.writeFileSync(
    path.join(distRoot, 'api', 'sanctuary.json'),
    JSON.stringify(apiPayload, null, 2) + '\n',
    'utf8'
  );

  const sitemapXml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    sitemapUrls
      .map((loc) => `  <url>\n    <loc>${escapeHtml(loc)}</loc>\n    <lastmod>${BUILD_ISO_DATE}</lastmod>\n  </url>`)
      .join('\n') +
    `\n</urlset>\n`;
  fs.writeFileSync(path.join(distRoot, 'sitemap.xml'), sitemapXml, 'utf8');

  const robotsTxt = [
    '# Castèld de Pieralta Sanctuary & Checkpoint Delta Museum Portal (https://pieralta.raggiesoft.com)',
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${SITE_ORIGIN}/sitemap.xml`,
    ''
  ].join('\n');
  fs.writeFileSync(path.join(distRoot, 'robots.txt'), robotsTxt, 'utf8');
  fs.writeFileSync(path.join(distRoot, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY, 'utf8');

  console.log(
    `🏰 [pieralta.raggiesoft.com] Built ${sitemapUrls.length} multilingual routes (bare Valdauràn root + 8 explicit locale trees incl. Classical Roman Latin) into ${distRoot}`
  );
}

function startPreviewServer() {
  const port = Number(process.env.PORT || 4330);
  const mimeTypes = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.xml': 'application/xml; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.jpg': 'image/jpeg',
    '.png': 'image/png'
  };

  const server = http.createServer((req, res) => {
    const parsedReq = new URL(req.url || '/', `http://127.0.0.1:${port}`);
    const cleanPath = decodeURIComponent(parsedReq.pathname || '/');

    if (cleanPath.startsWith('/__local-assets/')) {
      const relAsset = cleanPath.replace(/^\/__local-assets\//, '');
      const localFile = path.join(localAssetsRoot, relAsset);
      if (localFile.startsWith(localAssetsRoot) && fs.existsSync(localFile) && fs.statSync(localFile).isFile()) {
        const ext = path.extname(localFile).toLowerCase();
        res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
        res.end(fs.readFileSync(localFile));
        return;
      }
    }

    const qLang = (parsedReq.searchParams.get('lang') || '').toLowerCase();
    const cookieMatch = String(req.headers.cookie || '').match(/(?:^|;\s*)rs_valdaura_locale=([^;]+)/);
    const cLang = cookieMatch ? decodeURIComponent(cookieMatch[1]).toLowerCase() : '';
    const activeLoc = LOCALES_BY_CODE[qLang] ? qLang : (LOCALES_BY_CODE[cLang] ? cLang : '');
    const localeBase = activeLoc ? path.join(distRoot, '_locales', activeLoc) : '';

    const candidates = [
      ...(localeBase ? [path.join(localeBase, cleanPath, 'index.html'), path.join(localeBase, `${cleanPath}.html`)] : []),
      path.join(distRoot, cleanPath),
      path.join(distRoot, `${cleanPath}.html`),
      path.join(distRoot, cleanPath, 'index.html')
    ];
    for (const candidate of candidates) {
      if (candidate.startsWith(distRoot) && fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        const ext = path.extname(candidate).toLowerCase();
        let body = fs.readFileSync(candidate);
        if (ext === '.html' && fs.existsSync(localAssetsRoot)) {
          body = Buffer.from(
            body.toString('utf8').replace(/https:\/\/assets\.raggiesoft\.com\//g, '/__local-assets/'),
            'utf8'
          );
        }
        res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
        res.end(body);
        return;
      }
    }
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(fs.readFileSync(path.join(distRoot, '404.html')));
  });

  server.listen(port, '127.0.0.1', () => {
    console.log(`🏰 Previewing Castèld de Pieralta at http://127.0.0.1:${port}`);
  });
}

buildSite();
if (process.argv.includes('--serve')) {
  startPreviewServer();
}
