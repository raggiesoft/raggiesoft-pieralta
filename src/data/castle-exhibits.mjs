/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/data/castle-exhibits.mjs
 * Property: https://pieralta.raggiesoft.com (`/`, `/visit`, `/castle-and-treasury`, `/checkpoint-delta`)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   Powers four authentic visitor-portal & museum interactive exhibits across
 *   all 7 languages on `pieralta.raggiesoft.com`, each transparently framed as
 *   a fictional *Ocean View Archives* (*The Keys to Pieralta*) literary exhibit:
 *     1. Live "Today at the Fortress" Seasonal Calendar, `Route C1` Gate Status,
 *        & Fictional Literary Keepsake Pass Preview (`/visit` & `/`)
 *     2. Interactive `75-Centimeter` Virtual Vitrine Explorer for
 *        `La Galaria del Tesòr` (`/castle-and-treasury`)
 *     3. Interactive `750 m` Walkable Spur & Step-Free Ridge Elevation Map
 *        linking the Castle to Checkpoint Delta `1.5 km` east
 *        (`/castle-and-treasury` & `/checkpoint-delta`)
 *     4. "As Filmed in 1992" *Siegecraft II: Crown & Rampart* Map 07 Heritage
 *        & Conservation Plaque (`/castle-and-treasury`)
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// 1. LIVE "TODAY AT THE FORTRESS" SEASONAL STATUS & KEEPSAKE PASS (`/visit`)
// ----------------------------------------------------------------------------
export const FORTRESS_STATUS_MODES = [
  {
    id: 'main',
    led: 'C1 | CASTÈLD DE PIERALTA | PUORTA PRINCIPÀLD',
    hours: '09:00–17:30 (Tue–Sun · Apr–Nov)',
    labels: {
      'x-valdauran': 'Sason Principàlda (Dimars–Dimenge)',
      'en-gb': 'Main Season Open Day (Tue–Sun)',
      'en-us': 'Main Season Open Day (Tue–Sun)',
      'en-ca': 'Main Season Open Day (Tue–Sun)',
      de: 'Hauptsaison Öffnungstag (Di–So)',
      fr: 'Haute saison — Ouvert (Mar–Dim)',
      'fr-ca': 'Saison principale — Ouvert (Mar–Dim)',
      la: 'Tempus Principale — Apertum (Mar–Sol)'
    },
    summaries: {
      'x-valdauran': 'Puorta Principàld, El Memoriàld de las 46 Lanternas Scuras (Arrèst #1), l’ascensuor d’alumini de 18 m, La Galaria del Tesòr (75 cm) e el Salon del Forn sensa tabàc sòn avièrts. Linia C1 gratuìta cada 10–15 min dempuèi Gara de Pieralta-Vald.',
      'en-gb': 'Puorta Principàld, Stop #1 (Memorial of the 46 Darkened Lanterns), the zero-bolt 18 m wine-hoist passenger lift, La Galaria del Tesòr (75 cm vitrines), and the 100% smoke-free Bakehouse Tea Room are open. Fare-free Route C1 serves the main barbican every 10–15 minutes.',
      'en-us': 'Puorta Principàld, Stop #1 (Memorial of the 46 Darkened Lanterns), the zero-bolt 18 m wine-hoist elevator, La Galaria del Tesòr (75 cm display cases), and the 100% smoke-free Bakehouse Tea Room are open. Fare-free Route C1 serves the main gatehouse every 10–15 minutes.',
      'en-ca': 'Puorta Principàld, Stop #1 (Memorial of the 46 Darkened Lanterns), the zero-bolt 18 m wine-hoist elevator, La Galaria del Tesòr (75 cm display cases), and the 100% smoke-free Bakehouse Tea Room are open. Fare-free Route C1 serves the main gatehouse every 10–15 minutes.',
      de: 'Puorta Principàld, Station 1 (Ehrenmal der 46 Verdunkelten Laternen), der bolzenfreie 18-m-Weinaufzug, La Galaria del Tesòr (75-cm-Vitrinen) und die rauchfreie Backstube sind geöffnet. Kostenloser Bus C1 alle 10–15 Minuten ab Bahnhof Pieralta-Vald.',
      fr: 'Puorta Principàld, l’Arrêt n° 1 (Mémorial des 46 Lanternes Éteintes), l’ascenseur de 18 m, La Galaria del Tesòr (vitrines à 75 cm) et le Salon du Fournil 100 % sans tabac sont ouverts. Navette gratuite C1 toutes les 10 à 15 minutes.',
      'fr-ca': 'Puorta Principàld, l’Arrêt n° 1 (Mémorial des 46 Lanternes Éteintes), l’ascenseur de 18 m, La Galaria del Tesòr (vitrines à 75 cm) et le Salon du Fournil 100 % sans fumée sont ouverts. Autobus gratuit C1 aux 10 à 15 minutes.',
      la: 'Puorta Principàld, Statio I (Sacrarium XLVI Lucernarum Obscuratarum), pegma scansorium 18 m sine clavis, La Galaria del Tesòr (thecae 75 cm), et Oecus Pistrini sine fumo patent. Autoraeda gratuita C1 decimo vel quinto decimo quoque minuto ex statione Pieralta-Vald ascendit.'
    }
  },
  {
    id: 'sensory',
    led: 'C1 | CASTÈLD DE PIERALTA | DILUNS SENSA BARRERAS',
    hours: '10:00–15:00 (1st Monday) · 14:00–18:30 (2nd Mon Dec)',
    labels: {
      'x-valdauran': 'El Diluns Sensa Barreras (€0,00 · Calma Sensoriàlda)',
      'en-gb': 'El Diluns Sensa Barreras (€0.00 Sensory Sanctuary Day)',
      'en-us': 'El Diluns Sensa Barreras (€0.00 Sensory-Friendly Monday)',
      'en-ca': 'El Diluns Sensa Barreras (€0.00 Sensory-Friendly Monday)',
      de: 'El Diluns Sensa Barreras (0,00 € · Stiller Besuchstag)',
      fr: 'El Diluns Sensa Barreras (0,00 € · Lundi sensoriel calme)',
      'fr-ca': 'El Diluns Sensa Barreras (0,00 € · Lundi sensoriel calme)',
      la: 'El Diluns Sensa Barreras (€0,00 · Dies Lunae Placidus Sine Clathris)'
    },
    summaries: {
      'x-valdauran': 'Entrada 100 % gratuìta finanzada pel Fonds de l’Article Sèt (15–20 personas/ora max). Zèro musica per naut-parlàires, zèro lums clucants, zèro alcòl, cidre caud de poma gratuìt e Salon Privàld de calma avièrt.',
      'en-gb': '100% complimentary admission underwritten by the Article 7 Sanctuary Fund (capped at 15–20 pre-registered guests/hour). Zero PA music, zero flashing lights, zero alcohol, warm non-alcoholic spiced orchard cider, and quiet Ground-Floor Decompression Parlor open.',
      'en-us': '100% free admission underwritten by the Article 7 Sanctuary Fund (capped at 15–20 pre-registered guests/hour). Zero loudspeaker music, zero flashing lights, zero alcohol, warm non-alcoholic spiced apple cider, and quiet Ground-Floor Decompression Parlor open.',
      'en-ca': '100% free admission underwritten by the Article 7 Sanctuary Fund (capped at 15–20 pre-registered guests/hour). Zero PA music, zero flashing lights, zero alcohol, warm non-alcoholic spiced apple cider, and quiet Ground-Floor Decompression Parlor open.',
      de: '100 % freier Eintritt aus dem Artikel-7-Fonds (maximal 15–20 angemeldete Gäste pro Stunde). Keine Lautsprechermusik, kein Blinklicht, null Alkohol, kostenloser warmer Gewürzapfelmost und offener Ruhesalon im Erdgeschoss.',
      fr: 'Entrée 100 % gratuite financée par le Fonds de l’Article 7 (plafonnée à 15–20 visiteurs/heure). Zéro musique amplifiée, zéro lumière clignotante, zéro alcool, cidre doux chaud aux épices offert et Salon calme ouvert au rez-de-chaussée.',
      'fr-ca': 'Entrée 100 % gratuite payée par le Fonds de l’Article 7 (maximum 15–20 visiteurs à l’heure). Zéro haut-parleur, zéro lumière clignotante, zéro alcool, cidre de pomme chaud sans alcool gratuit et Salon tranquille ouvert au rez-de-chaussée.',
      la: 'Aditus omnino gratuitus ex Aerario Capitis VII sustentatus (15–20 tantum hospites singulis horis). Nulla musica clamosa, nulla lumina vibrantia, nullum temetum, mustum malorum calidum gratuitum, et Oecus Quietis apertus.'
    }
  },
  {
    id: 'maintenance',
    led: 'C1 | CASTÈLD POSTÈRNA | SERVICI LOCÀLD',
    hours: 'Barbican Closed (2nd–5th Mondays)',
    labels: {
      'x-valdauran': 'Diluns de Mantenènza e Repaus Familhàld',
      'en-gb': 'Maintenance Monday & Private Family Day',
      'en-us': 'Maintenance Monday & Private Family Day',
      'en-ca': 'Maintenance Monday & Private Family Day',
      de: 'Wartungsmontag & Privater Familientag',
      fr: 'Lundi de maintenance & Journée privée familiale',
      'fr-ca': 'Lundi d’entretien & Journée privée de la famille',
      la: 'Dies Lunae Refectionis et Otii Domestici'
    },
    summaries: {
      'x-valdauran': 'Puorta Principàld demòra barrada per el dzòrn de repaus del personàld, la conservaziòn de Màster Caspar Ròca e la vida privada del Cuont. La linia C1 s’arrèsta solamènt a Castèld Postèrna. El Musèu Checkpoint Delta a 1,5 km en vald demòra avièrt.',
      'en-gb': 'Puorta Principàld is bolted for staff weekly rest, Màster Caspar Ròca’s masonry conservation, and the Count’s private household run of the ridge. Route C1 diverts solely to Castèld Postèrna (residents/staff). Checkpoint Delta Museum 1.5 km east in the valley remains open.',
      'en-us': 'Puorta Principàld is closed for weekly staff rest, Màster Caspar Ròca’s stone conservation, and Ben & Lucy’s private family day. Route C1 serves only Castèld Postèrna (residents/staff). Checkpoint Delta Museum 1.5 km east down in the valley remains open.',
      'en-ca': 'Puorta Principàld is closed for weekly staff rest, Màster Caspar Ròca’s stone conservation, and the family’s private day. Route C1 serves only Castèld Postèrna (residents/staff). Checkpoint Delta Museum 1.5 km east in the valley stays open.',
      de: 'Puorta Principàld bleibt für den Ruhetag des Personals, Steinmetzarbeiten und die private Nutzung der Familie geschlossen. Bus C1 bedient nur Castèld Postèrna. Das Museum Checkpoint Delta (1,5 km östlich im Tal) ist regulär geöffnet.',
      fr: 'Puorta Principàld est fermée pour le repos hebdomadaire de l’équipe, l’entretien des pierres et la vie privée de la famille. La ligne C1 dessert uniquement Castèld Postèrna. Le Musée Checkpoint Delta (à 1,5 km en vallée) reste ouvert.',
      'fr-ca': 'Puorta Principàld est barrée pour le congé hebdomadaire de l’équipe, les travaux de maçonnerie et la journée privée de Ben et Lucy. L’autobus C1 arrête juste à Castèld Postèrna. Le Musée Checkpoint Delta à 1,5 km dans la vallée reste ouvert.',
      la: 'Puorta Principàld ob quietem ministrorum, curam lapidum Magistri Casparis Ròca, et vitam privatam familiae clauditur. Linea C1 ad Castèld Postèrna tantum sistit. Museum Checkpoint Delta 1,5 km in valle apertum manet.'
    }
  },
  {
    id: 'advent',
    led: 'C1 | CASTÈLD DE PIERALTA | CHRISTKINDLMARKT',
    hours: '15:00–22:00 (Dec Fri–Sun Courtyards)',
    labels: {
      'x-valdauran': 'Christkindlmarkt d’Advènt Senz-Tabàc (Corts Bassa e Mezana)',
      'en-gb': 'Smoke-Free Advent Christkindlmarkt (Outer & Middle Baileys)',
      'en-us': 'Smoke-Free Advent Christkindlmarkt (Outer & Middle Courtyards)',
      'en-ca': 'Smoke-Free Advent Christkindlmarkt (Outer & Middle Courtyards)',
      de: 'Rauchfreier Advents-Christkindlmarkt (Unterer & Mittlerer Burghof)',
      fr: 'Christkindlmarkt de l’Avent 100 % sans tabac (Cours basse & médiane)',
      'fr-ca': 'Marché de Noël Christkindlmarkt 100 % sans fumée (Cours extérieures)',
      la: 'Forum Hibernum Christkindlmarkt Sine Fumo (Areae Exterior et Media)'
    },
    summaries: {
      'x-valdauran': 'Las salas d’Estàld non calfadas de Tor Granda sòn hivernadas, mas La Cort Bassa, La Cort Mezana e La Galaria del Tesòr acuelhon el primièr Christkindlmarkt 100 % sensa fum d’Euròpa amb navetas C1 articuladas cada 5 minùts.',
      'en-gb': 'While unheated upper Keep rooms rest under winter conservation covers, snow-cleared two-metre lanes across La Cort Bassa, La Cort Mezana, and La Galaria del Tesòr host Europe’s first 100% smoke-free medieval Christkindlmarkt with articulated Route C1 coaches every 5 minutes.',
      'en-us': 'While unheated upper Keep halls rest under winter conservation covers, snow-cleared two-meter wheelchair lanes across La Cort Bassa, La Cort Mezana, and La Galaria del Tesòr host Europe’s first 100% smoke-free medieval Christkindlmarkt with Route C1 shuttles every 5 minutes.',
      'en-ca': 'While unheated upper Keep halls rest under winter conservation covers, snow-cleared two-metre wheelchair lanes across La Cort Bassa, La Cort Mezana, and La Galaria del Tesòr host Europe’s first 100% smoke-free medieval Christkindlmarkt with Route C1 shuttles every 5 minutes.',
      de: 'Während die unbeheizten Prunksäle winterfest ruhen, laden La Cort Bassa, La Cort Mezana und La Galaria del Tesòr auf geräumten 2-Meter-Wegen zu Europas erstem 100 % rauchfreien Burg-Christkindlmarkt (Gelenkbusse C1 alle 5 Minuten).',
      fr: 'Tandis que les salles hautes non chauffées hivernent, La Cort Bassa, La Cort Mezana et La Galaria del Tesòr accueillent sur des allées déneigées de 2 m le premier Christkindlmarkt médiéval 100 % sans tabac d’Europe (navettes C1 toutes les 5 min).',
      'fr-ca': 'Pendant que les salles hautes non chauffées sont hivernées, La Cort Bassa, La Cort Mezana et La Galaria del Tesòr ouvrent leurs allées déneigées de 2 m pour le premier Christkindlmarkt médiéval 100 % sans fumée d’Europe (autobus C1 aux 5 minutes).',
      la: 'Dum oeci superiores Turris Magnae sub tegumentis hibernis quiescunt, viae duorum metrorum a nive purgatae per La Cort Bassa, La Cort Mezana, et La Galaria del Tesòr primum in Europa forum Christkindlmarkt omnino sine fumo accipiunt (autoraedae C1 quinto quoque minuto).'
    }
  },
  {
    id: 'winter',
    led: 'C1 | CASTÈLD POSTÈRNA | SERVICI LOCÀLD (HIVÈRN)',
    hours: '24 Dec – 31 Mar (Conservation Lockup · Golden Star Wishes Open 365 Days)',
    labels: {
      'x-valdauran': 'Hivernatge de Conservaziòn (Vòts Estèla d’Aur Avièrts 365 Dzòrns)',
      'en-gb': 'Deep-Winter Conservation Lockup (Golden Star Wishes Open 365 Days)',
      'en-us': 'Deep-Winter Conservation Lockup (Golden Star Wishes Open 365 Days)',
      'en-ca': 'Deep-Winter Conservation Lockup (Golden Star Wishes Open 365 Days)',
      de: 'Winter-Konservierungspause (Goldstern-Kinderwünsche 365 Tage offen)',
      fr: 'Hivernage de conservation (Vœux Étoile d’Or accueillis 365 j/an)',
      'fr-ca': 'Fermeture d’hiver de conservation (Vœux Étoile d’Or ouverts 365 j/an)',
      la: 'Clausura Hiberna Tutelae (Vota Stellae Aureae CCCLXV Diebus Aperta)'
    },
    summaries: {
      'x-valdauran': 'El castèld pùblic ès barràld per protegìr las tapissarias e la fusta del gèl alpin — franc de las visitas privadas 100 % gratuìtas e sensa premsa de la Fondaziòn Estèla d’Aur per enfants greumènt malauts. El Musèu Checkpoint Delta en vald demòra avièrt.',
      'en-gb': 'Public castle tours pause between 24 December and 31 March to protect sixteenth-century oak and tapestries — overridden 365 days a year at €0 cost and zero press cameras for terminally ill children referred by Fondaziòn Estèla d’Aur. Checkpoint Delta Museum in the valley stays open year-round.',
      'en-us': 'Public castle tours pause December 24 – March 31 to protect sixteenth-century oak and tapestries — overridden 365 days a year at €0 cost and zero press cameras for terminally ill children referred by Fondaziòn Estèla d’Aur. Checkpoint Delta Museum down in the valley stays open year-round.',
      'en-ca': 'Public castle tours pause December 24 – March 31 to protect sixteenth-century oak and tapestries — overridden 365 days a year at €0 cost and zero press cameras for terminally ill children referred by Fondaziòn Estèla d’Aur. Checkpoint Delta Museum in the valley stays open year-round.',
      de: 'Vom 24. Dezember bis 31. März ruht der öffentliche Burgbetrieb zum Schutz historischer Hölzer und Wandteppiche — für unheilbar kranke Kinder der Stiftung Goldstern (Fondaziòn Estèla d’Aur) öffnet die Familie jedoch an allen 365 Tagen kostenfrei und ohne Presse.',
      fr: 'Les visites publiques s’interrompent du 24 décembre au 31 mars pour préserver boiseries et tapisseries — à l’exception des accueils privés gratuits et sans caméras de la Fondation Étoile d’Or assurés 365 jours par an. Le Musée Checkpoint Delta en vallée reste ouvert.',
      'fr-ca': 'Les visites publiques prennent pause du 24 décembre au 31 mars pour protéger le bois ancien — sauf pour les visites privées gratuites et zéro caméra de la Fondation Étoile d’Or offertes 365 jours par année. Le Musée Checkpoint Delta dans la vallée reste ouvert.',
      la: 'Lustrationes publicae inter XXIV Decembris et XXXI Martii ad ligna quernea et aulaea servanda conquiescunt — omnibus tamen CCCLXV diebus €0 pretio ac sine diurnariis pueris graviter aegrotantibus a Fondaziòn Estèla d’Aur commendatis apertae. Museum Checkpoint Delta in valle toto anno patet.'
    }
  }
];

