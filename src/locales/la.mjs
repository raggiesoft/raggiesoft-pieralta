/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/locales/la.mjs
 * Property: https://pieralta.raggiesoft.com (Classical Roman Latin `la`)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (CLASSICAL ROMAN LATIN — ZERO ECCLESIASTICAL LATIN):
 *   Complete **Classical Roman Latin (`la` — `Lingua Latina Romana`)** visitor
 *   guide for `Castèld de Pieralta` (*Castra Petrae Altae*) and the preserved
 *   `Checkpoint Delta` Cold War Border Memorial Museum.
 *
 *   WHY CLASSICAL ROMAN LATIN FITS THE CASTLE PORTAL:
 *     - Era I of `Castèld de Pieralta` stands directly on a 3rd-century AD
 *       Roman mountain-pass watch-fort (*Castra Petrae Altae*) and living-rock
 *       rainwater cisterns, where 50 mint Roman gold *aurei* (Treasury Chest
 *       #06) were unearthed in 1084.
 *     - Uses strictly **Classical Roman orthography and civic terminology**
 *       (*Arx Perfugii*, *Sacrarium*, *Pinacotheca Thesauri*, *Pegma
 *       Scansorium*, *Sella Rotata*, *Collegium Stellae Aureae*, Classical
 *       `ae` / `oe` / `-ti-` spellings), NEVER Ecclesiastical/Church Latin!
 * ============================================================================
 */

export const LA = {
  meta: {
    siteName: 'Castèld de Pieralta',
    siteTagline: 'Puorta Sempre Avièrta · Arx Perfugii Allodialis et Tutela Musei',
    fictionalRibbon:
      'Portalis Peregrinatorum Fictus — Castèld de Pieralta, Republica de Valdaura, et Checkpoint Delta sunt loca ficta ex fabula The Keys to Pieralta ab auctore Michaele Ragsdale scripta (historiam Europaeam veram docendi causa reverenter memorans).',
    switchBannerLabel: 'Pagina nunc lingua vernacula Valdaurana ostenditur. Elige linguam uno ictu:',
    countLocaleBadge:
      'Indices peregrinatorum in lingua Anglica Americana (EN-US), Anglica Canadensi (EN-CA), Francogallica Canadensi (FR-CA), atque Latina Romana Classica (LA) rogatu Comitis Benedicti Petri de Valbrun parati sunt.',
    footerSummary:
      'Index publicus visitatorum arcis Castèld de Pieralta, Pinacothecae La Galaria del Tesòr, Dierum Lunae Sine Clathris, votorum puerilium Fondaziòn Estèla d’Aur, et Musei Finium Belli Frigidi Checkpoint Delta.',
    fictitiousNotice:
      'Monitum de Iure Auctoris et Rebus Fictis: Codex fontis sub licentia MIT patet; narratio, vocabula, et imagines sub CC BY-SA 4.0. Castèld de Pieralta, Republica de Valdaura, Casa de Valbrun, Cuont Benedìt Pier de Valbrun, Laurenz Sèra, Màster Caspar Ròca, Fondaziòn Estèla d’Aur, TPV, et Checkpoint Delta sunt ficta opera Michaelis P. Ragsdale. Aetates historicae verae docendi causa memorantur.'
  },
  nav: {
    home: 'Arx Perfugii',
    visit: 'Para Adventum',
    castle: 'V Aetates et Thesaurus',
    sanctuary: 'Sine Clathris et Vota',
    checkpoint: 'Museum Stationis Delta',
    republicCta: 'Res Publica Vallis Aureliae',
    bookCta: 'Lege Fabulam',
    lampLight: 'Lux Diurna',
    lampAuto: 'Sponte',
    lampDark: 'Vesper'
  },
  home: {
    seoTitle: 'Castèld de Pieralta — Index Publicus Arcis et Musei',
    seoDesc:
      'Para iter sine gradibus ad Castèld de Pieralta, La Galaria del Tesòr, Dies Lunae Sine Clathris, et Museum Stationis Delta.',
    eyebrow: 'Perfugium Sine Fumo · Iter Sine Gradibus ex {capitalStation} · Autoraeda C1 Gratuita',
    heroTitle: 'Arx Mediaevalis Perfugii Omnium in Europa Integerrime Servata',
    heroLead:
      'Summo in iugo calcareo Alpino {cliffHeightM} alto per {castleAreaHa} silvarum posita — procul a viis autocineticis vallis — arx {castleName} hospites per quinque aetates architecturae intactas, thecas thesauri {vitrineHeightCm} ad oculos sellae rotatae inclinatas, pegma scansorium {hoistHeightM} sine ullo clavo in saxo, et Museum Finium Checkpoint Delta {checkpointDistanceKm} ad orientem excipit.',
    ctaPlanVisit: 'Horae, Ductores et Autoraeda C1 Gratuita',
    ctaTreasury: 'Inspice V Aetates et La Galaria del Tesòr',
    ctaCheckpoint: 'Museum Belli Frigidi Checkpoint Delta',
    highlightsTitle: 'Quattuor Monumenta Sub Una Tutela Perfugii',
    highlights: [
      {
        kicker: 'Statio Prima Necessaria · Sacrarium Civitatis',
        title: 'El Memoriàld de las Lanternas Scuras',
        body: 'Omnis circumitio summo silentio incipit coram {martyrLanternCount} lucernis aeneis obscuratis ad {lanternHeightCm} oculorum sedentium positis iuxta flammam perpetuam — in memoriam civium anni MDCCCLXXXVI qui vitam dederunt ut {shelteredChildrenCount} pueros infirmos tegerent.',
        linkText: 'Cognosce Legem Silentii et Ordinem',
        href: '/visit'
      },
      {
        kicker: 'Fornix Anni {vaultSealedYear} · Pegma Sine Clavis',
        title: 'La Galaria del Tesòr et Pegma Vinarium {hoistHeightM}',
        body: 'Contemplare omnes {vaultChestCount} arcas patrimonii ante Bellum Mundanum Secundum obsignatas in thecis vitreis {vitrineHeightCm}, deinde pegmate nostro ex aluminio sine ullo foramine in saxo usque ad Turrim Magnam saeculi XI ascende.',
        linkText: 'Percurre Quinque Aetates Architecturae',
        href: '/castle-and-treasury'
      },
      {
        kicker: 'Quies Sensuum · Vota Puerorum CCCLXV Diebus',
        title: 'Dies Lunae Sine Clathris et {wishFoundationName}',
        body: 'Menstrui Dies Lunae Sine Clathris aditum €0 ex multarum Capitis VII aerario praebent, dum familiae puerorum gravissime aegrotantium quolibet anni die privatim ac benigne excipiuntur.',
        linkText: 'Aditus Planus et Vota Stellae Aureae',
        href: '/sanctuary'
      },
      {
        kicker: '{checkpointDistanceKm} ad Orientem · Limes Bohemicus',
        title: 'Museum Memoriale Finium Checkpoint Delta',
        body: 'Sub ipsa tutela arcis {castleName} ad {borderStation} (una statione gratuita traminis TPV a vico castelli), aream inspectionis occidentalem annorum 1948–1989, cellulam NATO, et portas Chernobylenses diei {chernobylDetectDate} servat.',
        linkText: 'Vise Museum Stationis Delta',
        href: '/checkpoint-delta'
      }
    ],
    quickFactsTitle: 'Summa Rerum Peregrinatoribus Utilium',
    quickFacts: [
      { label: 'Tempus Vernum–Autumnale', value: '{mainSeasonSpan}', detail: 'Mar–Sol {mainSeasonHours} · Cum ductoribus probatis tantum' },
      { label: 'Tramen TPV + Autoraeda C1', value: '{tpvFareEur} Omnino Gratuitum', detail: '{capitalTrainMin} ex {capitalStation} + {routeC1RideMin} autoraeda demissili' },
      { label: 'Portorium Autocinetorum', value: '{remoteParkingEur} Dissuasorium', detail: 'Vehicula privata arcentur ad quietem iugi silvosi tuendam' },
      { label: 'Lex Aeris Puri', value: '100% Sine Fumo', detail: 'Nullum tabacum per omnes areas, semitas, et solaria' }
    ]
  },
  visit: {
    seoTitle: 'Para Adventum, Lex Stationis I et Autoraeda C1 Gratuita',
    seoDesc:
      'Horae annuae, silentium necessarium ad El Memoriàld, autoraedae gratuitae TPV C1 contra €25 stationem autocinetorum, et Oecus Pistrini.',
    eyebrow: 'duplex Fastorum Ordo · Cum Ductore Tantum · Omnino Sine Fumo',
    title: 'Para Adventum ad Arcem {castleName}',
    lead:
      'Quoniam {castleName} simul monumentum historicum totius Rei Publicae gravissimum atque domus privata allodialis {countFullTitle} eiusque familiae est, aditus publicus certo fastorum ordine cum ductoribus quattuor linguarum regitur.',
    calendarTitle: 'Fasti Annui Aperitionis',
    seasons: [
      {
        badge: 'Tempus Principale · {mainSeasonSpan}',
        heading: 'Die Martis – Die Solis ({mainSeasonHours})',
        hours: 'Clauditur omni die Lunae ad saxa curanda, quietem ministrorum, et vitam domesticam — praeter Primum Diem Lunae Sine Clathris ({barrierFreeHours}).',
        notes: 'Partes publicae solum cum ductore probato lingua Valdaurana, Anglica, Germanica, Francogallica, vel Latina perlustrantur. Ostia quernea inscriptione PRIVÀLD signata toto anno privata manent.'
      },
      {
        badge: 'Tempus Adventus · Quattuor Exitus Hebdomadis Decembris',
        heading: 'Forum Hibernum Christkindlmarkt (La Cort Bassa & La Cort Mezana)',
        hours: 'Diebus Veneris, Saturni et Solis usque ad XXIII Decembris + Secundo Die Lunae Quieto ({adventSensoryHours}).',
        notes: 'Tabernae ligneae artificum, sculptores lapidum, crustula calida, et mustum malorum aromaticum sine temeto per areas planas sine gradibus.'
      },
      {
        badge: 'Clausura Hiberna · {winterLockupSpan}',
        heading: 'Quies Hiberna et Tutela Monumentorum',
        hours: 'Peregrinatoribus vulgaribus per altas nives Alpinas clauditur.',
        notes: 'Patet tamen omnibus CCCLXV anni diebus privato consilio medico familiis puerorum a {wishFoundationName} commendatorum.'
      }
    ],
    stopOneTitle: 'Statio Prima Necessaria: Reverentia Sacra apud El Memoriàld de las Lanternas Scuras',
    stopOneInscription: 'SILENCI E RESPÈT — FOTOGRAFIAS INTERDITAS',
    stopOneBody:
      'Antequam quisquam ad areas superiores aut Pinacothecam Thesauri progrediatur, omnis coetus tacitus in porticu fornicata inferiore ante {martyrLanternCount} lucernas ferreas aeneasque obscuratas iuxta flammam perpetuam consistit — loco memoriae instar Sepulcri Militis Ignoti culto. Imagines capere, telephono uti, clamare, aut homines infirmos irridere eiectionem statim ex Capite VII Constitutionis cum amissione pretii tesserae (atque multa municipali {article7FineEur}) affert. Omnis pecunia ita collecta menstruos Dies Lunae Sine Clathris sustinet.',
    gettingHereTitle: 'Aditus: Tramen TPV et Autoraeda C1 Gratuita contra {remoteParkingEur} Stationem Autocinetorum',
    gettingHereLead:
      'Relinque autocinetum conductum — iter tramine electrico et autoraeda demissili celerius, sine gradibus, et omnino gratuitum est.',
    arrivalOptions: [
      {
        badge: 'Commendatum · Omnino Sine Gradibus',
        title: 'Tramen TPV Regio R1 + Autoraeda Demissilis C1',
        price: '{tpvFareEur} Gratuitum Per Civitatem',
        summary: 'Vehere tramine TPV Regio R1 ({capitalTrainMin} ex {capitalStation}) ad {villageStation}, transi sex metra per crepidinem planam, et conscende autoraedam C1 ({routeC1RideMin} per flexus iugi silvosi recta ad Puorta Principàld; currit {routeC1Hours}, usque ad {routeC1WeekendEnd} Ven/Sat).'
      },
      {
        badge: 'Dissuasum · In Ima Valle Tantum',
        title: 'Area Stationis Autocinetorum Peregrinatorum in Valle',
        price: '{remoteParkingEur} Portorium Diurnum Dissuasorium',
        summary: 'Autocineta privata ab angusto iugo silvestri prohibentur. Aurigae in ima valle consistere, portorium {remoteParkingEur} solvere, et eandem autoraedam gratuitam C1 ex vico conscendere debent.'
      }
    ],
    diningTitle: 'Oecus Pistrini Saeculi XIII et Taberna Stabulorum Mediaevalium',
    diningBody:
      'Intra calidum pistrinum Areae Mediae positus, Oecus noster sine gradibus crustula Alpina recentia, panem vallis fragrantem, infusa herbarum, et mustum malorum calidum sine temeto praebet. Iuxta in fornicata Taberna Stabulorum invenies libros multilingues, exemplaria calcarea, et pyxidem nostram aeneam Koko-Kapsel turribus geminis caelatam. Secundum legem salubritatis {countFullTitle}, totum praedium {castleAreaHa} horis publicis omnino sine fumo et sine temeto servatur.'
  },
  castle: {
    seoTitle: 'Quinque Aetates, Pegma 18 m et La Galaria del Tesòr',
    seoDesc:
      'Perambula quinque aetates intactas per 7,2 ha, ascende pegmate 18 m sine clavis, et specta XLII arcas Romanas ad 75 cm.',
    eyebrow: '{castleAreaHa} Per Iugum Calcareum {ridgeLengthM} · Nulla Ruina Bellica',
    title: 'Quinque Aetates Saeculorum et La Galaria del Tesòr',
    lead:
      'Inter annos MCCLX et MCCCXLVIII in maximum totius Europae munimentum aucta — atque utroque Bello Mundano sub signo valetudinarii Crucis Rubrae intacta servata — arx {castleName} omne tectum, porticum ligneam, et cellam Romanam integram custodit.',
    erasTitle: 'Quinque Strata Architecturae Arcis {castleName}',
    eras: [
      {
        era: 'Aetas I · Saeculum III p.Chr.n.',
        heading: 'Fundamenta Speculae Romanae, Horrea et Cisternae Pluviales',
        body: 'Fornices vivi lapidis sicci sub iugo excavati qui {shelteredChildrenCount} pueros infirmos tempore tyrannidis (1874–{revolutionYear}) familiasque bello mundano secundo profugas texerunt — adhuc valvas chalybeas in spiraculis cisternarum monstrantes quas Màster Caspar Ròca die {chernobylDetectDate} ante imbrem Chernobylensem obseravit.'
      },
      {
        era: 'Aetas II · Saeculum XI',
        heading: 'Tor Granda (Turris Magna stili Romanici)',
        body: 'Muri quadrati densissimi prospectum liberum ad occidentem versus saltum Baiovaricum et {checkpointDistanceKm} ad orientem supra convallem silvosam in Bohemiam praebentes.'
      },
      {
        era: 'Aetas III · Culmen MCCLX–MCCCXLVIII',
        heading: 'Tres Areae Gradatae et {curtainTowerCount} Turres Semirotundae',
        body: 'La Cort Bassa (Area Exterior), La Cort Mezana (Area Media pistrini et stabulorum), et La Cort Nòbla (Area Superior), porticibus ligneis ardesia tectis annorum 1380 cinctae.'
      },
      {
        era: 'Aetas IV · Saeculum XVI',
        heading: 'Oeci Renascentiae et Bibliotheca Tabularii {libraryVolumes} Voluminum',
        body: 'Laquearia laricina caelata, aula Bullae Aureae anni MCCLXXIV, atque {libraryVolumes} codices manuscripti et libri censuales cum Universitàld Nacionàld de Valdaura descripti.'
      },
      {
        era: 'Aetas V · Renovatio Anni MMIII',
        heading: 'Nova Domus Familiaris ex Lapide Calcareo Alpino in Pomario (PRIVÀLD)',
        body: 'In loco casae caementiciae anni MCMLIV rimosae et inhabitabilis exstructa, nova domus quattuor tabulatorum ex lapide polito et ardesia muris mediaevalibus concinit et per cuniculum subterraneum calefactum recta cum cellis Romanis iungitur.'
      }
    ],
    hoistTitle: 'Ars Sine Ullo Clavo: Pegma Scansorium {hoistHeightM} in Puteo Vinario Mediaevali',
    hoistBody:
      'Post cellam promptuariam Areae Mediae patet puteus quadratus verticalis {hoistShaftSizeM} saeculo XIII in saxo excisus ad dolia vini quernea in Aream Nobilem tollenda. Cum Magistro Lapicida Màster Caspar Ròca fabrisque voluntariis sociorum operata, Tutela Perfugii turrim liberam ex aluminio intra illum puteum posuit — duas sellas rotatas pariter per {hoistHeightM} ad Oecos Superiores et Tor Granda evehens ne uno quidem millimetro saxi mediaevalis terebrato.',
    treasuryTitle: 'La Galaria del Tesòr — Resignatio Fornicis Romani Anni {vaultSealedYear} ad {vitrineHeightCm}',
    treasuryBody:
      'Anno {vaultSealedYear} iuvenis Comes Aldricus et lapicidae Pieraltae saxa Romana quadrata CCCLX chilogrammatum libraverunt ut {vaultChestCount} arcas aureorum vasorum, diplomatum, et codicum pictorum a rapina belli absconderent. Mense Maio MMIII resignata, omnis supellex in La Galaria del Tesòr intra thecas vitreas munitas ad {vitrineHeightCm} inclinatas secundum vias latas {aisleWidthM} fulget — ita composita ut homines in sella rotata sedentes puerique primo obtutu fruantur.'
  },
  sanctuary: {
    seoTitle: 'Dies Lunae Sine Clathris et Vota Puerorum Stellae Aureae',
    seoDesc:
      'Menstrui Dies Lunae Sine Clathris (El Diluns Sensa Barreras) et receptiones privatae CCCLXV dierum pro pueris graviter aegrotantibus.',
    eyebrow: 'Puorta Sempre Avièrta · Viva Custodia Perfugii',
    title: 'Dies Lunae Sine Clathris et Vota Puerilia CCCLXV Dierum',
    lead:
      'Arx cuius titulus ideo tantum manet quod cives vallis pro {shelteredChildrenCount} pueris infirmis celatis omnia pericula subierunt, aditum facilem numquam posthabere potest.',
    mondayTitle: 'El Diluns Sensa Barreras (Menstruus Dies Lunae Quietus Sine Clathris)',
    mondaySchedule:
      'Primus Dies Lunae Cuiusque Mensis (Maio – Octobri, {barrierFreeHours}) + Secundus Dies Lunae Decembris ({adventSensoryHours})',
    mondayBody:
      'Dum secundus, tertius, et quartus dies Lunae ad opera fabrilia sonora, quietem ministrorum, et otium domesticum clauduntur, Primus Dies Lunae cuiusque mensis omnino gratis aperitur — ex Aerario Multarum {article7FineEur} Capitis VII totus sustentatus — hospitibus infirmis, sensibus delicatis, scholis specialibus, et militibus sociorum convalescentibus.',
    mondayFeatures: [
      'Ad {sensoryHourlyCap} tantum hospites ante inscriptos singulis horis temperatus ut areae, pegma {hoistHeightM}, et La Galaria del Tesòr placida maneant.',
      'Summum silentium sensuum: nulla vox per megaphona, nullae machinae siccatoriae strepentes, nullae serrae lapidariae, et lux lenis.',
      'Oecus Quietis proprius stragulis ponderatis, infusis herbarum calidis, et sedibus sublustribus iuxta Aream Mediam instructus.',
      'Secundo Die Lunae Decembris ({adventSensoryHours}): contemplatio vespertina fori Christkindlmarkt sine turba, sine musica clamosa, et sine luminibus vibrantibus.'
    ],
    wishTitle: 'Lex Stellae Aureae — {wishFoundationName} (Genavae)',
    wishBadge: 'CCCLXV Diebus Anni · Nulla Mora Exspectantium · Omnino Privatum et Gratuitum',
    wishBody:
      'Tempus nulli puero parcit. Cum societate Genavensi {wishFoundationName} (Francogallice: Fondation Étoile d’Or · Germanice: Stiftung Goldstern · Anglice: Golden Star Children’s Wish Foundation) nosocomiisque pediatricis per Europam coniuncti, {countFullTitle} eiusque familia arcem {castleName} quolibet anni die — etiam diebus Lunae operariis et media hieme — familiis puerorum gravissime aegrotantium aperiunt.',
    wishFeatures: [
      'Clausura omnino privata dum puer arcem lustrat: nulli diurnarii, nullae machinae photographicae externae, nulla turba, nullum pretium.',
      'Vectura honorifica €0 sine gradibus ex {capitalStation} — aut vectura medica privata recta a nosocomio vel deversorio ordinata.',
      'Transitus plenus lecticis et sellis rotatis electricis per cuniculum calcareum et pegma {hoistHeightM} usque ad La Galaria del Tesòr et Tor Granda.',
      'Salutatio benigna ab ipso {countFullTitle} eiusque propinquis, potio chocolatae calidae ex Pistrino, et numisma aeneum clavis Pieraltae.'
    ]
  },
  checkpoint: {
    seoTitle: 'Museum Memoriale Finium Belli Frigidi Checkpoint Delta',
    seoDesc:
      'Vise aream inspectionis occidentalem Belli Frigidi, portas Chernobylenses anni 1986, et tabularium Brod nad Lesy 1,5 km ab oriente arcis.',
    eyebrow: 'Sub Tutela Arcis {castleName} · {checkpointDistanceKm} ad Orientem · Aditus {tpvFareEur}',
    title: 'Museum Memoriale Finium Belli Frigidi Checkpoint Delta (Puorta d’Orient)',
    lead:
      'Tantum {checkpointDistanceKm} ad orientem arcis {castleName} in ipso limite Bohemico ({borderStation}, una statione gratuita traminis TPV Regio R1 a {villageStation}), Tutela Perfugii aream inspectionis occidentalem {preservedPlazaHa} intactam servat — testem loci ubi Europa libera munitionibus Brod nad Lesy ab anno MCMXLVIII ad MCMLXXXIX adversabatur.',
    framingNote:
      'Monitum Doctrinae Causa: Checkpoint Delta (Puorta d’Orient) et Brod nad Lesy sunt loca ficta ex fabula The Keys to Pieralta, ad veram historiam finium inter Germaniam et Bohemiam tempore Aulaei Ferrei composita.',
    toggleTitle: 'Compara Transitus: Custodia Annorum 1980 contra Museum Servatum Anni 2003',
    toggle1988Btn: 'Vide Statum Belli Frigidi (1988)',
    toggle2003Btn: 'Vide Aream Musei Servatam (2003)',
    caption1988:
      'Exeuntibus Annis 1980 (Ante Novembrem 1989): Tecta portorii Valdaurani armata, cellula legationis militaris NATO, longi ordines carrorum TIR, et turres orientales Brod nad Lesy trans pontem.',
    caption2003:
      'Museum Anni 2003 et Limes Apertus: Munitionibus orientalibus demolitis colles Bohemici virides patent, dum tecta occidentalia Valdaurae, portae anni 1986, et museum vitreum sine gradibus servantur.',
    exhibitsTitle: 'Quattuor Monumenta Sub Divo et in Pinacotheca (Ad {vitrineHeightCm} Oculorum Sedentium)',
    exhibits: [
      {
        kicker: 'Tectum I · Fortitudo Trans Limitem',
        heading: 'Lamina Traminis Libertatis Anni 1951 et Truncus Abietis Cavatus Anni 1983',
        body: 'Inspice laminam ferream machinae vaporariae Bohemicae mense Septembri 1951 velocitate 70 km/h in libertatem Valdaurae actae — iuxta ipsum truncum abietis cavatum quo artifex fidium cum filia septenni mense Novembri 1983 incolumis evasit.'
      },
      {
        kicker: ' Margo Pontis · Vigilia NATO',
        heading: 'Linea Granitica {tankStandOffM} Mensis Augusti 1968 et Cellula NATO',
        body: ' Transi lineam candidam ex lapide granitico signantem ubi currus loricati Foederis Varsoviensis {tankStandOffM} ante solum Valdauranum mense Augusto 1968 constiterunt dum MCCCC cives intra {castleName} tegebantur, iuxta restitutam stationem observatoriam US / UK / FR / CA NATO.'
      },
      {
        kicker: 'Tectum II · {chernobylDetectDate}',
        heading: 'Portae Scintillationis Carrorum Onerariorum Chernobylenses',
        body: 'Consiste sub ipsis arcubus detectoriis qui media nocte die {chernobylDetectDate} iodo-131 et caesio-137 recenti in columellis aeris carrorum TIR haerente sonuerunt — physicos Valdauranos multis horis ante Europam septentrionalem monentes.'
      },
      {
        kicker: 'Aedes Vitrea Musei · Veritas Limitis Incorrupta',
        heading: 'Tabularium Zonae Mortiferae Brod nad Lesy ({formerEasternComplexHa} Demolita)',
        body: 'In thecis {vitrineHeightCm} ad oculos sedentium propositae, imagines aeriae et tabulae ostendunt quomodo limes orientalis ad ipsos cives suos includendos exstructus sit: {ghostVillagesCount} vici Bohemici solo aequati, fasciae harenae rastellatae, caveae ferriviariae {railCageWaitMin}, et zona fallax {falseBorderZone}.'
      }
    ],
    transitNoteTitle: 'Aditus ad Stationem Delta ex Arce {castleName} ({tpvFareEur} Gratuitus)',
    transitNoteBody:
      'Aditus tam ad tecta sub divo servata quam ad aedem vitream musei toto anno {tpvFareEur} patet. Descende autoraeda gratuita C1 ab arce {castleName} ad {villageStation}, deinde tramine TPV Regio R1 unam stationem ad orientem (tribus minutis) recta ad {borderStation} vehere — ubi thecae {vitrineHeightCm}, formae aeneae tactiles, et latrinae aptatae praesto sunt.'
  }
};
