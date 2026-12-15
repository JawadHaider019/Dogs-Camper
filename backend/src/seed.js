import { countAdmins, countEditors, upsertAdmin } from './auth.js';
import { query, withTransaction } from './db.js';

const INITIAL_TEXTS = {
  heroHeadline: 'Dog-Camper Wohnmobilurlaub mit Hund',
  heroSubheadline:
    'Dog-Camper ist Ihre Wohnmobilvermietung für den Urlaub mit Hund — Vollausstattung ohne Aufpreis.',
  welcomeTag: 'Dog-Camper',
  welcomeHeadline:
    'Dein Wohlbefinden & Eure Sicherheit stehen bei Dog-Camper an erster Stelle',
  abverkaufHeadline: 'Abverkauf unserer Dog-Camper Wohnmobile.',
  abverkaufDesc:
    'Du möchtest nicht mieten, sondern einen erfahrenen CamperVan kaufen? Dann ist jetzt der perfekte Zeitpunkt. Wir verkaufen gepflegte Dog-Camper Fahrzeuge aus unserer Vermietflotte — selbstverständlich vollständig ausgestattet und sofort einsatzbereit.',
  aboutHeadline:
    'Über uns — persönliche Beratung & Leidenschaft für das Reisen mit Hund',
  contactPhone: '0172-21 111 89',
  contactEmail: 'mietmich@dog-camper.de',
};

