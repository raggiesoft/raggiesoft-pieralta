/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/data/valdauran-linter.mjs
 * Property: https://pieralta.raggiesoft.com (6-Rule Valdauràn Build Linter)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   Enforces our deterministic 6-rule Vulgar Latin -> Valdauràn orthography
 *   at build time so no pre-Rule-6 unaccented spelling (`Casteld`, `Benedit`,
 *   `Principald`, `Privald`, `Ospitald`, `Universitald`, `Escud`) ever slips
 *   into `x-valdauran.mjs`.
 * ============================================================================
 */

const FORBIDDEN_UNACCENTED_VALDAURAN = [
  { bad: /\bCasteld\b/g, fix: 'Castèld (Rule 6 grave accent)' },
  { bad: /\bBenedit\b/g, fix: 'Benedìt (Rule 6 grave accent)' },
  { bad: /\bPrincipald\b/g, fix: 'Principàld (Rule 6 grave accent)' },
  { bad: /\bPrivald\b/g, fix: 'Privàld (Rule 6 grave accent)' },
  { bad: /\bUniversitald\b/g, fix: 'Universitàld (Rule 6 grave accent)' },
  { bad: /\bOspitald\b/g, fix: 'Ospitàld (Rule 6 grave accent)' },
  { bad: /\bEscud\b/g, fix: 'Escùd (Rule 6 grave accent)' },
  { bad: /\bPorta Sempre\b/g, fix: 'Puorta Sempre Avièrta (Rule 4 + Rule 5)' }
];

export function validateValdauranStrings(flatMap) {
  const violations = [];
  for (const [key, text] of Object.entries(flatMap)) {
    for (const rule of FORBIDDEN_UNACCENTED_VALDAURAN) {
      if (rule.bad.test(text)) {
        violations.push(`x-valdauran[${key}]: Found unaccented form matching ${rule.bad} -> use ${rule.fix}`);
      }
      rule.bad.lastIndex = 0;
    }
  }
  if (violations.length > 0) {
    throw new Error(`Valdauran 6-Rule Compiler Linter failed:\n  - ${violations.join('\n  - ')}`);
  }
}