export const STATUS_AND_PASS_UI = {
  'x-valdauran': {
    statusKicker: 'Estàld del Santuari e de la Linia C1 · Calendari en Dirècte',
    statusTitle: 'Uèi a Castèld de Pieralta',
    previewModesLabel: 'Simulàr una sason o un diluns :',
    passKicker: 'Sovenìr Literari · Zèro Pagamènt Reàld',
    passTitle: 'Generàr un Bilhèt Sovenìr de Visita (Ficciòn)',
    passLead: 'Coma Castèld de Pieralta ès un santuari literari d’Ocean View Archives, cap pagamènt ni reservaziòn reàlda n’ès demandàld. Creàtz aicì vòstre bilhèt sovenìr personalizàld!',
    guestNameLabel: 'Nom del visitàire (opcionàld)',
    guestNameDefault: 'Amìc del Santuari',
    passTierLabel: ' Tipe de visita',
    tierStandard: 'Visita Guidada Santuari + La Galaria del Tesòr (75 cm)',
    tierSensory: 'El Diluns Sensa Barreras — Calma Sensoriàlda (€0,00)',
    tierCombo: ' Bilhèt Combinàld Castèld + Musèu Checkpoint Delta',
    passWatermark: 'SOVENÌR LITERARI FICTÌU · OCEAN VIEW ARCHIVES (THE KEYS TO PIERALTA) · CAP VALOR COMERCIÀLDA',
    dictCalloutTitle: 'Volètz aprèndre el Valdauràn abans vòstra visita?',
    dictCalloutBody: 'Ensajàtz el nòstre Diccionari de Traducciòn Interactìu (en-US, en-GB, en-CA, de, fr, fr-CA → Valdauràn) sul portàld de la Republica.',
    dictCalloutCta: 'Dobrìr el Diccionari Valdauràn →'
  },
  'en-gb': {
    statusKicker: 'Live Sanctuary Calendar & Route C1 Shuttle Status',
    statusTitle: 'Today at Castèld de Pieralta',
    previewModesLabel: 'Preview any seasonal operating mode:',
    passKicker: 'Literary Keepsake Preview · Zero Real Booking or Payment',
    passTitle: 'Preview a Souvenir Sanctuary Visitor Pass',
    passLead: 'Because Castèld de Pieralta is a fictional literary landmark from The Keys to Pieralta, no real tickets or payments are ever sold. Personalise an in-universe keepsake pass below!',
    guestNameLabel: 'Visitor name (optional)',
    guestNameDefault: 'Guest of the Sanctuary',
    passTierLabel: 'Visitor pass tier',
    tierStandard: 'Guided Sanctuary & 75 cm Treasury Gallery Pass',
    tierSensory: 'El Diluns Sensa Barreras — Sensory Sanctuary Pass (€0.00)',
    tierCombo: 'Combined Fortress & Checkpoint Delta Museum Pass',
    passWatermark: 'FICTIONAL LITERARY KEEPSAKE · OCEAN VIEW ARCHIVES (THE KEYS TO PIERALTA) · NO PAYMENT OR REAL BOOKING',
    dictCalloutTitle: 'Want to Learn Valdauràn From Your Own Language?',
    dictCalloutBody: 'Use our interactive Learner’s Translation Dictionary (British, American, or Canadian English, German, and European or Québécois French → Valdauràn) on the Republic portal.',
    dictCalloutCta: 'Open the Valdauràn Translation Dictionary →'
  },
  'en-us': {
    statusKicker: 'Live Sanctuary Calendar & Route C1 Shuttle Status',
    statusTitle: 'Today at Castèld de Pieralta',
    previewModesLabel: 'Preview any seasonal operating schedule:',
    passKicker: 'Literary Souvenir Preview · Zero Real Booking or Payment',
    passTitle: 'Create a Keepsake Sanctuary Visitor Pass',
    passLead: 'Because Castèld de Pieralta is a fictional literary landmark from The Keys to Pieralta, no real tickets or payments are ever collected. Customize a souvenir keepsake pass right here!',
    guestNameLabel: 'Visitor name (optional)',
    guestNameDefault: 'Sanctuary Guest',
    passTierLabel: 'Select pass type',
    tierStandard: 'Guided Sanctuary & 75 cm Treasury Gallery Pass',
    tierSensory: 'El Diluns Sensa Barreras — Sensory-Friendly Pass (€0.00)',
    tierCombo: 'Combined Castle & Checkpoint Delta Museum Day Pass',
    passWatermark: 'FICTIONAL LITERARY KEEPSAKE · OCEAN VIEW ARCHIVES (THE KEYS TO PIERALTA) · NO PAYMENT OR REAL BOOKING',
    dictCalloutTitle: 'Speak American English and Want to Learn Valdauràn?',
    dictCalloutBody: 'Try the new interactive Learner’s Translation Dictionary (en-US, en-GB, en-CA, German, Parisian French, and Québécois French → Valdauràn) on the Republic portal.',
    dictCalloutCta: 'Open the Valdauràn Translation Dictionary →'
  },
  'en-ca': {
    statusKicker: 'Live Sanctuary Calendar & Route C1 Shuttle Status',
    statusTitle: 'Today at Castèld de Pieralta',
    previewModesLabel: 'Preview any seasonal operating schedule:',
    passKicker: 'Literary Souvenir Preview · Zero Real Booking or Payment',
    passTitle: 'Create a Keepsake Sanctuary Visitor Pass',
    passLead: 'Because Castèld de Pieralta is a fictional literary landmark from The Keys to Pieralta, no real tickets or payments are collected. Customize an in-universe keepsake pass below!',
    guestNameLabel: 'Visitor name (optional)',
    guestNameDefault: 'Sanctuary Guest',
    passTierLabel: 'Select pass type',
    tierStandard: 'Guided Sanctuary & 75 cm Treasury Gallery Pass',
    tierSensory: 'El Diluns Sensa Barreras — Sensory-Friendly Pass (€0.00)',
    tierCombo: 'Combined Castle & Checkpoint Delta Museum Pass',
    passWatermark: 'FICTIONAL LITERARY KEEPSAKE · OCEAN VIEW ARCHIVES (THE KEYS TO PIERALTA) · NO PAYMENT OR REAL BOOKING',
    dictCalloutTitle: 'Want to Learn Valdauràn From Canadian English or Québécois French?',
    dictCalloutBody: 'Explore the interactive Learner’s Translation Dictionary (en-CA, fr-CA, en-US, en-GB, German, and European French → Valdauràn) on the Republic portal.',
    dictCalloutCta: 'Open the Valdauràn Translation Dictionary →'
  },
  de: {
    statusKicker: 'Aktueller Burgkalender & Status der Buslinie C1',
    statusTitle: 'Heute auf Castèld de Pieralta',
    previewModesLabel: 'Saison- oder Montagsmodus testen:',
    passKicker: 'Literarisches Erinnerungsstück · Keine echte Buchung',
    passTitle: 'Persönlichen Erinnerungs-Besucherpass erstellen',
    passLead: 'Da Castèld de Pieralta ein fiktiver Schauplatz aus The Keys to Pieralta ist, werden keinerlei echte Tickets verkauft. Gestalten Sie hier Ihren literarischen Souvenir-Pass!',
    guestNameLabel: 'Name des Gastes (optional)',
    guestNameDefault: 'Gast der Zufluchtsburg',
    passTierLabel: 'Besucherpass wählen',
    tierStandard: 'Führung Zufluchtsburg & 75-cm-Schatzkammer',
    tierSensory: 'El Diluns Sensa Barreras — Stiller Besuchstag (0,00 €)',
    tierCombo: 'Kombiticket Burg & Museum Checkpoint Delta',
    passWatermark: 'FIKTIVES LITERARISCHES SOUVENIR · OCEAN VIEW ARCHIVES (THE KEYS TO PIERALTA) · KEINE ECHTE BUCHUNG',
    dictCalloutTitle: 'Möchten Sie vor Ihrem Besuch Valdauràn lernen?',
    dictCalloutBody: 'Nutzen Sie unser interaktives Lernwörterbuch (Deutsch, Englisch US/UK/CA sowie Französisch → Valdauràn) auf dem Portal der Republik.',
    dictCalloutCta: 'Zum Valdauràn-Übersetzungswörterbuch →'
  },
  fr: {
    statusKicker: 'Calendrier en direct du Sanctuaire & Navette C1',
    statusTitle: 'Aujourd’hui à Castèld de Pieralta',
    previewModesLabel: 'Simuler une saison ou un lundi :',
    passKicker: 'Souvenir littéraire · Aucune réservation ni paiement réel',
    passTitle: 'Créer un billet souvenir du Sanctuaire',
    passLead: 'Castèld de Pieralta étant un monument fictif issu du roman The Keys to Pieralta, aucune billetterie commerciale n’existe. Personnalisez votre laissez-passer souvenir ci-dessous !',
    guestNameLabel: 'Nom du visiteur (facultatif)',
    guestNameDefault: 'Hôte du Sanctuaire',
    passTierLabel: 'Formule de visite',
    tierStandard: 'Visite guidée Sanctuaire & Galerie du Trésor (75 cm)',
    tierSensory: 'El Diluns Sensa Barreras — Lundi sensoriel calme (0,00 €)',
    tierCombo: 'Billet couplé Château & Musée Checkpoint Delta',
    passWatermark: 'SOUVENIR LITTÉRAIRE FICTIF · OCEAN VIEW ARCHIVES (THE KEYS TO PIERALTA) · ZÉRO PAIEMENT RÉEL',
    dictCalloutTitle: 'Envie d’apprendre le Valdauràn depuis le français ?',
    dictCalloutBody: 'Essayez le Dictionnaire de traduction interactif (français d’Europe, québécois, allemand et anglais US/UK/CA → Valdauràn) sur le portail de la République.',
    dictCalloutCta: 'Ouvrir le Dictionnaire Valdauràn →'
  },
  'fr-ca': {
    statusKicker: 'Calendrier en direct du Sanctuaire & Autobus C1',
    statusTitle: 'Aujourd’hui à Castèld de Pieralta',
    previewModesLabel: 'Simuler une saison ou un lundi :',
    passKicker: 'Souvenir littéraire · Zéro réservation ni paiement réel',
    passTitle: 'Créer un laissez-passer souvenir du Sanctuaire',
    passLead: 'Comme Castèld de Pieralta est un lieu fictif du roman The Keys to Pieralta, aucun vrai billet n’est vendu. Personnalisez gratuitement votre billet souvenir ici !',
    guestNameLabel: 'Nom du visiteur (facultatif)',
    guestNameDefault: 'Ami du Sanctuaire',
    passTierLabel: 'Type de visite',
    tierStandard: 'Visite guidée Sanctuaire & Galerie du Trésor (75 cm)',
    tierSensory: 'El Diluns Sensa Barreras — Lundi sensoriel calme (0,00 €)',
    tierCombo: 'Laissez-passer combiné Château & Musée Checkpoint Delta',
    passWatermark: 'SOUVENIR LITTÉRAIRE FICTIF · OCEAN VIEW ARCHIVES (THE KEYS TO PIERALTA) · ZÉRO PAIEMENT RÉEL',
    dictCalloutTitle: 'Envie d’apprendre le Valdauràn à partir du français d’ici ?',
    dictCalloutBody: 'Découvrez le Dictionnaire de traduction interactif (français du Québec, français d’Europe, anglais US/CA/UK et allemand → Valdauràn) sur le portail de la République.',
    dictCalloutCta: 'Ouvrir le Dictionnaire Valdauràn →'
  },
  la: {
    statusKicker: 'Fasti Vivi Perfugii et Cursus Autoraedae C1',
    statusTitle: 'Hodie apud Castèld de Pieralta',
    previewModesLabel: 'Experire tempus anni vel ordinem diei Lunae:',
    passKicker: 'Tessera Memorialis Litteraria · Nullum Pretium Verum',
    passTitle: 'Finge Tesseram Memorialem Hospitis Perfugii',
    passLead: 'Quoniam Castèld de Pieralta est arx ficta ex fabula The Keys to Pieralta, nullae tesserae venales exstant. Inscribe nomen tuum in tessera memoriali infra!',
    guestNameLabel: 'Nomen hospitis (liberum)',
    guestNameDefault: 'Hospes Perfugii',
    passTierLabel: 'Genus tesserae',
    tierStandard: 'Lustratio Cum Ductore et Pinacotheca Thesauri (75 cm)',
    tierSensory: 'El Diluns Sensa Barreras — Tessera Quieta (€0,00)',
    tierCombo: 'Tessera Coniuncta Arcis et Musei Checkpoint Delta',
    passWatermark: 'MONUMENTUM LITTERARIUM FICTUM · OCEAN VIEW ARCHIVES (THE KEYS TO PIERALTA) · NULLA EMPTIO VERA',
    dictCalloutTitle: 'Visne Valdauranam ex Lingua Latina Romana Discere?',
    dictCalloutBody: 'Experire Lexicon Tironum Septem Linguarum (Lingua Latina Romana, Anglica US/UK/CA, Germanica, et Francogallica → Valdauràn) in portali Rei Publicae.',
    dictCalloutCta: 'Aperi Lexicon Valdauranum et Latinum →'
  }
};