const INITIAL_VEHICLES = [
  {
    id: 'crossover',
    shortTitle: 'Crossover Allrad',
    title: 'Dog-Camper Crossover Allrad',
    subtitle: 'Der besondere Dog-Camper mit Allrad (Hymer ML-T 570 Crossover)',
    badge: '4×4 Allrad • Klasse C1',
    license: 'Klasse C1 (4,1 t)',
    sleeps: '2 Personen & Hund',
    pricePerNight: '219,- €',
    minDays: 'ab 7 Tage',
    bookingWidgetUrl:
      'https://portal.smarlps.de/p/booking-widget/326599b77acc415ba626fd2066d698e35a8c936559f844ac91f2c5e44acb4ef2',
    calendarSummary:
      'Allrad-Wohnmobil auf Mercedes-Basis mit 190 PS, Automatik, L-Sitzgruppe in Leder, Längseinzelbetten, Riesen-Heckgarage und 230 V Wechselrichter für autarkes Reisen mit Hund.',
    introHeading: 'Kraftvoll, sicher, autark und ein starker Auftritt',
    introText:
      'Mit dem Dog-Camper Crossover mietet Ihr ein eher seltenes Fahrzeug, welches in der Vermietung angeboten wird.',
    coreSpecs: [
      'Mercedes Allrad mit 190 PS',
      'Automatik und alle Sicherheitssysteme',
      '4,1 t, Führerschein C1 erforderlich',
    ],
    comfortHeading: 'Autark unterwegs',
    comfortItems: [
      'Leistungsstarke Lithium-Batterie + Wechselrichter + Solar auf dem Dach',
      '2 Personen Nutzung dank Längseinzelbetten',
      'Fellnase reist kostenlos mit',
      'Große Garage für Tische und Stühle (inkl.)',
      'Dachhaubenventilator für frische Luft',
      'Smart TV an Bord & Internet (Starlink zubuchbar)',
      'Vollständige Ausstattung, Geschirr & Senseo Kaffeemaschine an Bord',
      'Starke Dieselheizung mit Elektrounterstützung',
      '230 V Wechselrichter zuschaltbar (Autarkie)',
      'Lederausstattung & Delta-Felgen für einen starken Auftritt',
    ],
    dogEquipment: [
      'Hund reist kostenlos mit — ohne Zusatzkosten',
      'Platz für entspanntes Liegen im Innenraum',
      'Trinknapf & Fressnapf',
      'Hundeapotheke & Zeckenzange',
      'Kotbeutel & Reiseleckerlies',
      'Hundehandtuch & Dog-Sitter',
    ],
    importantNote:
      'Hinweis: Der Crossover hat auf der Fahrer- und Beifahrerseite einen sehr hohen Einstieg, sodass eine entsprechende Mobilität vorhanden sein muss. Die Kaution beträgt 2.500,- € (vorab per Überweisung).',
    tags: [
      'Ideal für 2 Personen und Hund',
      'L-Sitzgruppe in Leder',
      'Einzelbetten',
      'Allrad mit Automatik und 190 PS',
    ],
    images: [
      'https://dog-camper.de/wp-content/uploads/2025/12/ChatGPT-Image-19.-Dez.-2025-12_58_26.png',
      'https://dog-camper.de/wp-content/uploads/2026/08/IMG_2133-scaled-1920x1920.jpeg',
      'https://dog-camper.de/wp-content/uploads/2025/06/Dog-Camper-Hoch-Titel-1-1080x1080.png',
      'https://dog-camper.de/wp-content/uploads/2025/12/DC-CO-Tisch-und-Sitzbruppe-1256x1256.png',
    ],
    visible: true,
  },
  {
    id: 'einzelbetten-1',
    shortTitle: 'Einzelbetten 1',
    title: 'Dog-Camper Einzelbetten 1 mit Klima',
    subtitle: 'Kompakt, komfortabel & mit Klimaanlage – perfekt für deine Reise',
    badge: 'Einzelbetten 1 • Klasse B',
    license: 'Klasse B (3,5 t)',
    sleeps: '2 Personen & Hund',
    pricePerNight: '149,- €',
    minDays: 'ab 7 Tage',
    bookingWidgetUrl:
      'https://portal.smarlps.de/p/booking-widget/ef619aa2409c483183f680cf2569f3f9c0a9036e0f1e42a1b7964b0f155b53a8',
    calendarSummary:
      'Ein Teilintegrierter mit Längseinzelbetten und Garage. Vollständig ausgestattet mit Markise, Rückfahrkamera und TV. Fahrräder können in der Heckgarage transportiert werden. Euer Hund reist kostenlos mit.',
    introHeading: 'Warum der Dog-Camper mit Einzelbetten',
    introText:
      'Der Dog-Camper bietet den Komfort mit Einzelbetten & Klimaanlage, die an heißen Tagen für angenehme Temperaturen sorgt.',
    coreSpecs: [
      'Platz für 2 Personen & Hund – schlank & dennoch geräumig',
      'Vollwertiges Wohnmobil – mit Luxus-Einzelbetten im Heck',
      'Rückfahrkamera & Navi – entspanntes Reisen & sicheres Rangieren',
      'Internet an Bord – für gemütliche Abende unterwegs',
      'Große Garage – Platz für alles, was mit soll',
    ],
    comfortHeading: 'Komfort innen & außen',
    comfortItems: [
      'Markise – spendet Schatten an sonnigen Tagen',
      'Standklimaanlage – sorgt für angenehme Temperaturen mit Landstrom',
      'Vollautomatische SAT-Anlage & TV',
      'Vollständige Küchen- & Campingausstattung (Geschirr, Stühle, Tisch)',
    ],
    dogEquipment: [
      'Sicherungsangel & Gurtschloss',
      'Trinknapf & Fressnapf',
      'Hundeapotheke & Zeckenzange',
      'Kotbeutel & Reiseleckerlies',
      'Hundehandtuch & Dog-Sitter',
    ],
    importantNote:
      'Sorgloses Reisen für Jedermann/Frau: Unsere Fahrzeuge sind ideal für die Führerscheinklasse B, das Maximalgewicht beträgt 3,5 t.',
    tags: ['Geräumiger Innenraum', 'Einzelbetten', 'Rückfahrkamera', 'Vollautomatische SAT Anlage'],
    images: [
      'https://dog-camper.de/wp-content/uploads/2023/07/1631111820966-scaled.jpg',
      'https://dog-camper.de/wp-content/uploads/2023/07/1631111821029-scaled-1152x1152.jpg',
      'https://dog-camper.de/wp-content/uploads/2023/07/1631111821148-scaled-1152x1152.jpg',
      'https://dog-camper.de/wp-content/uploads/2023/07/1631111821166-scaled-1152x1152.jpg',
    ],
    visible: true,
  },
  {
    id: 'einzelbetten-2',
    shortTitle: 'Einzelbetten 2',
    title: 'Dog-Camper Einzelbetten 2 mit Klima',
    subtitle: 'Mit Standklimaanlage & Fahrradträger mit Liftfunktion',
    badge: 'Einzelbetten 2 • Klasse B',
    license: 'Klasse B (3,5 t)',
    sleeps: '2 Personen & Hund',
    pricePerNight: '149,- €',
    minDays: 'ab 7 Tage',
    bookingWidgetUrl:
      'https://portal.smarlps.de/p/booking-widget/0aa1c7d32172441496b7b6e88d7004a1e652b2b7917541aa81b76ac0bd1a7b34',
    calendarSummary:
      'Baugleich zum Einzelbetten 1, zusätzlich ausgestattet mit einem Fahrradträger mit Liftfunktion für einfaches Be- und Entladen Eurer Räder sowie Standklimaanlage und großer Garage.',
    introHeading: 'Warum der Dog-Camper mit Einzelbetten',
    introText:
      'Der Dog-Camper bietet allen Komfort mit Einzelbetten & Klimaanlage, die für angenehme Temperaturen an heißen oder feuchten Tagen sorgt.',
    coreSpecs: [
      'Platz für 2 Personen & Hund – schlank & dennoch komfortabel',
      'Vollwertiges Wohnmobil – mit luxuriösen Einzelbetten im Heck',
      'Rückfahrkamera & Navi – sicheres Manövrieren & stressfreies Reisen',
      'Internet an Bord – für entspannte Abende unterwegs',
      'Geräumige Garage – viel Platz für Gepäck & Zubehör',
      'Fahrradträger mit Liftfunktion – einfaches Be- & Entladen deiner Räder',
    ],
    comfortHeading: 'Komfort innen & außen',
    comfortItems: [
      'Markise – schützt vor Sonne & Regen',
      'Standklimaanlage – sorgt für Wohlfühlklima mit Landstrom',
      'Vollautomatische SAT-Anlage & TV',
      'Vollständige Küchen- & Campingausstattung (Geschirr, Stühle, Tisch)',
    ],
    dogEquipment: [
      'Sicherungsangel & Gurtschloss',
      'Trinknapf & Fressnapf',
      'Hundeapotheke & Zeckenzange',
      'Kotbeutel & Reiseleckerlies',
      'Hundehandtuch & Dog-Sitter',
    ],
    importantNote:
      'Sorgloses Reisen für Jedermann/Frau: Unsere Fahrzeuge sind ideal für die Führerscheinklasse B, das Maximalgewicht beträgt 3,5 t.',
    tags: ['Geräumiger Innenraum', 'Einzelbetten', 'Rückfahrkamera', 'Vollautomatische SAT Anlage'],
    images: [
      'https://dog-camper.de/wp-content/uploads/2023/02/IMG_20230214_154121-scaled-1920x1920.jpg',
      'https://dog-camper.de/wp-content/uploads/2023/07/1631111821192-scaled-1152x1152.jpg',
      'https://dog-camper.de/wp-content/uploads/2023/07/1631111821201-scaled-1152x1152.jpg',
      'https://dog-camper.de/wp-content/uploads/2023/07/1631111821210-scaled-1152x1152.jpg',
    ],
    visible: true,
  },
  {
    id: 'action-cross',
    shortTitle: 'Action Cross',
    title: 'Dog-Camper Action Cross Wohnwagen',
    subtitle: 'Neu ab Januar 2027 — Kompakt, kernig & mit Mover',
    badge: 'Neu ab 2027 • 1.500 kg',
    license: 'max. 1.500 kg',
    sleeps: '2 Personen & Hund',
    pricePerNight: '99,- €',
    minDays: 'ab 7 Tage',
    bookingWidgetUrl:
      'https://portal.smarlps.de/p/booking-widget/784667e7e75b494aaf74f1f7508d6248abe6997cf0804537bbdd2145202ec97c',
    calendarSummary:
      'Der Dog-Camper Action Cross zeichnet sich durch sein kerniges Design und den großen Wohnraum aus. Maximales Gewicht 1.500 kg mit Mover, elektrische Fußbodenerwärmung, Backofen, Dusche, TV und Umrissbeleuchtung.',
    introHeading: 'Mobilität, Komfort und Autarkie',
    introText:
      'Der Dog-Camper Wohnwagen Action Cross ist ein kompakter Wohnwagen für 2 Personen und Hund. Tagsüber habt Ihr trotz geringer Abmessungen innen sehr viel Wohnraum — die gemütliche Sitzgruppe wird abends zum Bett umgebaut.',
    coreSpecs: [
      'Komplette Ausstattung, Geschirr und alle Küchenartikel',
      'Campingartikel, Stühle, Tisch usw.',
      'Technisches Zubehör, Gas, Sanitärflüssigkeit usw.',
      'Maximales Gesamtgewicht 1.500 kg — komfortabel mit dem Mover bewegt',
    ],
    comfortHeading: 'Besondere Ausstattung',
    comfortItems: [
      'Elektrische Fußbodenerwärmung (an Landstrom)',
      'Backofen & Riesen-Kühlschrank',
      'Dusche an Bord',
      'Optisch attraktive Alufelgen mit Ersatzrad auf der Deichsel',
      'Umrissbeleuchtung LED & TV inkl. Smart TV',
      'Starlink / Internet optional zubuchbar',
    ],
    dogEquipment: [
      'Viel Platz im Wohnraum — der Hund ist Ehrengast',
      'Trinknapf & Fressnapf',
      'Hundeapotheke & Zeckenzange',
      'Kotbeutel & Reiseleckerlies',
      'Hundehandtuch & Dog-Sitter',
    ],
    importantNote:
      'Sorgloses Reisen für Jedermann/Frau: Der Action Cross ist außen klein, wendig und innen groß. Das maximale Gesamtgewicht beträgt 1.500 kg.',
    tags: ['Ideal für 2 aktive Menschen', 'Fensterkonzept', 'Autark und stark', 'Vollausstattung'],
    images: [
      'https://dog-camper.de/wp-content/uploads/2026/09/action-cross-am-See.jpeg',
      'https://dog-camper.de/wp-content/uploads/2026/09/Action-Cross-sitzen--scaled-1920x1920.jpeg',
      '/images/live/fellnasenposing.webp',
      'https://dog-camper.de/wp-content/uploads/2026/09/Action-Cross-Wohnraum-scaled-1920x1920.jpeg',
    ],
    visible: true,
  },
  {
    id: 'wohnwagen',
    shortTitle: 'Wohnwagen',
    title: 'Dog-Camper Wohnwagen',
    subtitle: 'Geräumig, autark & perfekt für einen Urlaub mit Hund',
    badge: 'Wohnwagen • 1.750 kg',
    license: '1.750 kg (ab 14 Tage)',
    sleeps: '2 Personen & Hund',
    pricePerNight: '89,- €',
    minDays: 'ab 14 Tage',
    bookingWidgetUrl:
      'https://portal.smarlps.de/p/booking-widget/4cdc57fe47f847cda6a41d9012aff75eb80e9a12361543a49fc0d8b387e82187',
    calendarSummary:
      'Unser Wohnwagen kann ab einer Reisedauer von 14 Tagen angefragt werden. Ausgestattet mit Mover, eigener Lithium-Batterie, Markise, Smart-TV, eigenem Bad mit Dusche, 50l Wassertank und großem Absorber-Kühlschrank.',
    introHeading: 'Warum unser Wohnwagen?',
    introText:
      'Unser Dog-Camper Wohnwagen bietet maximalen Komfort & Unabhängigkeit – ideal für entspannte Reisen. Bei uns sind Hunde Ehrengäste und kosten keinen Aufpreis.',
    coreSpecs: [
      'Eigenes Bad im Heck – mit getrennter Toilette, Waschbecken & separater Dusche',
      'Autarke Stromversorgung (Lithium-Batterie) – flexibles Campen',
      'Markise – spendet Schatten & schützt vor Regen',
      '2er-Fahrradträger auf der Deichsel – für aktive Urlauber',
      'Smart-TV & Mover – entspannte Unterhaltung & einfaches Rangieren',
      'Maximales Gesamtgewicht: 1.750 kg – flexibel einsetzbar',
    ],
    comfortHeading: 'Perfekt für Hundebesitzer',
    comfortItems: [
      'Dein Hund reist kostenfrei mit! – keine Zusatzkosten für deinen Vierbeiner',
      'Dein Hund hat Platz und wird sich wohl fühlen – genauso wie Ihr',
      '50l Wassertank & großer Absorber-Kühlschrank',
      'Vollständig inkl. Geschirr und Campingartikeln',
    ],
    dogEquipment: [
      'Trinknapf & Fressnapf',
      'Hundeapotheke & Zeckenzange',
      'Kotbeutel & Reiseleckerlies',
      'Hundehandtuch & Dog-Sitter',
    ],
    importantNote:
      'Mindestmietdauer für den Dog-Camper Wohnwagen: 14 Tage. Das maximale Gesamtgewicht beträgt 1.750 kg.',
    tags: ['Bad im Heckbereich', 'Autarke Stromversorgung', 'Mover', 'Fahrradträger'],
    images: [
      'https://dog-camper.de/wp-content/uploads/2022/09/IMG_20220716_105051-scaled.jpg',
      'https://dog-camper.de/wp-content/uploads/2022/09/IMG_20220126_154146-1-900x900.jpg',
      'https://dog-camper.de/wp-content/uploads/2022/09/IMG_20220126_154123-1-scaled-1152x1152.jpg',
      'https://dog-camper.de/wp-content/uploads/2022/09/IMG_20220126_154051-1-scaled-1152x1152.jpg',
    ],
    visible: true,
  },
];

