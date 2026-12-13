/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/locales/en-gb.mjs
 * Property: https://pieralta.raggiesoft.com (Base European English `en-GB`)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   Master **British / European English (`en-GB`)** visitor guide for
 *   `Castèld de Pieralta` and the `Checkpoint Delta` Cold War Border Memorial
 *   Museum & Preserve (*metres, kilometres, passenger lift, car park,
 *   programme, centre, autumn, honour*). Serves as the automatic inheritance
 *   base for `en-us.mjs` and `en-ca.mjs`.
 * ============================================================================
 */

export const EN_GB = {
  meta: {
    siteName: 'Castèld de Pieralta',
    siteTagline: 'Puorta Sempre Avièrta · Allodial Sanctuary Fortress & Museum Trust',
    fictionalRibbon:
      'Creative Worldbuilding Visitor Portal — Castèld de Pieralta, Republica de Valdaura, and Checkpoint Delta are fictional places from the Ocean View Archives novel The Keys to Pieralta by Michael Ragsdale (referencing real European history respectfully for educational context).',
    switchBannerLabel: 'Viewing in Valdauràn (native language). Switch in one click:',
    countLocaleBadge:
      'U.S. English (EN-US), Canadian English (EN-CA), and Canadian French (FR-CA) visitor guides are provided at the personal request of Cuont Benedìt Pier de Valbrun.',
    footerSummary:
      'Official visitor guide to Castèld de Pieralta, La Galaria del Tesòr, monthly Barrier-Free Mondays, Fondaziòn Estèla d’Aur pediatric wishes, and the Checkpoint Delta Cold War Border Memorial Museum & Preserve.',
    fictitiousNotice:
      'Licensing & Fictitious Entities Notice: Source code is licensed under the MIT License; narrative prose, conlang terms, and original illustrations are licensed under CC BY-SA 4.0. Castèld de Pieralta, Republica de Valdaura, Casa de Valbrun, Cuont Benedìt Pier de Valbrun, Castellan Laurenz Sèra, Màster Caspar Ròca, Fondaziòn Estèla d’Aur, TPV, and Checkpoint Delta are works of fiction created by Michael P. Ragsdale. Real historical periods are referenced respectfully for civic and educational context.'
  },
  nav: {
    home: 'Sanctuary Fortress',
    visit: 'Plan Your Visit',
    castle: '5 Eras & Treasury',
    sanctuary: 'Barrier-Free & Wishes',
    checkpoint: 'Checkpoint Delta Museum',
    republicCta: 'Republic of Valdaura',
    bookCta: 'Read the Novel',
    lampLight: 'Daylight',
    lampAuto: 'Auto',
    lampDark: 'Evening'
  },
  home: {
    seoTitle: 'Castèld de Pieralta — Official Castle & Museum Guide',
    seoDesc:
      'Plan your step-free visit to Castèld de Pieralta, La Galaria del Tesòr, Barrier-Free Mondays, and Checkpoint Delta Museum (The Keys to Pieralta).',
    eyebrow: '100% Smoke-Free Sanctuary · Step-Free From {capitalStation} · Free Route C1 Shuttle',
    heroTitle: 'Europe’s Best-Preserved Medieval Sanctuary Fortress',
    heroLead:
      'Crowning a {cliffHeightM} Alpine limestone spur across {castleAreaHa} of forested mountain ridge—far removed from valley motorways—{castleName} welcomes visitors across five intact architectural eras, {vitrineHeightCm} wheelchair-eye-level royal treasure vitrines, a zero-bolt {hoistHeightM} wine-hoist passenger lift, and the preserved Checkpoint Delta Cold War Border Memorial {checkpointDistanceKm} east.',
    ctaPlanVisit: 'Hours, Guided Tours & Free Route C1',
    ctaTreasury: 'Explore 5 Eras & La Galaria del Tesòr',
    ctaCheckpoint: 'Checkpoint Delta Cold War Museum',
    highlightsTitle: 'Four Signature Experiences Under One Sanctuary Trust',
    highlights: [
      {
        kicker: 'Mandatory Stop #1 · Sacred National Shrine',
        title: 'El Memoriàld de las Lanternas Scuras',
        body: 'Every tour begins in silent reverence before {martyrLanternCount} darkened bronze lanterns mounted at {lanternHeightCm} seated eye level beside the eternal flame—honouring the valley martyrs of 1886 who gave their lives to shield {shelteredChildrenCount} disabled children.',
        linkText: 'Review Sacred Decorum & Tour Rules',
        href: '/visit'
      },
      {
        kicker: 'Unsealed {vaultSealedYear} Vault · Zero-Bolt Lift',
        title: 'La Galaria del Tesòr & {hoistHeightM} Wine-Hoist Lift',
        body: 'View all {vaultChestCount} heritage chests sealed before World War II inside {vitrineHeightCm} canted ballistic-glass vitrines, then ride our freestanding aerospace-aluminium dual-wheelchair lift straight up to the 11th-century Tor Granda keep.',
        linkText: 'Tour All Five Architectural Eras',
        href: '/castle-and-treasury'
      },
      {
        kicker: 'Sensory Quiet · 365-Day Pediatric Wishes',
        title: 'Barrier-Free Mondays & {wishFoundationName}',
        body: 'Monthly sensory-quiet Barrier-Free Mondays offer €0 admission funded entirely by Article 7 fines, while families with a terminally ill child receive private, personally hosted sanctuary visits any day of the year.',
        linkText: 'Accessibility & Golden Star Wishes',
        href: '/sanctuary'
      },
      {
        kicker: '{checkpointDistanceKm} East · Czech Border Preserve',
        title: 'Checkpoint Delta Cold War Memorial Museum',
        body: 'Operated directly by {castleName} at {borderStation} (one free TPV train stop from the castle village), preserving the 1948–1989 Western inspection plaza, NATO liaison booth, and {chernobylDetectDate} Chernobyl radiation portals.',
        linkText: 'Explore Checkpoint Delta Museum',
        href: '/checkpoint-delta'
      }
    ],
    quickFactsTitle: 'Visitor Essentials at a Glance',
    quickFacts: [
      { label: 'Main Tour Season', value: '{mainSeasonSpan}', detail: 'Tue–Sun {mainSeasonHours} · Certified guided tours only' },
      { label: 'TPV Train + Route C1 Bus', value: '{tpvFareEur} Fare-Free', detail: '{capitalTrainMin} from {capitalStation} + {routeC1RideMin} kneeling shuttle' },
      { label: 'Remote Car Park Fee', value: '{remoteParkingEur} Deterrent', detail: 'Driving discouraged to protect the quiet forested ridge' },
      { label: 'Clean-Air Sanctuary Rule', value: '100% Smoke-Free', detail: 'Zero tobacco or vaping across all courtyards, paths & terraces' }
    ]
  },
  visit: {
    seoTitle: 'Plan Your Visit, Stop #1 Rules & Free Route C1 Shuttle',
    seoDesc:
      'Seasonal opening hours, mandatory Stop #1 silence at El Memoriàld, free TPV Route C1 castle shuttles vs €25 car park, and Bakehouse Tea Room.',
    eyebrow: 'Two-Clock Sanctuary Calendar · Guided Tours Only · 100% Smoke-Free',
    title: 'Plan Your Visit to {castleName}',
    lead:
      'Because {castleName} is both Valdaura’s most sacred historic monument and the private allodial home of {countFullTitle} and his family, public entry operates on a clear Two-Clock Sanctuary Calendar with certified quadrilingual guides.',
    calendarTitle: 'Seasonal Opening Calendar',
    seasons: [
      {
        badge: 'Main Season · {mainSeasonSpan}',
        heading: 'Tuesday – Sunday ({mainSeasonHours})',
        hours: 'Closed every Monday for stone conservation, staff rest, and private family life — except First-Monday Barrier-Free Days ({barrierFreeHours}).',
        notes: 'All public areas are visited exclusively with a certified Pieralta guide in Valdauràn, English, German, or French. Oak doors marked PRIVÀLD remain strictly private year-round.'
      },
      {
        badge: 'Advent Season · Four Weekends of December',
        heading: 'Alpine Christkindlmarkt (La Cort Bassa & La Cort Mezana)',
        hours: 'Fridays, Saturdays & Sundays until 23 December + Second-Monday Sensory Preview ({adventSensoryHours}).',
        notes: 'Timber artisan stalls, local stone-carvers, warm pastries, and alcohol-free spiced apple cider across the step-free Outer and Middle Baileys.'
      },
      {
        badge: 'Winter Lockup · {winterLockupSpan}',
        heading: 'Deep-Winter Sanctuary & Conservation Closure',
        hours: 'Closed to general tourism during heavy Alpine snows.',
        notes: 'Remains open 365 days a year by private medical arrangement for {wishFoundationName} terminal pediatric wish families.'
      }
    ],
    stopOneTitle: 'Mandatory Stop #1: Sacred Decorum at El Memoriàld de las Lanternas Scuras',
    stopOneInscription: 'SILENCI E RESPÈT — FOTOGRAFIAS INTERDITAS',
    stopOneBody:
      'Before entering the upper baileys or Treasure Gallery, every guided group pauses in silent tribute inside the vaulted lower cloister holding {martyrLanternCount} darkened wrought-iron and bronze lanterns beside the eternal flame—the civic equivalent of the Tomb of the Unknown Soldier. Photography, phone use, loud conversation, or mockery of disabled people triggers immediate ejection under Constitutional Article 7 with mandatory forfeiture of any ticket refund (plus an on-the-spot {article7FineEur} municipal fine). Every forfeited cent underwrites free monthly Barrier-Free Mondays.',
    gettingHereTitle: 'Getting Here: Free TPV Rail & Route C1 Bus vs. {remoteParkingEur} Car Park',
    gettingHereLead:
      'Leave the rental car behind—reaching the castle by electric train and kneeling bus is faster, step-free, and completely free of charge.',
    arrivalOptions: [
      {
        badge: 'Recommended · 100% Step-Free',
        title: 'TPV Regio R1 Train + Kneeling Route C1 Castle Shuttle',
        price: '{tpvFareEur} Free Nationwide',
        summary: 'Ride TPV Regio R1 ({capitalTrainMin} from {capitalStation}) to {villageStation}, roll 6 metres across the level island platform, and board kneeling Route C1 ({routeC1RideMin} up the forested ridge switchbacks directly to Puorta Principàld; running {routeC1Hours}, until {routeC1WeekendEnd} Fri/Sat).'
      },
      {
        badge: 'Strongly Discouraged · Valley Floor Only',
        title: 'Remote Valley-Floor Tourist Car Park',
        price: '{remoteParkingEur} Daily Deterrent Fee',
        summary: 'Private cars are barred from the narrow forested ridge spur. Drivers must park on the valley floor, pay the intentional {remoteParkingEur} congestion charge, and board the exact same free Route C1 bus from the village.'
      }
    ],
    diningTitle: '13th-Century Bakehouse Tea Room & Medieval Stables Gift Shop',
    diningBody:
      'Tucked inside the warm Middle Bailey bakehouse, our step-free Tea Room serves fresh Alpine pastries, crusty valley bread, herbal infusions, and hot alcohol-free spiced apple cider. Next door in the vaulted Stables Gift Shop, pick up multilingual museum editions, scale limestone models, and our signature split-tower embossed brass Koko-Kapsel hot-chocolate tin. In keeping with {countFullTitle}’s health charter, the entire {castleAreaHa} estate is 100% smoke-free and alcohol-free during public hours.'
  },
  castle: {
    seoTitle: 'Five Architectural Eras, 18 m Lift & La Galaria del Tesòr',
    seoDesc:
      'Walk five intact eras across 7.2 hectares, ride the zero-bolt 18 m wine-hoist lift, and view 42 Roman Vault chests at 75 cm seated eye level.',
    eyebrow: '{castleAreaHa} Across a {ridgeLengthM} Limestone Spur · Zero Battle Ruin',
    title: 'Five Centuries-Spanning Eras & La Galaria del Tesòr',
    lead:
      'Expanded between 1260 and 1348 into what was once the largest fortress complex in Europe—and spared bombardment across both World Wars through Red Cross hospital-shelter protection—{castleName} preserves every roof, timber gallery, and Roman cellar intact.',
    erasTitle: 'The Five Architectural Layers of {castleName}',
    eras: [
      {
        era: 'Era I · 3rd Century AD',
        heading: 'Roman Watchtower Footings, Grain Cellars & Rainwater Cisterns',
        body: 'Dry living-limestone vaults beneath the ridge crest that hid {shelteredChildrenCount} disabled children during the 1874–{revolutionYear} dictatorship and WWII refugee families—still sporting the stainless-steel civil-defence damper flaps bolted over the cistern vents by Màster Caspar Ròca on {chernobylDetectDate} ahead of Chernobyl rain.'
      },
      {
        era: 'Era II · 11th Century',
        heading: 'Tor Granda (The Romanesque High Keep)',
        body: 'Thick ashlar walls commanding a panoramic sightline west toward the Bavarian pass and {checkpointDistanceKm} east over the forested valley toward Bohemia.'
      },
      {
        era: 'Era III · 1260–1348 Peak',
        heading: 'Three Stepped Gothic Baileys & {curtainTowerCount} D-Shaped Towers',
        body: 'La Cort Bassa (Outer Bailey), La Cort Mezana (Middle Bailey bakehouse & stables), and La Cort Nòbla (Upper Noble Court), encircled by intact 1380s slated timber hoarding galleries.'
      },
      {
        era: 'Era IV · 16th Century',
        heading: 'Renaissance State Rooms & {libraryVolumes}-Volume Archive Library',
        body: 'Coffered larch-wood ceilings, the 1274 Golden Bull charter hall, and {libraryVolumes} bound manuscripts and parish registers now digitized with Universitàld Nacionàld de Valdaura.'
      },
      {
        era: 'Era V · 2003 Sanctuary Renewal',
        heading: 'The Rebuilt Alpine-Limestone Postern Orchard Residence (PRIVÀLD)',
        body: 'Replacing a leaky, uninhabitable 1954 cinderblock caretaker shed, Casa de Valbrun’s newly built four-level dressed-limestone and slate family residence blends seamlessly into the medieval curtain wall and connects directly to the Roman cellars via a heated subterranean tunnel.'
      }
    ],
    hoistTitle: 'Zero-Bolt Engineering: The {hoistHeightM} Medieval Wine-Hoist Passenger Lift',
    hoistBody:
      'Behind the Middle Bailey buttery lies a vertical {hoistShaftSizeM} stone shaft carved in the 13th century to winch oak wine casks up to the Noble Court. Working with 3rd-generation Master Stonemason Màster Caspar Ròca and volunteer coalition airlift fabricators, the Sanctuary Trust installed a freestanding modular aerospace-aluminium glass passenger lift inside that shaft—carrying two wheelchairs side-by-side up {hoistHeightM} to the State Rooms and Tor Granda without drilling a single millimetre into protected medieval stone.',
    treasuryTitle: 'La Galaria del Tesòr — Unsealing the {vaultSealedYear} Roman Vault at {vitrineHeightCm}',
    treasuryBody:
      'In {vaultSealedYear}, young Cuont Aldric and Pieralta’s stonemasons counterweighted 360-kilogram Roman ashlar blocks to hide {vaultChestCount} chests of medieval gold reliquaries, imperial charters, and illuminated manuscripts from Axis seizure. Unsealed in May 2003, the entire collection shines inside La Galaria del Tesòr in custom {vitrineHeightCm} canted ballistic-glass vitrines spaced along {aisleWidthM} dual-wheelchair lanes—designed so wheelchair users and children enjoy the primary sightline while standing guests simply angle their gaze downward.'
  },
  sanctuary: {
    seoTitle: 'Barrier-Free Mondays & Golden Star Pediatric Wish Visits',
    seoDesc:
      'Sensory-quiet Barrier-Free Mondays (El Diluns Sensa Barreras) and 365-day private Fondaziòn Estèla d’Aur visits for terminally ill children.',
    eyebrow: 'Puorta Sempre Avièrta · Living Sanctuary Stewardship',
    title: 'Barrier-Free Mondays & 365-Day Golden Star Pediatric Wishes',
    lead:
      'A fortress whose title exists solely because valley citizens risked everything for {shelteredChildrenCount} hidden disabled children never treats accessibility as an afterthought.',
    mondayTitle: 'El Diluns Sensa Barreras (Monthly Sensory-Quiet Barrier-Free Mondays)',
    mondaySchedule:
      'First Monday of Every Month (May – October, {barrierFreeHours}) + Second Monday of December Advent Preview ({adventSensoryHours})',
    mondayBody:
      'While the second, third, and fourth Mondays remain closed for loud masonry conservation, full local staff rest, and private family time, the First Monday of each main-season month opens 100% free of charge—underwritten entirely by the Article 7 Forfeiture & {article7FineEur} Fine Fund—for disabled visitors, neurodivergent and sensory-sensitive guests, special-education classes, and recovering coalition personnel.',
    mondayFeatures: [
      'Capped at {sensoryHourlyCap} pre-registered guests per hour so courtyards, the {hoistHeightM} lift, and La Galaria del Tesòr remain unhurried and peaceful.',
      'Strict sensory-quiet operations: zero PA announcements, zero electric hand-dryers, zero masonry saws, and soft indirect gallery lighting.',
      'Dedicated Quiet Decompression Parlor stocked with weighted lap blankets, warm herbal tea, and dimmed seating just off the Middle Bailey.',
      'Second Monday of December ({adventSensoryHours}): crowd-free dusk preview of the Alpine Christkindlmarkt with zero loudspeaker music or flashing lights.'
    ],
    wishTitle: 'The Golden Star Protocol — {wishFoundationName} (Geneva)',
    wishBadge: '365 Days a Year · Zero Waiting List · 100% Private & Free',
    wishBody:
      'Time waits for no child. Partnering with Geneva-based {wishFoundationName} (French: Fondation Étoile d’Or · German: Stiftung Goldstern · English: Golden Star Children’s Wish Foundation) and pediatric oncology and palliative wards across Europe, {countFullTitle} and his family open {castleName} on any day of the calendar—including regular Maintenance Mondays and deep-winter lockup—for families with a terminally ill child.',
    wishFeatures: [
      '100% private sanctuary closure during the child’s visit: zero press, zero cameras, zero public crowds, and zero commercial charges.',
      '€0 VIP step-free pickup from {capitalStation} — or €0 door-to-door private medical transport arranged directly from hospital or hotel.',
      'Full stretcher and power-wheelchair clearance up the subterranean limestone tunnel and {hoistHeightM} wine-hoist lift straight to La Galaria del Tesòr and Tor Granda.',
      'Personal welcome from {countFullTitle} and his family circle, warm hot chocolate from the Bakehouse, and a keepsake embossed brass key medallion of Pieralta.'
    ]
  },
  checkpoint: {
    seoTitle: 'Checkpoint Delta Cold War Border Memorial Museum & Preserve',
    seoDesc:
      'Visit Europe’s preserved Western Cold War inspection plaza, 1986 Chernobyl portals, and Brod nad Lesy archives 1.5 km east of Castèld de Pieralta.',
    eyebrow: 'Operated by the {castleName} Sanctuary Trust · {checkpointDistanceKm} East · {tpvFareEur} Admission',
    title: 'Checkpoint Delta (Puorta d’Orient) Cold War Border Memorial Museum',
    lead:
      'Just {checkpointDistanceKm} east of {castleName} at the Czech border ({borderStation}, one free TPV Regio R1 stop from {villageStation}), the Sanctuary Trust preserves Valdaura’s {preservedPlazaHa} Western Cold War inspection plaza intact—standing witness where democratic Europe faced the fortified Brod nad Lesy Iron Curtain crossing from 1948 to 1989.',
    framingNote:
      'Educational Framing Note: Checkpoint Delta (Puorta d’Orient) and Brod nad Lesy are fictional Cold War border sites from The Keys to Pieralta, grounded in authentic Inner-German and Czechoslovak–Bavarian Iron Curtain border history.',
    toggleTitle: 'Compare the Crossing: Late 1980s Cold War Watch vs. 2003 Preserved Memorial',
    toggle1988Btn: 'View 1988 Cold War Standoff',
    toggle2003Btn: 'View 2003 Preserved Museum Plaza',
    caption1988:
      'Late 1980s (Before November 1989): Armed Valdauran customs canopies, NATO Allied Military Liaison booth, TIR truck queues, and the fortified eastern Brod nad Lesy watchtowers and wire across the bridge.',
    caption2003:
      '2003 Preserved Memorial & Open Border: Czechia’s demolished eastern fortifications have given way to green Bohemian hills, while Valdaura’s Western inspection canopies, 1986 radiation portals, and step-free glass museum pavilion stand preserved.',
    exhibitsTitle: 'Four Permanent Outdoor & Gallery Exhibits ({vitrineHeightCm} Seated Sightlines)',
    exhibits: [
      {
        kicker: 'Canopy 1 · Courage Across the Line',
        heading: 'The 1951 "Freedom Express" Plate & 1983 Hollowed Spruce Log',
        body: 'Examine the cast-iron smokebox number plate from the September 1951 runaway Czechoslovak steam train whose crew wired down the dead-man switch at 70 km/h into Valdaura—displayed beside the actual hollowed Bohemian timber-truck spruce log that carried a persecuted violin maker and his seven-year-old daughter to safety in November 1983.'
      },
      {
        kicker: 'Bridge Apron · NATO Watch',
        heading: 'The {tankStandOffM} August 1968 Stripe & NATO Liaison Booth',
        body: 'Walk across the permanent white granite line marking where Warsaw Pact tanks halted {tankStandOffM} short of Valdauran soil during the August 1968 Prague Spring invasion while 1,400 stranded citizens sheltered inside {castleName}, right beside the restored US / UK / FR / CA NATO Allied Military Liaison observation post.'
      },
      {
        kicker: 'Canopy 2 · {chernobylDetectDate}',
        heading: 'The Chernobyl Express-Freight Scintillation Portals',
        body: 'Stand beneath the original anti-smuggling radiation frames that tripped at midnight on {chernobylDetectDate} on fresh Iodine-131 and Caesium-137 caked onto nonstop eastern TIR truck air filters—alerting Valdauran physicists hours before northern Europe and prompting immediate cistern tarping and quiet potassium-iodide handoffs to Czech drivers.'
      },
      {
        kicker: 'Museum Pavilion · Un-Whitewashed Border Reality',
        heading: 'The Demolished {formerEasternComplexHa} Brod nad Lesy Death-Strip Archive',
        body: 'Presented in {vitrineHeightCm} wheelchair-eye-level vitrines, declassified aerial photographs and maps document how the former eastern border was built solely to cage its own citizens inside: {ghostVillagesCount} bulldozed Bohemian ghost villages, raked sand trace strips, attack-dog wires, {railCageWaitMin} steel-mesh rail inspection cages, and a {falseBorderZone} "False-Border" staged deception zone.'
      }
    ],
    transitNoteTitle: 'Visiting Checkpoint Delta From {castleName} ({tpvFareEur} Free)',
    transitNoteBody:
      'Admission to both the outdoor preserved canopies and the step-free glass archival pavilion is {tpvFareEur} year-round. Take free kneeling Route C1 from {castleName} down to {villageStation}, then ride TPV Regio R1 one stop east (3 minutes) directly to {borderStation}—complete with {vitrineHeightCm} exhibits, tactile bronze terrain models, and accessible toilets.'
  }
};