// ----------------------------------------------------------------------------
// 2. INTERACTIVE 75-CM VIRTUAL VITRINE EXPLORER (`LA GALARIA DEL TESÒR`)
// ----------------------------------------------------------------------------
export const TREASURY_UI = {
  'x-valdauran': {
    kicker: 'La Galaria del Tesòr · 42 Còfres Romans Descellàlds (1938 → 2003)',
    title: 'Esploraduor de las Vitrinas a 75 Centimètres',
    lead: 'Seleccionàtz un dels còfres istorìcs muràlds pel Cuont Aldric el 18 d’octòbre de 1938. Cada vitrina ès inclinada a 30° a 75 cm del sòl per una vista dirècta en fautuèlh rodant — 100 % patrimòni legìtim de la vald, zèro pilhatge.',
    sightlineBadge: 'Nivèld d’Uèlh Assèt : 75 cm · Allèas Doblas de 2,0 m · Provenènza Netissima'
  },
  'en-gb': {
    kicker: 'La Galaria del Tesòr · Unsealed 1938 42-Chest Roman Vault',
    title: 'Interactive 75-Centimetre Virtual Vitrine Explorer',
    lead: 'Inspect six landmark chests walled behind 360 kg counterweighted Roman ashlar blocks by Count Aldric on 18 October 1938. Every ballistic-glass vitrine is canted at 75 cm seated eye level with unbroken home-valley provenance.',
    sightlineBadge: '75 cm Seated Wheelchair Sightline · 2.0 m Dual Lanes · Zero Looted Provenance'
  },
  'en-us': {
    kicker: 'La Galaria del Tesòr · Unsealed 1938 42-Chest Roman Vault',
    title: 'Interactive 75-Centimeter Virtual Display Case Explorer',
    lead: 'Click through six landmark chests walled behind 360 kg Roman stone blocks by Count Aldric on October 18, 1938. Every ballistic-glass case is angled at 75 cm seated wheelchair eye level with 100% documented home-soil provenance.',
    sightlineBadge: '75 cm Seated Wheelchair Eye Level · 2.0 m Dual Lanes · 100% Clean Provenance'
  },
  'en-ca': {
    kicker: 'La Galaria del Tesòr · Unsealed 1938 42-Chest Roman Vault',
    title: 'Interactive 75-Centimetre Virtual Vitrine Explorer',
    lead: 'Explore six landmark chests sealed behind 360 kg Roman ashlar blocks by Count Aldric on October 18, 1938. Every case sits at 75 cm seated wheelchair eye level with unbroken valley provenance.',
    sightlineBadge: '75 cm Seated Wheelchair Eye Level · 2.0 m Dual Lanes · 100% Clean Provenance'
  },
  de: {
    kicker: 'La Galaria del Tesòr · Entsiegeltes Römisches Gewölbe von 1938 (42 Truhen)',
    title: 'Interaktiver 75-Zentimeter-Vitrinen-Rundgang',
    lead: 'Wählen Sie sechs historische Truhen, die Graf Aldric am 18. Oktober 1938 hinter 360 kg schweren römischen Quadern einmauerte. Alle Panzerglasvitrinen stehen auf 75 cm Sitzaugenhöhe bei lückenloser Herkunftsdokumentation.',
    sightlineBadge: '75 cm Rollstuhl-Sitzaugenhöhe · 2,0 m Doppelgänge · 100 % belegte Herkunft'
  },
  fr: {
    kicker: 'La Galaria del Tesòr · Les 42 Coffres romains descellés (1938 → 2003)',
    title: 'Explorateur virtuel des vitrines à 75 centimètres',
    lead: 'Parcourez six coffres emblématiques murés par le Comte Aldric le 18 octobre 1938. Chaque vitrine inclinée à 75 cm offre une vue directe en fauteuil roulant avec quatre à sept siècles de quittances d’origine.',
    sightlineBadge: 'Hauteur d’œil assis 75 cm · Allées doubles 2,0 m · Provenance 100 % locale'
  },
  'fr-ca': {
    kicker: 'La Galaria del Tesòr · Les 42 Coffres romains descellés (1938 → 2003)',
    title: 'Explorateur virtuel des vitrines à 75 centimètres',
    lead: 'Cliquez sur six coffres historiques murés par le Comte Aldric le 18 octobre 1938. Chaque vitrine inclinée à 75 cm est placée directement à hauteur des yeux en fauteuil roulant, sans qu’aucun parent ait besoin de soulever son enfant.',
    sightlineBadge: 'Hauteur des yeux assis 75 cm · Allées doubles 2,0 m · Zéro pillage'
  },
  la: {
    kicker: 'La Galaria del Tesòr · Fornix Romanus XLII Arcarum Resignatus (1938 → 2003)',
    title: 'Speculator Thecarum Vitrearum ad Septuaginta Quinque Centimetra',
    lead: 'Elige sex arcas insignes quas Comes Aldricus die XVIII Octobris MCMXXXVIII post saxa Romana CCCLX chilogrammatum obsignavit. Quaeque theca vitrea ad 75 cm oculorum sedentium inclinata est, cum chirographis originis certissimis.',
    sightlineBadge: 'Conspectus Sedentium 75 cm · Viae Binae 2,0 m · Origo Integra Sine Rapina'
  }
};