const INITIAL_PRICING = {
  seasons: [
    {
      id: 'fruehjahr',
      label: 'Frühjahr',
      period: '01. März bis 31. Mai',
      headline: 'Mit dem Dog-Camper in das Frühjahr starten',
      desc: 'Hier kannst Du in den Frühling starten und die besten Ziele in aller Ruhe genießen, besuche die Hotspots, genieße die Strände in der Zeit wo Hunde meist erlaubt sind. Die Sonne findest Du.',
      image: 'https://dog-camper.de/wp-content/uploads/2022/09/spring-street.jpeg',
      imageAlt: 'Dog-Camper im Frühjahr',
    },
    {
      id: 'sommer',
      label: 'Sommer',
      period: '01. Juni bis 30. September',
      headline: 'Mit dem Dog-Camper die beste Zeit genießen',
      desc: 'Jetzt scheint die Sonne und es sind Ferien, Dein Ziel ist sicher reserviert. Dann kannst Du mit dem Dog-Camper zur besten Zeit in der ersten Reihe stehen, Du hast alles richtig gemacht.',
      note: 'Schöne Ferien ab:',
      image: 'https://dog-camper.de/wp-content/uploads/2022/09/summer-street.jpeg',
      imageAlt: 'Dog-Camper im Sommer',
    },
    {
      id: 'herbst',
      label: 'Herbst',
      period: '01. Oktober bis 31. Oktober',
      headline: 'Mit dem Dog-Camper den goldenen Herbst genießen',
      desc: 'Die Seen und Meere sind noch warm, mit den Hunden darfst wieder an den Strand, es wird ruhiger, genau Deine Zeit um mit dem Dog-Camper einen goldenen Oktober genießen zu können.',
      note: 'Laß es ruhig angehen und tanke noch einmal richtig auf…',
      image: 'https://dog-camper.de/wp-content/uploads/2022/09/autumn-street.jpeg',
      imageAlt: 'Dog-Camper im goldenen Herbst',
    },
    {
      id: 'winter',
      label: 'Winter',
      period: '01. November bis 29. Februar',
      headline: 'Mit dem Dog-Camper durch den kalten Winter fahren',
      desc: 'Der Winter hat seinen ganz besonderen Reiz, sei es in der Stadt, am Meer oder auch in den Bergen. Packt die dicken Jacken ein, die Heizung sorgt für mollige Wärme im Dog-Camper.',
      note: 'Jetzt bist Du überall Zuhause…',
      image: 'https://dog-camper.de/wp-content/uploads/2022/09/winter-steet.jpeg',
      imageAlt: 'Dog-Camper im Winter',
    },
  ],
  vehicleRates: [
    { name: 'Dog-Camper Einzelbetten 1', price: '149,- €', note: 'Klasse B (3,5 t)' },
    { name: 'Dog-Camper Einzelbetten 2', price: '149,- €', note: 'Klasse B (3,5 t)' },
    { name: 'Dog-Camper Action Cross', price: '99,- €', note: 'Neu ab Januar 2027' },
    { name: 'Dog-Camper Wohnwagen', price: '89,- €', note: 'ab 14 Tage' },
    { name: 'Dog-Camper Crossover Allrad', price: '219,- €', note: 'Allrad • Klasse C1' },
  ],
  fees: [
    {
      id: 'cleaning',
      title: 'Endreinigungspauschale',
      price: '99,- €',
      subPrice: 'Dog-Camper Crossover: 149,- €',
      desc: 'Dein Urlaub geht bis zur letzten Minute: Rückgabe besenrein — die komplette Außen- und Endreinigung übernehmen wir für Dich.',
    },
    {
      id: 'service',
      title: 'Service- & Übergabepauschale',
      price: '99,- €',
      subPrice: 'Dog-Camper Crossover: 149,- €',
      desc: 'Ausführliche Einweisung, Gasflasche, Sanitärflüssigkeit, technisches Zubehör und persönliche Übergabe inklusive.',
    },
    {
      id: 'deposit',
      title: 'Kaution & Selbstbehalt',
      price: '1.500,- €',
      subPrice: 'Crossover Kaution: 2.500,- €',
      desc: 'Die Kaution wird bargeldlos bis spätestens 7 Tage vor Abreise überwiesen und nach schadenfreier Rückkehr zurückerstattet. Teilkasko: 1.500,- € Selbstbehalt (Crossover Vollkasko: 2.500,- € Selbstbehalt).',
    },
    {
      id: 'mileage',
      title: 'Freikilometer & Mietdauer',
      price: '250 km / Tag',
      subPrice: 'Mindestmietdauer: 7 Tage',
      desc: '250 Freikilometer pro Tag inklusive (Mehrkilometer 0,35 € / km). Mindestmietdauer 7 Tage (Dog-Camper Wohnwagen: 14 Tage).',
    },
  ],
  protection: {
    badge: 'Empfehlung für Eure Reise',
    title: 'Urlaubsschutzbrief & ERGO Reiseversicherung',
    priceNote: 'ca. 13,00 € / Tag',
    ergoUrl:
      'https://www.reiseversicherung.de/baRuntime/start?agency=030624000000&ba=CDW-Caravan&confirmationtarget=Info@Caravan-Vermieter-Bund.de&confirmationtype=emailplaintext&agent=CVBDog-Camper',
    intro:
      'Wir empfehlen einen zusätzlichen Urlaubsschutzbrief, den wir gerne für Sie abschließen. Damit Sie vor, während und ggf. auch nach Ihrer Reise gut geschützt unterwegs sind, empfehlen wir Ihnen den Camping-Reiseschutz unseres Partners ERGO Reiseversicherung, dem Marktführer unter den Reiseversicherern in Deutschland.',
    benefits: [
      'Kautionsversicherung (Reduzierung des Selbstbehaltes auf 200,- € / 250,- €)',
      'Rücktrittskosten-Versicherung',
      'Mietabbruch-Versicherung',
      'Inhaltsversicherung (für Ihr Gepäck)',
      'Mietausfallversicherung und vieles mehr',
    ],
  },
};

