/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/locales/fr.mjs
 * Property: https://pieralta.raggiesoft.com (Co-Official European French `fr-FR`)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   Master **European French (`fr-FR`)** visitor and museum guide for
 *   `Castèld de Pieralta` and the `Checkpoint Delta` Cold War Border Memorial
 *   Museum & Preserve, AND automatic inheritance parent for `fr-ca.mjs`!
 * ============================================================================
 */

export const FR_FR = {
  meta: {
    siteName: 'Castèld de Pieralta',
    siteTagline: 'Puorta Sempre Avièrta · Forteresse-Sanctuaire Allodiale & Musée',
    fictionalRibbon:
      'Portail touristique littéraire — Castèld de Pieralta, Republica de Valdaura et Checkpoint Delta sont des lieux fictifs du roman The Keys to Pieralta de Michael Ragsdale (Ocean View Archives), ancrés avec respect dans l’histoire européenne réelle.',
    switchBannerLabel: 'Consultation en Valdauràn (langue nationale). Changer en un clic :',
    countLocaleBadge:
      'Les guides en anglais nord-américain (EN-US / EN-CA) et en français canadien (FR-CA) sont publiés à la demande personnelle de Cuont Benedìt Pier de Valbrun.',
    footerSummary:
      'Guide officiel des visiteurs de Castèld de Pieralta, La Galaria del Tesòr, des Lundis sans barrières, des vœux pédiatriques de Fondaziòn Estèla d’Aur et du musée-mémorial de Checkpoint Delta.',
    fictitiousNotice:
      'Mentions de licence et d’entités fictives : Le code source est sous licence MIT ; les textes, termes valdaurans et illustrations originales sont sous licence CC BY-SA 4.0. Castèld de Pieralta, Republica de Valdaura, Casa de Valbrun, Cuont Benedìt Pier de Valbrun, Laurenz Sèra, Màster Caspar Ròca, Fondaziòn Estèla d’Aur, TPV et Checkpoint Delta sont des œuvres de fiction créées par Michael P. Ragsdale.'
  },
  nav: {
    home: 'Forteresse-Sanctuaire',
    visit: 'Préparer sa visite',
    castle: '5 Époques & Trésor',
    sanctuary: 'Sans barrières & Vœux',
    checkpoint: 'Musée Checkpoint Delta',
    republicCta: 'République de Valdaure',
    bookCta: 'Lire le roman',
    lampLight: 'Jour',
    lampAuto: 'Auto',
    lampDark: 'Soir'
  },
  home: {
    seoTitle: 'Castèld de Pieralta — Guide officiel du château & musée',
    seoDesc:
      'Préparez votre visite sans marches à Castèld de Pieralta, La Galaria del Tesòr, aux Lundis sans barrières et au musée Checkpoint Delta.',
    eyebrow: 'Sanctuaire 100 % Sans Tabac · Sans Marches depuis {capitalStation} · Navette C1 Gratuite',
    heroTitle: 'La forteresse-sanctuaire médiévale la mieux préservée d’Europe',
    heroLead:
      'Dressé sur un éperon calcaire de {cliffHeightM} au cœur de {castleAreaHa} de forêt alpine — loin de toute autoroute — {castleName} dévoile cinq époques architecturales intactes, les vitrines à {vitrineHeightCm} de La Galaria del Tesòr, un ascenseur de {hoistHeightM} installé sans percer la pierre et le musée-mémorial de Checkpoint Delta à {checkpointDistanceKm} à l’est.',
    ctaPlanVisit: 'Horaires, visites guidées & navette C1',
    ctaTreasury: '5 Époques & La Galaria del Tesòr',
    ctaCheckpoint: 'Musée de la Guerre froide Checkpoint Delta',
    highlightsTitle: 'Quatre lieux d’exception réunis sous une même fondation',
    highlights: [
      {
        kicker: 'Étape obligatoire n° 1 · Sanctuaire national sacré',
        title: 'El Memoriàld de las Lanternas Scuras',
        body: 'Chaque visite débute en silence devant {martyrLanternCount} lanternes de bronze éteintes placées à {lanternHeightCm} à hauteur de regard assis près de la flamme éternelle — en mémoire des martyrs de 1886 qui sauvèrent {shelteredChildrenCount} enfants handicapés.',
        linkText: 'Règles de recueillement & visites guidées',
        href: '/visit'
      },
      {
        kicker: 'Voûte de {vaultSealedYear} ouverte · Ascenseur de {hoistHeightM}',
        title: 'La Galaria del Tesòr & ascenseur du monte-vin',
        body: 'Admirez les {vaultChestCount} coffres scellés avant la Seconde Guerre mondiale dans des vitrines inclinées à {vitrineHeightCm}, puis empruntez l’ascenseur double fauteuil autoportant jusqu’au donjon Tor Granda.',
        linkText: 'Parcourir les cinq époques du château',
        href: '/castle-and-treasury'
      },
      {
        kicker: 'Douceur sensorielle · Vœux d’enfants 365 jours/an',
        title: 'Lundis sans barrières & {wishFoundationName}',
        body: 'Chaque premier lundi du mois offre une visite calme et gratuite financée par le fonds de l’Article 7, tandis que les familles d’un enfant gravement malade sont reçues en privé toute l’année.',
        linkText: 'Accessibilité & vœux Étoile d’Or',
        href: '/sanctuary'
      },
      {
        kicker: '{checkpointDistanceKm} à l’est · Frontière tchèque',
        title: 'Musée-mémorial de la Guerre froide Checkpoint Delta',
        body: 'Géré par {castleName} à {borderStation} (un arrêt gratuit de train TPV depuis le village), préservant l’esplanade ouest de 1948–1989, le poste OTAN et les portiques de Tchernobyl ({chernobylDetectDate}).',
        linkText: 'Explorer le musée Checkpoint Delta',
        href: '/checkpoint-delta'
      }
    ],
    quickFactsTitle: 'Repères pratiques en un coup d’œil',
    quickFacts: [
      { label: 'Saison principale', value: '{mainSeasonSpan}', detail: 'Mar.–Dim. {mainSeasonHours} · Visite guidée obligatoire' },
      { label: 'Train TPV + Navette C1', value: '{tpvFareEur} Gratuit', detail: '{capitalTrainMin} depuis {capitalStation} + {routeC1RideMin} de bus surbaissé' },
      { label: 'Parking en vallée', value: '{remoteParkingEur} Dissuasif', detail: 'Voiture déconseillée afin de préserver la crête boisée' },
      { label: 'Charte d’air pur', value: '100 % Sans Tabac', detail: 'Zéro tabac ni vapotage dans toutes les cours et terrasses' }
    ]
  },
  visit: {
    seoTitle: 'Préparer sa visite, Étape n° 1 & navette gratuite C1',
    seoDesc:
      'Horaires de Castèld de Pieralta, recueillement obligatoire à El Memoriàld, navette gratuite TPV C1 face au parking à 25 € et Salon de thé du Four.',
    eyebrow: 'Calendrier à Deux Horloges · Visites guidées uniquement · 100 % Sans Tabac',
    title: 'Préparer votre visite à {castleName}',
    lead:
      'Parce que {castleName} est à la fois le monument le plus sacré de Valdaure et la demeure privée allodiale de {countFullTitle} et de sa famille, l’accueil du public suit un calendrier précis accompagné de guides quadrilingues certifiés.',
    calendarTitle: 'Calendrier saisonnier d’ouverture',
    seasons: [
      {
        badge: 'Saison principale · {mainSeasonSpan}',
        heading: 'Mardi – Dimanche ({mainSeasonHours})',
        hours: 'Fermé chaque lundi pour l’entretien de la pierre, le repos de l’équipe et la vie familiale — sauf le Premier Lundi sans barrières ({barrierFreeHours}).',
        notes: 'Accès uniquement avec un guide certifié en valdauran, anglais, allemand ou français. Les portes de chêne marquées PRIVÀLD restent strictement privées.'
      },
      {
        badge: 'Temps de l’Avent · Quatre week-ends de décembre',
        heading: 'Christkindlmarkt alpin (La Cort Bassa & La Cort Mezana)',
        hours: 'Vendredis, samedis et dimanches jusqu’au 23 décembre + Avant-première sensorielle le deuxième lundi ({adventSensoryHours}).',
        notes: 'Chalets d’artisans, pâtisseries chaudes et cidre chaud aux épices sans alcool dans les cours Basse et Médiane sans marches.'
      },
      {
        badge: 'Fermeture hivernale · {winterLockupSpan}',
        heading: 'Clôture hivernale & conservation',
        hours: 'Fermé au tourisme général durant les fortes neiges alpines.',
        notes: 'Demeure ouvert 365 jours par an sur demande médicale privée pour les enfants accompagnés par {wishFoundationName}.'
      }
    ],
    stopOneTitle: 'Étape obligatoire n° 1 : Recueillement à El Memoriàld de las Lanternas Scuras',
    stopOneInscription: 'SILENCI E RESPÈT — FOTOGRAFIAS INTERDITAS',
    stopOneBody:
      'Avant d’accéder aux cours hautes ou à La Galaria del Tesòr, chaque groupe observe un silence complet dans le cloître bas abritant les {martyrLanternCount} lanternes de bronze éteintes ({lanternHeightCm}) et la flamme éternelle — équivalent civique de la Tombe du Soldat inconnu. Toute photographie, conversation bruyante ou moquerie envers une personne handicapée entraîne l’expulsion immédiate au titre de l’Article 7 sans remboursement (ainsi qu’une amende municipale immédiate de {article7FineEur}), intégralement reversée aux Lundis sans barrières.',
    gettingHereTitle: 'Comment venir : train TPV & navette C1 gratuits face au parking à {remoteParkingEur}',
    gettingHereLead:
      'Laissez la voiture : le train électrique et la navette surbaissée C1 sont plus rapides, de plain-pied et entièrement gratuits.',
    arrivalOptions: [
      {
        badge: 'Recommandé · 100 % Sans Marches',
        title: 'Train TPV Regio R1 + Navette surbaissée Ligne C1',
        price: '{tpvFareEur} Gratuit dans tout le pays',
        summary: 'Empruntez le TPV Regio R1 ({capitalTrainMin} depuis {capitalStation}) jusqu’à {villageStation}, traversez 6 mètres sur le même quai plat et montez à bord de la navette C1 ({routeC1RideMin} à travers la forêt jusqu’à Puorta Principàld ; service {routeC1Hours}, jusqu’à {routeC1WeekendEnd} ven./sam.).'
      },
      {
        badge: 'Fortement déconseillé · Fond de vallée',
        title: 'Parking touristique éloigné en fond de vallée',
        price: '{remoteParkingEur} Tarif dissuasif',
        summary: 'Les voitures particulières sont interdites sur l’éperon forestier. Les automobilistes doivent acquitter {remoteParkingEur} en vallée puis emprunter la même navette gratuite C1.'
      }
    ],
    diningTitle: 'Salon de thé du Four du XIIIe siècle & Boutique des Écuries',
    diningBody:
      'Installé dans l’ancien fournil de La Cort Mezana, notre Salon de thé de plain-pied propose pâtisseries alpines, pain frais, infusions et cidre chaud aux pommes sans alcool. Juste à côté, la Boutique des Écuries offre des éditions quadrilingues et la célèbre boîte en laiton gaufré Koko-Kapsel de chocolat chaud. Conformément à la charte de santé de {countFullTitle}, l’ensemble des {castleAreaHa} du domaine est 100 % sans tabac et sans alcool aux heures d’ouverture.'
  },
  castle: {
    seoTitle: 'Cinq époques, ascenseur de 18 m & La Galaria del Tesòr',
    seoDesc:
      'Découvrez cinq époques intactes sur 7,2 hectares, l’ascenseur de 18 m sans perçage et les 42 coffres romains exposés à 75 cm de hauteur.',
    eyebrow: '{castleAreaHa} sur un éperon de {ridgeLengthM} · Zéro ruine de guerre',
    title: 'Cinq époques architecturales & La Galaria del Tesòr',
    lead:
      'Étendu entre 1260 et 1348 jusqu’à devenir la plus vaste forteresse d’Europe — et épargné par les bombardements grâce à sa protection Croix-Rouge — {castleName} conserve intacts chaque toiture, chaque hourd de bois et chaque cave romaine.',
    erasTitle: 'Les cinq strates historiques de {castleName}',
    eras: [
      {
        era: 'Époque I · IIIe siècle apr. J.-C.',
        heading: 'Fondations romaines, greniers & citernes d’eau de pluie',
        body: 'Voûtes sèches taillées dans le roc ayant abrité {shelteredChildrenCount} enfants handicapés sous la dictature de 1874–{revolutionYear} — dotées encore des clapets en acier inoxydable posés par Màster Caspar Ròca le {chernobylDetectDate} avant la pluie de Tchernobyl.'
      },
      {
        era: 'Époque II · XIe siècle',
        heading: 'Tor Granda (Le grand donjon roman)',
        body: 'Murailles de pierre de taille dominant la passe de Bavière à l’ouest et la vallée forestière vers la Bohême à {checkpointDistanceKm} à l’est.'
      },
      {
        era: 'Époque III · Apogée 1260–1348',
        heading: 'Trois cours gothiques étagées & {curtainTowerCount} tours en D',
        body: 'La Cort Bassa (basse-cour), La Cort Mezana (fournil & écuries) et La Cort Nòbla (cour d’honneur), ceintes de hourds couverts d’ardoise des années 1380.'
      },
      {
        era: 'Époque IV · XVIe siècle',
        heading: 'Salles d’apparat Renaissance & Bibliothèque de {libraryVolumes} volumes',
        body: 'Plafonds à caissons de mélèze, salle de la Bulle d’Or de {goldenBullYear} et {libraryVolumes} manuscrits et registres anciens.'
      },
      {
        era: 'Époque V · Renouveau 2003',
        heading: 'La nouvelle résidence du verger de la poterne en calcaire alpin (PRIVÀLD)',
        body: 'Remplaçant un petit pavillon en parpaings de 1954 humide et inhabitable, la nouvelle résidence familiale sur quatre niveaux en pierre de taille et ardoise s’intègre à la courtine médiévale et rejoint directement les caves romaines par un tunnel souterrain.'
      }
    ],
    hoistTitle: 'Génie sans perçage : l’ascenseur de {hoistHeightM} dans le puits monte-vin médiéval',
    hoistBody:
      'Derrière le cellier de La Cort Mezana s’élève une gaine verticale de {hoistShaftSizeM} taillée au XIIIe siècle pour hisser les fûts de vin vers la Cour noble. Avec Màster Caspar Ròca et des techniciens aéronautiques bénévoles, la Fondation y a logé un ascenseur vitré autoportant en aluminium accueillant deux fauteuils roulants côte à côte sur {hoistHeightM} jusqu’aux salles d’apparat et à Tor Granda — sans percer un seul millimètre de pierre médiévale.',
    treasuryTitle: 'La Galaria del Tesòr — Les {vaultChestCount} coffres de {vaultSealedYear} à {vitrineHeightCm}',
    treasuryBody:
      'En {vaultSealedYear}, le jeune Cuont Aldric scella {vaultChestCount} coffres de reliquaires d’or, chartes impériales et manuscrits derrière des blocs romains de 360 kilogrammes. Ouverte en mai 2003, la collection rayonne dans La Galaria del Tesòr au sein de vitrines inclinées à {vitrineHeightCm} bordant des allées de {aisleWidthM} — offrant aux visiteurs en fauteuil roulant et aux enfants la ligne de regard principale.'
  },
  sanctuary: {
    seoTitle: 'Lundis sans barrières & vœux pédiatriques Étoile d’Or',
    seoDesc:
      'Lundis sans barrières en douceur sensorielle et visites privées 365 jours/an de la Fondation Étoile d’Or pour enfants gravement malades.',
    eyebrow: 'Puorta Sempre Avièrta · Sanctuaire vivant',
    title: 'Lundis sans barrières & vœux pédiatriques 365 jours par an',
    lead:
      'Une forteresse dont le titre unique survit parce que toute une vallée risqua sa vie pour {shelteredChildrenCount} enfants handicapés place l’accueil universel au premier rang.',
    mondayTitle: 'El Diluns Sensa Barreras (Lundis mensuels en calme sensoriel)',
    mondaySchedule:
      'Premier lundi de chaque mois (mai – octobre, {barrierFreeHours}) + Deuxième lundi de décembre ({adventSensoryHours})',
    mondayBody:
      'Tandis que les autres lundis restent fermés pour la taille de pierre, le repos hebdomadaire de l’équipe et la vie familiale, le premier lundi de chaque mois ouvre à 0 € — financé à 100 % par le fonds de l’Article 7 ({article7FineEur}) — pour les visiteurs handicapés, les personnes neurodivergentes, les classes spécialisées et les blessés.',
    mondayFeatures: [
      'Jauge limitée à {sensoryHourlyCap} visiteurs inscrits par heure afin de préserver la sérénité des cours, de l’ascenseur de {hoistHeightM} et du Trésor.',
      'Protocole sensoriel strict : aucune annonce par haut-parleur, aucun sèche-mains électrique, aucun chantier bruyant et éclairage doux indirect.',
      'Salon de calme et de décompression équipé de couvertures lestées, tisanes chaudes et fauteuils reposants près de La Cort Mezana.',
      'Deuxième lundi de décembre ({adventSensoryHours}) : découverte paisible au crépuscule du Christkindlmarkt sans musique amplifiée ni lumières clignotantes.'
    ],
    wishTitle: 'Le Protocole Étoile d’Or — {wishFoundationName} / Fondation Étoile d’Or (Genève)',
    wishBadge: '365 jours par an · Aucune liste d’attente · 100 % Privé & Gratuit',
    wishBody:
      'Le temps n’attend aucun enfant. En partenariat avec la {wishFoundationName} (Fondation Étoile d’Or, Genève) et les services d’oncologie et de soins palliatifs pédiatriques d’Europe, {countFullTitle} et sa famille ouvrent {castleName} n’importe quel jour de l’année — même au cœur de l’hiver — pour toute famille accompagnant un enfant en fin de vie.',
    wishFeatures: [
      'Privatisation complète du sanctuaire durant la visite : zéro presse, zéro photographe, zéro foule et gratuité intégrale.',
      'Accueil VIP à 0 € à {capitalStation} — ou transport médicalisé privé porte-à-porte à 0 € depuis l’hôpital ou l’hôtel.',
      'Accès intégral pour civières médicales et fauteuils électriques par le tunnel souterrain et l’ascenseur de {hoistHeightM} jusqu’à Tor Granda.',
      'Accueil personnel par {countFullTitle} et les siens, chocolat chaud du Four et médaillon-clé en laiton de Pieralta remis en souvenir à l’enfant.'
    ]
  },
  checkpoint: {
    seoTitle: 'Musée-mémorial de la Guerre froide Checkpoint Delta',
    seoDesc:
      'Visitez l’esplanade ouest préservée de Checkpoint Delta, les portiques de Tchernobyl de 1986 et les archives de Brod nad Lesy à 1,5 km du château.',
    eyebrow: 'Géré par la Fondation {castleName} · {checkpointDistanceKm} à l’est · Entrée {tpvFareEur}',
    title: 'Musée-mémorial de la Guerre froide Checkpoint Delta (Puorta d’Orient)',
    lead:
      'À seulement {checkpointDistanceKm} à l’est de {castleName} sur la frontière tchèque ({borderStation}, un arrêt gratuit de TPV Regio R1 depuis {villageStation}), la Fondation préserve intacts les {preservedPlazaHa} de l’esplanade occidentale de Checkpoint Delta — là où l’Europe démocratique fit face au complexe fortifié de Brod nad Lesy de 1948 à 1989.',
    framingNote:
      'Repère pédagogique : Checkpoint Delta (Puorta d’Orient) et Brod nad Lesy sont des lieux frontaliers fictifs du roman The Keys to Pieralta, inspirés de l’histoire réelle du Rideau de fer entre la Bavière et la Tchécoslovaquie.',
    toggleTitle: 'Comparer le passage : Veille de Guerre froide (1988) vs Mémorial préservé (2003)',
    toggle1988Btn: 'Voir le poste en 1988',
    toggle2003Btn: 'Voir le musée préservé en 2003',
    caption1988:
      'Fin des années 1980 (avant novembre 1989) : auvents douaniers valdaurans, poste allié OTAN, files de camions TIR et miradors fortifiés de Brod nad Lesy de l’autre côté du pont.',
    caption2003:
      'Mémorial préservé en 2003 : les fortifications de l’Est ont laissé place aux collines boisées de Bohême, tandis que les auvents ouest, les portiques de 1986 et le pavillon vitré sans marches restent ouverts à tous.',
    exhibitsTitle: 'Quatre parcours permanents en plein air & en galerie ({vitrineHeightCm})',
    exhibits: [
      {
        kicker: 'Auvent 1 · Franchir la ligne',
        heading: 'La plaque du « Train de la Liberté » (1951) & la grume d’épicéa évidée (1983)',
        body: 'Observez la plaque en fonte de la locomotive à vapeur tchécoslovaque passée à 70 km/h en septembre 1951 vers la Valdaure — exposée aux côtés du tronc d’épicéa évidé qui sauva un luthier et sa fille de sept ans en novembre 1983.'
      },
      {
        kicker: 'Tablier du pont · Veille OTAN',
        heading: 'La ligne blanche des {tankStandOffM} d’août 1968 & le poste OTAN',
        body: 'Franchissez le repère de granit blanc marquant l’arrêt des chars du Pacte de Varsovie à {tankStandOffM} du sol valdauran en août 1968 tandis que 1 400 voyageurs trouvaient refuge à {castleName}, devant le poste allié OTAN (US / UK / FR / CA).'
      },
      {
        kicker: 'Auvent 2 · {chernobylDetectDate}',
        heading: 'Les portiques de détection de Tchernobyl sur poids lourds TIR',
        body: 'Passez sous les portiques à scintillation d’origine qui détectèrent à minuit le {chernobylDetectDate} l’iode-131 et le césium-137 fixés sur les filtres à air de camions express de l’Est — plusieurs heures avant l’Europe du Nord.'
      },
      {
        kicker: 'Pavillon vitré · Réalité frontalière sans fard',
        heading: 'L’ancienne zone interdite démolie de Brod nad Lesy ({formerEasternComplexHa})',
        body: 'Dans des vitrines à {vitrineHeightCm}, photographies aériennes et cartes montrent comment le barrage oriental enfermait ses propres citoyens : {ghostVillagesCount} villages de Bohême rasés, bandes de sable ratissées, cage ferroviaire de {railCageWaitMin} et « fausse frontière » piégée sur {falseBorderZone}.'
      }
    ],
    transitNoteTitle: 'Rejoindre Checkpoint Delta depuis {castleName} ({tpvFareEur} Gratuit)',
    transitNoteBody:
      'L’accès aux auvents extérieurs et au pavillon vitré de plain-pied est à {tpvFareEur} toute l’année. Prenez la navette gratuite C1 depuis {castleName} jusqu’à {villageStation}, puis le train TPV Regio R1 un seul arrêt vers l’est (3 minutes) jusqu’à {borderStation}.'
  }
};