export const TREASURY_VITRINES = [
  {
    id: 'chest-01',
    chestCode: 'Chest #01 · 1274 / 14th c.',
    titleValdauran: 'La Coròna Comtàld e la Bulla d’Aur de 1274',
    titles: {
      'x-valdauran': 'La Coròna Comtàld e la Bulla d’Aur de 1274',
      'en-gb': 'La Coròna Comtàld & The 1274 Golden Bull Sanctuary Charter',
      'en-us': 'La Coròna Comtàld & The 1274 Golden Bull Sanctuary Charter',
      'en-ca': 'La Coròna Comtàld & The 1274 Golden Bull Sanctuary Charter',
      de: 'La Coròna Comtàld & Die Goldene Bulle von 1274',
      fr: 'La Coròna Comtàld & La Bulle d’Or de 1274',
      'fr-ca': 'La Coròna Comtàld & La Bulle d’Or de 1274',
      la: 'La Coròna Comtàld et Bulla Aurea Anni MCCLXXIV'
    },
    bodies: {
      'x-valdauran': 'La carta d’allòdi perpetuàld de 1274 dins son estug d’aur massìs a costàld de la corona comtàlda d’aur e pèrlas que cap Valbrun a portàld sul front dempuèi la Republica de 1888.',
      'en-gb': 'The unbroken 1274 perpetual allodial sanctuary charter in its solid-gold bulla case beside the fourteenth-century gold-and-pearl comital coronet — unworn on any living brow since the 1888 Republic abolished royal pomp.',
      'en-us': 'The unbroken 1274 perpetual allodial sanctuary charter in its solid-gold bulla case beside the fourteenth-century gold-and-pearl comital coronet — never worn on a living brow since the 1888 Republic abolished royal pomp.',
      'en-ca': 'The unbroken 1274 perpetual allodial sanctuary charter in its solid-gold bulla case beside the fourteenth-century gold-and-pearl comital coronet — unworn since the 1888 Democratic Revolution.',
      de: 'Die unversehrte Allodial-Zufluchtsurkunde von 1274 in ihrer goldenen Kapsel neben der gold- und perlenbesetzten Grafenkrone des 14. Jahrhunderts, die seit 1888 von keinem Lebenden mehr getragen wurde.',
      fr: 'La charte allodiale perpétuelle de 1274 dans sa bulle d’or massif aux côtés de la couronne comtale d’or et de perles du XIVe siècle, que plus aucun Valbrun n’a portée depuis la République de 1888.',
      'fr-ca': 'La charte allodiale perpétuelle de 1274 dans son étui d’or massif juste à côté de la couronne comtale d’or et de perles du XIVe siècle, jamais portée depuis la Révolution démocratique de 1888.',
      la: 'Diploma allodiale perpetuum anni MCCLXXIV in theca aurea solida iuxta coronam comitalem ex auro et margaritis saeculi XIV — quam nullus vivus post Rem Publicam anno MDCCCLXXXVIII constitutam gessit.'
    }
  },
  {
    id: 'chest-06',
    chestCode: 'Chest #06 · 3rd c. AD',
    titleValdauran: 'Aurei Romans del Sègle III e Cisternas d’Era 1',
    titles: {
      'x-valdauran': 'Aurei Romans del Sègle III (Castra Petra Alta)',
      'en-gb': 'Third-Century Roman Gold Aurei (Castra Petra Alta)',
      'en-us': 'Third-Century Roman Gold Aurei (Castra Petra Alta)',
      'en-ca': 'Third-Century Roman Gold Aurei (Castra Petra Alta)',
      de: 'Römische Gold-Aurei des 3. Jahrhunderts (Castra Petra Alta)',
      fr: 'Aurei d’or romains du IIIe siècle (Castra Petra Alta)',
      'fr-ca': 'Aurei d’or romains du IIIe siècle (Castra Petra Alta)',
      la: 'Aurei Romani Saeculi III p.Chr.n. (Castra Petrae Altae)'
    },
    bodies: {
      'x-valdauran': 'Cinquanta monedas d’aur romanas en estàld de fòrja descobèrtas en 1084 quand els picapieras cavèron Tor Granda sus el fòrt de garda roman.',
      'en-gb': 'Fifty mint-condition third-century Roman gold aurei unearthed in 1084 when masons excavated the starter keep directly over the Roman gorge watch-fort and rainwater cisterns.',
      'en-us': 'Fifty mint-condition third-century Roman gold aurei unearthed in 1084 when masons dug the starter keep foundations straight into the old Roman mountain-pass watch-fort.',
      'en-ca': 'Fifty mint-condition third-century Roman gold aurei unearthed in 1084 during excavation of the Romanesque starter keep atop the Roman gorge watch-station.',
      de: 'Fünfzig prägefrische römische Goldmünzen aus dem 3. Jahrhundert, geborgen 1084 beim Bau des Bergfrieds über dem römischen Passkastell.',
      fr: 'Cinquante aurei d’or romains à fleur de coin mis au jour en 1084 lors du creusement du donjon roman sur l’ancien poste de garde alpin.',
      'fr-ca': 'Cinquante pièces d’or romaines intactes trouvées en 1084 en creusant les fondations du donjon par-dessus l’ancien fortin romain de la gorge.',
      la: 'Quinquaginta aurei Romani integerrimi saeculi tertii anno MLXXXIV effossi cum fabri fundamenta Turris Magnae supra ipsam speculam Romanam faucium et cisternas pluviales locarent.'
    }
  },
  {
    id: 'chest-14',
    chestCode: 'Chest #14 · 1886–1889',
    titleValdauran: 'Bons del Directori (℔500), Troc de Blàld e Escùd #0001 (₠50)',
    titles: {
      'x-valdauran': 'Brica de Scrip ℔500 (1886), Libre de Troc e Escùd ₠50 #0001',
      'en-gb': '1886 Dictator Scrip Brick (℔500), Wheat-Barter Ledger & 1889 Escùd #0001',
      'en-us': '1886 Dictator Scrip Brick (℔500), Wheat-Barter Ledger & 1889 Escùd #0001',
      'en-ca': '1886 Dictator Scrip Brick (℔500), Wheat-Barter Ledger & 1889 Escùd #0001',
      de: 'Direktorats-Scrip (℔500), Mitternachts-Tauschbuch & Escùd-Muster #0001 (1889)',
      fr: 'Brique de scrip ℔500 (1886), Registre de troc & Spécimen d’Écu ₠50 #0001',
      'fr-ca': 'Brique de scrip ℔500 (1886), Registre de troc de minuit & Écu ₠50 #0001',
      la: 'Fascis Schedularum ℔500 (1886), Codex Permutationis Tritici et Scutum ₠50 #0001'
    },
    bodies: {
      'x-valdauran': 'Un paquet cremat de bons sense valòr de la dictatura ligàld dins el registre manuscrìt de 1887 (« 40 sacs de blàld — zèro scrip — pel pan dels enfants ») còsta l’Espècimen #0001 de l’Escùd de 1889 (« Cap Persona Viva »).',
      'en-gb': 'A charred, worthless bundle of 1886 Directorate labour vouchers wrapped inside the 1887 Castle Bakehouse midnight barter ledger ("40 sacks of valley wheat — zero scrip — for cellar children’s bread") alongside emerald-and-gold 1889 Escùd Banknote Specimen #0001 ("Cap Persona Viva").',
      'en-us': 'A charred, worthless brick of 1886 Directorate forced-labor scrip wrapped inside the 1887 Castle Bakehouse midnight barter ledger ("40 sacks of valley wheat — zero scrip — for cellar children’s bread") right beside emerald-and-gold 1889 Escùd Banknote Specimen #0001 ("Cap Persona Viva").',
      'en-ca': 'A charred brick of worthless 1886 Directorate scrip wrapped inside the 1887 Bakehouse midnight wheat-barter ledger beside emerald-and-gold 1889 Escùd Banknote Specimen #0001 ("Cap Persona Viva").',
      de: 'Ein angekohlter Bündel wertloser Zwangsbons von 1886 im handschriftlichen Backstuben-Tauschbuch von 1887 („40 Säcke Weizen — null Scrip — für das Brot der Kellerkinder“) neben Banknotenmuster #0001 des Valdaurer Schilds von 1889 („Cap Persona Viva“).',
      fr: 'Une liasse calcinée de bons sans valeur du Directoire enveloppée dans le registre de troc nocturne de 1887 (« 40 sacs de blé — zéro scrip — pour le pain des enfants des caves ») à côté du Spécimen n° 0001 de l’Écu de 1889 (« Cap Persona Viva »).',
      'fr-ca': 'Une brique noircie de papier-scrip sans valeur de 1886 attachée dans le registre de troc de minuit de 1887 (« 40 poches de blé — zéro scrip — pour le pain des enfants cachés ») juste à côté du Spécimen #0001 de l’Écu 1889 (« Cap Persona Viva »).',
      la: 'Fascis semiustus schedularum Directorii nullius pretii (1886) involutus codice manuscripto pistrini anni 1887 ("XL sacci tritici — nullae schedulae — in panem puerorum cellarum") iuxta Exemplar #0001 Scuti anni 1889 ("Cap Persona Viva").'
    }
  },
  {
    id: 'chest-19',
    chestCode: 'Chest #19 · 15th–16th c.',
    titleValdauran: 'Relòtges Astronomìcs d’Augsburg e Panèls Flamencs',
    titles: {
      'x-valdauran': 'Relòtges Astronomìcs d’Augsburg (1584) e Manuscrìts Borgonhòns',
      'en-gb': '1584 Gilded Augsburg Astronomical Clocks & Flemish Oak Panels',
      'en-us': '1584 Gilded Augsburg Astronomical Clocks & Flemish Oak Panels',
      'en-ca': '1584 Gilded Augsburg Astronomical Clocks & Flemish Oak Panels',
      de: 'Augsburger Astronomische Tischuhren (1584) & Flämische Holztafeln',
      fr: 'Horloges astronomiques d’Augsbourg (1584) & Panneaux flamands',
      'fr-ca': 'Horloges astronomiques d’Augsbourg (1584) & Manuscrits enluminés',
      la: 'Horologia Astronomica Augustana (1584) et Tabulae Quernea Flandricae'
    },
    bodies: {
      'x-valdauran': 'Dos relòtges planetaris dauràlds comandàlds a Augsburg en 1584 e quatre panèls flamencs sur roire conservàlds a temperatura e umitàld constantas.',
      'en-gb': 'Two gilded sixteenth-century Augsburg planetary table clocks and four fifteenth-century Flemish oak panel paintings long catalogued by European art historians as lost prior to the Second World War — accompanied by original workshop invoices.',
      'en-us': 'Two gilded sixteenth-century Augsburg planetary table clocks and four fifteenth-century Flemish oak panel paintings listed as "lost before WWII" for sixty-five years — complete with original Renaissance workshop receipts.',
      'en-ca': 'Two gilded sixteenth-century Augsburg planetary table clocks and four fifteenth-century Flemish oak panels thought lost before WWII — complete with original workshop commission receipts.',
      de: 'Zwei vergoldete Augsburger Planetenuhren von 1584 sowie vier flämische Eichenholztafeln des 15. Jahrhunderts, die sechs Jahrzehnte lang als verschollen galten — samt Originalquittungen.',
      fr: 'Deux horloges planétaires dorées d’Augsbourg (1584) et quatre panneaux flamands sur chêne du XVe siècle crus disparus avant 1939 — conservés avec leurs factures d’atelier d’origine.',
      'fr-ca': 'Deux horloges planétaires dorées d’Augsbourg (1584) et quatre peintures flamandes sur chêne du XVe siècle qu’on croyait perdues avant 1939 — avec leurs reçus d’atelier originaux.',
      la: 'Duo horologia planetaria inaurata Augustae Vindelicorum anno MDLXXXIV facta et quattuor tabulae pictae Flandricae saeculi XV diu deperditae putatae — cum ipsis apochae tabulis officinarum.'
    }
  },
  {
    id: 'chest-23',
    chestCode: 'Chest #23 · 1482',
    titleValdauran: 'Candelièrs d’Argènt de Plzeň e Quitanza sus Velìn (1482)',
    titles: {
      'x-valdauran': 'Candelièrs del Santuari de Plzeň e Quitanza de 1482',
      'en-gb': '1482 Plzeň Silver Sanctuary Candlesticks & Vellum Guild Receipt',
      'en-us': '1482 Plzeň Silver Sanctuary Candlesticks & Vellum Guild Receipt',
      'en-ca': '1482 Plzeň Silver Sanctuary Candlesticks & Vellum Guild Receipt',
      de: 'Pilsener Silberleuchter & Pergamentquittung der Zunft von 1482',
      fr: 'Chandeliers d’argent de Plzeň & Quittance sur vélin de 1482',
      'fr-ca': 'Chandeliers d’argent de Plzeň & Reçu sur vélin de la guilde (1482)',
      la: 'Candelabra Argentea Pilsnensia et Chirographum Membranaceum Anni MCDLXXXII'
    },
    bodies: {
      'x-valdauran': 'Parèlh de candelièrs d’argènt fondùds per la guilda de Plzeň en Boèmia en 1482, verificàlds còsta el registre municipàld de Plzeň en abrìld de 2004.',
      'en-gb': 'Pair of hand-wrought silver chapel candlesticks commissioned peacefully from the burgher silversmiths’ guild of Plzeň in 1482 — cross-verified in April 2004 against Plzeň’s surviving municipal guild ledger.',
      'en-us': 'Pair of hand-wrought silver chapel candlesticks commissioned peacefully from the silversmiths’ guild of Plzeň in 1482 — matched line-for-line in April 2004 against Plzeň’s municipal archive ledger.',
      'en-ca': 'Pair of silver sanctuary candlesticks commissioned from the burgher guild of Plzeň in 1482 — matched in April 2004 during Ben, Lucy, and Major Luc’s precleared rail trip to democratic Bohemia.',
      de: 'Zwei silberne Altarleuchter, 1482 friedlich bei der Bürgerschmiedezunft in Pilsen in Auftrag gegeben und im April 2004 mit dem erhaltenen Pilsener Zunftbuch abgeglichen.',
      fr: 'Paire de chandeliers d’argent commandée en 1482 à la guilde des orfèvres de Plzeň en Bohême, recoupée en avril 2004 avec le registre municipal original de Plzeň.',
      'fr-ca': 'Paire de chandeliers d’argent commandée pacifiquement à la guilde de Plzeň en 1482 — vérifiée sur place en avril 2004 lors du voyage en train sans barbelés avec le major Luc.',
      la: 'Par candelabrorum argenteorum a collegio fabrorum argentariorum Pilsnae in Bohemia anno MCDLXXXII pacifice emptum — mense Aprili MMIV cum ipso codice municipali Pilsnensi collatum.'
    }
  },
  {
    id: 'chest-38',
    chestCode: 'Chest #38 · 18 Oct 1938',
    titleValdauran: 'Manifèst de Muramènt d’Aldric (1938) e Clapèts de 1986',
    titles: {
      'x-valdauran': 'Manifèst de Muramènt del 18 d’Octòbre 1938 e Protecziòn 1986',
      'en-gb': '18 October 1938 Vault-Sealing Manifest & 1986 Cistern Dampers',
      'en-us': 'October 18, 1938 Vault-Sealing Manifest & 1986 Cistern Dampers',
      'en-ca': 'October 18, 1938 Vault-Sealing Manifest & 1986 Cistern Dampers',
      de: 'Einmauerungsprotokoll vom 18. Oktober 1938 & Zisternenklappen 1986',
      fr: 'Procès-verbal d’emmurement du 18 octobre 1938 & Clapets de 1986',
      'fr-ca': 'Registre d’emmurement du 18 octobre 1938 & Volets Tchernobyl 1986',
      la: 'Index Obsignationis Diei XVIII Oct. MCMXXXVIII et Valvae Cisternarum MCMLXXXVI'
    },
    bodies: {
      'x-valdauran': 'L’inventari signàld a la lutz d’una lanterna pel Cuont Aldric (27 ans) e el grand-pàire de Caspar Ròca tres setmanas après Munic, expausàld prèp dels clapèts d’acièr inoxidable de l’alèrta de Tchernobyl del 28 d’abrìld de 1986.',
      'en-gb': 'Twenty-seven-year-old Count Aldric and Master Stonemason Ròca’s lantern-lit inventory signed three weeks after the Munich Agreement to keep Valdaura’s heritage out of Nazi and later Soviet hands — displayed beneath Caspar Ròca’s 28 April 1986 stainless-steel Chernobyl cistern dampers.',
      'en-us': 'Twenty-seven-year-old Count Aldric and Master Stonemason Ròca’s lantern-lit inventory signed three weeks after Munich to keep Valdaura’s heritage out of Nazi and Soviet reach — displayed beneath the stainless-steel Roman cistern dampers Caspar bolted shut on April 28, 1986 ahead of Chernobyl’s rain.',
      'en-ca': 'Twenty-seven-year-old Count Aldric and Master Stonemason Ròca’s lantern-lit inventory signed three weeks after Munich — exhibited beneath the stainless-steel cistern dampers bolted shut on April 28, 1986 after Checkpoint Delta’s TIR radiation portals detected Chernobyl.',
      de: 'Das drei Wochen nach dem Münchner Abkommen bei Laternenlicht unterzeichnete Verzeichnis des 27-jährigen Grafen Aldric und Caspar Ròcas Großvater — direkt unter den Edelstahlklappen, mit denen Caspar am 28. April 1986 die römischen Zisternen vor dem Tschernobyl-Regen schützte.',
      fr: 'L’inventaire signé à la lanterne par le Comte Aldric (27 ans) trois semaines après Munich pour soustraire le patrimoine national aux nazis puis à Staline — présenté sous les clapets en inox posés par Caspar Ròca le 28 avril 1986 avant la pluie de Tchernobyl.',
      'fr-ca': 'L’inventaire signé à la lanterne par le jeune Comte Aldric (27 ans) trois semaines après Munich — présenté juste en dessous des volets en acier inoxydable boulonnés par Caspar Ròca le 28 avril 1986 après l’alerte de Tchernobyl à Checkpoint Delta.',
      la: 'Index ad lumen lucernae a Comite Aldrico (XXVII annos nato) et avo Casparis Ròca tribus hebdomadibus post pactum Monacense obsignatus — sub ipsis valvis chalybeis expositus quas Caspar die XXVIII Aprilis MCMLXXXVI ante imbrem Chernobylensem clausit.'
    }
  }
];

