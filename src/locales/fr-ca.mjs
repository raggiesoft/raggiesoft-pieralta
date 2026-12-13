/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/locales/fr-ca.mjs
 * Property: https://pieralta.raggiesoft.com (Canadian / Québécois French `fr-CA`)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   Published at the personal request of Cuont Benedìt Pier de Valbrun in
 *   homage to his Sherbrooke (Estrie, Québec) family circle and Canadian Armed
 *   Forces families! Inherits from `fr.mjs` (`FR_FR`) with Québécois / OQLF
 *   vocabulary (*stationnement, fins de semaine, magasinage, courriel*) plus
 *   natural Canadian French visitor phrasing.
 * ============================================================================
 */

import { FR_FR } from './fr.mjs';
import { deriveRegionalLocale, FR_FR_TO_FR_CA_SWAPS } from './registry.mjs';

export const FR_CA = deriveRegionalLocale(FR_FR, FR_FR_TO_FR_CA_SWAPS, {
  meta: {
    countLocaleBadge:
      'L’édition en français canadien (FR-CA — norme québécoise, en hommage aux familles de Sherbrooke et des Forces armées canadiennes) ainsi que les guides EN-CA et EN-US sont offerts à la demande personnelle de Cuont Benedìt Pier de Valbrun.'
  },
  home: {
    quickFacts: [
      undefined,
      {
        label: 'Train TPV + Autobus C1',
        value: '{tpvFareEur} Gratuit',
        detail: '{capitalTrainMin} depuis {capitalStation} + {routeC1RideMin} d’autobus à plancher surbaissé'
      },
      {
        label: 'Stationnement en vallée',
        value: '{remoteParkingEur} Dissuasif',
        detail: 'Automobile déconseillée afin de préserver la crête forestière'
      },
      {
        label: 'Charte d’air pur',
        value: '100 % Sans Fumée',
        detail: 'Zéro tabac ni vapotage dans toutes les cours, allées et terrasses'
      }
    ]
  },
  visit: {
    gettingHereTitle:
      'Comment s’y rendre : train TPV & autobus C1 gratuits contre stationnement incitatif à {remoteParkingEur}'
  }
});