const INITIAL_REVIEWS = [
  {
    quote:
      'Lieber Detlef, Danke für zwei wunderschöne Wochen und das ich mich immer mit Fragen bei Dir melden durfte. Wir haben uns von der ersten Sekunde in unserem „Pepper“ wohl gefühlt und die Ruhe am Meer genossen. Ganz viele liebe Grüße und bis zum nächsten Mal.',
    author: 'Steffi und Christiane',
    meta: 'mit Lola • Ostsee & Meer',
    image: '/images/live/testi-1.webp',
  },
  {
    quote:
      'Es war wirklich eine traumhafte Reise, von Anfang an ein Gefühl von Urlaub und Freiheit. Alles verlief reibungslos und bei Anliegen stand Detlef immer zur Seite. Unsere Fellnase hatte genug Platz und ein riesiges Kuschelbett. Unser Hund und wir haben uns rundum wohl gefühlt.',
    author: 'Vanessa, Lars und Paula',
    meta: 'mit Paula • Traumhafte Auszeit',
    image: '/images/live/testi-2.webp',
  },
  {
    quote:
      'Wenn man mit einem gemieteten Wohnmobil seinen Urlaub genießen will, ist man bei Dog-Camper genau richtig. Der unkomplizierte Ablauf vor und nach der Vermietung sowie die kleinen Extras für die Fellnasen haben den perfekten Einstieg in eine unvergessliche Zeit geebnet.',
    author: 'Michael und Daniela',
    meta: 'mit Kora • Rundum sorglos',
    image: '/images/live/testi-3.webp',
  },
];

