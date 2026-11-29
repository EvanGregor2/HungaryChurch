import type { SiteContent } from "../siteContent";

export const itContent: SiteContent = {
  meta: {
    brandMain: "Casa di Esercizi S. Arnoldo",
    brandSub: "Budapest-Budatétény • Casa Missionaria Nazaret",
    locationLine: "Bajcsy-Zsilinszky utca 3–5, 1223 Budapest, Ungheria",
    orderName: "Società del Verbo Divino (Missionari Verbiti)",
    orderLatin: "Societas Verbi Divini (SVD)",
    noticeText:
      "IMPORTANTE! In tutti i casi — anche per ospiti singoli e famiglie — è richiesta la prenotazione con almeno una settimana di anticipo tramite i nostri contatti.",
  },
  nav: {
    house: "La Casa",
    programs: "Esercizi",
    community: "Amici della Missione",
    rates: "Prezzi",
    about: "Chi siamo",
    contact: "Contatti",
    reserve: "Iscrizione",
  },
  hero: {
    locationLabel: "XXII Distretto di Budapest — Quartiere residenziale alberato",
    headline: "Una casa di silenzio e preghiera nella capitale dell’Ungheria.",
    lead: "Un cordiale benvenuto alla Casa di Esercizi Spirituali Sant’Arnoldo, guidata dai Missionari Verbiti (SVD). Dal 2006 accogliamo singoli, famiglie, gruppi di pellegrini e comunità in cerca di silenzio, rinnovamento spirituale e ospitalità serena vicino al Danubio.",
    primaryCta: "Iscrizione e Appuntamenti",
    secondaryCta: "Scopri la Casa",
  },
  welcome: {
    heading: "Benvenuti alla Casa di Esercizi Sant’Arnoldo!",
    p1: "Noi, i membri della Società del Verbo Divino (Missionari Verbiti) residenti in Ungheria, abbiamo aperto nel 2006 le porte della nostra casa a Budatétény per tutti coloro che cercano ristoro spirituale e guida. Nello stesso anno la casa è stata benedetta dal Cardinale Péter Erdő.",
    p2: "Tutti sono i benvenuti nella nostra casa di Budapest: gruppi e singoli, giovani e anziani, cattolici e non cattolici. La nostra spiritualità missionaria apre le porte a chiunque abbia bisogno di sostegno interiore o di un riposo silenzioso.",
    p3: "Speriamo che tra i nostri esercizi spirituali, l’accoglienza pellegrini e le proposte pastorali possiate trovare ciò che nutre la vostra vita spirituale. Vi aspettiamo con gioia a Budapest!",
    signoff: "Con un cordiale benvenuto da Budapest:",
    directorName: "P. Ferenc (František) Juhos, SVD",
    directorRole: "Direttore della Casa di Esercizi S. Arnoldo",
    facts: [
      {
        title: "Oltre 50 ospiti (un pullman)",
        desc: "Camere singole e doppie con bagno privato (doccia e WC) al 1° e 2° piano, servite da ascensore.",
      },
      {
        title: "Cappella e 5 sale riunioni",
        desc: "Cappella al piano inferiore, sala conferenze da 70–100 posti con proiettore e 4 salette da 8–12 posti.",
      },
      {
        title: "A 12 km dal centro",
        desc: "Quartiere tranquillo (~20 min in auto), parcheggio recintato con ampio cancello per autobus turistici.",
      },
    ],
  },
  silenceInterlude: {
    quote: "«Venite in disparte, voi soli, in un luogo deserto, e riposatevi un po’».",
    reference: "Vangelo secondo Marco 6,31",
    context:
      "Queste parole Gesù le rivolse ai suoi apostoli stanchi. Tutti abbiamo bisogno di momenti di solitudine lontano dal rumore del mondo per incontrare Dio nel silenzio.",
  },
  spaces: {
    heading: "Cappella, Camere e Giardino",
    intro:
      "Pur trovandosi nella capitale, la nostra casa sorge in un tranquillo quartiere residenziale circondato da case familiari e giardini, facilmente raggiungibile sia in auto che con i mezzi pubblici.",
    items: [
      {
        id: "chapel",
        name: "Cappella",
        summary: "Preghiera silenziosa, Santa Messa e confessioni multilingui",
        description:
          "Al piano inferiore si trova una cappella raccolta a disposizione di gruppi e singoli per la preghiera e la liturgia. Su accordo anticipato, i nostri sacerdoti internazionali SVD celebrano la Santa Messa o ascoltano confessioni in varie lingue.",
        notes: [
          "Aperta a gruppi di ritiro e pellegrini per Messa e preghiera",
          "Assistenza pastorale dai sacerdoti internazionali SVD su appuntamento",
          "Ambiente caldo in mattoni che favorisce il raccoglimento",
        ],
        images: ["/images/chapel.jpg", "/images/group-retreat.jpg"],
      },
      {
        id: "rooms",
        name: "Camere per gli Ospiti",
        summary: "Camere singole e doppie con bagno privato e ascensore",
        description:
          "Possiamo ospitare circa 50–60 persone contemporaneamente (un intero pullman turistico). Ogni camera dispone di uno o due letti singoli e bagno privato (doccia e WC). Le camere sono al 1° e 2° piano e servite da ascensore per gli ospiti anziani.",
        notes: [
          "Camere singole e doppie con doccia e WC privati",
          "Ascensore di accesso ai piani residenziali",
          "Stanze semplici, pulite, silenziose e luminose",
        ],
        images: ["/images/room-1.jpg", "/images/room-2.jpg", "/images/room-bath.jpg"],
      },
      {
        id: "halls",
        name: "Sale Conferenze e di Gruppo",
        summary: "Sala grande (70–100 posti) + 4 salette (8–12 posti)",
        description:
          "Al piano inferiore offriamo un’ampia sala conferenze attrezzata con proiezione per conferenze e convegni, oltre a quattro salette per lavori di gruppo, incontri parrocchiali o corsi.",
        notes: [
          "Sala principale da 70–100 posti con videoproiettore",
          "Quattro salette da 8–12 posti per lavori in piccoli gruppi",
          "Uso gratuito delle sale per i gruppi che pernottano in casa",
        ],
        images: ["/images/hall-large.jpg", "/images/hall-small.jpg"],
      },
      {
        id: "dining",
        name: "Sala da Pranzo, Salotto e Sala Confessioni",
        summary: "Refettorio da 50 posti, salotto comune e sala colloqui",
        description:
          "Il nostro refettorio ospita circa 50 persone per colazione, pranzo e cena secondo gli orari del gruppo. A disposizione anche un accogliente salotto per la conversazione e una stanza dedicata alla direzione spirituale e alla confessione.",
        notes: [
          "Cucina tradizionale ungherese preparata in casa",
          "Accogliente salotto con biblioteca per gli ospiti",
          "Stanza riservata per colloqui spirituali e confessioni",
        ],
        images: ["/images/dining.jpg", "/images/orig-2609030.jpg", "/images/orig-5963830.jpg"],
      },
      {
        id: "garden",
        name: "Giardino e Parcheggio Pullman",
        summary: "Viali alberati in giardino e parcheggio interno per bus",
        description:
          "Il giardino attorno alla casa offre spazi tranquilli per passeggiare, leggere all’aperto o pregare il Rosario. Il cortile chiuso accoglie sia auto che grandi autobus turistici grazie all’ingresso molto ampio.",
        notes: [
          "Panchine tranquille in giardino per lettura e preghiera",
          "Parcheggio recintato sicuro per auto e pullman",
          "Cancello extra-largo per agevole manovra dei bus",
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
    heading: "Esercizi Spirituali, Pellegrinaggi e Pastorale",
    intro:
      "Dagli esercizi biblici nel silenzio ai movimenti parrocchiali, fino al turismo spirituale e all’ospitalità di tappa per i pellegrini in viaggio attraverso l’Europa.",
    tabs: {
      all: "Tutte le proposte",
      group: "Per Gruppi",
      individual: "Ritiri Individuali",
      locals: "Per Residenti a Budapest",
      pilgrims: "Pellegrini e Ospiti",
    },
    categoryIntros: {
      group:
        "La nostra Casa Missionaria sostiene parrocchie, diocesi, gruppi giovanili, movimenti e realtà laiche che cercano un tempo di qualità per esercizi spirituali, formazione o riposo.",
      individual:
        "Offriamo un ambiente raccolto per chi desidera staccare dal rumore quotidiano per giornate di silenzio o esercizi spirituali guidati personalmente.",
      locals:
        "Per i residenti a Budapest e gli ospiti internazionali offriamo il Sacramento della Riconciliazione in più lingue, direzione spirituale e serate missionarie mensili.",
      pilgrims:
        "Accogliamo regolarmente pullman di pellegrini diretti a Roma o Međugorje, oltre a famiglie e visitatori a Budapest per soggiorni da 2 a 5 giorni.",
    },
    items: [
      {
        id: "silence",
        category: "individual",
        title: "Ritiro «Verso il Silenzio»",
        subtitle: "Giornate individuali di silenzio e ristoro spirituale",
        description:
          "Di tanto in tanto tutti abbiamo bisogno di silenzio. Accogliamo chiunque — cattolico o di altra confessione — desideri trascorrere alcuni giorni sereni nella preghiera e nella quiete. Su richiesta è disponibile un sacerdote o fratello verbita.",
        details: [
          "Aperto a tutti i cercatori indipendentemente dalla confessione",
          "Colloquio facoltativo con un sacerdote o religioso SVD",
        ],
        actionType: "stay",
        actionLabel: "Richiedi tramite modulo",
        image: "/images/orig-2032226.jpg",
      },
      {
        id: "guided",
        category: "individual",
        title: "Esercizi Spirituali Guidati",
        subtitle: "Meditazione biblica con colloquio personale quotidiano",
        description:
          "Radicati nella Sacra Scrittura, nell’insegnamento della Chiesa e negli scritti cristiani, gli esercizi vengono modellati sulla vostra situazione personale. I partecipanti meditano nel silenzio e incontrano ogni giorno la guida spirituale.",
        details: [
          "Brani biblici scelti individualmente per la meditazione",
          "Incontro personale quotidiano con la guida del ritiro",
        ],
        actionType: "stay",
        actionLabel: "Richiedi Esercizi Guidati",
        image: "/images/orig-2609030.jpg",
      },
      {
        id: "pilgrim-stopover",
        category: "pilgrims",
        title: "Alloggio per Pellegrini e Viaggiatori",
        subtitle: "Tappa verso Roma o Međugorje e visite di 2–5 giorni in Ungheria",
        description:
          "Ospitiamo frequentemente gruppi e singoli in pellegrinaggio verso Roma o Međugorje, nonché ospiti che trascorrono 2–3 giorni a Budapest o 5–6 giorni visitando Buda, Pest, Eger e le Terme Széchenyi.",
        details: [
          "Oltre 50 posti letto in camere singole e doppie con bagno",
          "Colazione, pranzo e cena adattati ai vostri orari di viaggio",
          "Possibilità di Santa Messa e confessioni nella nostra cappella",
        ],
        actionType: "stay",
        actionLabel: "Prenota Soggiorno Pellegrini",
        image: "/images/exterior-2.jpg",
      },
      {
        id: "spiritual-tourism",
        category: "pilgrims",
        title: "Turismo Spirituale a Budapest",
        subtitle: "Unire visita culturale, riposo e rinnovamento della fede",
        description:
          "Rigeneratevi nel corpo e nello spirito nella città storica sul Danubio. Oltre al comfort a prezzi contenuti e alla cucina locale, assistiamo i gruppi nell’abbinare le visite (Castello di Buda, Chiesa nella Grotta, Basilica di Santo Stefano, Eger) con la preghiera e la Messa.",
        details: [
          "Proposte di visita breve (2–3 giorni) o tour di 5 giorni",
          "Ideale per pellegrinaggi parrocchiali, famiglie e gruppi giovanili",
        ],
        actionType: "stay",
        actionLabel: "Richiedi per il tuo Gruppo",
        image: "/images/orig-5833911.jpg",
      },
      {
        id: "mecs-cursillo",
        category: "group",
        title: "MÉCS, Cursillo e Ritiri Parrocchiali",
        subtitle: "Fine settimana residenziali per movimenti, giovani e scuole",
        description:
          "Durante tutto l’anno la casa ospita ritiri MÉCS (giovani e coppie), corsi Cursillo di 3,5 giorni e giornate di ritiro per scuole e cresimandi.",
        details: [
          "Pensione completa e spazi liturgici per gruppi parrocchiali e scolastici",
          "Sacerdoti SVD disponibili per animare giornate spirituali",
        ],
        externalLinks: [
          { label: "www.mecsnapok.hu", url: "https://www.mecsnapok.hu" },
          { label: "www.tetenyicursillo.hu", url: "http://www.tetenyicursillo.hu/" },
        ],
        actionType: "stay",
        actionLabel: "Richiedi Ritiro di Gruppo",
        image: "/images/group-retreat.jpg",
      },
      {
        id: "conferences",
        category: "group",
        title: "Convegni, Corsi e Formazione",
        subtitle: "Contesto sereno per incontri ecclesiali e laici",
        description:
          "Con una sala da 70–100 posti e quattro salette, la nostra casa accoglie incontri diocesani, seminari educativi e giornate di formazione in un clima silenzioso e ordinato.",
        details: [
          "Nessun costo aggiuntivo per le sale ai gruppi che pernottano",
          "Videoproiettore, salette di gruppo e ristorazione completa",
        ],
        actionType: "stay",
        actionLabel: "Verifica Disponibilità Sale",
        image: "/images/hall-small.jpg",
      },
      {
        id: "reconciliation",
        category: "locals",
        title: "Sacramento della Riconciliazione",
        subtitle: "Confessioni in ungherese, inglese e lingue missionarie",
        description:
          "I nostri sacerdoti SVD sono disponibili per chi cerca un luogo tranquillo dove vivere la misericordia di Dio nella confessione. Oltre a ungherese e inglese, previo accordo è possibile confessarsi in polacco, indonesiano, hindi, rumeno e portoghese.",
        details: [
          "Su appuntamento via modulo o telefono (+36 30 749 1379 / +36 1 424 0347)",
          "Confessori residenti: P. Ferenc, P. Lourdu e P. Benvin Sebastian",
        ],
        actionType: "confession",
        actionLabel: "Prenota Confessione",
        image: "/images/orig-5963830.jpg",
      },
      {
        id: "direction",
        category: "locals",
        title: "Direzione Spirituale",
        subtitle: "Colloquio riservato con un sacerdote o fratello in ascolto",
        description:
          "Non è sempre facile aprirsi sulle domande più profonde della vita; eppure molti cercano una persona che sappia davvero ascoltare. Vi accogliamo volentieri su appuntamento.",
        details: [
          "Saletta dedicata riservata ai colloqui spirituali",
          "Proponete online tre date e orari preferiti",
        ],
        actionType: "spiritual",
        actionLabel: "Richiedi Colloquio",
        image: "/images/orig-6398544.jpg",
      },
    ],
  },
  community: {
    heading: "Incontri degli Amici della Missione",
    timing: "Ogni ultima domenica del mese",
    lead: "Il nostro incontro mensile aperto a residenti, giovani e missionari internazionali — senza limiti di età.",
    steps: [
      {
        time: "Pomeriggio",
        title: "Giovani per la Missione",
        desc: "Nel primo pomeriggio si riunisce in casa il gruppo giovanile missionario.",
      },
      {
        time: "17:15",
        title: "Adorazione Eucaristica",
        desc: "Preghiera silenziosa e adorazione comune nella cappella.",
      },
      {
        time: "18:00",
        title: "Santa Messa e Testimonianza",
        desc: "Messa con omelia dei padri missionari e coro giovanile, seguita da una presentazione sulla vita missionaria.",
      },
      {
        time: "Fraternità",
        title: "«Missziós pogácsa» e Tè",
        desc: "Conversazione informale in refettorio con focaccine tradizionali ungheresi e tè caldo.",
      },
    ],
    galleryLabel: "Momenti comunitari degli Amici della Missione (20 foto)",
    galleryExpand: "Vedi tutte le 20 foto",
    galleryCollapse: "Mostra meno foto",
  },
  scheduleAndReflection: {
    scheduleHeading: "Calendario e Ritmo",
    scheduleNote:
      "Contattate il nostro ufficio per le date disponibili di ritiro e camere, oppure unitevi alla nostra serata missionaria mensile.",
    recurringBox: {
      label: "Serata Mensile Aperta",
      title: "Amici della Missione — Ultima domenica del mese dalle 17:15",
      desc: "17:15 Adorazione, 18:00 Messa con coro giovanile, testimonianza missionaria e rinfresco con pogácsa e tè.",
    },
    pastArchiveLabel: "Archivio recente dal nostro bollettino ungherese:",
    events: [
      {
        date: "12 Marzo",
        title: "Sacra Scrittura e Vita Quotidiana (HU)",
        link: "/images/poster-szit.jpg",
      },
      {
        date: "13–16 Marzo",
        title: "Cursillo Uomini di Esztergom (HU)",
        link: "https://www.bpcursillo.hu/jelentkezes",
      },
      {
        date: "20–23 Marzo",
        title: "Cursillo Donne (HU)",
        link: "https://www.bpcursillo.hu/jelentkezes",
      },
      {
        date: "28–30 Marzo",
        title: "Ritiro di Quaresima (HU)",
        link: "https://verbita.hu/hu/news/item:Nagybojti-lelkigyakorlat-2025",
      },
      {
        date: "2–4 Maggio",
        title: "Giornate MÉCS (HU)",
        link: "https://mecshonlap.hu/mnhreszletek26530098/",
      },
    ],
    reflectionLabel: "Riflessione Spirituale • Viatico",
    reflectionTitle: "Camminare nella Luce dell’Amore",
    scripture: "«In lui era la vita e la vita era la luce degli uomini».",
    scriptureRef: "Giovanni 1,4",
    paragraphs: [
      "Gesù è venuto tra noi portando l’amore del Padre come Emmanuele — Dio con noi. Eppure guardando il mondo spesso scorgiamo oscurità nei cuori e nelle menti. Egli è nato precisamente per vincere queste tenebre con la forza dell’amore.",
      "Può Gesù sconfiggere questa oscurità? Sì — ma non senza di noi, bensì con la nostra collaborazione. Si è fatto uno di noi per lottare al nostro fianco lungo il cammino aspro della vita verso la salvezza eterna.",
    ],
    closingThought:
      "Insieme, attraverso la forza dell’amore, le tenebre sono vinte ogni volta che viviamo per Cristo, con Cristo e in Cristo.",
  },
  pricing: {
    heading: "Prezzi",
    effectiveDate: "In vigore dal 1° febbraio 2026",
    intro:
      "Nonostante la posizione nella capitale, manteniamo tariffe modeste per alloggio e pasti affinché pellegrini, famiglie ed esercitandi possano riposare serenamente. I proventi sostengono l’opera missionaria SVD in Ungheria.",
    currencyDefault: "EUR",
    currencyToggleNote: "Passa tra Tariffe Internazionali (€) e Tariffe Ungheresi (HUF)",
    huf: {
      accommodationTitle: "Alloggio (HUF)",
      accommodation: [
        {
          label: "Adulti — camera a 2 letti",
          note: "+ 650 Ft tassa di soggiorno (IFA, oltre i 18 anni)",
          price: "10 000 Ft / persona / notte",
        },
        {
          label: "Adulti — camera singola (1 letto)",
          note: "+ 650 Ft tassa di soggiorno (IFA, oltre i 18 anni)",
          price: "12 000 Ft / persona / notte",
        },
        {
          label: "Studenti / Giovani",
          note: "Gruppi giovanili e scolastici",
          price: "8 000 Ft / persona / notte",
        },
        {
          label: "Ragazzi 13–18 anni con i genitori",
          note: "Sconto famiglia",
          price: "7 000 Ft / persona / giorno",
        },
        {
          label: "Bambini 6–12 anni con i genitori",
          note: "Sconto famiglia",
          price: "6 000 Ft / persona / giorno",
        },
        {
          label: "Bambini sotto i 6 anni con i genitori",
          note: "Senza letto aggiunto",
          price: "Gratuito",
        },
      ],
      mealsTitle: "Pasti (HUF)",
      meals: [
        {
          label: "Colazione o cena fredda",
          note: "Serviti nel nostro refettorio",
          price: "2 200 Ft / persona",
        },
        {
          label: "Pranzo o cena calda",
          note: "Pasto principale caldo",
          price: "3 200 Ft / persona",
        },
      ],
      hallsTitle: "Sale Conferenze (HUF)*",
      halls: [
        {
          label: "Sala grande (min. 4 ore)",
          note: "Meno di 4 ore: 6 000 Ft / ora",
          price: "5 500 Ft / ora",
        },
        {
          label: "Saletta di gruppo (min. 4 ore)",
          note: "Meno di 4 ore: 4 500 Ft / ora",
          price: "3 500 Ft / ora",
        },
        {
          label: "Utilizzo di più sale insieme",
          note: "Indipendentemente dal numero di sale",
          price: "5 500 Ft / ora",
        },
      ],
      hallsWaiver:
        "* I gruppi che pernottano in casa non pagano il noleggio delle sale.",
      discountsNote:
        "I responsabili di gruppi numerosi (45–50 persone) possono richiedere una tariffa agevolata sull’alloggio.",
    },
    eur: {
      accommodationTitle: "Alloggio (EUR — dal 01-02-2026)",
      accommodation: [
        {
          label: "Adulti — Camera singola (1 letto)",
          note: "+ €2 tassa di soggiorno / notte (oltre i 18 anni)",
          price: "€35 / persona / notte",
        },
        {
          label: "Adulti — Camera doppia (2 letti)",
          note: "+ €2 tassa di soggiorno / notte (oltre i 18 anni)",
          price: "€30 / persona / notte",
        },
        {
          label: "Studenti / Giovani",
          note: "In camere a 2 letti",
          price: "€20 / persona / notte",
        },
        {
          label: "Ragazzi 13–18 anni (con genitori)",
          note: "Tariffa famiglia",
          price: "€18 / persona / notte",
        },
        {
          label: "Bambini 6–12 anni (con genitori)",
          note: "Tariffa famiglia",
          price: "€16 / persona / notte",
        },
        {
          label: "Bambini sotto i 6 anni (con genitori)",
          note: "Senza letto aggiunto",
          price: "Gratuito",
        },
      ],
      mealsTitle: "Pasti (EUR)",
      meals: [
        {
          label: "Colazione o cena fredda",
          note: "Nel refettorio della casa",
          price: "€10 / persona",
        },
        {
          label: "Pranzo a due portate o cena calda",
          note: "Adattato al vostro programma",
          price: "€12 / persona",
        },
      ],
      missionSupportNote:
        "Tariffario ufficiale in Euro per ospiti internazionali e gruppi pellegrini. Sale conferenze gratuite per chi pernotta.",
    },
    calculator: {
      heading: "Calcolatore Soggiorno",
      subtitle: "Combina adulti, studenti e ragazzi per una stima immediata.",
      currencyLabel: "Valuta",
      adultsDouble: "Adulti (Camera doppia)",
      adultsSingle: "Adulti (Camera singola)",
      students: "Studenti",
      children13_18: "Ragazzi (13–18 anni)",
      children6_12: "Bambini (6–12 anni)",
      nightsLabel: "Notti (0 = solo affitto sala diurno)",
      mealsHeading: "Pasti giornalieri",
      breakfast: "Colazione",
      lunch: "Pranzo",
      dinner: "Cena calda",
      hallHeading: "Sala Conferenze (tariffe HUF)",
      hallNone: "Nessuna sala",
      hallLarge: "Sala grande / più sale",
      hallSmall: "Saletta di gruppo",
      hallHours: "Ore",
      freeHallMessage: "Soggiorno con pernottamento: uso delle sale gratuito.",
      estimatedTotal: "Totale stimato",
      taxNote: "La stima include la tassa di soggiorno adulti (650 Ft o €2 / notte).",
      transferBtn: "Includi stima nel modulo di iscrizione",
    },
  },
  heritage: {
    heading: "Il Nostro Fondatore e la Comunità",
    arnold: {
      title: "San Arnoldo Janssen",
      years: "1837 – 1909",
      p1: "Arnoldo Janssen nacque nel 1837 a Goch, in Germania. Ordinato sacerdote, insegnò matematica per molti anni promuovendo l’Apostolato della Preghiera, maturando la necessità di un seminario missionario.",
      p2: "A causa del Kulturkampf, nel 1875 passò nel villaggio olandese di Steyl, acquistando un’antica locanda per fondarvi la Società del Verbo Divino.",
      p3: "Padre Arnoldo fondò anche due congregazioni femminili: le Missionarie Serve dello Spirito Santo e le Suore dell’Adorazione. Oggi le tre famiglie servono in oltre 70 Paesi.",
    },
    verbita: {
      title: "I Missionari Verbiti (Verbiták)",
      p1: "Siamo fratelli e sacerdoti della Società del Verbo Divino (Societas Verbi Divini — SVD), provenienti da diverse nazioni e culture, impegnati in Ungheria affinché la Buona Notizia di Cristo viva nei cuori.",
      p2: "La nostra sede di Budapest ospita la comunità missionaria Nazaret e la Casa di Esercizi S. Arnoldo, accogliendo ogni ospite in un ambiente vivo di preghiera e missione.",
      links: [
        { label: "www.divineword.org (SVD Mondiale)", url: "https://www.divineword.org" },
        { label: "www.verbita.hu (SVD Ungheria)", url: "https://www.verbita.hu" },
        { label: "www.steyler.eu/svd (Europa)", url: "https://www.steyler.eu/svd" },
      ],
    },
  },
  forms: {
    heading: "Moduli di Iscrizione e Contatto",
    notice:
      "Ricordiamo che è necessario un preavviso di almeno una settimana. Potete anche chiamarci al +36 30 749 1379, +36 30 726 5312 o al fisso +36 1 424 0347.",
    demoDisclaimer:
      "Anteprima demo: in produzione l’invio recapita la richiesta direttamente all’ufficio prenotazioni.",
    tabs: {
      stay: "Soggiorno / Ritiro",
      confession: "Confessione",
      spiritual: "Direzione Spirituale",
      question: "Domanda Generale",
    },
    fields: {
      name: "Nome e Cognome (o Gruppo) *",
      email: "Indirizzo Email *",
      phone: "Numero di Telefono *",
      programType: "Tipo di Soggiorno",
      programOptions: [
        "Ritiro «Verso il Silenzio»",
        "Esercizi Spirituali Guidati",
        "Alloggio Pellegrini / Viaggiatori",
        "Visita di 2–5 giorni a Budapest / Ungheria",
        "Ritiro di Gruppo / Convegno",
      ],
      arrival: "Data di Arrivo *",
      departure: "Data di Partenza *",
      guests: "Numero di Ospiti *",
      rooms: "Preferenza Camere (Singola / Doppia)",
      meals: "Pasti Richiesti (Colazione / Pranzo / Cena)",
      confessor: "Sacerdote Preferito",
      confessors: [
        "P. Ferenc Juhos, SVD",
        "P. Lourdu, SVD",
        "P. Benvin Sebastian, SVD",
        "Qualsiasi sacerdote SVD disponibile",
      ],
      language: "Lingua Preferita",
      languages: [
        "Italiano / Inglese",
        "Ungherese",
        "Polacco",
        "Indonesiano / Hindi / Rumeno / Portoghese (specificare sotto)",
      ],
      slot1: "1° Orario Proposto *",
      slot2: "2° Orario Proposto",
      slot3: "3° Orario Proposto",
      message: "Messaggio / Richieste Particolari",
      gdprConsent: "Ho letto e accetto l’",
      gdprLinkText: "Informativa Privacy (GDPR PDF)",
      submitStay: "Invia Iscrizione",
      submitConfession: "Richiedi Confessione",
      submitSpiritual: "Richiedi Colloquio",
      submitQuestion: "Invia Domanda",
      successTitle: "Grazie per il vostro messaggio!",
      successBody:
        "Conferma demo: in produzione la richiesta viene inviata a irodaszentarnold@gmail.com e szentarnold@verbita.hu.",
      resetBtn: "Invia un altro modulo",
    },
  },
  contact: {
    heading: "Indirizzi, Telefoni e Trasporti",
    gpsWarning:
      "Avviso GPS importante: inserendo la via nel navigatore, verificare sempre il CAP 1223 Budapest (XXII distretto)!",
    addressTitle: "Indirizzo",
    addressLines: [
      "Casa di Esercizi S. Arnoldo (Szent Arnold Lelkigyakorlatos Ház)",
      "1223 Budapest (Distretto XXII), Bajcsy-Zsilinszky utca 3–5., Ungheria",
    ],
    directorLabel: "Direttore (P. Ferenc)",
    officeLabel: "Ufficio Prenotazioni",
    landlineLabel: "Telefono fisso",
    openMaps: "Apri in Google Maps",
    loadMapTitle: "Mappa Interattiva Google",
    loadMapDesc:
      "Per tutelare la vostra privacy (GDPR), Google Maps viene caricato solo dopo il clic.",
    loadMapBtn: "Carica Mappa",
    transitHeading: "Trasporto Pubblico a Budapest",
    bkkTimetableLabel: "Orari Ufficiali BKK",
    bus150Warning:
      "Nota Autobus 150: alla fermata «Őszibarack utca» spesso non ci sono passeggeri in attesa — prenotate sempre la fermata con il pulsante sul bus!",
    routes: [
      {
        station: "Dalla Stazione Ferroviaria Kelenföld",
        paths: [["Kelenföld vasútállomás → Őszibarack utca: Autobus n. 150"]],
      },
      {
        station: "Dalla Stazione Keleti (Est)",
        paths: [
          [
            "Keleti pályaudvar → Kelenföld vasútállomás: Metro linea M4 (fino al capolinea)",
            "Kelenföld vasútállomás → Őszibarack utca: Autobus n. 150",
          ],
        ],
      },
      {
        station: "Dalla Stazione Nyugati (Ovest)",
        paths: [
          [
            "Opzione 1: Nyugati pu. → Kálvin tér (Metro M3, 4 fermate) → Kelenföld (Metro M4) → Őszibarack utca (Autobus n. 150)",
          ],
          [
            "Opzione 2: Nyugati pu. → Móricz Zsigmond körtér (Tram n. 6) → Jókai Mór utca (Autobus n. 33) → Őszibarack utca (Autobus n. 150, 3 fermate)",
          ],
        ],
      },
      {
        station: "Dalla Stazione Déli (Sud)",
        paths: [
          [
            "Opzione 1: Déli pu. → Móricz Zsigmond körtér (Tram n. 61) → Kelenföld (Metro M4) → Őszibarack utca (Autobus n. 150)",
          ],
          [
            "Opzione 2: Déli pu. → Móricz Zsigmond körtér (Tram n. 61) → Jókai Mór utca (Autobus n. 33) → Őszibarack utca (Autobus n. 150, 3 fermate)",
          ],
        ],
      },
    ],
    partnersHeading: "Comunità Partner e Privacy",
    gdprLabel: "Informativa sulla Privacy (PDF)",
  },
};
