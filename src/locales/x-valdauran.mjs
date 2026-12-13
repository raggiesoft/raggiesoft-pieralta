/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/locales/x-valdauran.mjs
 * Property: https://pieralta.raggiesoft.com (Native Valdauràn Sanctuary Guide)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   100% Native **Valdauràn (`x-valdauran`)** visitor and museum guide that
 *   renders by default in `<body>` on `/` (with English OpenGraph share cards)
 *   and powers `/x-valdauran` (with native Valdauràn OpenGraph share cards).
 *   Linted automatically against our 6-rule sound-shift & grave-accent laws!
 * ============================================================================
 */

export const X_VALDAURAN = {
  meta: {
    siteName: 'Castèld de Pieralta',
    siteTagline: 'Puorta Sempre Avièrta · Fortalesa Santuari Allodiàlda e Musèu',
    fictionalRibbon:
      'Portàld de Visita Literari — Castèld de Pieralta, Republica de Valdaura e Checkpoint Delta sòn de luòcs fictìus del romàn The Keys to Pieralta de Michael Ragsdale (Ocean View Archives), inspiràlds amb respèt de l’istòria europèa.',
    switchBannerLabel: 'Navigàtz en Valdauràn (lengua nacionàlda). Cambiàr en un clic :',
    countLocaleBadge:
      'Els guidas de visita en anglés nòrd-americàn (EN-US / EN-CA) e francés canadjàn (FR-CA) sòn publicàlds a la demanda personàlda de Cuont Benedìt Pier de Valbrun.',
    footerSummary:
      'Guida oficiàld de visita de Castèld de Pieralta, La Galaria del Tesòr, els Diluns Sensa Barreras, els vòts pediatrìcs de Fondaziòn Estèla d’Aur e el Musèu Memoriàld de Checkpoint Delta.',
    fictitiousNotice:
      'Avìs de Licéncia e d’Entitàlds Fictivas : El còdi fuont ès jos licéncia MIT ; la pròsa, el lexìc valdauràn e las illustraciòns sòn jos licéncia CC BY-SA 4.0. Castèld de Pieralta, Republica de Valdaura, Casa de Valbrun, Cuont Benedìt Pier de Valbrun, Laurenz Sèra, Màster Caspar Ròca, Fondaziòn Estèla d’Aur, TPV e Checkpoint Delta sòn d’òbras de ficziòn creadas per Michael P. Ragsdale.'
  },
  nav: {
    home: 'Fortalesa Santuari',
    visit: 'Preparàr la Visita',
    castle: '5 Epòcas e Tesòr',
    sanctuary: 'Sensa Barreras e Vòts',
    checkpoint: 'Musèu Checkpoint Delta',
    republicCta: 'Republica de Valdaura',
    bookCta: 'Legìr el Romàn',
    lampLight: 'Dzòrn',
    lampAuto: 'Auto',
    lampDark: 'Noit'
  },
  home: {
    seoTitle: 'Castèld de Pieralta — Guida Oficiàld del Santuari e Musèu',
    seoDesc:
      'Preparàtz vòstra visita sensa escalèrs a Castèld de Pieralta, La Galaria del Tesòr, els Diluns Sensa Barreras e Checkpoint Delta.',
    eyebrow: 'Santuari 100 % Sensa Tabàc · Sensa Escalèrs Dempuèi {capitalStation} · Naveta Gratuita C1',
    heroTitle: 'La Fortalesa Santuari Medievàlda Mièlhs Preservada d’Euròpa',
    heroLead:
      'Sus un esperòn calcari de {cliffHeightM} e {castleAreaHa} de bòsc alpìn — luènh de tota autostrada — {castleName} acuèld els visitaires a travèrs cinc epòcas intactas, las vitrinas a {vitrineHeightCm} de La Galaria del Tesòr, un ascensuor de {hoistHeightM} sensa un sol pern foràld dins la piera e el Musèu Memoriàld de Checkpoint Delta a {checkpointDistanceKm} a l’èst.',
    ctaPlanVisit: 'Oraris, Visitas Guidadas e Naveta C1',
    ctaTreasury: '5 Epòcas e La Galaria del Tesòr',
    ctaCheckpoint: 'Musèu Checkpoint Delta',
    highlightsTitle: 'Quatre Luòcs d’Excepziòn Jos una Sola Fundaziòn',
    highlights: [
      {
        kicker: 'Arrèst Obligatòri n° 1 · Santuari Nacionàld Sacràld',
        title: 'El Memoriàld de las Lanternas Scuras',
        body: 'Cada visita comenza en silenci davant {martyrLanternCount} lanternas de bronze scuras a {lanternHeightCm} d’autuor al costàld de la flama etèrna — en memòria dels martìrs de 1886 que salvèron {shelteredChildrenCount} enfants andicapàlds.',
        linkText: ' Règlas de Respèt e Visitas Guidadas',
        href: '/visit'
      },
      {
        kicker: 'Vòuta de {vaultSealedYear} Dessegelada · Ascensuor de {hoistHeightM}',
        title: 'La Galaria del Tesòr e Ascensuor del Puja-Vin',
        body: 'Admiràtz els {vaultChestCount} còfres amagàlds avans la Segonda Guèrra Mondiàlda dins de vitrinas inclinadas a {vitrineHeightCm}, puèi montàtz en cadièra de ròdas fins a Tor Granda.',
        linkText: 'Exploràr las Cinc Epòcas',
        href: '/castle-and-treasury'
      },
      {
        kicker: 'Calma Sensoriàlda · Vòts Pediatrìcs 365 Dzòrns',
        title: 'El Diluns Sensa Barreras e {wishFoundationName}',
        body: 'Cada primièr diluns del mes ès 100 % gratuìt e silenciós gràcias al fons de l’Article 7, mentre que las familhas amb un enfant grèvamènt malaut recebon una visita privada cada dzòrn de l’an.',
        linkText: 'Accessibilitàld e Vòts Estèla d’Aur',
        href: '/sanctuary'
      },
      {
        kicker: '{checkpointDistanceKm} a l’Èst · Fruntiera Checa',
        title: 'Musèu Memoriàld de la Guèrra Freda Checkpoint Delta',
        body: 'Administràld per {castleName} a {borderStation} (un arrèst gratuìt de tren TPV), consèrva intactes els auvents oèst de 1948–1989, el pòste OTAN e els portìcs de Tchernòbil ({chernobylDetectDate}).',
        linkText: 'Visitàr Checkpoint Delta',
        href: '/checkpoint-delta'
      }
    ],
    quickFactsTitle: 'Informaziòns Clau de Visita',
    quickFacts: [
      { label: 'Sasòn Principàlda', value: '{mainSeasonSpan}', detail: 'Dimars–Dimenge {mainSeasonHours} · Visita guidada obligatòria' },
      { label: 'Tren TPV + Autobùs C1', value: '{tpvFareEur} Gratuìt', detail: '{capitalTrainMin} dempuèi {capitalStation} + {routeC1RideMin} de naveta C1' },
      { label: 'Estazionamènt de Vald', value: '{remoteParkingEur} Dissuasìu', detail: 'Veituras desconselhadas per protegìr la crèsta boscosa' },
      { label: 'Aire Pùr del Santuari', value: '100 % Sensa Tabàc', detail: 'Zèro tabàc ni vaporizaduor dins totas las corts e terrassas' }
    ]
  },
  visit: {
    seoTitle: 'Preparàr la Visita, Arrèst n° 1 e Naveta Gratuita C1',
    seoDesc:
      'Oraris de Castèld de Pieralta, silenci sacra a El Memoriàld, naveta gratuita TPV C1 contra estazionamènt a 25 € e Salon de Tè del Forn.',
    eyebrow: 'Calendari a Doas Orlòtges · Visitas Guidadas · 100 % Sensa Tabàc',
    title: 'Preparàr Vòstra Visita a {castleName}',
    lead:
      'Coma {castleName} ès al còp el monumènt mai sacra de Valdaura e la demòra privada allodiàlda de {countFullTitle} e de sa familha, las visitas seguìsson un calendari clar amb de guidas quadrilingües certificàlds.',
    calendarTitle: 'Calendari Sasonièr d’Obertura',
    seasons: [
      {
        badge: 'Sasòn Principàlda · {mainSeasonSpan}',
        heading: 'Dimars – Dimenge ({mainSeasonHours})',
        hours: 'Barràld cada diluns per l’entreten de la piera, el repaus de l’equipa e la vida familhàlda — levàld el Primièr Diluns Sensa Barreras ({barrierFreeHours}).',
        notes: 'Visitas unicamènt amb un guida certificàld en valdauràn, anglés, alemànd o francés. Las puortas marcadas PRIVÀLD demòran estricamènt privadas.'
      },
      {
        badge: 'Sasòn d’Avènt · Quatre Caps de Setmana de Decembre',
        heading: 'Christkindlmarkt Alpìn (La Cort Bassa e La Cort Mezana)',
        hours: 'Divendres, dissabtes e dimenges fins al 23 de decembre + Avans-Primièra Sensoriàlda el segond diluns ({adventSensoryHours}).',
        notes: 'Cabanas d’artesàns, pastissarias caudas e cidre de poma especiàld sensa alcòl dins las corts accessibles.'
      },
      {
        badge: 'Barradura d’Ivèrn · {winterLockupSpan}',
        heading: 'Santuari d’Ivèrn e Conservaziòn',
        hours: 'Barràld al torisme generàld pendent las grandas nèus.',
        notes: 'Demòra avièrt 365 dzòrns l’an en privàld per las familhas d’enfants acompanhàlds per {wishFoundationName}.'
      }
    ],
    stopOneTitle: 'Arrèst Obligatòri n° 1 : Recuelhemènt a El Memoriàld de las Lanternas Scuras',
    stopOneInscription: 'SILENCI E RESPÈT — FOTOGRAFIAS INTERDITAS',
    stopOneBody:
      'Avans de montàr a las corts nautas o a La Galaria del Tesòr, cada grop s’arrèsta en silenci davant las {martyrLanternCount} lanternas de bronze scuras a {lanternHeightCm} e la flama etèrna. Tota fotografia, brùch irrespectuós o moqueria envers una persona andicapada entraina l’expulsiòn immediata jos l’Article 7 Constitucionàld sensa cap remborsamènt (amb una emenda municipàlda de {article7FineEur}), reversada a 100 % als Diluns Sensa Barreras.',
    gettingHereTitle: 'Venìr al Castèld : Tren TPV e Autobùs C1 Gratuìts contra {remoteParkingEur} d’Estazionamènt',
    gettingHereLead:
      'Laissàtz la veitura : el tren electrìc e la naveta surbaissada C1 sòn mai rapìds, sensa escalèrs e 100 % gratuìts.',
    arrivalOptions: [
      {
        badge: 'Recomandàld · 100 % Sensa Escalèrs',
        title: 'Tren TPV Regio R1 + Naveta Surbaissada Linha C1',
        price: '{tpvFareEur} Gratuìt en Tota Valdaura',
        summary: 'Prenètz el TPV Regio R1 ({capitalTrainMin} dempuèi {capitalStation}) fins a {villageStation}, traversàtz 6 mètres sul meteis quai plàn e montàtz dins l’autobùs C1 ({routeC1RideMin} pel bòsc fins a Puorta Principàld ; servici {routeC1Hours}, {routeC1WeekendEnd} div./diss.).'
      },
      {
        badge: 'Fòrtamènt Desconselhàld · Fons de Vald',
        title: 'Estazionamènt Remòt de Fons de Vald',
        price: '{remoteParkingEur} Tarifa Dissuasiva',
        summary: 'Las veituras privadas sòn interditas sus la crèsta del castèld. Els automobilistas devon pagàr {remoteParkingEur} en bas e prene la meteissa naveta gratuita C1.'
      }
    ],
    diningTitle: 'Salon de Tè del Forn del Siègle XIII e Botiga de las Escudarias',
    diningBody:
      'Dins l’anciàn forn de La Cort Mezana, nòstre Salon de Tè sèrv de pastissarias alpinas, de pan caud, de tisanas e de cidre caud de poma sensa alcòl. A costàld, la Botiga de las Escudarias propausa la celèbra boita en laitòn embotìld Koko-Kapsel de xocolata cauda. En acòrd amb la carta de santàld de {countFullTitle}, tot el domeni de {castleAreaHa} ès 100 % sensa tabàc e sensa alcòl en òras publicas.'
  },
  castle: {
    seoTitle: 'Cinc Epòcas, Ascensuor de 18 m e La Galaria del Tesòr',
    seoDesc:
      'Percorrètz cinc epòcas sus 7,2 ectaras, l’ascensuor de 18 m sensa perns foràlds e els 42 còfres romàns a 75 cm d’autuor.',
    eyebrow: '{castleAreaHa} sus un Esperòn de {ridgeLengthM} · Zèro Roina de Guèrra',
    title: 'Cinc Epòcas Arquitecturàldas e La Galaria del Tesòr',
    lead:
      'Agrandìld entre 1260 e 1348 fins a devenìr el mai vaste castèld d’Euròpa — e espargnàld pels bombardamènts gràcias a son estatùt de refugi de la Crotz Roja — {castleName} consèrva intactes cada teulàld, cada galaria de fusta e cada cava romana.',
    erasTitle: 'Las Cinc Estratas Istoricas de {castleName}',
    eras: [
      {
        era: 'Epòca I · Siègle III',
        heading: 'Fundaziòns Romanas, Granèrs e Cistèrnas d’Aiga',
        body: 'Cavas secas talhadas dins el ròc que salvèron {shelteredChildrenCount} enfants pendent la dictadura de 1874–{revolutionYear} — ont se veson encara els clapèts d’acièr inox posàlds per Màster Caspar Ròca el {chernobylDetectDate} avans la plueja de Tchernòbil.'
      },
      {
        era: 'Epòca II · Siègle XI',
        heading: 'Tor Granda (El Donjòn Romanìc)',
        body: 'Muralhas massissas dominant el pas de Bavièra a l’oèst e la vald boscosa de Boèmia a {checkpointDistanceKm} a l’èst.'
      },
      {
        era: 'Epòca III · Apogèu 1260–1348',
        heading: 'Tres Corts Goticas en Gradìns e {curtainTowerCount} Tors en D',
        body: 'La Cort Bassa, La Cort Mezana e La Cort Nòbla, cenchadas per las galarias de fusta e de lausa dels ans 1380.'
      },
      {
        era: 'Epòca IV · Siègle XVI',
        heading: 'Salas d’Estàld de la Renaissença e Biblioteca de {libraryVolumes} Volùms',
        body: 'Plafònds de mèlze escultàlds, sala de la Bulla d’Aur de {goldenBullYear} e {libraryVolumes} manuscrìchs uèi numerizàlds amb l’UNV.'
      },
      {
        era: 'Epòca V · Renovaziòn 2003',
        heading: 'La Novèla Residéncia del Vergièr Postèrna en Piera Alpina (PRIVÀLD)',
        body: 'En plaça d’un vielh bastimènt de blòcs de betòn de 1954 umìd e inabitable, la novèla demòra familhàlda sus quatre nivèlds en calcari e lausa s’armoniza amb la muralha medievàlda e comunica per tunèld sosterràn amb las cavas romanas.'
      }
    ],
    hoistTitle: 'Engenharia Sensa Foràr la Piera : L’Ascensuor de {hoistHeightM} dins el Puja-Vin Medievàld',
    hoistBody:
      'Darrièr la despensa de La Cort Mezana s’auça un potz verticàld de {hoistShaftSizeM} cavàld al siègle XIII per montàr las barricas de vin. Amb Màster Caspar Ròca e d’artizàns aeronautìcs volontaris, la Fundaziòn i a instalàld una estructura autoportanta en alumini e veire per doas cadièras de ròdas — montant {hoistHeightM} fins a las Salas d’Estàld e Tor Granda sensa foràr un sol millimètre dins la piera istorica.',
    treasuryTitle: 'La Galaria del Tesòr — Els {vaultChestCount} Còfres de {vaultSealedYear} a {vitrineHeightCm}',
    treasuryBody:
      'En {vaultSealedYear}, el jove Cuont Aldric segelèc {vaultChestCount} còfres d’orfebraria medievàlda, de cartas e de manuscrìchs darrièr de blòcs romàns de 360 quilogramas. Dessegelàlds en mai de 2003, sòn expausàlds dins La Galaria del Tesòr dins de vitrinas inclinadas a {vitrineHeightCm} amb d’allèas de {aisleWidthM} — pensadas per que els usatgièrs en cadièra de ròdas e els enfants ajan la vista principàlda.'
  },
  sanctuary: {
    seoTitle: 'El Diluns Sensa Barreras e Vòts Pediatrìcs Estèla d’Aur',
    seoDesc:
      'Diluns Sensa Barreras silenciós cada mes e visitas privadas 365 dzòrns l’an de Fondaziòn Estèla d’Aur per enfants grèvamènt malauts.',
    eyebrow: 'Puorta Sempre Avièrta · Santuari Viu',
    title: 'El Diluns Sensa Barreras e Vòts Pediatrìcs 365 Dzòrns',
    lead:
      'Una fortalesa que deu son unìc tìtol al salvamènt de {shelteredChildrenCount} enfants andicapàlds met l’accessibilitàld e la doçor sensoriàlda al primièr plan.',
    mondayTitle: 'El Diluns Sensa Barreras (Primièr Diluns del Mes en Calma Sensoriàlda)',
    mondaySchedule:
      'Primièr Diluns del Mes (Mai – Octòbre, {barrierFreeHours}) + Segond Diluns de Decembre ({adventSensoryHours})',
    mondayBody:
      'Mentre que els autres diluns demòran barràlds pel trabalh de maçonaria, el repaus de l’equipa e la familha, el Primièr Diluns s’aluòga a 0 € — finanziàld a 100 % pel fons de l’Article 7 ({article7FineEur}) — pels visitaires andicapàlds, neurodivergents, las classas especializadas e els ferìlds de la base.',
    mondayFeatures: [
      'Limitàld a {sensoryHourlyCap} visitaires inscrìchs per òra per garantìr la calma dins las corts, l’ascensuor de {hoistHeightM} e La Galaria del Tesòr.',
      'Silenci sensoriàld estricte : zèro aut-parlaire, zèro secamàns electrìc, zèro maquina de talh e lutz doça indirècta.',
      'Salon de Calma e Decompression amb cubèrtas pesugas, tisanas caudas e fautuèlds confortables prèp de La Cort Mezana.',
      'Segond diluns de decembre ({adventSensoryHours}) : visita serena al crepuscùl del Christkindlmarkt sensa musica fòrta ni lums clucants.'
    ],
    wishTitle: 'El Protocòl Estèla d’Aur — {wishFoundationName} (Genèva)',
    wishBadge: '365 Dzòrns per An · Zèro Lista d’Espèra · 100 % Privàld e Gratuìt',
    wishBody:
      'El temps non espèra cap enfant. En partenariat amb {wishFoundationName} (Genèva) e els servicis d’oncologia e suènhs palliatìus pediatrìcs d’Euròpa, {countFullTitle} e sa familha dobrìsson {castleName} quìn dzòrn que sià de l’annada — inclùs en plen ivèrn — per cada familha acompanhant un enfant en fin de vida.',
    wishFeatures: [
      'Privatizaziòn completa del castèld : zèro premsa, zèro fotògraf, zèro fola e gratüitàld totàlda.',
      'Acuèld VIP a 0 € a {capitalStation} — o transpuort medicàld privàld puorta a puorta a 0 € dempuèi l’ospitàld.',
      'Accès complet per lèit medicàld e cadièra motorizada pel tunèld sosterràn e l’ascensuor de {hoistHeightM} fins a Tor Granda.',
      'Acuèld personàld per {countFullTitle} e sa familha, xocolata cauda del Forn e medalhòn-clau en laitòn de Pieralta ofèrt a l’enfant.'
    ]
  },
  checkpoint: {
    seoTitle: 'Musèu Memoriàld de la Guèrra Freda Checkpoint Delta',
    seoDesc:
      'Visitàtz la plaza oèst preservada de Checkpoint Delta, els portìcs de Tchernòbil de 1986 e els archìus de Brod nad Lesy a 1,5 km del castèld.',
    eyebrow: 'Administràld per {castleName} · {checkpointDistanceKm} a l’Èst · Intrada {tpvFareEur}',
    title: 'Musèu Memoriàld de la Guèrra Freda Checkpoint Delta (Puorta d’Orient)',
    lead:
      'A solamènt {checkpointDistanceKm} a l’èst de {castleName} sus la fruntiera checa ({borderStation}, un arrèst gratuìt de TPV Regio R1 dempuèi {villageStation}), la Fundaziòn consèrva intactes els {preservedPlazaHa} de la plaza oèst de Checkpoint Delta — testimòni viu fàcia a l’anciàn complèxe fortificàld de Brod nad Lesy (1948–1989).',
    framingNote:
      'Nòta Pedagogica : Checkpoint Delta (Puorta d’Orient) e Brod nad Lesy sòn de luòcs fictìus del romàn The Keys to Pieralta, inspiràlds de l’istòria autentica del Ridèld de Fèrre entre Bavièra e Checoslovaquia.',
    toggleTitle: 'Comparàr la Fruntiera : Guèrra Freda (1988) contra Musèu Preservàld (2003)',
    toggle1988Btn: 'Veire la Fruntiera en 1988',
    toggle2003Btn: 'Veire el Musèu en 2003',
    caption1988:
      'Fin dels ans 1980 (avans novembre de 1989) : auvents doanèrs valdauràns, pòste OTAN, filas de camiòns TIR e miraduors armàlds de Brod nad Lesy de l’autre costàld del puont.',
    caption2003:
      'Memoriàld Preservàld en 2003 : las barreras de l’èst an laissàld plaça als bòsques de Boèmia, mentre que els auvents oèst, els portìcs de 1986 e el pavilhòn de veire sensa escalèrs demòran avièrts a tots.',
    exhibitsTitle: 'Quatre Espacis Permanents ({vitrineHeightCm} d’Autuor de Vista Asseta)',
    exhibits: [
      {
        kicker: 'Auvènt 1 · Coratge a Travèrs las Linhas',
        heading: 'La Placa del « Tren de la Libertàld » (1951) e el Tronc d’Avet Cavàld (1983)',
        body: 'Descuobrètz la placa en fonda de la locomotiva checoslovaca de setembre de 1951 passada a 70 km/h cap a Valdaura, expausada al costàld del tronc d’avet cavàld qu’amaguèc un lutièr e sa filha de sèt ans en novembre de 1983.'
      },
      {
        kicker: ' Intrada del Puont · Velha OTAN',
        heading: 'La Linha Blanca dels {tankStandOffM} d’Agost de 1968 e el Pòste OTAN',
        body: 'Traversàtz la linha de granìt blanc marcant l’arrèst dels carris del Pacte de Varsòvia a {tankStandOffM} del sòl valdauràn en agost de 1968 mentre que 1 400 refugiàlds èran abrigàlds a {castleName}, just davant el pòste de ligam OTAN (US / UK / FR / CA).'
      },
      {
        kicker: 'Auvènt 2 · {chernobylDetectDate}',
        heading: 'Els Portìcs de Detecziòn de Tchernòbil sus Camiòns TIR',
        body: 'Passàtz jos els portìcs originals que sonèron a mièjanoit el {chernobylDetectDate} davant l’Iòde-131 e el Cèsi-137 preses dins els filtres d’aire dels camiòns de l’Èst — alertant Valdaura mai d’òras avans el nòrd d’Euròpa.'
      },
      {
        kicker: 'Pavilhòn d’Archìus · Memòria Sensa Censura',
        heading: 'L’Anciàna Zòna Interdita de Brod nad Lesy ({formerEasternComplexHa})',
        body: 'Dins de vitrinas a {vitrineHeightCm}, fòtos aerianas e mapas mostron cossì el barratge èst engabiava sos pròpris ciutadàns : {ghostVillagesCount} vilatges de Boèmia rasàlds, bandas de sabla, gàbia ferroviària de {railCageWaitMin} e faussa fruntiera d’emboscada sus {falseBorderZone}.'
      }
    ],
    transitNoteTitle: 'Venìr a Checkpoint Delta Dempuèi {castleName} ({tpvFareEur} Gratuìt)',
    transitNoteBody:
      'L’intrada als auvents exteriors e al pavilhòn de veire ès a {tpvFareEur} tota l’annada. Prenètz la naveta gratuita C1 fins a {villageStation}, puèi el tren TPV Regio R1 un sol arrèst cap a l’èst (3 minutas) fins a {borderStation}.'
  }
};