const INITIAL_BLOG_POSTS = [
  {
    slug: 'entspannt-mit-hund-im-wohnmobil-tipps-fuer-die-erste-reise',
    title: 'Entspannt mit Hund im Wohnmobil: Tipps für die erste Reise',
    date: '2026-12-01',
    excerpt:
      'Worauf Ihr bei der ersten Wohnmobil-Tour mit Eurem Vierbeiner achten solltet — von der Sicherung während der Fahrt bis zum passenden Stellplatz.',
    coverImage: '/images/philosophy-dogs.webp',
    content:
      'Ein Urlaub im Wohnmobil bedeutet Freiheit pur — besonders, wenn der Hund einfach mitreisen darf.\n\n## Sicherheit während der Fahrt\n\nIn jedem unserer Dog-Camper ist eine passende Sicherungsangel und ein Gurtschloss-Adapter serienmäßig an Bord. So reist Euer Hund sicher und entspannt mit.\n\n## Alles Wichtige bereits eingepackt\n\nTrinknapf, Fressnapf, Hundeapotheke, Zeckenzange, Kotbeutel und Handtuch warten schon im Fahrzeug auf Euch — einfach einsteigen und losfahren.',
    published: true,
  },
  {
    slug: 'neu-ab-2027-dog-camper-action-cross-und-crossover-allrad',
    title: 'Neu ab 2027: Dog-Camper Action Cross & Crossover Allrad',
    date: '2026-11-18',
    excerpt:
      'Kompakter Reisewohnwagen mit Fußbodenerwärmung oder kraftvoller Hymer ML-T 570 Allrad — unsere Highlights für die Saison 2027.',
    coverImage: '/images/live/action-cross.webp',
    content:
      'Für die kommende Reisesaison erweitern wir unsere Flotte um spannende Möglichkeiten für Aktivurlauber mit Hund.\n\n## Der Dog-Camper Action Cross\n\nMit 590 cm Länge und max. 1.500 kg Gesamtgewicht bleibt der Action Cross kompakt und wendig. Elektrische Fußbodenerwärmung, Backofen, Dusche und Smart-TV sorgen für maximalen Komfort.\n\n## Hymer ML-T 570 Crossover Allrad\n\n190 PS, Automatik und echte Autarkie — ideal für alle, die auch abseits der klassischen Routen unterwegs sein möchten.',
    published: true,
  },
];