// ----------------------------------------------------------------------------
// 3. INTERACTIVE 750 M WALKABLE SPUR & STEP-FREE RIDGE ELEVATION MAP (8 STOPS)
// ----------------------------------------------------------------------------
export const RIDGE_MAP_UI = {
  'x-valdauran': {
    kicker: 'Mapa Interactiva de l’Esperòn de 750 m → Checkpoint Delta (1,5 km)',
    title: 'Perduors Sensa Escalièrs : De Puorta Principàld al Musèu de la Frontièra',
    lead: 'Clicàtz sus cada etapa de la crèsta de calcari (+70 m) fins a la vald orientàlda per verificàr l’accessibilitàld en fautuèlh rodant e l’istòria de cada luòc.'
  },
  'en-gb': {
    kicker: 'Interactive 750 m Limestone Spur & 1.5 km Valley Elevation Guide',
    title: 'Step-Free Architectural Route: Western Barbican to Checkpoint Delta',
    lead: 'Select any of the eight sanctuary and border stops along the 70-metre Jurassic limestone ridge and eastern valley floor to inspect step-free wheelchair routing and historical highlights.'
  },
  'en-us': {
    kicker: 'Interactive 750 m Limestone Spur & 1.5 km Valley Elevation Guide',
    title: 'Step-Free Architectural Map: Main Gatehouse to Checkpoint Delta',
    lead: 'Click any of the eight stops from the 70-meter limestone cliff down to the preserved Cold War border plaza 1.5 km east to inspect dual-wheelchair routing and architectural highlights.'
  },
  'en-ca': {
    kicker: 'Interactive 750 m Limestone Spur & 1.5 km Valley Elevation Guide',
    title: 'Step-Free Architectural Map: Main Gatehouse to Checkpoint Delta',
    lead: 'Select any of the eight stops along the 70-metre limestone spur and eastern valley pass to inspect dual-wheelchair accessibility and historical highlights.'
  },
  de: {
    kicker: 'Interaktiver Höhenplan · 750-m-Felsgrat bis Checkpoint Delta (1,5 km)',
    title: 'Stufenfreier Rundgang: Von der Barbakane bis zum Grenzmuseum',
    lead: 'Wählen Sie eine der acht Stationen entlang des 70 Meter hohen Kalksteinrückens bis hinab ins östliche Tal, um die rollstuhlgerechte Wegeführung zu erkunden.'
  },
  fr: {
    kicker: 'Plan interactif de l’éperon de 750 m jusqu’à Checkpoint Delta (1,5 km)',
    title: 'Parcours sans marche : De la Barbacane au Musée de la Frontière',
    lead: 'Sélectionnez chacune des huit étapes le long de la crête calcaire (+70 m) et de la vallée orientale pour consulter le cheminement fauteuil roulant et les repères historiques.'
  },
  'fr-ca': {
    kicker: 'Carte interactive de l’éperon de 750 m jusqu’à Checkpoint Delta (1,5 km)',
    title: 'Parcours sans marches : De Puorta Principàld au Musée de la Frontière',
    lead: 'Cliquez sur chacune des huit étapes de la falaise de 70 mètres jusqu’à la vallée de l’est pour voir l’accès côte à côte pour deux fauteuils roulants.'
  },
  la: {
    kicker: 'Tabula Interactiva Iugi 750 m usque ad Stationem Delta (1,5 km)',
    title: 'Iter Sine Gradibus: A Porta Principali ad Museum Finium',
    lead: 'Elige quamlibet ex octo stationibus per dorsum calcareum (+70 m) et convallem orientalem ut vias duabus sellis rotatis pervias et memorias historicas inspicias.'
  }
};

