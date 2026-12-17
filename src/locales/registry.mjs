/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/locales/registry.mjs
 * Property: https://pieralta.raggiesoft.com (2-Way `en-US` <-> `Valdauràn` Engine)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   Provides the 2-way inline `<svg>` flag badges (`EN-US` and `VA`), regional
 *   American English derivation (`deriveRegionalLocale`), and build-time key
 *   parity assertion (`assertCompleteKeyParity`) for `Castèld de Pieralta`.
 * ============================================================================
 */

export const FLAG_SVGS = {
  'x-valdauran': `<svg class="flag-svg" viewBox="0 0 36 24" width="27" height="18" aria-hidden="true" focusable="false"><rect width="36" height="8" y="0" fill="#1d4f91"/><rect width="36" height="8" y="8" fill="#f0b429"/><rect width="36" height="8" y="16" fill="#b81d2a"/><path d="M14,8.5 H22 V13 C22,15.5 18,17.2 18,17.2 C18,17.2 14,15.5 14,13 Z" fill="#163c70" stroke="#ffffff" stroke-width="0.9"/><polygon points="15,13.2 16.8,10 18,12 19.3,9.8 21,13.2" fill="#ffffff"/><line x1="15.8" y1="15" x2="20.2" y2="12" stroke="#fbbf24" stroke-width="0.9"/><line x1="20.2" y1="15" x2="15.8" y2="12" stroke="#fbbf24" stroke-width="0.9"/></svg>`,
  'en-us': `<svg class="flag-svg" viewBox="0 0 36 24" width="27" height="18" aria-hidden="true" focusable="false"><rect width="36" height="24" fill="#ffffff"/><g fill="#b22234"><rect width="36" height="1.85" y="0"/><rect width="36" height="1.85" y="3.7"/><rect width="36" height="1.85" y="7.4"/><rect width="36" height="1.85" y="11.1"/><rect width="36" height="1.85" y="14.8"/><rect width="36" height="1.85" y="18.5"/><rect width="36" height="1.85" y="22.15"/></g><rect width="15.5" height="12.95" fill="#3c3b6e"/><g fill="#ffffff"><circle cx="3" cy="2.6" r="0.75"/><circle cx="6.2" cy="2.6" r="0.75"/><circle cx="9.4" cy="2.6" r="0.75"/><circle cx="12.6" cy="2.6" r="0.75"/><circle cx="4.6" cy="5.2" r="0.75"/><circle cx="7.8" cy="5.2" r="0.75"/><circle cx="11" cy="5.2" r="0.75"/><circle cx="3" cy="7.8" r="0.75"/><circle cx="6.2" cy="7.8" r="0.75"/><circle cx="9.4" cy="7.8" r="0.75"/><circle cx="12.6" cy="7.8" r="0.75"/><circle cx="4.6" cy="10.4" r="0.75"/><circle cx="7.8" cy="10.4" r="0.75"/><circle cx="11" cy="10.4" r="0.75"/></g></svg>`
};

export const LOCALE_DEFINITIONS = [
  {
    code: 'en-us',
    shortCode: 'EN-US',
    nativeName: 'English (US)',
    htmlLang: 'en-US',
    hreflang: 'en-US',
    ogLocale: 'en_US',
    urlPrefix: '/en-us',
    suppressBrowserTranslate: false,
    officialStatus: 'primary-default'
  },
  {
    code: 'x-valdauran',
    shortCode: 'VA',
    nativeName: 'Valdauràn',
    htmlLang: 'x-valdauran',
    hreflang: 'x-valdauran',
    ogLocale: 'en_US',
    urlPrefix: '/x-valdauran',
    suppressBrowserTranslate: true,
    officialStatus: 'official-lore'
  }
];

