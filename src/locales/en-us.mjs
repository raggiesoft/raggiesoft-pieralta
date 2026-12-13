/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/locales/en-us.mjs
 * Property: https://pieralta.raggiesoft.com (American English `en-US` Guide)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   Published at the personal request of Virginia Beach–born Cuont Benedìt Pier
 *   de Valbrun! Inherits automatically from `en-gb.mjs` via `deriveRegionalLocale`
 *   with American vocabulary (*meters, kilometers, centimeters, aluminum,
 *   passenger elevator, parking lot, restrooms, honor*) while preserving Metric
 *   measurements across Europe.
 * ============================================================================
 */

import { EN_GB } from './en-gb.mjs';
import { deriveRegionalLocale, EN_GB_TO_EN_US_SWAPS } from './registry.mjs';

export const EN_US = deriveRegionalLocale(EN_GB, EN_GB_TO_EN_US_SWAPS, {
  meta: {
    countLocaleBadge:
      'U.S. English (EN-US), Canadian English (EN-CA), and Canadian French (FR-CA) visitor editions are published at the personal request of Virginia Beach–born Cuont Benedìt Pier de Valbrun.'
  }
});