export const RIDGE_MAP_STOPS = [
  {
    id: 'stop-1',
    elev: '+70 m · West Spur',
    code: '1 · Puorta Principàld & Stop #1',
    titles: {
      'x-valdauran': '1. Puorta Principàld e El Memoriàld de las 46 Lanternas Scuras',
      'en-gb': '1. Puorta Principàld & Stop #1: Memorial of the 46 Darkened Lanterns',
      'en-us': '1. Puorta Principàld & Stop #1: Memorial of the 46 Darkened Lanterns',
      'en-ca': '1. Puorta Principàld & Stop #1: Memorial of the 46 Darkened Lanterns',
      de: '1. Puorta Principàld & Station 1: Ehrenmal der 46 Verdunkelten Laternen',
      fr: '1. Puorta Principàld & Arrêt n° 1 : Mémorial des 46 Lanternes Éteintes',
      'fr-ca': '1. Puorta Principàld & Arrêt n° 1 : Mémorial des 46 Lanternes Éteintes',
      la: '1. Puorta Principàld et Statio I: Sacrarium XLVI Lucernarum Obscuratarum'
    },
    details: {
      'x-valdauran': 'Arrèst de l’autobùs C1 a nivèld. Passatge ribat de 2,0 m sensa ressaut davant las 46 lanternas de bronze (75 cm) e la flama etèrna. Silenci absolùd e fotografias interditas.',
      'en-gb': 'Kneeling Route C1 bus drop-off onto flat flagstones. Every guided tour begins in hushed silence along a 2.0 m rib-vaulted cloister before the 46 shuttered bronze lanterns mounted at 75 cm seated eye level (photography strictly prohibited).',
      'en-us': 'Kneeling Route C1 shuttle drop-off onto smooth stone paving. Every guided tour begins in total silence along a 2.0 m vaulted cloister before the 46 shuttered bronze lanterns chiseled at 75 cm seated eye level (zero photography).',
      'en-ca': 'Kneeling Route C1 bus drop-off onto flat flagstones. Every guided tour starts in silence before the 46 darkened bronze lanterns mounted at 75 cm seated eye level (photography strictly prohibited).',
      de: 'Stufenloser Ausstieg aus dem Niederflurbus C1. Jede Führung beginnt in vollkommener Stille im 2,0 m breiten Kreuzgang vor den 46 verdunkelten Bronzelaternen auf 75 cm Sitzaugenhöhe (Fotografierverbot).',
      fr: 'Dépose de plain-pied par la navette C1. Toute visite débute en silence absolu dans le cloître voûté (2,0 m de large) devant les 46 lanternes de bronze placées à 75 cm de hauteur (photographies interdites).',
      'fr-ca': 'Arrivée à niveau de l’autobus C1. Toutes les visites commencent en silence complet devant les 46 lanternes de bronze installées à 75 cm à hauteur de fauteuil roulant (photos interdites).',
      la: 'Descensus aequatus ex autoraeda C1 in lapides planos. Omnis lustratio summo silentio in porticu 2,0 m lata coram XLVI lucernis aeneis ad 75 cm oculorum sedentium positis incipit (imagines capere omnino vetitum).'
    }
  },
  {
    id: 'stop-2',
    elev: '+71 m · Outer Bailey',
    code: '2 · La Cort Bassa & Bakehouse',
    titles: {
      'x-valdauran': '2. La Cort Bassa e el Salon del Forn Alpin (100 % Sensa Tabàc)',
      'en-gb': '2. La Cort Bassa (Outer Bailey), Stables Shop & Smoke-Free Bakehouse',
      'en-us': '2. La Cort Bassa (Outer Courtyard), Stables Shop & Smoke-Free Bakehouse',
      'en-ca': '2. La Cort Bassa (Outer Courtyard), Stables Shop & Smoke-Free Bakehouse',
      de: '2. La Cort Bassa (Unterer Burghof) & Rauchfreie Backstuben-Teestube',
      fr: '2. La Cort Bassa (Basse-Cour) & Salon du Fournil 100 % sans tabac',
      'fr-ca': '2. La Cort Bassa (Cour extérieure) & Salon du Fournil 100 % sans fumée',
      la: '2. La Cort Bassa (Area Exterior) et Oecus Pistrini Sine Fumo'
    },
    details: {
      'x-valdauran': 'Estrudèl caud de poma-nòga cuèit a sièis oras del matìn, chocolàt caud, cidre sensa alcòl, uòus Koko-Kapsel e toaletas adaptadas amb 2,0 m de rotaziòn.',
      'en-gb': 'Smooth ashlar wheelchair lanes linking the daily 06:00 scratch-baked Alpine apple-walnut strudel counter, hot chocolate, alcohol-free orchard ciders, Koko-Kapsel chocolate eggs, and full two-metre turning-circle accessible washrooms.',
      'en-us': 'Smooth stone wheelchair lanes connecting the scratch-baked 6:00 AM apple-walnut strudel bakery, hot chocolate, non-alcoholic spiced ciders, Koko-Kapsel chocolate capsule eggs, and two-meter accessible restrooms.',
      'en-ca': 'Smooth stone wheelchair lanes connecting the scratch-baked 6:00 AM apple-walnut strudel bakery, hot chocolate, non-alcoholic orchard ciders, Koko-Kapsel eggs, and two-metre accessible washrooms.',
      de: 'Ebene Kalksteinbahnen zur Burgbackstube (täglich ab 6 Uhr frischer Apfel-Walnuss-Strudel, Trinkschokolade, alkoholfreier Apfelmost, Koko-Kapsel-Eier) sowie barrierefreie Sanitärräume.',
      fr: 'Allées planes reliant le fournil (strudel pommes-noix cuit dès 6 h, chocolat chaud, cidres sans alcool, œufs Koko-Kapsel) et des toilettes accessibles avec aire de rotation de 2,0 m.',
      'fr-ca': 'Allées plates vers la boulangerie (strudel pommes-noix cuit frais à 6 h, chocolat chaud, cidre sans alcool, vrais œufs Koko-Kapsel) et salles de bain accessibles de 2,0 m.',
      la: 'Semitae lapideae planae pistrinum (placentas malorum et iuglandium hora sexta coctas, potionem chocolatae calidae, mustum sine temeto, ova Koko-Kapsel) cum latrinis aptatis 2,0 m coniungentes.'
    }
  },
  {
    id: 'stop-3',
    elev: '+73 m → +91 m · Shaft',
    code: '3 · 18 m Wine-Hoist Lift',
    titles: {
      'x-valdauran': '3. La Cort Mezana e l’Ascensuor d’Alumini de 18 m (Zèro Cavilha)',
      'en-gb': '3. La Cort Mezana & Zero-Bolt 18 m Aerospace-Aluminum Wine-Hoist Lift',
      'en-us': '3. La Cort Mezana & Zero-Bolt 18 m Aerospace-Aluminum Wine-Hoist Elevator',
      'en-ca': '3. La Cort Mezana & Zero-Bolt 18 m Aerospace-Aluminum Wine-Hoist Elevator',
      de: '3. La Cort Mezana & Bolzenfreier 18-m-Aluminiumaufzug im Weinschacht',
      fr: '3. La Cort Mezana & Ascenseur autoportant de 18 m (Zéro boulon dans la pierre)',
      'fr-ca': '3. La Cort Mezana & Ascenseur de 18 m dans le puits à vin (Zéro boulon)',
      la: '3. La Cort Mezana et Pegma Scansorium 18 m Sine Clavis in Puteo Vinario'
    },
    details: {
      'x-valdauran': ' Estructura autoportanta d’alumini aeronautìc dins el pùtz medievàld de 2,4 m × 2,4 m (Clip Quatre de 1992), capabla de portàr dos fautuèlhs rodants costàld a costàld sensa traucàr un sol millimètre de piera del sègle XIII.',
      'en-gb': 'Freestanding modular aerospace-grade aluminium lift tower resting on a neoprene bedrock pad inside the hollow 2.4 m × 2.4 m thirteenth-century wine-hoist chimney ("Clip Four"), carrying two wheelchairs side by side from the Roman cellars to the upper palace with zero bolts in medieval masonry.',
      'en-us': 'Self-supporting aerospace-grade aluminum elevator tower resting on a neoprene bedrock pad inside the 2.4 m × 2.4 m thirteenth-century wine-hoist shaft ("Clip Four"), carrying two wheelchairs side by side 18 vertical meters with zero holes drilled into medieval stone.',
      'en-ca': 'Freestanding aerospace-grade aluminum elevator tower inside the 2.4 m × 2.4 m thirteenth-century wine-hoist chimney ("Clip Four"), carrying two wheelchairs side by side 18 vertical metres without drilling a millimetre of medieval stone.',
      de: 'Freistehender Turm aus Luftfahrt-Aluminium auf Neopren-Fundamentplatte im 2,4 m × 2,4 m großen Weinschacht des 13. Jahrhunderts: befördert zwei Rollstühle nebeneinander 18 Meter hoch — ohne eine einzige Bohrung im historischen Stein.',
      fr: 'Structure autoportante en aluminium aéronautique posée dans la cheminée médiévale de 2,4 m × 2,4 m (« Clip Quatre »), élevant deux fauteuils côte à côte sur 18 mètres sans percer un millimètre de maçonnerie du XIIIe siècle.',
      'fr-ca': 'Tour autoportante en aluminium aéronautique posée dans le puits carré de 2,4 m × 2,4 m (« Clip Quatre »), montant deux fauteuils roulants côte à côte sur 18 mètres sans percer une seule pierre médiévale.',
      la: 'Turris libera ex aluminio intra puteum quadratum 2,4 m × 2,4 m saeculi XIII ("Scaena Quarta") posita, duas sellas rotatas pariter per XVIII metra a cellis Romanis ad oecos superiores evehens nullo saxo terebrato.'
    }
  },
  {
    id: 'stop-4',
    elev: '+91 m · Upper Keep',
    code: '4 · Tor Granda & 15k Library',
    titles: {
      'x-valdauran': '4. Tor Granda (Sala de las Cartas 1274) e Biblioteca de 15 000 Volùms',
      'en-gb': '4. Tor Granda (1274 Charter Hall) & 15,000-Volume Renaissance Library',
      'en-us': '4. Tor Granda (1274 Charter Hall) & 15,000-Volume Renaissance Library',
      'en-ca': '4. Tor Granda (1274 Charter Hall) & 15,000-Volume Renaissance Library',
      de: '4. Tor Granda (Urkundenhalle 1274) & Renaissance-Bibliothek (15.000 Bände)',
      fr: '4. Tor Granda (Salle des Chartes 1274) & Bibliothèque de 15 000 volumes',
      'fr-ca': '4. Tor Granda (Salle des Chartes 1274) & Bibliothèque de 15 000 volumes',
      la: '4. Tor Granda (Aula Chartarum MCCLXXIV) et Bibliotheca XV Milium Voluminum'
    },
    details: {
      'x-valdauran': 'Parquèt de roire del sègle XVI a nivèld dirècte de l’ascensuor, amb el Rotlèu Sobeiràn de 1274 e el Registre dels Guardians Onoraris Estèla d’Aur.',
      'en-gb': 'Level sixteenth-century oak parquet directly off the upper hoist landing, housing the stitched 1274 Sovereign Roll of Succession, the Golden Star Honorary Guardians ledger, and climate-buffered Renaissance folios (48–52% RH).',
      'en-us': 'Dead-level sixteenth-century oak parquet right outside the upper elevator landing, home to the 1274 Sovereign Roll of Succession, the Golden Star Honorary Guardians register, and 15,000 Renaissance manuscripts.',
      'en-ca': 'Level sixteenth-century oak parquet directly outside the upper elevator doors, housing the 1274 Sovereign Roll of Succession, the Golden Star Honorary Guardians register, and 15,000 archival volumes.',
      de: 'Stufenloses Eichenparkett des 16. Jahrhunderts direkt am oberen Aufzugsausstieg mit der Erbfolgerolle von 1274, dem Goldstern-Ehrenwächterbuch und 15.000 Handschriften und Drucken.',
      fr: 'Parquet de chêne du XVIe siècle de plain-pied dès la sortie haute de l’ascenseur, abritant le Rôle souverain de 1274, le Registre des Gardiens honoraires Étoile d’Or et 15 000 ouvrages.',
      'fr-ca': 'Parquet de chêne du XVIe siècle complètement plat dès la sortie d’l’ascenseur, avec le Rôle de succession de 1274, le Registre des Gardiens honoraires Étoile d’Or et 15 000 livres anciens.',
      la: 'Pavimentum querneum planum saeculi XVI statim ad exitum superiorem pegmatis, Volumen Successionis anni MCCLXXIV, Codicem Custodum Honorariorum Stellae Aureae, et XV milia librorum continens.'
    }
  },
  {
    id: 'stop-5',
    elev: '+68 m · Roman Bedrock',
    code: '5 · Era 1 & Galaria del Tesòr',
    titles: {
      'x-valdauran': '5. Caves Romanas d’Era 1 e La Galaria del Tesòr (Vitrinas a 75 cm)',
      'en-gb': '5. Era 1 Roman Bedrock Cellars & La Galaria del Tesòr (75 cm Vitrines)',
      'en-us': '5. Era 1 Roman Bedrock Cellars & La Galaria del Tesòr (75 cm Cases)',
      'en-ca': '5. Era 1 Roman Bedrock Cellars & La Galaria del Tesòr (75 cm Vitrines)',
      de: '5. Römische Felsgewölbe (Ära 1) & La Galaria del Tesòr (75-cm-Vitrinen)',
      fr: '5. Caves romaines d’Ère 1 & La Galaria del Tesòr (Vitrines à 75 cm)',
      'fr-ca': '5. Caves romaines d’Ère 1 & La Galaria del Tesòr (Vitrines à 75 cm)',
      la: '5. Cellae Romanae Aetatis I et La Galaria del Tesòr (Thecae 75 cm)'
    },
    details: {
      'x-valdauran': 'Accessible per la rampa medievàlda de tonèls o per l’ascensuor. Bastìd a +70 m sus la ròca romana (100 % epargnàld per l’aiga de las grandas inondaziòns d’agòst de 2002 mentre las tempèstas batèron las lausas del sègle XVI), uèi abrita 42 còfres de 1938 a 75 cm.',
      'en-gb': 'Reached via the gentle fourteenth-century wine-cask drayage ramp or lower hoist landing. Perched +70 m on Variscan and Roman bedrock (100% immune to river crests during the catastrophic August 2002 Central European Floods, whose horizontal rainstorms triggered the EU-backed slate-roof restoration above), its flat flagstones house all 42 unsealed 1938 chests at 75 cm eye level.',
      'en-us': 'Reached down the gentle fourteenth-century wine-barrel ramp or lower elevator stop. Perched +70 m on Roman bedrock (100% immune to river water during the August 2002 Central European Floods, whose gale-driven rainstorms prompted the EU-funded 16th-century slate-roof restoration overhead), its flat flagstones house all 42 unsealed 1938 chests at 75 cm eye level.',
      'en-ca': 'Reached via the gentle fourteenth-century drayage ramp or lower elevator landing. Perched +70 m on Roman bedrock (100% immune to river crests during the August 2002 Central European Floods, whose horizontal tempests prompted the EU-backed slate-roof restoration overhead), its flat flagstones house all 42 unsealed 1938 chests at 75 cm eye level.',
      de: 'Erreichbar über die Fassrampe des 14. Jahrhunderts oder den Aufzug: +70 m hoch auf Fels gebaut (beim Jahrhunderthochwasser im August 2002 völlig hochwassersicher, während Sturmböen die EU-geförderte Schieferdachsanierung auslösten) mit allen 42 Truhen von 1938 auf 75 cm Höhe.',
      fr: 'Accessible par la rampe à tonneaux du XIVe siècle ou l’ascenseur : perché à +70 m sur le roc romain (100 % hors d’eau lors des grandes crues d’août 2002 en Europe centrale, dont les bourrasques ont déclenché la restauration des toitures d’ardoise cofinancée par l’UE), il expose les 42 coffres de 1938 à 75 cm.',
      'fr-ca': 'Accessible par la rampe douce du XIVe siècle ou l’ascenseur : bâti à +70 m sur le roc romain (100 % à l’abri des crues records d’août 2002 en Europe centrale, dont les pluies horizontales ont mené à la réfection des toits d’ardoise financée avec l’UE), il expose les 42 coffres de 1938 à 75 cm.',
      la: 'Per clivum doliorum saeculi XIV aut imum aditum pegmatis patet: +70 m supra rupem Romanam positum (ab eluvionibus magnis mensis Augusti MMII omnino tutum, quarum procellae refectionem tectorum ardesiae ab Unione Europaea adiutam moverunt), omnes XLII arcas anni MCMXXXVIII ad 75 cm ostendit.'
    }
  },
  {
    id: 'stop-6',
    elev: '+68 m · Orchard Terrace',
    code: '6 · Postern Residence (Privàld)',
    titles: {
      'x-valdauran': '6. Tunèl Sosterrenh e Residéncia Familhàlda de Calcari 2003 (Privàld)',
      'en-gb': '6. Subterranean Tunnel & Rebuilt 2003 Four-Storey Limestone Residence (Privàld)',
      'en-us': '6. Underground Tunnel & Rebuilt 2003 Four-Story Limestone Residence (Privàld)',
      'en-ca': '6. Underground Tunnel & Rebuilt 2003 Four-Storey Limestone Residence (Privàld)',
      de: '6. Unterirdischer Tunnel & Viergeschossiges Kalkstein-Wohnhaus 2003 (Privàld)',
      fr: '6. Tunnel souterrain & Résidence familiale en calcaire 2003 (Privàld)',
      'fr-ca': '6. Tunnel souterrain chauffé & Résidence familiale en pierre 2003 (Privàld)',
      la: '6. Cuniculus Subterraneus et Domus Familiaris Calcarea Anni MMIII (Privàld)'
    },
    details: {
      'x-valdauran': 'Espaci 100 % privàld de la familha (non avièrt als turistas), bastìd en 2003 sus l’emplazamènt de la barraca de 1954 amb ascensuors dobles e tunèl caud cap al pè de l’ascensuor del castèld.',
      'en-gb': 'Strictly private family home (closed to tourist tours), built in summer 2003 in matching Jurassic limestone and hand-split slate on the footprint of the demolished 1954 leaky cinderblock shed, linked by a heated Basement B1 tunnel straight to the castle hoist.',
      'en-us': 'Strictly private 14-person family home (closed to public tours), built in summer 2003 in matching Alpine limestone and slate where the leaky 1954 cinderblock shed once stood, linked by a heated Basement B1 tunnel straight to the wine-hoist elevator.',
      'en-ca': 'Strictly private 14-person family residence (closed to tours), built in summer 2003 in matching Alpine limestone and slate over the demolished 1954 cinderblock shed, connected via a heated Basement B1 tunnel straight to the castle elevator.',
      de: 'Rein privates Wohnhaus der 14-köpfigen Familie (nicht öffentlich), 2003 in passendem Kalkstein und Schiefer anstelle des undichten Betonbaus von 1954 errichtet und über einen beheizten B1-Tunnel direkt mit dem Burgaufzug verbunden.',
      fr: 'Résidence strictement privée de la famille (fermée au public), bâtie à l’été 2003 en calcaire et ardoise assortis à la place du cabanon humide de 1954, reliée par un tunnel chauffé au sous-sol B1 directement au pied de l’ascenseur.',
      'fr-ca': 'Maison strictement privée des 14 membres de la famille (fermée aux touristes), reconstruite à l’été 2003 en pierre calcaire et ardoise à la place du vieux bloc de ciment humide de 1954, reliée par un tunnel chauffé direct à l’ascenseur.',
      la: 'Domus omnino privata familiae XIV hominum (peregrinatoribus clausa), aestate MMIII ex lapide calcareo et ardesia in loco casae rimosae anni MCMLIV aedificata ac per cuniculum calefactum recta cum pegmate castelli coniuncta.'
    }
  },
  {
    id: 'stop-7',
    elev: '+92 m · East Cliff Tip',
    code: '7 · Eastern Watchtower',
    titles: {
      'x-valdauran': '7. Tor de Garda Orientàlda (Vista a 70 m sus la Gòrja e Svatý Brod)',
      'en-gb': '7. Thirteenth-Century Eastern Watchtower Parapet (70 m Gorge Overlook)',
      'en-us': '7. Thirteenth-Century Eastern Watchtower Parapet (70 m Gorge Overlook)',
      'en-ca': '7. Thirteenth-Century Eastern Watchtower Parapet (70 m Gorge Overlook)',
      de: '7. Östlicher Wachturm des 13. Jahrhunderts (70-m-Steilwandblick ins Tal)',
      fr: '7. Échauguette orientale du XIIIe siècle (Belvédère de 70 m sur la gorge)',
      'fr-ca': '7. Tour de guet est du XIIIe siècle (Vue de 70 m vers Checkpoint Delta)',
      la: '7. Specula Orientalis Saeculi XIII (Prospectus 70 m Supra Fauces)'
    },
    details: {
      'x-valdauran': 'Punt exacte ont s’auçava la bandièra azura de santuari en agòst de 1968 davant els tancs sovietìcs a 1,5 km en vald (accessible en fautuèlh fins al pè; 48 escalièrs espiràlds dins la torreta).',
      'en-gb': 'Exact eastern cliff point where Count Aldric raised the 1274 azure sanctuary banner during the August 1968 Prague Spring tank standoff 1.5 km below (step-free terrace overlook alongside the turret base; 48 narrow medieval spiral steps inside the turret itself).',
      'en-us': 'Exact cliff point visible in the corner of 1968 Cold War history-textbook photos where Count Aldric raised the azure sanctuary flag above the Soviet tank standoff 1.5 km east (step-free Eastern Terrace overlook beside the turret base).',
      'en-ca': 'Exact eastern cliff point where Count Aldric flew the azure sanctuary banner during the August 1968 tank standoff 1.5 km down the valley (step-free Eastern Terrace overlook right beside the turret base).',
      de: 'Östliche Felsspitze, auf der Graf Aldric im August 1968 während der Panzerkonfrontation das azurblaue Zufluchtsbanner hisste (stufenfreie Ostterrasse direkt am Turmfuß; im engen Turm selbst 48 mittelalterliche Wendelstufen).',
      fr: 'Pointe orientale où le Comte Aldric hissa la bannière azur du sanctuaire face aux chars d’août 1968 à 1,5 km en contrebas (belvédère sans marche sur la Terrasse Est au pied de la tourelle).',
      'fr-ca': 'Pointe est où le Comte Aldric a hissé le drapeau azur en août 1968 pendant le face-à-face des chars 1,5 km plus bas — et où Valérie et Karine ont monté Ben et Lucy en synchro un lundi d’entretien !',
      la: 'Ipsa rupis orientalis apex ubi Comes Aldricus mense Augusto MCMLXVIII vexillum caeruleum perfugii supra currus loricatos 1,5 km infra stantes sustulit (solarium orientale sine gradibus ad basim turriculae patet).'
    }
  },
  {
    id: 'stop-8',
    elev: '+0 m · 1.5 km East',
    code: '8 · Checkpoint Delta Museum',
    titles: {
      'x-valdauran': '8. Musèu e Resèrva de Checkpoint Delta (Puorta d’Orient · 1,5 km a l’Èst)',
      'en-gb': '8. Preserved Checkpoint Delta Cold War Border Museum (1.5 km East in Valley)',
      'en-us': '8. Preserved Checkpoint Delta Cold War Border Museum (1.5 km East in Valley)',
      'en-ca': '8. Preserved Checkpoint Delta Cold War Border Museum (1.5 km East in Valley)',
      de: '8. Erhaltenes Grenzmuseum Checkpoint Delta (Puorta d’Orient · 1,5 km östlich)',
      fr: '8. Musée préservé de Checkpoint Delta (Puorta d’Orient · 1,5 km à l’est)',
      'fr-ca': '8. Musée préservé de Checkpoint Delta (Puorta d’Orient · 1,5 km à l’est)',
      la: '8. Museum Servatum Stationis Delta (Puorta d’Orient · 1,5 km ad Orientem)'
    },
    details: {
      'x-valdauran': '100 % a nivèld e avièrt tot l’an (Gara de Puorta d’Orient, TPV R1 gratuìt): marquises 1 e 2, locomotiva de 1951, linha dels tancs de 1968, tronc d’avèt de 1983, portàlds de Tchernobyl (27 d’abrìld 1986) e maqueta de las 4 zònas.',
      'en-gb': '100% step-free and open year-round via fare-free TPV Regio R1 (Gara de Puorta d’Orient): Canopies 1 & 2, the 1951 Freedom Express smokebox plate, the 1968 tank-standoff paint stripe, the 1983 hollowed Bohemian spruce log, the 27 April 1986 Chernobyl radiation portals, and the 4-ring False-Border relief model at 75 cm.',
      'en-us': '100% step-free and open year-round via fare-free TPV Regio R1 (Gara de Puorta d’Orient): Canopies 1 & 2, the 1951 Freedom Express plate, the 1968 M60/T-55 tank stripe, the 1983 hollowed spruce escape log, the April 27, 1986 Chernobyl TIR radiation portals, and the 75 cm False-Border relief model.',
      'en-ca': '100% step-free and open year-round via fare-free TPV Regio R1: Canopies 1 & 2, Major Luc Thibault’s 1987 NATO liaison booth, the 1951 Freedom Express plate, the 1968 tank stripe, the 1983 hollowed spruce log, and the April 27, 1986 Chernobyl TIR portals.',
      de: 'Ganzjährig geöffnet und zu 100 % ebenerdig (kostenloser TPV Regio R1 bis Puorta d’Orient): Abfertigungsdächer 1 & 2, Freiheitszug 1951, Panzerlinie 1968, ausgehöhlter Fichtenstamm 1983, Tschernobyl-Messportale vom 27. April 1986 und 75-cm-Grenzmodell.',
      fr: '100 % de plain-pied et ouvert toute l’année (gare de Puorta d’Orient, TPV R1 gratuit) : auvents 1 & 2, plaque du train de 1951, ligne des chars de 1968, tronc d’épicéa évidé de 1983, portiques Tchernobyl du 27 avril 1986 et maquette à 75 cm.',
      'fr-ca': '100 % sans marches et ouvert à l’année (gare de Puorta d’Orient, train gratuit R1) : marquises 1 et 2, cabane de liaison OTAN 1987 du major Luc, train de 1951, ligne des chars de 1968, tronc d’épinette creusé de 1983 et portiques Tchernobyl du 27 avril 1986.',
      la: 'Omnino sine gradibus ac toto anno apertum (statio Puorta d’Orient, tramen gratuitum R1): Tecta I et II, lamina traminis anni MCMLI, linea curruum MCMLXVIII, truncus abietis cavatus MCMLXXXIII, et portae Chernobylenses diei XXVII Aprilis MCMLXXXVI.'
    }
  }
];

