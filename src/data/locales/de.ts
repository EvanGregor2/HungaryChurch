import type { SiteContent } from "../siteContent";

export const deContent: SiteContent = {
  meta: {
    brandMain: "Exerzitienhaus St. Arnold",
    brandSub: "Budapest-Budatétény • Missionshaus Nazareth",
    locationLine: "Bajcsy-Zsilinszky utca 3–5, 1223 Budapest, Ungarn",
    orderName: "Gesellschaft des Göttlichen Wortes (Steyler Missionare)",
    orderLatin: "Societas Verbi Divini (SVD)",
    noticeText:
      "WICHTIG! In jedem Fall — auch für Einzelgäste und Familien — ist eine Anmeldung mindestens eine Woche im Voraus über unsere Kontakte erforderlich.",
  },
  nav: {
    house: "Das Haus",
    programs: "Exerzitien",
    community: "Freunde der Mission",
    rates: "Preise",
    about: "Über uns",
    contact: "Kontakt",
    reserve: "Anmeldung",
  },
  hero: {
    locationLabel: "XXII. Bezirk Budapest — Ruhiger Gartenbezirk",
    headline: "Ein ruhiges Exerzitienhaus in Ungarns lebendiger Hauptstadt.",
    lead: "Herzlich willkommen im Exerzitienhaus St. Arnold, geführt von den Steyler Missionaren (SVD). Seit 2006 empfangen wir Einzelgäste, Familien, Pilgergruppen und Gemeinschaften, die Stille, geistliche Erneuerung oder friedliche Gastfreundschaft an der Donau suchen.",
    primaryCta: "Anmeldung & Termine",
    secondaryCta: "Das Haus entdecken",
  },
  welcome: {
    heading: "Herzlich willkommen im Exerzitienhaus St. Arnold!",
    p1: "Wir, die in Ungarn lebenden Steyler Missionare der Gesellschaft des Göttlichen Wortes (SVD), haben 2006 die Pforten unseres Exerzitienhauses in Budatétény geöffnet — für alle, die geistliche Erneuerung und Begleitung suchen. Im selben Jahr wurde das Haus von Kardinal Péter Erdő gesegnet.",
    p2: "Jeder ist in unserem Budapester Haus willkommen: Gruppen und Einzelpersonen, Jugendliche und Senioren, Katholiken und Nichtkatholiken gleichermaßen. Unsere missionarische Spiritualität öffnet die Türen für alle, die seelischen Beistand oder ruhige Einkehr suchen.",
    p3: "Wir hoffen, dass Sie unter unseren Exerzitien, Pilgeraufenthalten und seelsorglichen Angeboten etwas finden, das Ihr geistliches Leben stärkt. Sie sind uns in Budapest herzlich willkommen!",
    signoff: "Mit herzlichem Gruß aus Budapest:",
    directorName: "P. Ferenc (František) Juhos, SVD",
    directorRole: "Leiter des Exerzitienhauses St. Arnold",
    facts: [
      {
        title: "Über 50 Gäste (ein Reisebus)",
        desc: "Einzel- und Zweibettzimmer mit eigener Dusche & WC im 1. und 2. Stock, bequem mit dem Aufzug erreichbar.",
      },
      {
        title: "Kapelle & 5 Seminarräume",
        desc: "Hauskapelle im Untergeschoss, großer Vortragssaal (70–100 Plätze) mit Beamer sowie vier Gruppenräume (8–12 Plätze).",
      },
      {
        title: "12 km bis ins Zentrum",
        desc: "Ruhiges Wohnviertel (~20 Min. mit dem Auto), umzäunter Parkplatz mit breitem Einfahrtstor für Reisebusse.",
      },
    ],
  },
  silenceInterlude: {
    quote: "„Kommt mit an einen einsamen Ort, wo wir allein sind, und ruht ein wenig aus!“",
    reference: "Markusevangelium 6,31",
    context:
      "Diese Worte sprach Jesus zu seinen erschöpften Aposteln. Wir alle brauchen Zeiten der Stille fernab vom Lärm der Welt, um Gott in Ruhe zu begegnen.",
  },
  spaces: {
    heading: "Räume, Kapelle & Garten",
    intro:
      "Obwohl innerhalb der Hauptstadt gelegen, befindet sich unser Haus in einer ruhigen Wohngegend inmitten von Einfamilienhäusern und Gärten — leicht erreichbar mit Auto und öffentlichen Verkehrsmitteln.",
    items: [
      {
        id: "chapel",
        name: "Hauskapelle",
        summary: "Stilles Gebet, Heilige Messe und mehrsprachige Beichte",
        description:
          "Im Untergeschoss lädt unsere stille Kapelle Gästegruppen und Einzelpersonen zu Gebet und Liturgie ein. Nach vorheriger Vereinbarung feiern unsere internationalen SVD-Priester gerne die Heilige Messe oder hören Beichten in mehreren Sprachen.",
        notes: [
          "Offen für Exerzitien- und Pilgergruppen zu Messe und Gebet",
          "Seelsorgliche Begleitung durch internationale SVD-Priester nach Absprache",
          "Warmer Backsteinraum, ideal für innere Sammlung",
        ],
        images: ["/images/chapel.jpg", "/images/group-retreat.jpg"],
      },
      {
        id: "rooms",
        name: "Gästezimmer",
        summary: "Einzel- und Zweibettzimmer mit eigenem Bad & Aufzug",
        description:
          "Wir können etwa 50–60 Gäste gleichzeitig beherbergen (eine volle Reisebusgruppe). Jedes Zimmer hat ein oder zwei Einzelbetten sowie ein eigenes Bad (Dusche und WC). Die Zimmer liegen im 1. und 2. Stock und sind über einen Aufzug für ältere Gäste erreichbar.",
        notes: [
          "1-Bett- und 2-Bett-Zimmer, jeweils mit eigener Dusche & WC",
          "Barrierefreier Aufzug zu den Wohnetagen",
          "Schlichte, saubere und ruhige Zimmer mit Tageslicht",
        ],
        images: ["/images/room-1.jpg", "/images/room-2.jpg", "/images/room-bath.jpg"],
      },
      {
        id: "halls",
        name: "Vortragssaal & Gruppenräume",
        summary: "Großer Saal (70–100 Pers.) + 4 Seminarräume (8–12 Pers.)",
        description:
          "Im unteren Bereich stehen ein großer Vortragssaal mit Projektionstechnik sowie vier kleinere Gruppenräume für Kleingruppengespräche, Pfarrtreffen oder Schulungen bereit.",
        notes: [
          "Vortragssaal für 70–100 Personen mit Beamer",
          "Vier Gruppenräume à 8–12 Plätze für Workshops",
          "Kostenlose Saalnutzung für übernachtende Gästegruppen",
        ],
        images: ["/images/hall-large.jpg", "/images/hall-small.jpg"],
      },
      {
        id: "dining",
        name: "Speisesaal, Salon & Beichtzimmer",
        summary: "Speisesaal (50 Plätze), Aufenthaltsraum & Gesprächszimmer",
        description:
          "Unser Speisesaal bietet Platz für rund 50 Gäste zu Frühstück, Mittag- und Abendessen nach dem Zeitplan Ihrer Gruppe. Zudem laden ein gemütlicher Salon und ein eigenes Zimmer für geistliche Gespräche und Beichte ein.",
        notes: [
          "Hausgemachte, traditionelle ungarische Küche",
          "Gemütlicher Gästesalon mit geistlicher Bibliothek",
          "Ruhiges Zimmer für Beichte und geistliche Begleitung",
        ],
        images: ["/images/dining.jpg", "/images/orig-2609030.jpg", "/images/orig-5963830.jpg"],
      },
      {
        id: "garden",
        name: "Garten & Busparkplatz",
        summary: "Weitläufige Gartenwege und geschlossener Busparkplatz",
        description:
          "Das Grundstück rund um das Haus lädt zu stillen Spaziergängen, Lektüre im Freien oder zum Rosenkranzgebet ein. Unser umzäunter Hof bietet dank extra breiter Einfahrt sicheren Platz für PKWs und große Reisebusse.",
        notes: [
          "Ruhige Gartenbänke für Gebet und Lektüre",
          "Abgeschlossener Parkplatz für Autos und Reisebusse",
          "Extra breites Einfahrtstor für einfache Buszufahrt",
        ],
        images: [
          "/images/orig-5833911.jpg",
          "/images/orig-5972839.jpg",
          "/images/exterior-2.jpg",
          "/images/orig-6398544.jpg",
        ],
      },
    ],
  },
  programs: {
    heading: "Exerzitien, Pilgeraufenthalte & Seelsorge",
    intro:
      "Von stillen Schrift-Exerzitien und Pfarrbewegungen bis hin zu geistlichem Tourismus und Etappenunterkünften für Pilger quer durch Europa.",
    tabs: {
      all: "Alle Angebote",
      group: "Für Gruppen",
      individual: "Einzelexerzitien",
      locals: "Für Budapester",
      pilgrims: "Pilger & Gäste",
    },
    categoryIntros: {
      group:
        "Unser Missionshaus unterstützt Pfarreien, Diözesen, Jugendgruppen, geistliche Bewegungen und säkulare Teams bei Besinnungstagen, Tagungen und Einkehr.",
      individual:
        "Wir bieten einen ruhigen Rahmen für Einzelpersonen, die für Tage der Stille oder persönlich begleitete Bibelexerzitien Abstand vom Alltag suchen.",
      locals:
        "Für Bewohner Budapests und internationale Gäste in der Umgebung bieten wir mehrsprachige Beichtgelegenheit, geistliche Begleitung und monatliche Missionsabende.",
      pilgrims:
        "Wir beherbergen regelmäßig Pilgergruppen auf dem Weg nach Rom oder Međugorje sowie Familien und Budapest-Besucher für 2 bis 5 Tage.",
    },
    items: [
      {
        id: "silence",
        category: "individual",
        title: "Exerzitien „In die Stille“",
        subtitle: "Persönliche Tage des Schweigens und der Erneuerung",
        description:
          "Von Zeit zu Zeit braucht jeder Mensch Stille. Wir empfangen alle — Katholiken ebenso wie Andersglaubende —, die einige ruhige Tage im Gebet und in Erholung verbringen möchten. Auf Wunsch steht ein Priester oder Bruder zum Gespräch bereit.",
        details: [
          "Offen für alle Suchenden unabhängig von der Konfession",
          "Optionales Einzelgespräch mit einem SVD-Priester oder Ordensbruder",
        ],
        actionType: "stay",
        actionLabel: "Über das Anmeldeformular anfragen",
        image: "/images/orig-2032226.jpg",
      },
      {
        id: "guided",
        category: "individual",
        title: "Begleitete Einzelexerzitien",
        subtitle: "Schriftbetrachtung mit täglichem Begleitgespräch",
        description:
          "Stark gegründet auf die Heilige Schrift, die Lehre der Kirche und geistliche Texte wird jede Einkehr individuell nach Ihrer Lebenssituation gestaltet. Teilnehmer verbringen die Zeit in Stille bei der Meditation und treffen täglich ihren Begleiter.",
        details: [
          "Individuell ausgewählte Bibeltexte für die Meditation",
          "Tägliches persönliches Gespräch mit dem Exerzitienleiter",
        ],
        actionType: "stay",
        actionLabel: "Begleitete Exerzitien anfragen",
        image: "/images/orig-2609030.jpg",
      },
      {
        id: "pilgrim-stopover",
        category: "pilgrims",
        title: "Unterkunft für Pilger & Reisende",
        subtitle: "Zwischenstopp nach Rom oder Međugorje & 2–5 Tage Ungarn",
        description:
          "Wir beherbergen häufig Pilger- und Reisegruppen auf dem Weg nach Rom oder Međugorje sowie Gäste, die 2–3 Tage Budapest oder 5–6 Tage Buda, Pest, Eger und das Széchenyi-Bad entdecken.",
        details: [
          "Über 50 Betten in Einzel- und Zweibettzimmern mit eigenem Bad",
          "Frühstück, Mittag- und Abendessen flexibel nach Ihrem Reiseplan",
          "Möglichkeit zu Heiliger Messe und Beichte in unserer Kapelle",
        ],
        actionType: "stay",
        actionLabel: "Pilgeraufenthalt buchen",
        image: "/images/exterior-2.jpg",
      },
      {
        id: "spiritual-tourism",
        category: "pilgrims",
        title: "Geistlicher Tourismus in Budapest",
        subtitle: "Stadtbesichtigung, Ruhe und Stärkung des Glaubens vereinen",
        description:
          "Regenerieren Sie Körper und Seele an der Donau. Neben erschwinglichem Komfort und ungarischer Küche beraten unsere Mitarbeiter Gruppen beim Verbinden von Sehenswürdigkeiten (Burgviertel, Felsenkapelle, St.-Stephans-Basilika, Eger) mit Messe und Gebet.",
        details: [
          "Vorschläge für 2–3-Tage-Kurztrips oder 5-Tage-Ungarnreisen",
          "Ideal für Pfarrwallfahrten, Familien und Jugendgruppen",
        ],
        actionType: "stay",
        actionLabel: "Gruppenanfrage senden",
        image: "/images/orig-5833911.jpg",
      },
      {
        id: "mecs-cursillo",
        category: "group",
        title: "MÉCS, Cursillo & Pfarrexerzitien",
        subtitle: "Einkehrwochenenden für Bewegungen, Jugend und Schulen",
        description:
          "Das ganze Jahr über finden im Haus MÉCS-Tage für Jugend und Paare, 3,5-tägige Cursillo-Wochenenden sowie Schul- und Firmungstage statt.",
        details: [
          "Vollpension und liturgische Räume für Pfarreien & Schulen",
          "SVD-Priester unterstützen auf Wunsch bei Schülerexerzitien",
        ],
        externalLinks: [
          { label: "www.mecsnapok.hu", url: "https://www.mecsnapok.hu" },
          { label: "www.tetenyicursillo.hu", url: "http://www.tetenyicursillo.hu/" },
        ],
        actionType: "stay",
        actionLabel: "Gruppenexerzitien anfragen",
        image: "/images/group-retreat.jpg",
      },
      {
        id: "conferences",
        category: "group",
        title: "Seminare, Tagungen & Workshops",
        subtitle: "Ruhiger Rahmen für kirchliche und säkulare Weiterbildungen",
        description:
          "Mit einem großen Vortragssaal (70–100 Plätze) und vier Gruppenräumen bietet unser Haus einen ruhigen Rahmen für diözesane Treffen, Seminare und weltliche Workshops.",
        details: [
          "Keine Saalmiete für Gruppen mit Übernachtung",
          "Beamer, Gruppenräume und komplette Verpflegung vor Ort",
        ],
        actionType: "stay",
        actionLabel: "Saalverfügbarkeit anfragen",
        image: "/images/hall-small.jpg",
      },
      {
        id: "reconciliation",
        category: "locals",
        title: "Beichtgelegenheit",
        subtitle: "Beichte auf Ungarisch, Englisch & in Missionssprachen",
        description:
          "Unsere SVD-Priester stehen bereit für alle, die in ruhiger Atmosphäre Gottes Barmherzigkeit im Sakrament der Versöhnung erfahren möchten. Neben Ungarisch und Englisch sind nach Absprache auch Polnisch, Indonesisch, Hindi, Rumänisch und Portugiesisch möglich.",
        details: [
          "Nach Terminvereinbarung per Formular oder Telefon (+36 30 749 1379 / +36 1 424 0347)",
          "Beichtväter vor Ort: P. Ferenc, P. Lourdu & P. Benvin Sebastian",
        ],
        actionType: "confession",
        actionLabel: "Beichttermin anfragen",
        image: "/images/orig-5963830.jpg",
      },
      {
        id: "direction",
        category: "locals",
        title: "Geistliches Gespräch",
        subtitle: "Vertrauliches Gespräch mit einem Priester oder Bruder",
        description:
          "Es fällt nicht immer leicht, tiefste Lebensfragen auszusprechen — und doch sehnen sich viele nach jemandem, der wirklich zuhört. Nach vorheriger Anmeldung heißen wir Sie herzlich zu einem ruhigen Gespräch willkommen.",
        details: [
          "Separates, ruhiges Gesprächszimmer",
          "Geben Sie online drei Wunschtermine an",
        ],
        actionType: "spiritual",
        actionLabel: "Geistliches Gespräch anfragen",
        image: "/images/orig-6398544.jpg",
      },
    ],
  },
  community: {
    heading: "Treffen der Freunde der Mission",
    timing: "Jeden letzten Sonntag im Monat",
    lead: "Unser monatliches offenes Treffen für Einheimische, Jugendliche und internationale Missionare — offen für alle Altersgruppen.",
    steps: [
      {
        time: "Nachmittag",
        title: "Jugend für die Weltmission",
        desc: "Bereits am frühen Nachmittag trifft sich unsere missionarische Jugendgruppe im Haus.",
      },
      {
        time: "17:15 Uhr",
        title: "Eucharistische Anbetung",
        desc: "Gemeinsames stilles Gebet und Anbetung in der Kapelle.",
      },
      {
        time: "18:00 Uhr",
        title: "Heilige Messe & Missionsvortrag",
        desc: "Messe mit Predigt unserer Missionare und Jugendchor, gefolgt von einem Vortrag über das missionarische Leben.",
      },
      {
        time: "Begegnung",
        title: "„Missziós pogácsa“ & Tee",
        desc: "Ungezwungene Gemeinschaft im Speisesaal bei traditionellem ungarischem Gebäck und Tee.",
      },
    ],
    galleryLabel: "Gemeinschaftsmomente der Freunde der Mission (20 Fotos)",
    galleryExpand: "Alle 20 Fotos ansehen",
    galleryCollapse: "Weniger Fotos anzeigen",
  },
  scheduleAndReflection: {
    scheduleHeading: "Kalender & Lebensrhythmus",
    scheduleNote:
      "Fragen Sie freie Termine für Einkehrtage in unserem Büro an oder besuchen Sie unseren monatlichen Missionsabend.",
    recurringBox: {
      label: "Monatlicher offener Abend",
      title: "Freunde der Mission — Jeden letzten Sonntag im Monat ab 17:15 Uhr",
      desc: "17:15 Anbetung, 18:00 Messe mit Jugendchor, Missionsbericht und Tee mit Pogácsa im Speisesaal.",
    },
    pastArchiveLabel: "Aus dem Archiv unseres ungarischen Rundbriefs:",
    events: [
      {
        date: "12. März",
        title: "Heilige Schrift & unser Alltag (HU)",
        link: "/images/poster-szit.jpg",
      },
      {
        date: "13.–16. März",
        title: "Männer-Cursillo Esztergom (HU)",
        link: "https://www.bpcursillo.hu/jelentkezes",
      },
      {
        date: "20.–23. März",
        title: "Frauen-Cursillo (HU)",
        link: "https://www.bpcursillo.hu/jelentkezes",
      },
      {
        date: "28.–30. März",
        title: "Fastenexerzitien (HU)",
        link: "https://verbita.hu/hu/news/item:Nagybojti-lelkigyakorlat-2025",
      },
      {
        date: "2.–4. Mai",
        title: "MÉCS-Besinnungstage (HU)",
        link: "https://mecshonlap.hu/mnhreszletek26530098/",
      },
    ],
    reflectionLabel: "Geistlicher Impuls • Wegzehrung",
    reflectionTitle: "Im Licht der Liebe wandeln",
    scripture: "„In ihm war Leben und das Leben war das Licht der Menschen.“",
    scriptureRef: "Johannes 1,4",
    paragraphs: [
      "Jesus kam unter uns und brachte als Emmanuel — Gott mit uns — die Liebe des Vaters. Wenn wir in die Welt blicken, sehen wir dennoch oft Dunkelheit in Herzen und Gedanken. Er wurde geboren, um genau diese Finsternis durch die Kraft der Liebe zu besiegen.",
      "Kann Jesus diese Dunkelheit besiegen? Ja — doch nicht ohne uns, sondern mit unserer Mitarbeit. Er wurde einer von uns, um auf unserem Lebensweg an unserer Seite zum ewigen Heil zu kämpfen.",
    ],
    closingThought:
      "Gemeinsam, durch die Kraft der Liebe, wird Finsternis überwunden, sooft wir durch Ihn, mit Ihm und in Ihm leben.",
  },
  pricing: {
    heading: "Preise",
    effectiveDate: "Gültig ab 1. Februar 2026",
    intro:
      "Trotz der Lage in der Hauptstadt halten wir Unterkunfts- und Verpflegungspreise bewusst bescheiden, damit Pilger, Familien und Exerzitiengäste ruhig verweilen können. Die Einnahmen unterstützen die missionarische Arbeit der Steyler Missionare in Ungarn.",
    currencyDefault: "EUR",
    currencyToggleNote: "Wechseln zwischen Internationalem Tarif (€) und Ungarischem Tarif (HUF)",
    huf: {
      accommodationTitle: "Unterkunft (HUF)",
      accommodation: [
        {
          label: "Erwachsene — Zweibettzimmer",
          note: "+ 650 Ft Ortstaxe (IFA, ab 18 Jahren)",
          price: "10 000 Ft / Person / Nacht",
        },
        {
          label: "Erwachsene — Einzelzimmer",
          note: "+ 650 Ft Ortstaxe (IFA, ab 18 Jahren)",
          price: "12 000 Ft / Person / Nacht",
        },
        {
          label: "Schüler & Studierende",
          note: "Jugend- und Schülergruppen",
          price: "8 000 Ft / Person / Nacht",
        },
        {
          label: "Kinder 13–18 Jahre mit Eltern",
          note: "Familienermäßigung",
          price: "7 000 Ft / Person / Tag",
        },
        {
          label: "Kinder 6–12 Jahre mit Eltern",
          note: "Familienermäßigung",
          price: "6 000 Ft / Person / Tag",
        },
        {
          label: "Kinder unter 6 Jahren mit Eltern",
          note: "Ohne eigenes Bett",
          price: "Kostenlos",
        },
      ],
      mealsTitle: "Verpflegung (HUF)",
      meals: [
        {
          label: "Frühstück oder kaltes Abendessen",
          note: "Im Speisesaal des Hauses",
          price: "2 200 Ft / Person",
        },
        {
          label: "Mittagessen oder warmes Abendessen",
          note: "Warme Hauptmahlzeit",
          price: "3 200 Ft / Person",
        },
      ],
      hallsTitle: "Konferenzräume (HUF)*",
      halls: [
        {
          label: "Großer Vortragssaal (mind. 4 Std.)",
          note: "Unter 4 Stunden: 6 000 Ft / Std.",
          price: "5 500 Ft / Std.",
        },
        {
          label: "Kleiner Gruppenraum (mind. 4 Std.)",
          note: "Unter 4 Stunden: 4 500 Ft / Std.",
          price: "3 500 Ft / Std.",
        },
        {
          label: "Nutzung mehrerer Räume",
          note: "Unabhängig von der Raumzahl",
          price: "5 500 Ft / Std.",
        },
      ],
      hallsWaiver:
        "* Gruppen mit Übernachtung im Haus zahlen keine Saalgebühr.",
      discountsNote:
        "Organisatoren größerer Gruppen (45–50 Personen) können eine Ermäßigung auf den Übernachtungspreis anfragen.",
    },
    eur: {
      accommodationTitle: "Unterkunft (EUR — ab 01.02.2026)",
      accommodation: [
        {
          label: "Erwachsene — Einzelzimmer (1 Bett)",
          note: "+ 2 € Ortstaxe / Nacht (ab 18 Jahren)",
          price: "€35 / Person / Nacht",
        },
        {
          label: "Erwachsene — Zweibettzimmer (2 Betten)",
          note: "+ 2 € Ortstaxe / Nacht (ab 18 Jahren)",
          price: "€30 / Person / Nacht",
        },
        {
          label: "Schüler & Studierende",
          note: "Im Zweibettzimmer",
          price: "€20 / Person / Nacht",
        },
        {
          label: "Kinder 13–18 Jahre (mit Eltern)",
          note: "Familientarif",
          price: "€18 / Person / Nacht",
        },
        {
          label: "Kinder 6–12 Jahre (mit Eltern)",
          note: "Familientarif",
          price: "€16 / Person / Nacht",
        },
        {
          label: "Kinder unter 6 Jahren (mit Eltern)",
          note: "Ohne eigenes Bett",
          price: "Kostenlos",
        },
      ],
      mealsTitle: "Verpflegung (EUR)",
      meals: [
        {
          label: "Frühstück oder kaltes Abendessen",
          note: "Im Speisesaal des Hauses",
          price: "€10 / Person",
        },
        {
          label: "Zweigängiges Mittag- oder warmes Abendessen",
          note: "Nach Ihrem Zeitplan",
          price: "€12 / Person",
        },
      ],
      missionSupportNote:
        "Offizieller Euro-Tarif für internationale Gäste und Pilgergruppen. Konferenzräume sind für Übernachtungsgruppen kostenlos.",
    },
    calculator: {
      heading: "Kostenrechner",
      subtitle: "Berechnen Sie rasch eine unverbindliche Kostenschätzung.",
      currencyLabel: "Währung",
      adultsDouble: "Erwachsene (Zweibettzimmer)",
      adultsSingle: "Erwachsene (Einzelzimmer)",
      students: "Schüler / Studierende",
      children13_18: "Kinder (13–18 J.)",
      children6_12: "Kinder (6–12 J.)",
      nightsLabel: "Nächte (0 = nur Tagesraummiete)",
      mealsHeading: "Tagesverpflegung",
      breakfast: "Frühstück",
      lunch: "Mittagessen",
      dinner: "Warmes Abendessen",
      hallHeading: "Saalmiete (HUF Tagestarif)",
      hallNone: "Kein Saal nötig",
      hallLarge: "Großer Saal / mehrere Räume",
      hallSmall: "Kleiner Gruppenraum",
      hallHours: "Stunden",
      freeHallMessage: "Bei Übernachtung ist die Saalnutzung kostenlos.",
      estimatedTotal: "Geschätzter Gesamtbetrag",
      taxNote: "Inklusive Erwachsenen-Ortstaxe (650 Ft bzw. 2 € / Nacht).",
      transferBtn: "Schätzung in die Anmeldung übernehmen",
    },
  },
  heritage: {
    heading: "Unser Gründer & unsere Gemeinschaft",
    arnold: {
      title: "Hl. Arnold Janssen",
      years: "1837 – 1909",
      p1: "Arnold Janssen wurde 1837 in Goch am Niederrhein geboren. Nach der Priesterweihe lehrte er viele Jahre Mathematik und engagierte sich im Gebetsapostolat, bevor er die Notwendigkeit eines eigenen Missionshauses erkannte.",
      p2: "Infolge des Kulturkampfes wich er 1875 ins niederländische Steyl aus, erwarb ein ehemaliges Gasthaus und gründete die Gesellschaft des Göttlichen Wortes (Steyler Missionare).",
      p3: "Pater Arnold gründete außerdem zwei Frauenkongregationen: die Steyler Missionsschwestern und die Steyler Anbetungsschwestern. Heute wirken die drei Gemeinschaften in über 70 Ländern.",
    },
    verbita: {
      title: "Die Steyler Missionare (Verbiták)",
      p1: "Wir sind Brüder und Priester der Gesellschaft des Göttlichen Wortes (Societas Verbi Divini — SVD) aus verschiedenen Nationen und Kulturen und leben in Ungarn, damit die Frohe Botschaft in den Herzen der Menschen lebendig wird.",
      p2: "Unser Budapester Standort vereint das Missionshaus Nazareth mit dem Exerzitienhaus St. Arnold und heißt jeden Gast in einer lebendigen, betenden Missionsgemeinschaft willkommen.",
      links: [
        { label: "www.steyler.eu/svd (Steyler Europa)", url: "https://www.steyler.eu/svd" },
        { label: "www.verbita.hu (SVD Ungarn)", url: "https://www.verbita.hu" },
        { label: "www.divineword.org (SVD Weltweit)", url: "https://www.divineword.org" },
      ],
    },
  },
  forms: {
    heading: "Anmelde- & Kontaktformulare",
    notice:
      "Bitte denken Sie daran, dass in jedem Fall eine Anmeldung mindestens eine Woche im Voraus nötig ist. Telefon: +36 30 749 1379, +36 30 726 5312 oder +36 1 424 0347.",
    demoDisclaimer:
      "Demo-Vorschau: Formularabsendungen werden hier simuliert und im Livebetrieb direkt an das Hausbüro zugestellt.",
    tabs: {
      stay: "Aufenthalt / Exerzitien",
      confession: "Beichte",
      spiritual: "Geistliches Gespräch",
      question: "Allgemeine Frage",
    },
    fields: {
      name: "Vollständiger Name (oder Gruppe) *",
      email: "E-Mail-Adresse *",
      phone: "Telefonnummer *",
      programType: "Art des Aufenthalts",
      programOptions: [
        "Exerzitien „In die Stille“",
        "Begleitete Einzelexerzitien",
        "Pilger- / Durchreiseunterkunft",
        "2–5 Tage Budapest / Ungarn",
        "Gruppenexerzitien / Tagung",
      ],
      arrival: "Anreisedatum *",
      departure: "Abreisedatum *",
      guests: "Personenzahl *",
      rooms: "Zimmerwunsch (Einzel / Zweibett)",
      meals: "Gewünschte Mahlzeiten",
      confessor: "Gewünschter Priester",
      confessors: [
        "P. Ferenc Juhos, SVD",
        "P. Lourdu, SVD",
        "P. Benvin Sebastian, SVD",
        "Beliebiger SVD-Priester",
      ],
      language: "Gewünschte Sprache",
      languages: [
        "Deutsch / Englisch",
        "Ungarisch",
        "Polnisch",
        "Indonesisch / Hindi / Rumänisch / Portugiesisch (unten angeben)",
      ],
      slot1: "1. Terminwunsch *",
      slot2: "2. Terminwunsch",
      slot3: "3. Terminwunsch",
      message: "Nachricht / Besondere Wünsche",
      gdprConsent: "Ich habe gelesen und akzeptiere die",
      gdprLinkText: "Datenschutzhinweise (DSGVO PDF)",
      submitStay: "Anmeldung absenden",
      submitConfession: "Beichttermin anfragen",
      submitSpiritual: "Gespräch anfragen",
      submitQuestion: "Frage senden",
      successTitle: "Vielen Dank für Ihre Nachricht!",
      successBody:
        "Demo-Bestätigung: Im Livebetrieb wird Ihre Anfrage direkt an irodaszentarnold@gmail.com und szentarnold@verbita.hu gesendet.",
      resetBtn: "Weiteres Formular senden",
    },
  },
  contact: {
    heading: "Adresse, Telefon & Anfahrt",
    gpsWarning:
      "Wichtiger Navi-Hinweis: Achten Sie bei der Eingabe der Straße ins GPS unbedingt auf die Postleitzahl 1223 Budapest (XXII. Bezirk)!",
    addressTitle: "Adresse",
    addressLines: [
      "Exerzitienhaus St. Arnold (Szent Arnold Lelkigyakorlatos Ház)",
      "1223 Budapest (XXII. Bezirk), Bajcsy-Zsilinszky utca 3–5., Ungarn",
    ],
    directorLabel: "Hausleitung (P. Ferenc)",
    officeLabel: "Büro & Anmeldung",
    landlineLabel: "Festnetz",
    openMaps: "In Google Maps öffnen",
    loadMapTitle: "Interaktive Google-Karte",
    loadMapDesc:
      "Zum Schutz Ihrer Privatsphäre (DSGVO) wird Google Maps erst nach Ihrem Klick geladen.",
    loadMapBtn: "Karte laden",
    transitHeading: "Öffentlicher Nahverkehr in Budapest",
    bkkTimetableLabel: "Offizielle BKK-Fahrpläne",
    bus150Warning:
      "Hinweis zu Bus 150: An der Haltestelle ‚Őszibarack utca‘ warten oft keine Fahrgäste — drücken Sie daher rechtzeitig die Haltewunschtaste im Bus!",
    routes: [
      {
        station: "Vom Bahnhof Kelenföld",
        paths: [["Kelenföld vasútállomás → Őszibarack utca: Bus Nr. 150"]],
      },
      {
        station: "Vom Ostbahnhof (Keleti pályaudvar)",
        paths: [
          [
            "Keleti pályaudvar → Kelenföld vasútállomás: Metrolinie M4 (bis Endstation)",
            "Kelenföld vasútállomás → Őszibarack utca: Bus Nr. 150",
          ],
        ],
      },
      {
        station: "Vom Westbahnhof (Nyugati pályaudvar)",
        paths: [
          [
            "Option 1: Nyugati pu. → Kálvin tér (Metro M3, 4 Stationen) → Kelenföld (Metro M4) → Őszibarack utca (Bus Nr. 150)",
          ],
          [
            "Option 2: Nyugati pu. → Móricz Zsigmond körtér (Straßenbahn 6) → Jókai Mór utca (Bus Nr. 33) → Őszibarack utca (Bus Nr. 150, 3 Stationen)",
          ],
        ],
      },
      {
        station: "Vom Südbahnhof (Déli pályaudvar)",
        paths: [
          [
            "Option 1: Déli pu. → Móricz Zsigmond körtér (Straßenbahn 61) → Kelenföld (Metro M4) → Őszibarack utca (Bus Nr. 150)",
          ],
          [
            "Option 2: Déli pu. → Móricz Zsigmond körtér (Straßenbahn 61) → Jókai Mór utca (Bus Nr. 33) → Őszibarack utca (Bus Nr. 150, 3 Stationen)",
          ],
        ],
      },
    ],
    partnersHeading: "Partner & Datenschutz",
    gdprLabel: "Datenschutzhinweise (PDF)",
  },
};
