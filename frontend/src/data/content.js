export const siteContent = {
  company: {
    name: 'Dog-Camper',
    legalName: 'DS-Caravaning GmbH',
    tagline: 'Wohnmobilvermietung wo Hunde zuhause sind',
    founder: 'Detlef Scheer',
    team: 'Franzi, Birgit & Detlef Scheer',
    founded: '2015',
    street: 'Wiesenstraße 48',
    zipCity: '41372 Niederkrüchten (NRW)',
    region:
      'Niederrhein & Großraum Düsseldorf, Mönchengladbach, Viersen, Krefeld, Nettetal, Neuss, Köln, Leverkusen & Aachen',
    phoneDisplay: '0172-21 111 89',
    phoneHref: 'tel:+491722111189',
    email: 'mietmich@dog-camper.de',
    website: 'https://dog-camper.de',
    facebookUrl: 'https://www.facebook.com/DogCamper.de/',
    instagramUrl: 'https://www.instagram.com/dog_camper_wohnmobilvermietung/',
    cvbUrl: 'https://caravan-vermieter-bund.de',
    dsUrl: 'https://ds-caravaning.de',
    ustId: 'DE329543959',
    hrb: 'HRB19235',
  },
  navigation: {
    links: [
      { id: 'top', label: 'Startseite', href: '/', hideOnRoutes: ['/'] },
      { id: 'philosophie', label: 'Über uns' },
      {
        id: 'flotte',
        label: 'Fahrzeuge',
        hideOnRoutes: ['/fahrzeugvorstellung'],
        children: [
          { href: '/fahrzeugvorstellung', label: 'Fahrzeugvorstellung' },
        ],
      },
      {
        id: 'verfuegbarkeit',
        label: 'Verfügbarkeit',
        hideOnRoutes: ['/verfuegbarkeitskalender'],
        children: [
          {
            href: '/verfuegbarkeitskalender',
            label: 'Verfügbarkeitskalender',
          },
        ],
      },
      { id: 'warum', label: 'Warum?' },
      { id: 'preise', label: 'Preise', href: '/preise', hideOnRoutes: ['/preise'] },
      { id: 'kundenstimmen', label: 'Kundenstimmen' },
      { id: 'ratgeber', label: 'Ratgeber', href: '/ratgeber', hideOnRoutes: ['/ratgeber'] },
      { id: 'kontakt', label: 'Kontakt' },
    ],
  },
  brand: {
    // The single place the logo is named. Header, mobile drawer, footer, the
    // admin and the favicon/apple-touch icon all resolve to this path, so the
    // new paw logo is dropped in here and nowhere else. Still the old brown
    // "dog-camper.de" wordmark until the new asset arrives; keep it a PNG,
    // because it doubles as the favicon.
    logo: '/images/dog-camper-logo.png',
    logoAlt: 'Dog-Camper Wohnmobilvermietung',
    name: 'Dog-Camper',
    tagline: 'Wohnmobilvermietung',
    utilityNote: 'Wir sind jederzeit für Sie da!',
  },
  hero: {
    eyebrow: 'NIEDERKRÜCHTEN • SEIT 2015 • CVB QUALITÄTSPARTNER',
    headlineLine1: 'Dog Camper',
    headlineLine2: 'Wohnmobilurlaub mit Hund',
    subheadline:
      'WILLKOMMEN BEI DOG-CAMPER — DER WOHNMOBILVERMIETUNG WO HUNDE ZUHAUSE SIND. EIN PREIS, KEINE VERSTECKTEN KOSTEN.',
    primaryCta: 'Fahrzeuge entdecken',
    secondaryCta: 'Jetzt anfragen',
    videoSrc: '/videos/hero-dog-camper.mp4',
    posterSrc: '/images/hero-poster.webp',
    stats: [
      { value: '0 €', label: 'Hundeaufpreis' },
      { value: '250 km', label: 'Frei / Tag' },
      { value: 'Seit 2015', label: 'Niederrhein' },
    ],
    availability: {
      title: 'Wunschtermin prüfen',
      fromLabel: 'Anreise',
      toLabel: 'Rückgabe',
      dogsLabel: 'Hunde',
      submit: 'Verfügbarkeit anfragen',
      note: 'Ganzjährige Festpreise ab 89,- € / Tag • Hunde reisen kostenlos mit',
    },
  },
  marquee: [
    'Hunde sind Ehrengäste — kostenlos an Bord',
    'Ganzjährige Festpreise ohne Saisonsprünge',
    'Geschirr, Kaffeemaschine & Campingmöbel inklusive',
    'Über 10 Jahre Erfahrung am Niederrhein (seit 2015)',
    '250 Freikilometer / Tag inklusive',
    'Wir sind jederzeit für Sie da!',
  ],
  philosophy: {
    tag: 'Dog-Camper',
    welcome: 'Willkommen bei Dog-Camper. Der Wohnmobilvermietung wo Hunde zuhause sind.',
    headline: 'Dein Wohlbefinden & Eure Sicherheit stehen bei Dog-Camper an erster Stelle',
    lead: 'Bei Dog-Camper – der Wohnmobilvermietung für Hundebesitzer dreht sich alles um dich, deinen Hund und eure gemeinsame Auszeit. Ihr verbringt die wertvollste Zeit des Jahres im Wohnmobil – deshalb sorgen wir dafür, dass ihr euch von der ersten Minute an wohl und sicher fühlt.',
    leadSecond:
      'Unsere Wohnmobile sind neuwertig, top gewartet und bieten dir höchsten Komfort, moderne Technik und eine durchdachte Ausstattung – perfekt für entspannte Reisen mit Hund.',
    image: '/images/philosophy-dogs.webp',
    imageAlt: 'Glücklicher Hund schaut aus der offenen Schiebetür eines Dog-Campers',
    quote:
      '„Bei Dog-Camper gilt: Ein Preis, volle Planungssicherheit. Keine versteckten Kosten – einfach einsteigen und losfahren.“',
    quoteAuthor: 'Dein Dog-Camper-Team — Franzi, Birgit & Detlef Scheer',
    pillarsHeading: 'Dog-Camper – die Wohnmobilvermietung für Hundebesitzer',
    pillars: [
      {
        title: 'Hunde sind Ehrengäste',
        desc: 'Dein Hund reist bei uns kostenlos mit — ohne versteckte Haustier- oder Zusatzkosten.',
      },
      {
        title: 'Voll ausgestattete Wohnmobile',
        desc: 'Neuwertig, top gewartet und teilweise mit fest verbauter Standklimaanlage.',
      },
      {
        title: 'Kein Einräumen nötig',
        desc: 'Geschirr, Kaffeemaschine & Campingzubehör sind bereits an Bord — einfach einsteigen und losfahren.',
      },
    ],
    highlights2027: [
      {
        badge: 'Neu ab 2027',
        title: 'Dog-Camper Action Cross',
        desc: 'Ab Januar 2027 bieten wir unseren Dog-Camper Action Cross an. Ein kompakter kerniger Reisewohnwagen, Länge 590 cm mit max. 1.500 kg. Sehr gut ausgestattet mit elektrischer Fußbodenerwärmung, Dusche und Backofen uvm.',
      },
      {
        badge: 'Auch in 2027',
        title: 'Dog-Camper Crossover (Hymer ML-T 570)',
        desc: 'Erlebe den Dog-Camper Crossover aus dem Hause Hymer (ML-T 570 Crossover). Das faszinierende Allrad-Wohnmobil als Teilintegrierter mit Komplettausstattung, Automatik und 190 PS — Hunde selbstverständlich kostenlos an Bord. Ihr wollt einen Hymer kaufen und vorher testen? Dann ist dieser Wagen perfekt für Euch.',
      },
    ],
  },
  fleet: {
    tag: 'Unsere Dog-Camper in 2027',
    headline: 'Unsere Dog-Camper in 2027',
    subheadline:
      'Alle 5 Fahrzeuge im Überblick — ganzjährige Festpreise ohne versteckte Kosten, Hunde reisen kostenlos mit.',
    categories: ['Alle', 'Wohnmobile', 'Allrad 4x4', 'Wohnwagen'],
    vehicles: [
      {
        id: 'einzelbetten-1',
        shortTab: 'Einzelbetten 1',
        name: 'Dog-Camper Einzelbetten 1 mit Klima',
        subtitle: 'Dog-Camper Einzelbetten 1 mit Klimaanlage',
        category: 'Wohnmobile',
        badge: 'Einzelbetten 1 • Klasse B',
        pricePerNight: 'Immer 149,- €',
        license: 'Klasse B (3,5 t)',
        sleeps: '2 Personen & Hund',
        dogs: 'Hund kostenlos',
        image: '/images/live/einzelbetten-2.webp',
        description:
          'Der teilintegrierte Wohnmobil-Klassiker mit Einzelbetten, Garage & Standklimaanlage',
        comfortHeading: 'Mehr Komfort für Mensch & Hund',
        comfortItems: [
          'Etwas länger & breiter – mehr Platz für Komfort',
          'Einzelbetten im Heck – umbaubar zu einer großen Liegefläche',
          'Fest verbaute Klimaanlage – Kühlung an heißen Tagen & angenehmes Raumklima bei Feuchtigkeit',
        ],
        equipHeading: 'Voll ausgestattet für euer Abenteuer',
        highlights: [
          'TV & automatische SAT-Anlage – beste Unterhaltung unterwegs',
          'Radio, Navi & Rückfahrkamera – entspanntes & sicheres Fahren',
          'Markise – Schutz vor Sonne & Regen',
          'Fahrradträger mit Liftfunktion – einfaches Be- & Entladen',
        ],
        closingLine: 'Der Dog-Camper Einzelbetten 1 sorgt für noch mehr Komfort – für Mensch & Hund!',
        bookingUrl:
          'https://portal.smarlps.de/p/booking-widget/0aa1c7d32172441496b7b6e88d7004a1e652b2b7917541aa81b76ac0bd1a7b34',
        galleryUrl: 'https://dog-camper.de/fahrzeugvorstellung/',
      },
      {
        id: 'einzelbetten-2',
        shortTab: 'Einzelbetten 2',
        name: 'Dog-Camper Einzelbetten 2 mit Klima',
        subtitle: 'Dog-Camper Einzelbetten 2',
        category: 'Wohnmobile',
        badge: 'Einzelbetten 2 • Klasse B',
        pricePerNight: 'Immer 149,- €',
        license: 'Klasse B (3,5 t)',
        sleeps: '2 Personen & Hund',
        dogs: 'Hund kostenlos',
        image: '/images/live/einzelbetten-1.webp',
        description:
          'Der teilintegrierte Wohnmobil-Klassiker mit Einzelbetten, Garage & optionaler Klimaanlage',
        comfortHeading: 'Mehr Komfort für Mensch & Hund',
        comfortItems: [
          'Etwas länger & breiter – mehr Platz & Komfort',
          'Einzelbetten im Heck – umbaubar zu einer großen Liegefläche',
          'Optionale Klimaanlage – für angenehme Temperaturen an heißen & feuchten Tagen',
        ],
        equipHeading: 'Voll ausgestattet für euer Abenteuer',
        highlights: [
          'TV & automatische SAT-Anlage – beste Unterhaltung unterwegs',
          'Radio, Navi & Rückfahrkamera – entspanntes & sicheres Fahren',
          'Markise – Schutz vor Sonne & Regen',
        ],
        closingLine: 'Der Dog-Camper Einzelbetten 2 steht für Komfort & Flexibilität – für Mensch & Hund!',
        bookingUrl:
          'https://portal.smarlps.de/p/booking-widget/ef619aa2409c483183f680cf2569f3f9c0a9036e0f1e42a1b7964b0f155b53a8',
        galleryUrl: 'https://dog-camper.de/fahrzeugvorstellung/',
      },
      {
        id: 'wohnwagen',
        shortTab: 'Wohnwagen 2',
        name: 'Dog-Camper Wohnwagen 2',
        subtitle: 'Dog-Camper Wohnwagen 2',
        category: 'Wohnwagen',
        badge: 'Ab 14 Tage • Autark',
        pricePerNight: 'Immer 89,- €',
        license: 'Max. 1.750 kg zGG',
        sleeps: '2–4 Personen & Hund',
        dogs: 'Hund kostenlos',
        image: '/images/live/wohnwagen-2.webp',
        description: 'Geräumiger Wohnwagen mit eigenem Bad & autarker Stromversorgung',
        comfortHeading: 'Mehr Platz & Komfort für eure Reise',
        comfortItems: [
          '60 cm länger – mehr Platz für eure Abenteuer',
          'Eigenes Bad im Heck – mit getrennter Toilette, Waschbecken & separater Dusche',
          'Autarke Stromversorgung – Campen, wo ihr wollt',
        ],
        equipHeading: 'Voll ausgestattet für euren Urlaub',
        highlights: [
          'Markise – Schutz vor Sonne & Regen',
          '2er-Fahrradträger auf der Deichsel – für aktive Camper',
          'TV & Mover – entspannter Komfort unterwegs',
          'Maximales Gesamtgewicht: 1.750 kg – flexibel einsetzbar',
        ],
        closingLine: 'Dieser Wohnwagen wird ab einer Mietdauer von 14 Tagen angeboten.',
        bookingUrl:
          'https://www.wheeloffice.com/tools/mailer.php?lang=de&tsBeginDate=&tsEndDate=&fewoID=16662&fewoOwnID=5008&perioden=3&f=',
        galleryUrl: 'https://dog-camper.de/fahrzeugvorstellung/',
      },
      {
        id: 'crossover',
        shortTab: 'Crossover Allrad',
        name: 'Dog-Camper Crossover Allrad',
        subtitle: 'Hymer ML-T 570 Crossover • Allrad',
        category: 'Allrad 4x4',
        badge: '190 PS • Klasse C1',
        pricePerNight: 'Immer 219,- €',
        license: 'Klasse C1 (4,1 t)',
        sleeps: 'Längsbetten & Zauberbad',
        dogs: 'Hund kostenlos',
        image: '/images/live/crossover.webp',
        description:
          'Mit dem Hymer ML-T 570 in der Crossover Variante mit Allrad habt Ihr überall einen starken Auftritt.',
        comfortHeading: 'Besondere Highlights',
        comfortItems: [
          'Allrad aus dem Hause Mercedes, Automatik mit 190 PS & schlanke 222 cm Breite',
          'Wechselrichter an Bord, damit 230 Volt jederzeit und überall',
          'Modernstes Innenraumdesign mit Lederausstattung & durchdachtem Zauberbad',
        ],
        equipHeading: 'Voll ausgestattet für echte Abenteuer',
        highlights: [
          'Markise – Schutz vor Sonne & Regen',
          'TV mit Smart TV Funktion – beste Unterhaltung unterwegs',
          'Radio, Camper-Navi & Rückfahrkamera – komfortables und sicheres Fahren',
          'Elektrische Dachlüfter, Lithium Batterien & Solar',
        ],
        closingLine:
          'Unser Crossover bietet mehr, daher verlangt er nach einem „großen“ Führerschein Klasse C1.',
        bookingUrl:
          'https://portal.smarlps.de/p/booking-widget/326599b77acc415ba626fd2066d698e35a8c936559f844ac91f2c5e44acb4ef2',
        galleryUrl: 'https://dog-camper.de/fahrzeugvorstellung/',
      },
      {
        id: 'action-cross',
        shortTab: 'Action Cross',
        name: 'DOG-CAMPER Action Cross Wohnwagen',
        subtitle: 'Dog-Camper Action Cross',
        category: 'Wohnwagen',
        badge: '590 cm • Neu ab 2027',
        pricePerNight: 'Immer 99,- €',
        license: 'Klasse B / B96 (1.500 kg)',
        sleeps: '2 Personen & Hund',
        dogs: 'Hund kostenlos',
        image: '/images/live/action-cross.webp',
        description: 'Der kompakte Reisewohnwagen mit Komfort',
        comfortHeading: 'Perfekt für Mensch & Hund',
        comfortItems: [
          'Wie alle unsere Fahrzeuge ist auch unser Action Cross für Mensch und Hund',
          'Geräumiger Innenraum – genügend Platz für Mensch & Hund',
          'Bett durch Umbau der Sitzgruppe',
        ],
        equipHeading: 'Voll ausgestattet für eure Abenteuer',
        highlights: [
          'Elektrische Fußbodenerwärmung & Dusche an Bord',
          'TV – beste Unterhaltung unterwegs',
          'Backofen für leckere Speisen & großer, beidseitig öffnender Kühlschrank',
          'Mover für einfaches Rangieren',
        ],
        closingLine:
          'Durch seine kompakte Größe von nur 590 cm komfortabel zu Reisen und vor Ort bequem zu Wohnen.',
        bookingUrl:
          'https://portal.smarlps.de/p/booking-widget/784667e7e75b494aaf74f1f7508d6248abe6997cf0804537bbdd2145202ec97c',
        galleryUrl: 'https://dog-camper.de/fahrzeugvorstellung/',
      },
    ],
    conditionsNote:
      'Mindestmietdauer: 7 Tage (Wohnwagen 2: 14 Tage) • Kaution: 1.500,- € (Crossover: 2.500,- €) • Service- & Endreinigungspauschale: je 99,- € (Crossover: je 149,- €) • Mindestalter 25 Jahre (5 Jahre Führerschein).',
  },
  equipment: {
    tag: 'Alles an Bord & Zusatzpakete',
    headline: 'Koffer packen war gestern. Leine schnappen genügt.',
    subheadline:
      'Jeder Dog-Camper wird komplett ausgestattet übergeben. Auf Wunsch buchen Sie Starlink-Internet, Bettwäsche oder Hunderampe einfach dazu.',
    dogKitTitle: 'Hundeausstattung (Immer inklusive)',
    dogKitSubtitle: 'Serienmäßig in jedem Fahrzeug — optional zubuchbar: Bollerwagen, Hunderampe oder Multianker',
    dogItems: [
      'Sicherungsangel & Gurtschloss für sichere Fahrt',
      'Trinknapf & Fressnapf',
      'Hundeapotheke & Zeckenzange',
      'Kotbeutel & kleine Reiseleckerlies',
      'Hundehandtuch & Dog-Sitter',
      'Optional: Bollerwagen, Hunderampe oder Multianker',
    ],
    humanKitTitle: 'Campingausstattung & Zusatzpakete',
    humanKitSubtitle: 'Komplette Küche, Möbel & optionale Reise-Upgrades',
    humanItems: [
      'Komplettes Geschirr, Töpfe & alle Küchenartikel',
      'Kaffeemaschine (z. B. Senseo), Campingtisch & Stühle',
      'Technisches Zubehör, Gas & Sanitärflüssigkeit',
      'Optional: Starlink Internet (99,- € / Woche, unbegrenzt)',
      'Optional: Bettwäsche & Handtücher (35,- € / Person)',
      'Optional: Viohealth Arzt-App (50,- € / Reise) & Vansite',
    ],
  },
  journey: {
    tag: 'Preise & Ablauf',
    headline: 'In 4 klaren Schritten in den Urlaub mit Hund.',
    steps: [
      {
        num: '01',
        title: 'Wunschmodell wählen',
        desc: 'Ganzjährige Festpreise ab 89,- € / Tag (Wohnwagen), 149,- € / Tag (Einzelbetten) oder 219,- € / Tag (Crossover Allrad). 250 km/Tag inklusive.',
      },
      {
        num: '02',
        title: 'Anfrage & Reservierung',
        desc: '30 % Anzahlung innerhalb von 7 Tagen nach Vertragsabschluss, Restsumme 8 Wochen vor Reiseantritt, Kaution 7 Tage vor Start.',
      },
      {
        num: '03',
        title: 'Ruhige Übergabe vor Ort',
        desc: 'In Niederkrüchten (Wiesenstraße 48) erhalten Sie in entspannter Atmosphäre eine ausführliche Einweisung — und Ihr Hund beschnuppert direkt den Camper.',
      },
      {
        num: '04',
        title: 'Sorgenfrei unterwegs',
        desc: 'Mit Vollkasko, Spezial-Reisemobil-Schutzbrief und der persönlichen Erreichbarkeit von Detlef Scheer starten Sie sicher in Ihre Auszeit.',
      },
    ],
  },
  testimonials: {
    tag: 'Kundenstimmen',
    headline: 'Was Kunden über uns sagen',
    items: [
      {
        quote:
          'gute Auswahl an Fahrzeugen, sehr professionelle Vorbereitung und Betreuung! Voll ausgestattetes Fahrzeuge, so dass es ohne weitere große Planung losgehen kann. Sehr sympathisch und schnell im Kontakt. Absolute Weiterempfehlung.',
        author: 'Sven F.',
        meta: 'Dog Camper 2',
        image: '/images/live/testi-1.webp',
      },
      {
        quote:
          'Ich habe mir bei Dog-Camper für eine Woche mit meinen zwei kleinen Hunden ein Wohnmobil gemietet. Vor Beginn der Reise habe ich in lockerer, entspannter Atmosphäre eine ausführliche Einführung erhalten. Somit konnte ich gut vorbereitet los fahren. Die Möglichkeit Herr Scheer jederzeit anrufen zu können war sehr beruhigend. Alles in allem ein super Service. Vielen Dank.',
        author: 'Ulrike Humpert',
        meta: 'Dog Camper 1',
        image: '/images/live/testi-2.webp',
      },
      {
        quote:
          'Wir waren 4 Wochen mit unserer Lotte im Davis 630 in Skandinavien unterwegs. Das Fahrzeug wurde uns komplett ausgestattet übergeben und hat uns bestens hin und zurück gebracht. Alles perfekt. Die sehr persönliche und freundliche Betreuung durch den Vermieter Herrn Scheer hat uns sehr gefallen. Unsere nächste Tour mit DC ist geplant. Wir waren sehr zufrieden.',
        author: 'Ulrike Blankenberg',
        meta: 'Dog Camper Einzelbetten',
        image: '/images/live/testi-3.webp',
      },
    ],
  },
  contact: {
    tag: 'Standort & Kontakt',
    headline: 'Wir sind jederzeit für Sie da!',
    subheadline:
      'Unsere Wohnmobilvermietung in Niederkrüchten ist ideal gelegen für den Großraum Düsseldorf, Mönchengladbach, Viersen, Krefeld, Nettetal, Neuss, Köln, Leverkusen & Aachen.',
    hours: 'Flexible Übergabezeiten & persönliche Erreichbarkeit nach Absprache',
  },
  whyDogCamper: {
    tag: 'Warum Dog-Camper?',
    headline: 'Wohnmobilvermietung am Niederrhein & im Großraum Düsseldorf.',
    subheadline:
      'Dein Wohlbefinden & Eure Sicherheit stehen bei Dog-Camper an erster Stelle. Ideal gelegen für deine Reise mit Hund — egal ob Kurztrip oder längere Auszeit.',
    cities: [
      'Düsseldorf',
      'Mönchengladbach',
      'Viersen',
      'Krefeld',
      'Nettetal',
      'Neuss',
      'Köln',
      'Leverkusen',
      'Aachen',
    ],
    licenses: [
      {
        title: 'Führerscheinklasse B (3,5 t)',
        desc: 'Unsere Dog-Camper Einzelbetten-Modelle sind bequem mit dem normalen PKW-Führerschein fahrbar.',
      },
      {
        title: 'Führerscheinklasse C1 (bis 7,5 t)',
        desc: 'Für unser Allrad-Flaggschiff Dog-Camper Crossover (4,1 t zGG auf Mercedes-Basis).',
      },
    ],
    points: [
      {
        num: '01',
        title: 'In Ihrer Nähe in NRW',
        desc: 'Ihre persönliche Wohnmobilvermietung am Niederrhein',
      },
      {
        num: '02',
        title: 'Flexibilität',
        desc: 'Flexibilität bei den Übergabenzeiten, Ausstattung, Erreichbarkeit',
      },
      {
        num: '03',
        title: 'Komplett ausgestattet',
        desc: 'Die Fahrzeuge sind komplett ausgestattet.',
      },
      {
        num: '04',
        title: 'Viele Fahrzeugtypen',
        desc: 'Wir bieten nicht nur Kastenwägen an. Bei uns findest Du auch Wohnwagen und kleine Vans.',
      },
      {
        num: '05',
        title: 'Erfahrung',
        desc: 'Profitiere von unserer langjährigen Erfahrung in der Vermietung (seit 2015)',
      },
      {
        num: '06',
        title: 'Einzigartiger Ort',
        desc: 'Der besondere Ort wo wir sitzen und Euch den Wagen übergeben.',
      },
    ],
    galleryTags: [
      { label: 'Fahrzeugverkauf', image: '/images/fleet-einzelbetten-1.webp' },
      { label: 'Fellnasenposing', image: '/images/philosophy-dogs.webp' },
      { label: 'Crossover Reisen', image: '/images/fleet-crossover.webp' },
      { label: 'Dog-Camper-Station', image: '/images/live/station.webp' },
    ],
  },
  addons: {
    tag: 'Zusatzpakete',
    headline: 'Darf es noch etwas mehr sein ?',
    subheadline:
      'Um Euren Urlaub noch komfortabler zu machen, bieten wir einige spannende Zusatzpakete.',
    items: [
      {
        id: 'starlink',
        title: 'Internet für Unterwegs - Nutze unser Starlink',
        image: '/images/addons/starlink.webp',
        imageAlt: 'Starlink für unterwegs — Internet dabei Paket nur 99,- € / Woche',
        desc: 'Mit unserem Space X/ Starlink genießt Ihr überall perfektes Internet. Freie Sicht auf den Himmel und schon habt Ihr in ganz Europa schnellst mögliches Internet. Ob Ihr noch etwas arbeiten müsst / wollt oder Ihr zur Entspannung streamen möchtet . Dank unserem Starlink habt Ihr eine beste Internetverbindung.',
        price: 'Nur 99,-€ / Woche inkl. unbegrenzten Volumen',
      },
      {
        id: 'bedding',
        title: 'Bettwäsche für die Reise',
        image: '/images/addons/bedding.webp',
        imageAlt: 'Bettwäsche zum Wohlfühlen',
        desc: 'Ihr reist von zuhause an und möchtet keine Bettwäsche mitbringen ? Wir richten Euch gerne Euer Bett her. Wir beziehen für Euch die Betten. Wunderbar gemütlich mit Kopfkissen und Bettdecke . Dazu stellen wir Handtücher in groß und klein zur Verfügung.',
        price: 'Für nur einmalig 35,-€ / Person übernehmen wir das gerne für Euch .',
      },
      {
        id: 'viohealth',
        title: 'Sicherheit unterwegs - Viohealth die App',
        image: '/images/addons/viohealth.webp',
        imageAlt: 'Viohealth App — Medizinische Hilfe jederzeit',
        desc: 'Das Thema Sicherheit und Gesundheit unterwegs ist existenziell, es soll niemals etwas passieren, wenn es jedoch passiert, ist es wichtig einen kompetenten Ansprechpartner, der jederzeit berät, zu haben. Mit Viohealth habt Ihr den Arzt in der App. Ihr habt eine gesundheitliche Auffälligkeit? Dann nehmt, mit dieser App, Kontakt mit einem zuständigen Arzt auf. Er berät Euch und meist kann er entwarnen.',
        price: 'Nur 50,-€ / Reise ( 4 Wochen ) inkl. unbegrenzter Nutzung',
      },
      {
        id: 'vansite',
        title: 'Vansite - Deine Stellplatzflat für die Reise',
        image: '/images/addons/vansite.webp',
        imageAlt: 'VanSite Jahrespass mit App für naturnahe Stellplätze',
        desc: 'Ihr seid flexibel unterwegs und möchtet naturnahe Stellplätze nutzen, ab vom Trubel und mit Verfügbarkeit? Dann nutzt die Stellplatzflat von VanSite',
        price: '',
      },
    ],
  },
  resale: {
    tag: 'Jetzt aktuell • Abverkauf',
    headline: 'Abverkauf unserer Dog-Camper Wohnmobile.',
    desc: 'Du möchtest nicht mieten, sondern einen erfahrenen CamperVan kaufen? Dann ist jetzt der perfekte Zeitpunkt. Wir verkaufen gepflegte Dog-Camper Fahrzeuge aus unserer Vermietflotte — selbstverständlich vollständig ausgestattet und sofort einsatzbereit.',
    cta: 'Kaufangebot anfragen',
  },
  pricing: {
    tag: 'Preise & Mietbedingungen',
    headline: 'Ein Preis, volle Planungssicherheit.',
    subheadline:
      'Ganzjährige Festpreise in allen vier Saisonzeiträumen — ohne versteckte Haustiergebühren.',
    seasons: [
      { name: 'Frühjahr', period: '01.03. – 31.05.' },
      { name: 'Sommer', period: '01.06. – 30.09.' },
      { name: 'Herbst', period: '01.10. – 31.10.' },
      { name: 'Winter', period: '01.11. – 29.02.' },
    ],
    rates: [
      { model: 'Dog-Camper Wohnwagen 2', price: '89,- € / Tag', note: 'Mindestmietdauer 14 Tage' },
      { model: 'Dog-Camper Action Cross', price: '99,- € / Tag', note: 'Neu ab Januar 2027' },
      { model: 'Dog-Camper Einzelbetten 1 & 2', price: '149,- € / Tag', note: 'Klasse B (3,5 t)' },
      { model: 'Dog-Camper Crossover Allrad', price: '219,- € / Tag', note: 'Klasse C1 (4,1 t)' },
    ],
    terms: [
      {
        title: 'Freikilometer & Pauschalen',
        items: [
          '250 Freikilometer / Tag inklusive (Mehrkilometer 0,35 € / km)',
          'Endreinigungspauschale: 99,- € (Crossover: 149,- €) — Rückgabe besenrein',
          'Service- & Übergabepauschale: 99,- € (Crossover: 149,- €)',
          'Mindestmietdauer: 7 Tage (Wohnwagen 2: 14 Tage)',
        ],
      },
      {
        title: 'Kaution & Zahlung',
        items: [
          'Kaution: 1.500,- € (Crossover: 2.500,- €) — 7 Tage vor Abreise per Überweisung',
          '30 % Anzahlung innerhalb von 7 Tagen nach Vertragsabschluss',
          'Restsumme 8 Wochen vor Reiseantritt',
          'Hunde reisen grundsätzlich kostenlos (0 € Aufpreis)',
        ],
      },
      {
        title: 'Versicherung & Fahrer',
        items: [
          'Haftpflicht (100 Mio. €), Teilkasko (1.500 € SB für alle Fahrzeuge)',
          'Vollkasko (2.500 € SB ausschließlich beim Dog-Camper Crossover Allrad)',
          'Inklusive Fahrerschutz & Spezial-Reisemobil-Schutzbrief',
          'Optional: ERGO Camping-Reiseschutz (ca. 13,- € / Tag, SB-Reduzierung auf 200 / 250 €)',
          'Mindestalter 25 Jahre & mind. 5 Jahre Führerscheinbesitz • Nichtraucherfahrzeuge',
        ],
      },
    ],
  },
  partners: {
    tag: 'Unsere Linkempfehlungen',
    headline: 'Unsere Linkempfehlungen',
    items: [
      {
        name: 'Dog-Camper aus Magstadt',
        image: '/images/live/magstadt-logo.webp',
        subtitle: 'Susanne Pintar & Michael Hasse GbR aus Magstadt',
        contactPerson: 'Ansprechpartner : Michael Hasse',
        phone: 'Kontakt: 0172-673 2374',
        phoneHref: 'tel:+491726732374',
        desc: 'Unser Partner aus dem Raum Stuttgart für Euren Urlaub im Camper mit Hund',
        href: 'https://dogcamper.eu/',
        linkLabel: 'www.DogCamper.eu',
      },
      {
        name: 'Laga Reisemobile',
        image: '/images/laga-reisemobile.webp',
        subtitle: '',
        desc: 'Partnerbetrieb für Reisemobile und Serviceangebote rund um Ihr Fahrzeug.',
      },
    ],
  },
  aboutUs: {
    tag: 'Über uns',
    headline: 'Warum gibt es die Dog-Camper?',
    image: '/images/live/about-dogs.webp',
    imageAlt: 'Zwei Hunde vor dem Dog-Camper Banner im Grünen',
    stats: [
      { id: 'years', value: '12', label: 'Jahre Erfahrung' },
      { id: 'vehicles', value: '6', label: 'Fahrzeuge' },
      { id: 'customers', value: '830', label: 'Zufriedene Kunden' },
      { id: 'dreams', value: '455', label: 'Urlaubsträume erfüllt' },
    ],
    chapters: [
      {
        id: 'perfect-holiday',
        title: 'Dog-Camper – Dein perfekter Wohnmobil-Urlaub mit Hund',
        lead: 'Seit über 10 Jahren die erste Adresse für hundefreundliches Camping.',
        paragraphs: [
          'Ein Urlaub im Wohnmobil bedeutet Freiheit, Flexibilität und gemeinsame Zeit – und genau das solltest du auch mit deinem Hund erleben können. Bei Dog-Camper ist dein Vierbeiner nicht nur erlaubt, sondern Ehrengast.',
        ],
      },
      {
        id: 'why-dog-camper',
        title: 'Warum Dog-Camper?',
        paragraphs: [
          'Unsere Geschichte begann im Jahr 2015 – mit unserer Hundedame Franzi. Als wir selbst mit ihr im Wohnmobil verreisen wollten, stellten wir schnell fest: Hunde sind bei vielen Miet-Wohnmobilen nicht willkommen oder nur gegen hohe Zusatzkosten.',
          'Das wollten wir ändern.',
          'Heute blicken wir auf über 10 Jahre Erfahrung zurück und ermöglichen dir und deinem Hund entspannte, sichere und perfekt vorbereitete Reisen im Wohnmobil.',
        ],
      },
      {
        id: 'freedom',
        title: 'Freiheit genießen – mit deinem Hund an deiner Seite',
        bullets: [
          { icon: 'compass', text: 'Entdecke Hundestrände, Bergpässe und Städte in ganz Europa – unabhängig und flexibel' },
          { icon: 'paw', text: 'Dein Hund reist bei Dog-Camper immer kostenfrei und ohne Einschränkungen' },
          { icon: 'car', text: 'Kompakte, wendige und dennoch geräumige Wohnmobile – ideal für Bergstraßen und komfortables Reisen' },
        ],
        closing: 'Camping mit Hund war noch nie so unkompliziert.',
      },
      {
        id: 'advantage',
        title: 'Unsere Erfahrung – dein Vorteil',
        lead: 'Als leidenschaftliche Camper und Hundebesitzer wissen wir genau, worauf es unterwegs ankommt:',
        bullets: [
          { icon: 'package', text: 'Voll ausgestattete Wohnmobile – kein Einräumen nötig, alles ist bereits an Bord' },
          {
            icon: 'paw',
            text: 'Hundefreundliche Ausstattung inklusive: Hundesicherung, Trink- & Fressnapf, Hundeapotheke, Kotbeutel & Dog-Sitter',
          },
          {
            icon: 'sparkles',
            text: 'Optional zubuchbar: Bollerwagen, Hunderampe oder Multianker für noch mehr Komfort',
          },
        ],
        closing:
          'Alle Dog-Camper Wohnmobile ( Crossover ausgenommen ) sind für die Führerscheinklasse B geeignet und haben ein zulässiges Gesamtgewicht von maximal 3,5 t.',
      },
      {
        id: 'experience',
        title: 'Mehr als Urlaub – ein Erlebnis fürs Leben',
        paragraphs: [
          'Unsere Kunden berichten immer wieder, wie schnell der Alltag in Vergessenheit gerät. Du startest gestresst – und kehrst mit einem Lächeln, Entspannung und wertvollen Erinnerungen zurück.',
          'Dog-Camper ist nicht einfach nur Wohnmobil mieten – es ist Zeit für euch.',
        ],
      },
    ],
    booking: {
      heading: 'Jetzt buchen & 2026 gemeinsam mit deinem Hund losfahren',
      websiteLabel: 'Mehr Infos & Buchung: www.Dog-Camper.de',
      websiteUrl: 'http://www.dog-camper.de/',
      email: 'MietMich@Dog-Camper.de',
      phone: '0172 – 21 111 89',
      phoneHref: 'tel:+491722111189',
      greeting: 'Herzliche Grüße',
      teamLabel: 'Dein Dog-Camper-Team',
      names: 'Franzi, Birgit & Detlef Scheer',
    },
  },
};