// ----------------------------------------------------------------------------
// 4. "AS FILMED IN 1992" SIEGECRAFT II HERITAGE & CONSERVATION PLAQUE
// ----------------------------------------------------------------------------
export const SIEGECRAFT_PLAQUE = {
  'x-valdauran': {
    kicker: 'Placa de Patrimòni Popolàr · Filmatge Documentari de Junh 1992',
    title: '« Mapa 07 » — Siegecraft II: Crown & Rampart (1993 / Ediciòn 10 Ans)',
    body: 'En junh de 1992, l’equipa californiana de Pendragon Interactive filmèt el pùtz de vin de 18 mètres (« Clip Quatre », amb Màster Caspar Ròca tenènt el projector!) e els 140 escalièrs espiràlds de Tor Granda (« Clip Sèt »). Nòu ans mai tard a Virginia Beach, aquèls vinte segonds de lutz permetèron a Benedìt Brown de reconéisser l’escùd de Pieralta — e d’i installàr l’ascensuor doble sensa tocàr una sola piera. En abrìld de 2004, Cuont Benedìt e Lucille Lawson signèron las 14 correcciòns istorìcas de la Mapa 07.',
    stamp: ' Omàtge Literari a la Conservaziòn · Ocean View Archives'
  },
  'en-gb': {
    kicker: 'Popular Culture & Conservation Plaque · Filmed On Site June 1992',
    title: '“Map 07” — Siegecraft II: Crown & Rampart (1993 Deluxe CD-ROM & 2004 Patch)',
    body: 'In June 1992, a three-person Californian documentary crew from Pendragon Interactive filmed twenty seconds of Alpine sky straight up the 18-metre medieval wine-hoist chimney ("Clip Four", lit by Master Stonemason Caspar Ròca’s halogen work lamp) alongside Tor Granda’s 140 clockwise spiral steps ("Clip Seven"). Eleven years later in Virginia, that footage enabled eighteen-year-old Benedict Brown to recognise Pieralta’s split-tower crest and engineer today’s zero-bolt dual-wheelchair hoist lift — culminating in the 2004 10th-Anniversary Preservation Patch co-credited to Cuont Benedìt Pier de Valbrun and Lucille Rose Lawson.',
    stamp: 'In-Universe Media & Conservation Plaque · Ocean View Archives'
  },
  'en-us': {
    kicker: 'Pop Culture & Conservation Plaque · Filmed On Location June 1992',
    title: '“Map 07” — Siegecraft II: Crown & Rampart (1993 Deluxe CD-ROM & 2004 Patch)',
    body: 'In June 1992, a three-person California documentary crew from Pendragon Interactive filmed twenty seconds of daylight straight up the 18-meter medieval wine-hoist shaft ("Clip Four", with Master Stonemason Caspar Ròca holding their halogen work lamp!) plus Tor Granda’s 140 clockwise spiral steps ("Clip Seven"). Watching those exact clips on rainy Virginia Beach Saturdays is how Ben and Lucy Brown/Lawson recognized Pieralta’s crest in Uncle Paul’s shred pile and envisioned today’s zero-bolt dual-wheelchair elevator — honored in Pendragon’s 2004 14-point Historical Accuracy Patch.',
    stamp: 'In-Universe Media & Conservation Plaque · Ocean View Archives'
  },
  'en-ca': {
    kicker: 'Popular Culture & Conservation Plaque · Filmed On Site June 1992',
    title: '“Map 07” — Siegecraft II: Crown & Rampart (1993 Deluxe CD-ROM & 2004 Patch)',
    body: 'In June 1992, Pendragon Interactive filmed twenty seconds of Alpine daylight straight up the 18-metre medieval wine-hoist shaft ("Clip Four", lit by Master Stonemason Caspar Ròca) and Tor Granda’s 140 spiral steps ("Clip Seven"). Those clips let Ben and Lucy spot Pieralta’s split-tower crest across the Atlantic and inspired today’s zero-bolt dual-wheelchair hoist elevator — celebrated in the 2004 10th-Anniversary 14-Bug Historical Patch.',
    stamp: 'In-Universe Media & Conservation Plaque · Ocean View Archives'
  },
  de: {
    kicker: 'Medien- & Denkmalplakette · Originalschauplatz Juni 1992',
    title: '„Karte 07“ — Siegecraft II: Crown & Rampart (CD-ROM 1993 & Patch 2004)',
    body: 'Im Juni 1992 filmte ein kalifornisches Team von Pendragon Interactive zwanzig Sekunden Tageslicht im 18 Meter hohen mittelalterlichen Weinschacht („Clip Vier“, ausgeleuchtet von Steinmetzmeister Caspar Ròca) sowie die 140 Wendelstufen der Tor Granda („Clip Sieben“). Anhand dieser Aufnahmen erkannte Benedict Brown in Virginia das Burgwappen wieder und entwarf den bolzenfreien Doppel-Rollstuhlaufzug — gewürdigt im 14-Punkte-Historienpatch zum zehnjährigen Jubiläum 2004.',
    stamp: 'Literarische Denkmalplakette · Ocean View Archives'
  },
  fr: {
    kicker: 'Plaque Culture & Conservation · Tournage sur site en juin 1992',
    title: '« Carte 07 » — Siegecraft II: Crown & Rampart (CD-ROM 1993 & Correctif 2004)',
    body: 'En juin 1992, une équipe californienne de Pendragon Interactive filma vingt secondes de ciel alpin dans la cheminée du monte-vin de 18 mètres (« Clip Quatre », éclairé par Maître Caspar Ròca) ainsi que les 140 marches en colimaçon de Tor Granda (« Clip Sept »). Onze ans plus tard en Virginie, ces images permirent à Benedict Brown d’identifier le blason de Pieralta et d’imaginer l’ascenseur autoportant actuel — célébré dans le correctif historique en 14 points d’avril 2004.',
    stamp: 'Plaque commémorative littéraire · Ocean View Archives'
  },
  'fr-ca': {
    kicker: 'Plaque Culture & Conservation · Tourné sur place en juin 1992',
    title: '« Carte 07 » — Siegecraft II: Crown & Rampart (CD-ROM 1993 & Mise à jour 2004)',
    body: 'En juin 1992, l’équipe californienne de Pendragon Interactive a filmé vingt secondes de lumière tout en haut du puits à vin de 18 mètres (« Clip Quatre », éclairé à la lampe halogène par Maître Caspar Ròca !) et les 140 marches en colimaçon de Tor Granda (« Clip Sept »). C’est grâce à ces vidéos des samedis pluvieux à Virginia Beach que Ben et Lucy ont reconnu le blason dans le panier à déchiqueter et conçu l’ascenseur double sans boulon — couronné en avril 2004 par leur correctif historique en 14 points.',
    stamp: 'Plaque commémorative littéraire · Ocean View Archives'
  },
  la: {
    kicker: 'Tabula Memoriae et Tutelae · In Ipso Loco Mense Iunio MCMXCII Picta',
    title: '“Tabula VII” — Siegecraft II: Crown & Rampart (CD-ROM MCMXCIII et Emendatio MMIV)',
    body: 'Mense Iunio MCMXCII sodalitas Californiensis Pendragon Interactive viginti secunda lucis caeli per puteum vinarium XVIII metrorum ("Scaena Quarta", lampade Magistri Casparis Ròca collustrata) atque CXL gradus cochleares Turris Magnae ("Scaena Septima") imaginibus cepit. Undecim annis post in Virginia illae ipsae imagines Benedicto Brown permiserunt insigne Pieraltae agnoscere et pegma hodiernum sine ullo clavo excogitare — anno MMIV quattuordecim emendationibus historicis a Comite Benedicto et Lucilla Rosa Lawson subscriptis celebratum.',
    stamp: 'Tabula Memorialis Ficta · Ocean View Archives'
  }
};
