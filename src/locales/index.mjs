/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/locales/index.mjs
 * Property: https://pieralta.raggiesoft.com (8-Locale Aggregator & Safety Gates)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   Aggregates all 8 locale dictionaries (including Classical Roman Latin `la`)
 *   for `pieralta.raggiesoft.com` and runs both `assertCompleteKeyParity` and
 *   `validateValdauranStrings` at build time.
 * ============================================================================
 */

import { validateValdauranStrings } from '../data/valdauran-linter.mjs';
import { DE } from './de.mjs';
import { EN_CA } from './en-ca.mjs';
import { EN_GB } from './en-gb.mjs';
import { EN_US } from './en-us.mjs';
import { FR_CA } from './fr-ca.mjs';
import { FR_FR } from './fr.mjs';
import { LA } from './la.mjs';
import {
  assertCompleteKeyParity,
  FLAG_SVGS,
  flattenLocaleTree,
  LOCALE_DEFINITIONS
} from './registry.mjs';
import { X_VALDAURAN } from './x-valdauran.mjs';

export const LOCALES_BY_CODE = {
  'x-valdauran': X_VALDAURAN,
  'en-gb': EN_GB,
  'en-us': EN_US,
  'en-ca': EN_CA,
  de: DE,
  fr: FR_FR,
  'fr-ca': FR_CA,
  la: LA
};

assertCompleteKeyParity(LOCALES_BY_CODE);
validateValdauranStrings(flattenLocaleTree(X_VALDAURAN));

export { FLAG_SVGS, flattenLocaleTree, LOCALE_DEFINITIONS };