export async function ensureSeedData() {
  const adminCount = await countAdmins();
  if (adminCount === 0) {
    const email = process.env.DEFAULT_ADMIN_EMAIL || 'admin@dog-camper.de';
    const password = process.env.DEFAULT_ADMIN_PASSWORD || 'DogCamper2027!';
    await upsertAdmin(email, password);
    console.log(`[seed] Default admin created: ${email}`);
  }

  // The Ratgeber login is only seeded when both variables are set, and only
  // while no editor exists — so a deleted editor stays deleted across restarts
  // and nobody gets a guessable default account they never asked for.
  const editorEmail = process.env.DEFAULT_EDITOR_EMAIL;
  const editorPassword = process.env.DEFAULT_EDITOR_PASSWORD;
  if (editorEmail && editorPassword && (await countEditors()) === 0) {
    try {
      await upsertAdmin(editorEmail, editorPassword, 'editor');
      console.log(`[seed] Ratgeber editor created: ${editorEmail}`);
    } catch (err) {
      console.warn(`[seed] Ratgeber editor not created: ${err.message}`);
    }
  }

  await withTransaction(async (client) => {
    const { rows: textRows } = await client.query('SELECT count(*)::int AS n FROM texts');
    if (textRows[0].n === 0) {
      for (const [k, v] of Object.entries(INITIAL_TEXTS)) {
        await client.query('INSERT INTO texts (key, value) VALUES ($1, $2)', [k, v]);
      }
      console.log('[seed] Default texts seeded.');
    }

    const { rows: vehicleRows } = await client.query('SELECT count(*)::int AS n FROM vehicles');
    if (vehicleRows[0].n === 0) {
      for (let i = 0; i < INITIAL_VEHICLES.length; i++) {
        const v = INITIAL_VEHICLES[i];
        await client.query(
          'INSERT INTO vehicles (id, position, visible, data) VALUES ($1, $2, $3, $4)',
          [v.id, i, v.visible !== false, JSON.stringify(v)],
        );
      }
      console.log('[seed] Default vehicles seeded.');
    }

    const { rows: pricingRows } = await client.query('SELECT count(*)::int AS n FROM pricing');
    if (pricingRows[0].n === 0) {
      await client.query('INSERT INTO pricing (key, data) VALUES ($1, $2)', [
        'main',
        JSON.stringify(INITIAL_PRICING),
      ]);
      console.log('[seed] Default pricing seeded.');
    }

    const { rows: reviewRows } = await client.query('SELECT count(*)::int AS n FROM reviews');
    if (reviewRows[0].n === 0) {
      for (let i = 0; i < INITIAL_REVIEWS.length; i++) {
        const r = INITIAL_REVIEWS[i];
        await client.query(
          'INSERT INTO reviews (position, quote, author, meta, image) VALUES ($1, $2, $3, $4, $5)',
          [i, r.quote, r.author, r.meta, r.image],
        );
      }
      console.log('[seed] Default reviews seeded.');
    }

    const { rows: blogRows } = await client.query('SELECT count(*)::int AS n FROM blog_posts');
    if (blogRows[0].n === 0) {
      for (const p of INITIAL_BLOG_POSTS) {
        await client.query(
          `INSERT INTO blog_posts (slug, title, excerpt, content, cover_image, published, published_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7)`,
          [
            p.slug,
            p.title,
            p.excerpt,
            p.content,
            p.coverImage,
            p.published,
            p.published ? new Date(p.date) : null,
          ],
        );
      }
      console.log('[seed] Default blog posts seeded.');
    }
  });
}
