/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/locales/en-ca.mjs
 * Property: https://pieralta.raggiesoft.com (Canadian English `en-CA` Guide)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   Published at the personal request of Cuont Benedìt Pier de Valbrun for
 *   Canadian visitors and Canadian Armed Forces families! Preserves Canadian
 *   `-our` and `-re` spelling (*honour, metres, kilometres, centre*) while
 *   applying Canadian everyday terms (*elevator, parking lot, washrooms, aluminum*).
 * ============================================================================
 */

import { EN_GB } from './en-gb.mjs';
import { deriveRegionalLocale, EN_GB_TO_EN_CA_SWAPS } from './registry.mjs';

export const EN_CA = deriveRegionalLocale(
  EN_GB,
  [...EN_GB_TO_EN_CA_SWAPS, [/\baluminium\b/g, 'aluminum']],
  {
    meta: {
      countLocaleBadge:
        'Canadian English (EN-CA), Canadian French (FR-CA), and U.S. English (EN-US) visitor guides are published at the personal request of Cuont Benedìt Pier de Valbrun in honour of his Canadian and American family circle.'
    }
  }
);
