/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/data/facts.mjs
 * Property: https://pieralta.raggiesoft.com (Castèld de Pieralta Visitor Portal)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (SINGLE SOURCE OF TRUTH FOR ALL 7 LANGUAGES):
 *   Every opening hour, shuttle departure, deterrent parking fee, wheelchair
 *   vitrine height, and architectural measurement on `pieralta.raggiesoft.com`
 *   lives in this one file. Updating a single constant here updates all 7
 *   languages automatically when `npm run build` runs!
 * ============================================================================
 */

export const ORIGINS = {
  pieralta: 'https://pieralta.raggiesoft.com',
  valdaura: 'https://valdaura.raggiesoft.com',
  books: 'https://books.raggiesoft.com',
  backstage: 'https://backstage.raggiesoft.com',
  hub: 'https://raggiesoft.com',
  assets: 'https://assets.raggiesoft.com'
};

const IMG_BASE = `${ORIGINS.assets}/raggiesoft-valdaura/images`;

export const IMAGES = {
  pieraltaShieldSvg: `${IMG_BASE}/pieralta-sanctuary-shield.svg`,
  nationalFlagSvg: `${IMG_BASE}/valdaura-national-flag.svg`,
  casteldAerial: `${IMG_BASE}/casteld-de-pieralta-aerial.jpg`,
  baileysAndKeep: `${IMG_BASE}/castle-outer-and-middle-baileys.jpg`,
  memorialLanterns: `${IMG_BASE}/memoriald-de-las-lanternas-scuras.jpg`,
  tunnelAndHoistLift: `${IMG_BASE}/roman-tunnel-and-wine-hoist-lift.jpg`,
  renaissanceLibrary: `${IMG_BASE}/renaissance-archive-library.jpg`,
  orchardResidence2003: `${IMG_BASE}/postern-orchard-residence-2003.jpg`,
  checkpoint1988: `${IMG_BASE}/checkpoint-delta-1988-cold-war.jpg`,
  checkpoint2003: `${IMG_BASE}/checkpoint-delta-2003-preserved-museum.jpg`,
  ogHome: `${IMG_BASE}/og/pieralta-home.jpg`,
  ogCheckpoint: `${IMG_BASE}/og/checkpoint-delta.jpg`,
  bookCover2x3: `${ORIGINS.assets}/raggiesoft-books/images/covers/2x3/pieralta.jpg`
};

export const FACTS = {
  castleName: 'Castèld de Pieralta',
  republicName: 'Republica de Valdaura',
  countFullTitle: 'Cuont Benedìt Pier de Valbrun',
  wishFoundationName: 'Fondaziòn Estèla d’Aur',
  capitalStation: 'Puont-Aurel Central',
  villageStation: 'Gara de Pieralta-Vald',
  borderStation: 'Gara de Puorta d’Orient',
  castleAreaHa: '7.2 ha',
  ridgeLengthM: '750 m',
  cliffHeightM: '70 m',
  goldenBullYear: '1274',
  revolutionYear: '1888',
  martyrLanternCount: '46',
  shelteredChildrenCount: '214',
  lanternHeightCm: '75–110 cm',
  article7FineEur: '€500',
  tpvFareEur: '€0',
  remoteParkingEur: '€25',
  mainSeasonSpan: '1 Apr – 2 Nov',
  mainSeasonHours: '09:00–17:30',
  winterLockupSpan: '24 Dec – 31 Mar',
  barrierFreeHours: '10:00–15:00',
  adventSensoryHours: '14:00–18:30',
  sensoryHourlyCap: '15–20',
  hoistHeightM: '18 m',
  hoistShaftSizeM: '2.4 m × 2.4 m',
  vitrineHeightCm: '75 cm',
  aisleWidthM: '2.0 m',
  vaultSealedYear: '1938',
  vaultChestCount: '42',
  libraryVolumes: '15,000',
  curtainTowerCount: '12',
  routeC1Hours: '05:30–00:45',
  routeC1WeekendEnd: '01:45',
  routeC1RideMin: '6–7 min',
  capitalTrainMin: '18–20 min',
  checkpointDistanceKm: '1.5 km',
  preservedPlazaHa: '3.2 ha',
  formerEasternComplexHa: '28 ha',
  ghostVillagesCount: '60+',
  falseBorderZone: '500 m – 1.5 km',
  tankStandOffM: '40 m',
  railCageWaitMin: '90 min',
  chernobylDetectDate: '27–28 Apr 1986'
};