export const EN_GB_TO_EN_US_SWAPS = [
  [/\bkilometres\b/g, 'kilometers'],
  [/\bKilometres\b/g, 'Kilometers'],
  [/\bkilometre\b/g, 'kilometer'],
  [/\bcentimetres\b/g, 'centimeters'],
  [/\bCentimetres\b/g, 'Centimeters'],
  [/\bcentimetre\b/g, 'centimeter'],
  [/\bmillimetres\b/g, 'millimeters'],
  [/\bmetres\b/g, 'meters'],
  [/\bMetres\b/g, 'Meters'],
  [/\bmetre\b/g, 'meter'],
  [/\bprogramme\b/g, 'program'],
  [/\bProgramme\b/g, 'Program'],
  [/\bprogrammes\b/g, 'programs'],
  [/\bcentre\b/g, 'center'],
  [/\bCentre\b/g, 'Center'],
  [/\bcentres\b/g, 'centers'],
  [/\bcolour\b/g, 'color'],
  [/\bcolours\b/g, 'colors'],
  [/\bhonour\b/g, 'honor'],
  [/\bhonouring\b/g, 'honoring'],
  [/\bhonoured\b/g, 'honored'],
  [/\bneighbouring\b/g, 'neighboring'],
  [/\bneighbours\b/g, 'neighbors'],
  [/\bdefence\b/g, 'defense'],
  [/\bDefence\b/g, 'Defense'],
  [/\boffence\b/g, 'offense'],
  [/\btravellers\b/g, 'travelers'],
  [/\bTravellers\b/g, 'Travelers'],
  [/\btravelling\b/g, 'traveling'],
  [/\bcar park\b/g, 'parking lot'],
  [/\bCar Park\b/g, 'Parking Lot'],
  [/\bcar parks\b/g, 'parking lots'],
  [/\bpassenger lifts\b/g, 'passenger elevators'],
  [/\bpassenger lift\b/g, 'passenger elevator'],
  [/\bhoist lift\b/g, 'hoist elevator'],
  [/\bHoist Lift\b/g, 'Hoist Elevator'],
  [/\bstep-free lift\b/g, 'step-free elevator'],
  [/\baluminium\b/g, 'aluminum'],
  [/\btoilets\b/g, 'restrooms'],
  [/\bautumn\b/g, 'fall'],
  [/\bAutumn\b/g, 'Fall']
];

export function deriveRegionalLocale(baseNode, swapRules = [], overrideNode = undefined) {
  if (overrideNode !== undefined && (typeof overrideNode !== 'object' || overrideNode === null)) {
    return overrideNode;
  }
  if (typeof baseNode === 'string') {
    let out = baseNode;
    for (const [pattern, replacement] of swapRules) {
      out = out.replace(pattern, replacement);
    }
    return out;
  }
  if (Array.isArray(baseNode)) {
    return baseNode.map((item, idx) =>
      deriveRegionalLocale(item, swapRules, Array.isArray(overrideNode) ? overrideNode[idx] : undefined)
    );
  }
  if (typeof baseNode === 'object' && baseNode !== null) {
    const result = {};
    const keys = new Set([
      ...Object.keys(baseNode),
      ...(overrideNode && typeof overrideNode === 'object' ? Object.keys(overrideNode) : [])
    ]);
    for (const key of keys) {
      result[key] = deriveRegionalLocale(
        baseNode[key],
        swapRules,
        overrideNode ? overrideNode[key] : undefined
      );
    }
    return result;
  }
  return baseNode;
}

export function flattenLocaleTree(node, prefix = '', acc = {}) {
  if (typeof node === 'string') {
    acc[prefix] = node;
    return acc;
  }
  if (Array.isArray(node)) {
    node.forEach((item, idx) => flattenLocaleTree(item, `${prefix}[${idx}]`, acc));
    return acc;
  }
  if (typeof node === 'object' && node !== null) {
    for (const [k, v] of Object.entries(node)) {
      flattenLocaleTree(v, prefix ? `${prefix}.${k}` : k, acc);
    }
  }
  return acc;
}

export function assertCompleteKeyParity(localesByCode) {
  const refCode = localesByCode['en-us'] ? 'en-us' : 'en-gb';
  const referenceFlat = flattenLocaleTree(localesByCode[refCode]);
  const referenceKeys = Object.keys(referenceFlat).sort();
  const errors = [];

  for (const [code, tree] of Object.entries(localesByCode)) {
    if (code === refCode) continue;
    const flat = flattenLocaleTree(tree);
    for (const refKey of referenceKeys) {
      if (!(refKey in flat) || String(flat[refKey]).trim() === '') {
        errors.push(`Locale "${code}" is missing key "${refKey}"`);
      }
    }
  }

  if (errors.length > 0) {
    throw new Error(`Multilingual Key-Parity Check Failed:\n  - ${errors.join('\n  - ')}`);
  }
}
