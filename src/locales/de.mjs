/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/locales/de.mjs
 * Property: https://pieralta.raggiesoft.com (Co-Official German `de-DE` Guide)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   Complete **Standard German (`de-DE`)** visitor and museum guide for
 *   `Castèld de Pieralta` and the `Checkpoint Delta` Cold War Border Memorial
 *   Museum & Preserve, matching every key in `en-gb.mjs` 1:1.
 * ============================================================================
 */

export const DE = {
  meta: {
    siteName: 'Castèld de Pieralta',
    siteTagline: 'Puorta Sempre Avièrta · Allodiale Zufluchtsburg & Museumsstiftung',
    fictionalRibbon:
      'Literarisches Besucherportal — Castèld de Pieralta, Republica de Valdaura und Checkpoint Delta sind fiktive Schauplätze aus dem Roman The Keys to Pieralta von Michael Ragsdale (Ocean View Archives) mit respektvollen Bezügen zur europäischen Zeitgeschichte.',
    switchBannerLabel: 'Sie lesen auf Valdauràn (Landessprache). Mit einem Klick wechseln:',
    countLocaleBadge:
      'Die Besucherführer in nordamerikanischem Englisch (EN-US / EN-CA) und kanadischem Französisch (FR-CA) erscheinen auf persönlichen Wunsch von Cuont Benedìt Pier de Valbrun.',
    footerSummary:
      'Offizieller Besucherführer für Castèld de Pieralta, La Galaria del Tesòr, die Barrierefreien Montage, Kinderwünsche der Fondaziòn Estèla d’Aur und das Grenz-Gedenkmuseum Checkpoint Delta.',
    fictitiousNotice:
      'Lizenz- & Fiktionshinweis: Der Quellcode steht unter der MIT-Lizenz; Texte, valdaurische Begriffe und Illustrationen stehen unter CC BY-SA 4.0. Castèld de Pieralta, Republica de Valdaura, Casa de Valbrun, Cuont Benedìt Pier de Valbrun, Laurenz Sèra, Màster Caspar Ròca, Fondaziòn Estèla d’Aur, TPV und Checkpoint Delta sind fiktive Werke von Michael P. Ragsdale.'
  },
  nav: {
    home: 'Zufluchtsburg',
    visit: 'Besuch planen',
    castle: '5 Epochen & Schatzkammer',
    sanctuary: 'Barrierefrei & Kinderwünsche',
    checkpoint: 'Museum Checkpoint Delta',
    republicCta: 'Republik Valdauren',
    bookCta: 'Zum Roman',
    lampLight: 'Tag',
    lampAuto: 'Auto',
    lampDark: 'Abend'
  },
  home: {
    seoTitle: 'Castèld de Pieralta — Offizieller Burg- & Museumsführer',
    seoDesc:
      'Planen Sie Ihren stufenfreien Besuch auf Castèld de Pieralta, in La Galaria del Tesòr, am Barrierefreien Montag und im Museum Checkpoint Delta.',
    eyebrow: '100 % Rauchfreie Zufluchtsstätte · Stufenfrei ab {capitalStation} · Kostenloser Bus C1',
    heroTitle: 'Europas besterhaltene mittelalterliche Zufluchtsfestung',
    heroLead:
      'Hoch auf einem {cliffHeightM} steilen Kalksteinsporn inmitten von {castleAreaHa} Bergwald — fernab jeder Autobahn — vereint {castleName} fünf unversehrte Bauepochen, {vitrineHeightCm} niedrige Schatzkammer-Vitrinen auf Sitzaugenhöhe, einen bohrfreien {hoistHeightM} Weinaufzug-Personenlift und das {checkpointDistanceKm} östlich gelegene Grenz-Gedenkmuseum Checkpoint Delta.',
    ctaPlanVisit: 'Öffnungszeiten, Führungen & Bus C1',
    ctaTreasury: '5 Bauepochen & La Galaria del Tesòr',
    ctaCheckpoint: 'Grenz-Museum Checkpoint Delta',
    highlightsTitle: 'Vier besondere Orte unter dem Dach einer Stiftung',
    highlights: [
      {
        kicker: 'Pflichtstation Nr. 1 · Nationales Ehrenmal',
        title: 'El Memoriàld de las Lanternas Scuras',
        body: 'Jede Führung beginnt in vollkommener Stille vor {martyrLanternCount} verdunkelten Bronzelaternen auf {lanternHeightCm} Sitzhöhe neben der ewigen Flamme — zum Gedenken an die Märtyrer von 1886, die {shelteredChildrenCount} behinderte Kinder retteten.',
        linkText: 'Verhaltensregeln & Führungsordnung',
        href: '/visit'
      },
      {
        kicker: 'Geöffnete Kammer von {vaultSealedYear} · Bohrfreier Lift',
        title: 'La Galaria del Tesòr & {hoistHeightM} Weinaufzug-Lift',
        body: 'Bestaunen Sie alle {vaultChestCount} vor dem Zweiten Weltkrieg vermauerten Schatztruhen in geneigten {vitrineHeightCm}-Vitrinen und fahren Sie im freistehenden Doppel-Rollstuhllift hinauf zum Bergfried Tor Granda.',
        linkText: 'Alle fünf Bauepochen entdecken',
        href: '/castle-and-treasury'
      },
      {
        kicker: 'Reizarme Ruhe · Kinderwünsche an 365 Tagen',
        title: 'Barrierefreie Montage & {wishFoundationName}',
        body: 'Monatliche reizarme Barrierefreie Montage bieten freien Eintritt aus dem Artikel-7-Bußgeldfonds; Familien mit unheilbar erkrankten Kindern empfängt die Familie des Grafen an jedem Tag des Jahres privat.',
        linkText: 'Barrierefreiheit & Goldstern-Wünsche',
        href: '/sanctuary'
      },
      {
        kicker: '{checkpointDistanceKm} östlich · Tschechische Grenze',
        title: 'Grenz-Gedenkmuseum Checkpoint Delta',
        body: 'Direkt von {castleName} am Bahnhof {borderStation} betrieben (eine kostenlose TPV-Bahnstation ab dem Burgdorf), mit originalen Abfertigungsdächern (1948–1989), NATO-Posten und den Tschernobyl-Messportalen vom {chernobylDetectDate}.',
        linkText: 'Museum Checkpoint Delta erkunden',
        href: '/checkpoint-delta'
      }
    ],
    quickFactsTitle: 'Besucherinformationen auf einen Blick',
    quickFacts: [
      { label: 'Hauptsaison', value: '{mainSeasonSpan}', detail: 'Di–So {mainSeasonHours} · Ausschließlich mit Führung' },
      { label: 'TPV-Bahn + Burgbus C1', value: '{tpvFareEur} Kostenlos', detail: '{capitalTrainMin} ab {capitalStation} + {routeC1RideMin} Niederflurbus' },
      { label: 'Pkw-Parkplatz im Tal', value: '{remoteParkingEur} Lenkungsgebühr', detail: 'Anreise per Auto zum Schutz des Bergwalds nicht empfohlen' },
      { label: 'Luftreinheitsgebot', value: '100 % Rauchfrei', detail: 'Kein Tabak oder E-Zigaretten auf dem gesamten Burggelände' }
    ]
  },
  visit: {
    seoTitle: 'Besuch planen, Ehrenmal-Ordnung & kostenloser Bus C1',
    seoDesc:
      'Öffnungszeiten von Castèld de Pieralta, Stillegebot an Station Nr. 1, kostenloser TPV-Shuttle C1 statt 25 € Parkplatz und Backhaus-Teestube.',
    eyebrow: 'Zwei-Uhren-Kalender · Nur geführte Rundgänge · 100 % Rauchfrei',
    title: 'Ihren Besuch auf {castleName} planen',
    lead:
      'Da {castleName} zugleich das höchste nationale Ehrenmal Valdaurens und der private Allodialwohnsitz von {countFullTitle} und seiner Familie ist, erfolgt der Besuch nach einem klaren Saisonkalender mit zertifizierten viersprachigen Guides.',
    calendarTitle: 'Saisonale Öffnungszeiten',
    seasons: [
      {
        badge: 'Hauptsaison · {mainSeasonSpan}',
        heading: 'Dienstag – Sonntag ({mainSeasonHours})',
        hours: 'Montags geschlossen für Steinmetzarbeiten, Ruhetag des Teams und Familienleben — außer am ersten Montag im Monat (Barrierefreier Montag, {barrierFreeHours}).',
        notes: 'Zutritt ausschließlich im Rahmen zertifizierter Führungen (Valdauràn, Englisch, Deutsch, Französisch). Mit PRIVÀLD gekennzeichnete Eichentüren bleiben ganzjährig privat.'
      },
      {
        badge: 'Adventszeit · Vier Dezember-Wochenenden',
        heading: 'Alpiner Christkindlmarkt (La Cort Bassa & La Cort Mezana)',
        hours: 'Freitag, Samstag & Sonntag bis 23. Dezember + Reizarmer Vorabend am zweiten Montag ({adventSensoryHours}).',
        notes: 'Handwerksstände, Steinmetzkunst, warmes Gebäck und alkoholfreier Gewürzapfelmost in den stufenfreien Vor- und Mittelhöfen.'
      },
      {
        badge: 'Winterruhe · {winterLockupSpan}',
        heading: 'Hochwinter-Schließzeit & Denkmalpflege',
        hours: 'Für den allgemeinen Tourismus bei alpinem Schneefall geschlossen.',
        notes: 'An 365 Tagen im Jahr nach medizinischer Anmeldung privat geöffnet für schwerstkranke Kinder über {wishFoundationName}.'
      }
    ],
    stopOneTitle: 'Pflichtstation Nr. 1: Stille und Würde am Ehrenmal El Memoriàld de las Lanternas Scuras',
    stopOneInscription: 'SILENCI E RESPÈT — FOTOGRAFIAS INTERDITAS',
    stopOneBody:
      'Vor dem Aufstieg in die oberen Höfe und die Schatzkammer hält jede Gruppe im unteren Kreuzgang vor den {martyrLanternCount} verdunkelten Bronzelaternen ({lanternHeightCm}) und der ewigen Flamme inne — dem valdaurischen Äquivalent zum Grabmal des unbekannten Soldaten. Fotografieren, Telefonieren, Lärm oder Spott über Menschen mit Behinderungen führen nach Verfassungsartikel 7 zum sofortigen Verweis ohne Rückerstattung (sowie {article7FineEur} Bußgeld vor Ort). Sämtliche Mittel finanzieren die kostenlosen Barrierefreien Montage.',
    gettingHereTitle: 'Anreise: Kostenlose TPV-Bahn & Bus C1 statt {remoteParkingEur} Pkw-Parkplatz',
    gettingHereLead:
      'Lassen Sie das Auto stehen: Mit Elektrozug und Niederflurbus gelangen Sie schneller, stufenfrei und völlig kostenlos bis vors Burgtor.',
    arrivalOptions: [
      {
        badge: 'Empfohlen · 100 % Stufenfrei',
        title: 'TPV Regio R1 + Niederflur-Burgshuttle Linie C1',
        price: '{tpvFareEur} Landesweit kostenlos',
        summary: 'Mit dem TPV Regio R1 ({capitalTrainMin} ab {capitalStation}) bis {villageStation}, 6 Meter ebenerdig über denselben Mittelbahnsteig in den wartenden Bus C1 ({routeC1RideMin} durch den Bergwald bis Puorta Principàld; Betrieb {routeC1Hours}, Fr/Sa bis {routeC1WeekendEnd}).'
      },
      {
        badge: 'Dringend abgeraten · Nur im Talboden',
        title: 'Entlegener Touristenparkplatz im Tal',
        price: '{remoteParkingEur} Tagesgebühr',
        summary: 'Privatwagen sind auf dem bewaldeten Burgsporn gesperrt. Autofahrer zahlen im Tal bewusst {remoteParkingEur} Lenkungsgebühr und steigen dort in denselben kostenlosen Bus C1 um.'
      }
    ],
    diningTitle: 'Backhaus-Teestube aus dem 13. Jahrhundert & Museumsladen im Marstall',
    diningBody:
      'Im historischen Backhaus des Mittelhofs serviert unsere stufenfreie Teestube frisches Alpengebäck, Krustenbrot, Kräutertees und heißen alkoholfreien Gewürzapfelmost. Nebenan im gewölbten Marstall erhalten Sie viersprachige Kataloge und unsere geprägte Messingdose Koko-Kapsel mit feiner Trinkschokolade. Gemäß der Gesundheitscharta von {countFullTitle} ist das gesamte {castleAreaHa} große Areal zu Besuchszeiten 100 % rauch- und alkoholfrei.'
  },
  castle: {
    seoTitle: 'Fünf Bauepochen, 18-m-Lift & La Galaria del Tesòr',
    seoDesc:
      'Erleben Sie fünf unversehrte Epochen auf 7,2 Hektar, den bohrfreien 18-m-Weinaufzug-Lift und 42 römische Schatztruhen auf 75 cm Sitzhöhe.',
    eyebrow: '{castleAreaHa} auf einem {ridgeLengthM} Kalksteinsporn · Keine Kriegszerstörung',
    title: 'Fünf unversehrte Bauepochen & La Galaria del Tesòr',
    lead:
      'Zwischen 1260 und 1348 zur einst größten Burganlage Europas ausgebaut — und in beiden Weltkriegen dank Rotkreuz-Schutzstatus vor jedem Artillerietreffer bewahrt — zeigt {castleName} sämtliche Dächer, Wehrgänge und römischen Keller im Originalzustand.',
    erasTitle: 'Die fünf historischen Schichten von {castleName}',
    eras: [
      {
        era: 'Epoche I · 3. Jahrhundert n. Chr.',
        heading: 'Römische Wachturm-Fundamente, Kornspeicher & Zisternen',
        body: 'Trockene Felsgewölbe, in denen 1874–{revolutionYear} {shelteredChildrenCount} behinderte Kinder versteckt wurden — bis heute mit den Edelstahl-Schutzklappen, die Màster Caspar Ròca am {chernobylDetectDate} vor dem Tschernobyl-Regen über den Lüftungsschächten montierte.'
      },
      {
        era: 'Epoche II · 11. Jahrhundert',
        heading: 'Tor Granda (Romanischer Hauptbergfried)',
        body: 'Mächtiges Quadermauerwerk mit freiem Blick nach Westen zum bayerischen Pass und {checkpointDistanceKm} nach Osten über das bewaldete Tal Richtung Böhmen.'
      },
      {
        era: 'Epoche III · Blütezeit 1260–1348',
        heading: 'Drei gestufte gotische Burghöfe & {curtainTowerCount} D-Türme',
        body: 'La Cort Bassa (Vorburg), La Cort Mezana (Backhaus & Marstall) und La Cort Nòbla (Oberer Herrenhof), umschlossen von schiefergedeckten Holzwehrgängen der 1380er Jahre.'
      },
      {
        era: 'Epoche IV · 16. Jahrhundert',
        heading: 'Renaissance-Prunkräume & Archivbibliothek mit {libraryVolumes} Bänden',
        body: 'Geschnitzte Lärchenholz-Kassettendecken, der Urkundensaal der Goldenen Bulle von {goldenBullYear} sowie {libraryVolumes} Handschriften und Kirchenbücher.'
      },
      {
        era: 'Epoche V · Erneuerung 2003',
        heading: 'Das neu errichtete Kalkstein-Wohnhaus am Obstgarten (PRIVÀLD)',
        body: 'Anstelle eines undichten, unbewohnbaren Betonblock-Häuschens von 1954 fügt sich das viergeschossige Familienwohnhaus aus heimischem Kalkstein und Schiefer nahtlos in die Ringmauer ein und ist unterirdisch direkt mit den römischen Kellern verbunden.'
      }
    ],
    hoistTitle: 'Denkmalschutz ohne Bohrer: Der {hoistHeightM} Personenlift im mittelalterlichen Weinaufzug',
    hoistBody:
      'Hinter der Küferei des Mittelhofs verläuft ein {hoistShaftSizeM} weiter senkrechter Steinschacht aus dem 13. Jahrhundert, durch den einst Weinfässer in den Herrenhof gezogen wurden. Gemeinsam mit Steinmetzmeister Màster Caspar Ròca und ehrenamtlichen Luftfahrttechnikern entstand darin ein freistehender Glas- und Aluminiumaufzug für zwei Rollstühle nebeneinander — {hoistHeightM} hoch bis zu den Prunkräumen und Tor Granda, ohne einen einzigen Millimeter in mittelalterlichen Stein zu bohren.',
    treasuryTitle: 'La Galaria del Tesòr — Der Schatz von {vaultSealedYear} auf {vitrineHeightCm} Sitzhöhe',
    treasuryBody:
      'Im Jahr {vaultSealedYear} vermauerte der junge Cuont Aldric {vaultChestCount} Truhen mit mittelalterlichen Goldreliquien, Kaiserurkunden und Handschriften hinter 360 Kilogramm schweren römischen Steinblöcken. Seit Mai 2003 leuchtet der gesamte Bestand in La Galaria del Tesòr in geneigten {vitrineHeightCm}-Panzerglasvitrinen mit {aisleWidthM} breiten Gängen — sodass Rollstuhlnutzer und Kinder die beste Sichtlinie genießen.'
  },
  sanctuary: {
    seoTitle: 'Barrierefreie Montage & Kinderwünsche Stiftung Goldstern',
    seoDesc:
      'Monatliche reizarme Barrierefreie Montage (El Diluns Sensa Barreras) und private 365-Tage-Besuche der Stiftung Goldstern für schwerstkranke Kinder.',
    eyebrow: 'Puorta Sempre Avièrta · Gelebte Zuflucht',
    title: 'Barrierefreie Montage & Kinderwünsche an 365 Tagen',
    lead:
      'Eine Burg, deren Grafentitel allein deshalb fortbesteht, weil Bürger einst alles für {shelteredChildrenCount} versteckte behinderte Kinder wagten, stellt Barrierefreiheit und Ruhe ins Zentrum.',
    mondayTitle: 'El Diluns Sensa Barreras (Monatlicher reizarmer Barrierefreier Montag)',
    mondaySchedule:
      'Jeder erste Montag im Monat (Mai – Oktober, {barrierFreeHours}) + Zweiter Montag im Dezember ({adventSensoryHours})',
    mondayBody:
      'Während alle übrigen Montage für laute Steinmetzarbeiten, den freien Tag des Teams und die Familie geschlossen bleiben, öffnet die Burg am ersten Montag jedes Hauptsaison-Monats zu 100 % kostenlos — vollständig getragen vom Artikel-7-Fonds ({article7FineEur}) — für Gäste mit Behinderungen, neurodivergente Besucher, Förderschulklassen und verletzte Soldaten.',
    mondayFeatures: [
      'Begrenzt auf {sensoryHourlyCap} vorangemeldete Gäste pro Stunde für vollkommene Ruhe in Höfen, {hoistHeightM}-Lift und Schatzkammer.',
      'Streng reizarmer Betrieb: keine Lautsprecherdurchsagen, keine elektrischen Händetrockner, keine Steinsägen und sanftes indirektes Licht.',
      'Eigener Ruheraum nahe dem Mittelhof mit Gewichtsdecken, warmem Kräutertee und gedämpften Sitzplätzen.',
      'Zweiter Montag im Dezember ({adventSensoryHours}): stiller Dämmerungsrundgang über den Christkindlmarkt ohne Beschallung oder Blinklichter.'
    ],
    wishTitle: 'Das Goldstern-Protokoll — {wishFoundationName} / Stiftung Goldstern (Genf)',
    wishBadge: '365 Tage im Jahr · Keine Warteliste · 100 % Privat & Kostenlos',
    wishBody:
      'Die Zeit wartet auf kein Kind. In Zusammenarbeit mit der Genfer {wishFoundationName} (Stiftung Goldstern) sowie Kinderonkologie- und Palliativstationen in ganz Europa öffnen {countFullTitle} und seine Familie {castleName} an jedem Tag des Jahres — auch im tiefsten Winter — für Familien mit einem unheilbar kranken Kind.',
    wishFeatures: [
      'Vollständige private Sperrung während des Besuchs: keine Presse, keine Kameras, kein Publikumsverkehr und keinerlei Kosten.',
      'Kostenlose stufenfreie VIP-Abholung am Bahnhof {capitalStation} — oder kostenloser privater Krankentransport direkt ab Klinik oder Hotel.',
      'Uneingeschränkte Durchfahrt für Liegetragen und Elektrorollstühle durch den Felsentunnel und den {hoistHeightM}-Lift bis zum Bergfried.',
      'Persönlicher Empfang durch {countFullTitle} und seine Familie, heiße Schokolade aus dem Backhaus und ein geprägtes Messing-Schlüsselmedaillon als Erinnerungsstück.'
    ]
  },
  checkpoint: {
    seoTitle: 'Grenz-Gedenkmuseum des Kalten Krieges Checkpoint Delta',
    seoDesc:
      'Besuchen Sie die erhaltene West-Abfertigungsanlage Checkpoint Delta, die Tschernobyl-Portale von 1986 und das Archiv Brod nad Lesy 1,5 km östlich der Burg.',
    eyebrow: 'Betrieben von der Stiftung {castleName} · {checkpointDistanceKm} östlich · Eintritt {tpvFareEur}',
    title: 'Grenz-Gedenkmuseum Checkpoint Delta (Puorta d’Orient)',
    lead:
      'Nur {checkpointDistanceKm} östlich von {castleName} an der tschechischen Grenze ({borderStation}, eine kostenlose TPV-Station ab {villageStation}) bewahrt die Burgstiftung die {preservedPlazaHa} große westliche Kontrollanlage des Kalten Krieges im Originalzustand — dort, wo das freie Europa von 1948 bis 1989 dem Sperrkomplex Brod nad Lesy gegenüberstand.',
    framingNote:
      'Bildungshinweis: Checkpoint Delta (Puorta d’Orient) und Brod nad Lesy sind fiktive Grenzorte aus The Keys to Pieralta, gestaltet nach der realen Geschichte des Eisernen Vorhangs zwischen Bayern und der Tschechoslowakei.',
    toggleTitle: 'Zeitvergleich am Grenzpass: Kalter Krieg (1988) vs. Gedenkstätte (2003)',
    toggle1988Btn: 'Ansicht 1988 (Kalter Krieg)',
    toggle2003Btn: 'Ansicht 2003 (Erhaltenes Museum)',
    caption1988:
      'Späte 1980er Jahre (vor November 1989): Valdaurische Zolldächer, alliierter NATO-Beobachtungsposten, Lkw-Schlangen und gegenüber die Wachtürme und Sperrzäune von Brod nad Lesy.',
    caption2003:
      'Erhaltene Gedenkstätte 2003: Die östlichen Grenzsperren sind grünen böhmischen Hügeln gewichen, während Valdaurens Kontrollächer, die Messportale von 1986 und der barrierefreie Glaspavillon offenstehen.',
    exhibitsTitle: 'Vier Dauerausstellungen im Freien & im Pavillon ({vitrineHeightCm} Sitzhöhe)',
    exhibits: [
      {
        kicker: 'Kontrolldach 1 · Mut zur Freiheit',
        heading: 'Das Lokschild des „Freiheitszugs“ (1951) & der ausgehöhlte Fichtenstamm (1983)',
        body: 'Sehen Sie das gusseiserne Rauchkammerschild des tschechoslowakischen Dampfzugs vom September 1951, der mit 70 km/h über die Grenze rollte — direkt neben dem ausgehöhlten böhmischen Fichtenstamm, in dem im November 1983 ein Geigenbauer und seine siebenjährige Tochter gerettet wurden.'
      },
      {
        kicker: 'Brückenvorfeld · NATO-Wacht',
        heading: 'Die {tankStandOffM}-Linie vom August 1968 & der NATO-Verbindungsposten',
        body: 'Überqueren Sie den weißen Granitstreifen, an dem Panzer des Warschauer Pakts im August 1968 exakt {tankStandOffM} vor Valdauren anhielten, während 1.400 Gestrandete auf {castleName} Schutz fanden — neben dem restaurierten US / UK / FR / CA NATO-Posten.'
      },
      {
        kicker: 'Kontrolldach 2 · {chernobylDetectDate}',
        heading: 'Die Tschernobyl-Strahlungsportale für Fernlastzüge',
        body: 'Stehen Sie unter den originalen Szintillationsportalen, die am {chernobylDetectDate} um Mitternacht an Jod-131 und Cäsium-137 in den Luftfiltern osteuropäischer Fernlaster anschlugen — Stunden vor Nordeuropa.'
      },
      {
        kicker: 'Glaspavillon · Ungeschönte Grenzrealität',
        heading: 'Das abgerissene {formerEasternComplexHa}-Sperrgebiet Brod nad Lesy',
        body: 'Auf {vitrineHeightCm} Sitzaugenhöhe dokumentieren Luftbilder und Karten, wie die einstige Ostgrenze die eigene Bevölkerung einsperrte: {ghostVillagesCount} geschleifte böhmische Dörfer, geharkte Spurensicherungsstreifen, {railCageWaitMin}-Bahnkäfige und eine {falseBorderZone} tiefe „Falsche Grenze“ der Geheimpolizei.'
      }
    ],
    transitNoteTitle: 'Anreise ab {castleName} ({tpvFareEur} Kostenlos)',
    transitNoteBody:
      'Der Eintritt zu den Außenanlagen und zum stufenfreien Glaspavillon beträgt ganzjährig {tpvFareEur}. Nehmen Sie ab {castleName} den kostenlosen Bus C1 bis {villageStation} und fahren Sie mit dem TPV Regio R1 eine Station nach Osten (3 Minuten) direkt bis {borderStation}.'
  }
};
