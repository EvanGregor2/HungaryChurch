import type { SiteContent } from "../siteContent";

export const skContent: SiteContent = {
  meta: {
    brandMain: "Exercičný dom sv. Arnolda",
    brandSub: "Budapešť-Budatétény • Misijný dom Nazaret",
    locationLine: "Bajcsy-Zsilinszky utca 3–5, 1223 Budapešť, Maďarsko",
    orderName: "Spoločnosť Božieho Slova (Verbisti)",
    orderLatin: "Societas Verbi Divini (SVD)",
    noticeText:
      "DÔLEŽITÉ! Vo všetkých prípadoch — aj pri príchode jednotlivcov a rodín — je potrebné nahlásiť sa minimálne týždeň vopred prostredníctvom uvedených kontaktov.",
  },
  nav: {
    house: "O dome",
    programs: "Duchovné cvičenia",
    community: "Priatelia misií",
    rates: "Cenník",
    about: "O nás",
    contact: "Kontakt",
    reserve: "Prihláška",
  },
  hero: {
    locationLabel: "XXII. obvod Budapešti — Tichá záhradná štvrť",
    headline: "Dom ticha a modlitby v hlavnom meste Maďarska.",
    lead: "Srdečne vás vítame v Exercičnom dome sv. Arnolda, ktorý vedú misionári verbisti (SVD). Od roku 2006 prijímame jednotlivcov, rodiny, pútnikov a spoločenstvá hľadajúce ticho, duchovnú obnovu a pokojné pohostinstvo pri Dunaji.",
    primaryCta: "Prihláška a termíny",
    secondaryCta: "Spoznajte dom",
  },
  welcome: {
    heading: "Srdečne vás vítame v Exercičnom dome sv. Arnolda!",
    p1: "My, členovia Spoločnosti Božieho Slova (verbisti) pôsobiaci v Maďarsku, sme v roku 2006 otvorili brány nášho exercičného domu v Budatétény pre všetkých, ktorí hľadajú duchovné posilnenie a vedenie. V tom istom roku dom požehnal kardinál Péter Erdő.",
    p2: "V našom dome v Budapešti je vítaný každý: skupiny aj jednotlivci, mladí aj starší, katolíci aj nekatolíci. Naša misijná spiritualita nám nedovoľuje zavrieť dvere pred nikým, kto potrebuje duchovnú oporu či tichý odpočinok.",
    p3: "Veríme, že medzi našimi duchovnými cvičeniami, pohostinnosťou pre pútnikov a pastoračnou ponukou nájdete niečo, čo obohatí váš duchovný život. Srdečne vás vítame v Budapešti!",
    signoff: "So srdečným pozdravom z Budapešti:",
    directorName: "P. Ferenc (František) Juhos, SVD",
    directorRole: "Riaditeľ Exercičného domu sv. Arnolda",
    facts: [
      {
        title: "Cca 50+ hostí (jeden autobus)",
        desc: "Jedno- a dvojlôžkové izby s vlastnou sprchou a WC na 1. a 2. poschodí, dostupné výťahom.",
      },
      {
        title: "Kaplnka a 5 prednáškových sál",
        desc: "Dolná kaplnka, veľká aula (70–100 miest) s projektorom a štyri menšie miestnosti (8–12 miest).",
      },
      {
        title: "12 km od centra Budapešti",
        desc: "Pokojná obytná štvrť (~20 min autom), uzavreté parkovisko so širokou bránou pre autobusy.",
      },
    ],
  },
  silenceInterlude: {
    quote: "„Poďte vy sami do ústrania na pusté miesto a trochu si odpočiňte.“",
    reference: "Evanjelium podľa Marka 6,31",
    context:
      "Tieto slová povedal Ježiš svojim unaveným apoštolom. Každý z nás potrebuje chvíle samoty ďaleko od hluku sveta, aby sme sa v tichu stretli s Bohom.",
  },
  spaces: {
    heading: "Kaplnka, izby a záhrada",
    intro:
      "Hoci sa dom nachádza v hlavnom meste, stojí v pokojnej obytnej zóne obklopenej rodinnými domami a záhradami, s dobrou dostupnosťou autom aj verejnou dopravou.",
    items: [
      {
        id: "chapel",
        name: "Dolná kaplnka",
        summary: "Tichá modlitba, svätá omša a spoveď vo viacerých jazykoch",
        description:
          "Na dolnom podlaží sa nachádza tichá kaplnka, ktorú môžu skupiny aj jednotlivci kedykoľvek využiť na modlitbu a liturgiu. Po vopred dohodnutom termíne naši medzinárodní kňazi SVD radi slúžia svätú omšu alebo spovedajú vo viacerých jazykoch.",
        notes: [
          "Otvorená pre exercitantov a pútnikov na svätú omšu a modlitbu",
          "Duchovná služba medzinárodných kňazov SVD po dohode",
          "Príjemný tehlový priestor podporujúci sústredenie",
        ],
        images: ["/images/chapel.jpg", "/images/group-retreat.jpg"],
      },
      {
        id: "rooms",
        name: "Ubytovacie izby",
        summary: "Jedno- a dvojlôžkové izby s vlastným sociálnym zariadením a výťahom",
        description:
          "Naraz môžeme ubytovať približne 50–60 hostí (kapacita plného zájazdového autobusu). Každá izba má 1 alebo 2 pevné lôžka a vlastnú kúpeľňu (sprcha a WC). Izby na 1. a 2. poschodí sú pre seniorov dostupné výťahom.",
        notes: [
          "1- a 2-lôžkové izby s vlastnou sprchou a WC",
          "Výťah na všetky ubytovacie podlažia",
          "Jednoduché, čisté a tiché izby s denným svetlom",
        ],
        images: ["/images/room-1.jpg", "/images/room-2.jpg", "/images/room-bath.jpg"],
      },
      {
        id: "halls",
        name: "Konferenčné a skupinové sály",
        summary: "Hlavná sála (70–100 osôb) + 4 seminárne miestnosti (8–12 osôb)",
        description:
          "Dolné podlažie ponúka veľkú prednáškovú sálu vybavenú projekčnou technikou a štyri menšie miestnosti vhodné pre prácu v skupinkách, farské stretnutia či školenia.",
        notes: [
          "Veľká prednášková sála pre 70–100 osôb s projektorom",
          "Štyri menšie sály pre 8–12 osôb na skupinovú prácu",
          "Pre ubytované skupiny prenájom sál bez poplatku",
        ],
        images: ["/images/hall-large.jpg", "/images/hall-small.jpg"],
      },
      {
        id: "dining",
        name: "Jedáleň, salónik a spovedná miestnosť",
        summary: "Jedáleň pre 50 osôb, spoločenská miestnosť a rozhovorňa",
        description:
          "Naša jedáleň pojme približne 50 hostí na raňajky, obedy a večere prispôsobené programu vašej skupiny. Hosťom slúži aj útulný salónik a samostatná miestnosť na duchovné rozhovory a svätú spoveď.",
        notes: [
          "Domáca tradičná kuchyňa pripravovaná priamo v dome",
          "Príjemný spoločenský salónik s knižnicou",
          "Osobitná tichá miestnosť na duchovné rozhovory a spoveď",
        ],
        images: ["/images/dining.jpg", "/images/orig-2609030.jpg", "/images/orig-5963830.jpg"],
      },
      {
        id: "garden",
        name: "Záhrada a parkovanie pre autobusy",
        summary: "Pokojné záhradné chodníky a uzavreté parkovisko pre autobus",
        description:
          "Okolie domu ponúka priestor na tiché prechádzky, čítanie na vzduchu či modlitbu ruženca. Náš oplotený dvor pohodlne pojme osobné autá aj zájazdový autobus vďaka extra širokej bráne.",
        notes: [
          "Lavičky v pokojnej záhrade na modlitbu a rozjímanie",
          "Bezpečné parkovanie vo dvore pre autá aj autobusy",
          "Široká brána umožňujúca bezproblémový vjazd autobusu",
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
    heading: "Duchovné cvičenia, púte a pastorácia",
    intro:
      "Od individuálnych biblických exercícií v tichu cez farské a mládežnícke stretnutia až po duchovný turizmus a nocľah pre pútnikov na cestách Európou.",
    tabs: {
      all: "Všetky ponuky",
      group: "Pre skupiny",
      individual: "Individuálne",
      locals: "Pre veriacich v Budapešti",
      pilgrims: "Pútnici a hostia",
    },
    categoryIntros: {
      group:
        "Náš Misijný dom pomáha farnostiam, diecézam, mládeži, hnutiam aj svetským organizáciám pri organizovaní duchovných obnov, školení a oddychu.",
      individual:
        "Ponúkame pokojné zázemie pre jednotlivcov, ktorí chcú na pár dní odstúpiť z denného zhonu do ticha modlitby alebo osobne vedených exercícií.",
      locals:
        "Obyvateľom Budapešti a cudzincom žijúcim v okolí ponúkame svätú spoveď vo viacerých jazykoch, duchovné rozhovory a mesačné stretnutia Priateľov misií.",
      pilgrims:
        "Pravidelne vítame pútnické autobusy smerujúce do Ríma či Medžugoria, ako aj rodiny a návštevníkov Budapešti na 2 až 5 dní.",
    },
    items: [
      {
        id: "silence",
        category: "individual",
        title: "Rekolekcia „Do ticha“",
        subtitle: "Súkromné dni mlčania a duchovného načerpania",
        description:
          "Z času na čas každý potrebuje ticho. Vítame každého — katolíkov aj nekatolíkov —, kto cíti potrebu stráviť niekoľko pokojných dní v modlitbe a odpočinku. Na požiadanie je k dispozícii kňaz alebo brat na rozhovor.",
        details: [
          "Otvorené pre každého hľadajúceho bez ohľadu na vierovyznanie",
          "Možnosť osobného rozhovoru s kňazom alebo rehoľníkom SVD",
        ],
        actionType: "stay",
        actionLabel: "Prihlásiť sa cez formulár",
        image: "/images/orig-2032226.jpg",
      },
      {
        id: "guided",
        category: "individual",
        title: "Osobne vedené exercície",
        subtitle: "Rozjímanie nad Písmom s denným duchovným sprevádzaním",
        description:
          "Exercície sú pevne zakotvené vo Svätom písme, učení Cirkvi a kresťanských textoch, pričom sa formujú individuálne podľa vašej životnej situácie. Súčasťou programu je tichá meditácia a každodenný osobný rozhovor so sprievodcom.",
        details: [
          "Biblické texty vyberané na mieru pre tichú meditáciu",
          "Každodenné osobné stretnutie s vedúcim exercícií",
        ],
        actionType: "stay",
        actionLabel: "Požiadať o vedené exercície",
        image: "/images/orig-2609030.jpg",
      },
      {
        id: "pilgrim-stopover",
        category: "pilgrims",
        title: "Ubytovanie pre pútnikov a cestujúcich",
        subtitle: "Zastávka na ceste do Ríma či Medžugoria & pobyty v Maďarsku",
        description:
          "Často u nás prenocujú skupiny aj jednotlivci putujúci do Ríma alebo Medžugoria, ako aj hostia na 2–3 dni v Budapešti či na 5–6 dní spoznávajúci Budín, Pešť, Eger a kúpele Széchenyi.",
        details: [
          "Vyše 50 lôžok v 1- a 2-lôžkových izbách s vlastnou kúpeľňou",
          "Stravovanie prispôsobené vášmu cestovnému harmonogramu",
          "Možnosť svätej omše a spovede v našej kaplnke",
        ],
        actionType: "stay",
        actionLabel: "Rezervovať pútnický pobyt",
        image: "/images/exterior-2.jpg",
      },
      {
        id: "spiritual-tourism",
        category: "pilgrims",
        title: "Duchovný turizmus v Budapešti",
        subtitle: "Spojenie poznávania pamiatok, oddychu a viery",
        description:
          "Obnovte sily tela i ducha v historickom meste na Dunaji. Okrem priaznivých cien a domácej kuchyne pomáhame skupinám spojiť návštevu pamiatok (Budínsky hrad, Skalný kostol, Bazilika sv. Štefana, Eger) s modlitbou a omšou.",
        details: [
          "Odporúčané 2–3 dňové pobyty alebo 5-dňový program po Maďarsku",
          "Ideálne pre farské púte, rodiny a mládež",
        ],
        actionType: "stay",
        actionLabel: "Dopyt pre skupinu",
        image: "/images/orig-5833911.jpg",
      },
      {
        id: "mecs-cursillo",
        category: "group",
        title: "MÉCS, Cursillo a farské obnovy",
        subtitle: "Víkendové pobyty pre hnutia, mládež a školy",
        description:
          "Počas roka náš dom hostí stretnutia MÉCS pre mladých a manželov, 3,5-dňové kurzy Cursillo a duchovné dni pre cirkevné školy či birmovancov.",
        details: [
          "Plná penzia a liturgické priestory pre farnosti a školy",
          "Kňazi SVD pomáhajú na požiadanie s vedením duchovných dní",
        ],
        externalLinks: [
          { label: "www.mecsnapok.hu", url: "https://www.mecsnapok.hu" },
          { label: "www.tetenyicursillo.hu", url: "http://www.tetenyicursillo.hu/" },
        ],
        actionType: "stay",
        actionLabel: "Dopyt na skupinovú obnovu",
        image: "/images/group-retreat.jpg",
      },
      {
        id: "conferences",
        category: "group",
        title: "Workshopy a konferencie",
        subtitle: "Pokojné prostredie pre cirkevné aj svetské podujatia",
        description:
          "Vďaka prednáškovej sále pre 70–100 osôb a štyrom menším miestnostiam dom slúži diecéznym stretnutiam, vzdelávacím kurzom a workshopom hľadajúcim pokojné prostredie.",
        details: [
          "Pre ubytované skupiny sú konferenčné sály zdarma",
          "Projektor, menšie miestnosti a kompletné stravovanie",
        ],
        actionType: "stay",
        actionLabel: "Overiť dostupnosť sál",
        image: "/images/hall-small.jpg",
      },
      {
        id: "reconciliation",
        category: "locals",
        title: "Sviatosť zmierenia (svätá spoveď)",
        subtitle: "Spoveď v maďarčine, angličtine a ďalších jazykoch",
        description:
          "Naši kňazi SVD sú k dispozícii pre každého, kto v tichom prostredí hľadá Božie milosrdenstvo. Okrem maďarčiny a angličtiny je po dohode možná spoveď aj v poľštine, indonézštine, hindčine, rumunčine a portugalčine.",
        details: [
          "Na objednávku cez formulár alebo telefonicky (+36 30 749 1379 / +36 1 424 0347)",
          "Domáci spovedníci: P. Ferenc (František), P. Lourdu a P. Benvin Sebastian",
        ],
        actionType: "confession",
        actionLabel: "Dohodnúť termín spovede",
        image: "/images/orig-5963830.jpg",
      },
      {
        id: "direction",
        category: "locals",
        title: "Duchovný rozhovor",
        subtitle: "Dôverný rozhovor s kňazom alebo rehoľným bratom",
        description:
          "Pre mnohých nie je ľahké otvoriť najhlbšie otázky svojho života — no túžia po niekom, kto skutočne počúva. Po predchádzajúcom dohovore vás srdečne privítame.",
        details: [
          "Samostatná tichá miestnosť na rozhovory",
          "Uveďte online tri navrhované termíny",
        ],
        actionType: "spiritual",
        actionLabel: "Požiadať o rozhovor",
        image: "/images/orig-6398544.jpg",
      },
    ],
  },
  community: {
    heading: "Stretnutia Priateľov misií",
    timing: "Každú poslednú nedeľu v mesiaci",
    lead: "Naše pravidelné otvorené mesačné stretnutie spájajúce miestnych veriacich, mládež a zahraničných misionárov — pre všetky vekové kategórie.",
    steps: [
      {
        time: "Popoludnie",
        title: "Mládež pre misie",
        desc: "Skoro popoludní sa v dome stretáva naše misijné mládežnícke spoločenstvo.",
      },
      {
        time: "17:15",
        title: "Eucharistická adorácia",
        desc: "Spoločná tichá modlitba a poklona v kaplnke.",
      },
      {
        time: "18:00",
        title: "Svätá omša a misijná prednáška",
        desc: "Omša s kázňou našich misionárov a mládežníckym zborom, po ktorej nasleduje svedectvo zo života misií.",
      },
      {
        time: "Spoločenstvo",
        title: "„Missziós pogácsa“ a čaj",
        desc: "Neformálne rozhovory v jedálni pri tradičnom slanom pečive a teplom čaji.",
      },
    ],
    galleryLabel: "Zo života spoločenstva Priateľov misií (20 fotografií)",
    galleryExpand: "Zobraziť všetkých 20 fotografií",
    galleryCollapse: "Skryť fotografie",
  },
  scheduleAndReflection: {
    scheduleHeading: "Kalendár a rytmus domu",
    scheduleNote:
      "Informujte sa v našej kancelárii o voľných termínoch na exercície alebo navštívte náš mesačný misijný večer.",
    recurringBox: {
      label: "Mesačný otvorený večer",
      title: "Priatelia misií — Posledná nedeľa v mesiaci od 17:15",
      desc: "17:15 Adorácia, 18:00 Svätá omša so zborom mládeže, misijný program a posedenie pri čaji v jedálni.",
    },
    pastArchiveLabel: "Archív nedávnych maďarských programov:",
    events: [
      {
        date: "12. marca",
        title: "Sväté písmo a náš každodenný život (HU)",
        link: "/images/poster-szit.jpg",
      },
      {
        date: "13.–16. marca",
        title: "Mužské Cursillo Ostrihom (HU)",
        link: "https://www.bpcursillo.hu/jelentkezes",
      },
      {
        date: "20.–23. marca",
        title: "Ženské Cursillo (HU)",
        link: "https://www.bpcursillo.hu/jelentkezes",
      },
      {
        date: "28.–30. marca",
        title: "Pôstna duchovná obnova (HU)",
        link: "https://verbita.hu/hu/news/item:Nagybojti-lelkigyakorlat-2025",
      },
      {
        date: "2.–4. mája",
        title: "Duchovné dni MÉCS (HU)",
        link: "https://mecshonlap.hu/mnhreszletek26530098/",
      },
    ],
    reflectionLabel: "Duchovné zamyslenie • Na cestu",
    reflectionTitle: "Kráčať vo svetle lásky",
    scripture: "„V ňom bol život a život bol svetlom ľudí.“",
    scriptureRef: "Ján 1,4",
    paragraphs: [
      "Ježiš prišiel medzi nás a ako Emanuel — Boh s nami — priniesol lásku Otca. Keď sa však pozrieme okolo seba, v ľudských srdciach i mysliach často vidíme temnotu. Narodil sa práve preto, aby túto temnotu premohol silou lásky.",
      "Môže Ježiš zvíťaziť nad touto temnotou? Áno — no nie bez nás, ale v spolupráci s nami. Stal sa jedným z nás, aby po našom boku bojoval na náročnej ceste k večnej spáse.",
    ],
    closingThought:
      "Spoločne, mocou lásky, víťazíme nad temnotou vždy, keď žijeme skrze Krista, s Kristom a v Kristovi.",
  },
  pricing: {
    heading: "Cenník",
    effectiveDate: "Platné od 1. februára 2026",
    intro:
      "Napriek polohe v hlavnom meste udržiavame ceny ubytovania a stravy skromné, aby si pútnici, rodiny aj exercitanti mohli pokojne oddýchnuť. Výťažok podporuje misijné dielo verbistov v Maďarsku.",
    currencyDefault: "EUR",
    currencyToggleNote: "Prepnúť medzi medzinárodným cenníkom (€) a maďarským (HUF)",
    huf: {
      accommodationTitle: "Ubytovanie (HUF)",
      accommodation: [
        {
          label: "Dospelí — 2-lôžková izba",
          note: "+ 650 Ft miestna daň (IFA, od 18 rokov)",
          price: "10 000 Ft / osoba / noc",
        },
        {
          label: "Dospelí — 1-lôžková izba",
          note: "+ 650 Ft miestna daň (IFA, od 18 rokov)",
          price: "12 000 Ft / osoba / noc",
        },
        {
          label: "Študenti a mládež",
          note: "Školské a mládežnícke skupiny",
          price: "8 000 Ft / osoba / noc",
        },
        {
          label: "Deti 13–18 rokov s rodičmi",
          note: "Rodinná zľava",
          price: "7 000 Ft / osoba / deň",
        },
        {
          label: "Deti 6–12 rokov s rodičmi",
          note: "Rodinná zľava",
          price: "6 000 Ft / osoba / deň",
        },
        {
          label: "Deti do 6 rokov s rodičmi",
          note: "Bez nároku na samostatné lôžko",
          price: "Zdarma",
        },
      ],
      mealsTitle: "Stravovanie (HUF)",
      meals: [
        {
          label: "Raňajky alebo studená večera",
          note: "Podávané v našej jedálni",
          price: "2 200 Ft / osoba",
        },
        {
          label: "Obed alebo teplá večera",
          note: "Teplé hlavné jedlo",
          price: "3 200 Ft / osoba",
        },
      ],
      hallsTitle: "Konferenčné sály (HUF)*",
      halls: [
        {
          label: "Veľká sála (min. 4 hodiny)",
          note: "Menej ako 4 hod.: 6 000 Ft / hod.",
          price: "5 500 Ft / hod.",
        },
        {
          label: "Malá miestnosť (min. 4 hodiny)",
          note: "Menej ako 4 hod.: 4 500 Ft / hod.",
          price: "3 500 Ft / hod.",
        },
        {
          label: "Využitie viacerých miestností",
          note: "Bez ohľadu na počet miestností",
          price: "5 500 Ft / hod.",
        },
      ],
      hallsWaiver:
        "* Skupiny ubytované v dome na noc poplatok za sály neplatia.",
      discountsNote:
        "Organizátori väčších skupín (45–50 osôb) môžu požiadať o zľavnenú cenu ubytovania.",
    },
    eur: {
      accommodationTitle: "Ubytovanie (EUR — od 01.02.2026)",
      accommodation: [
        {
          label: "Dospelí — 1-lôžková izba",
          note: "+ 2 € pobytová taxa / noc (od 18 rokov)",
          price: "€35 / osoba / noc",
        },
        {
          label: "Dospelí — 2-lôžková izba",
          note: "+ 2 € pobytová taxa / noc (od 18 rokov)",
          price: "€30 / osoba / noc",
        },
        {
          label: "Študenti / študujúca mládež",
          note: "V 2-lôžkových izbách",
          price: "€20 / osoba / noc",
        },
        {
          label: "Mládež 13–18 rokov (s rodičmi)",
          note: "Rodinná sadzba",
          price: "€18 / osoba / noc",
        },
        {
          label: "Deti 6–12 rokov (s rodičmi)",
          note: "Rodinná sadzba",
          price: "€16 / osoba / noc",
        },
        {
          label: "Deti do 6 rokov (s rodičmi)",
          note: "Bez nároku na lôžko",
          price: "Zdarma",
        },
      ],
      mealsTitle: "Stravovanie (EUR)",
      meals: [
        {
          label: "Raňajky alebo studená večera",
          note: "V jedálni nášho domu",
          price: "€10 / osoba",
        },
        {
          label: "Dvojchodový obed alebo teplá večera",
          note: "Podľa vášho harmonogramu",
          price: "€12 / osoba",
        },
      ],
      missionSupportNote:
        "Oficiálny eurový cenník pre zahraničných hostí a pútnické skupiny. Sály pre ubytované skupiny zdarma.",
    },
    calculator: {
      heading: "Orientačná kalkulačka pobytu",
      subtitle: "Zadajte počet dospelých, študentov a detí pre okamžitý odhad.",
      currencyLabel: "Mena",
      adultsDouble: "Dospelí (2-lôžková)",
      adultsSingle: "Dospelí (1-lôžková)",
      students: "Študenti",
      children13_18: "Deti (13–18 r.)",
      children6_12: "Deti (6–12 r.)",
      nightsLabel: "Počet nocí (0 = len denný prenájom sály)",
      mealsHeading: "Denná strava",
      breakfast: "Raňajky",
      lunch: "Obed",
      dinner: "Teplá večera",
      hallHeading: "Prenájom sály (denná sadzba HUF)",
      hallNone: "Bez sály",
      hallLarge: "Veľká sála / viacero sál",
      hallSmall: "Malá miestnosť",
      hallHours: "Hodiny",
      freeHallMessage: "Pri prenocovaní v dome je využitie sály zdarma.",
      estimatedTotal: "Odhadovaná suma",
      taxNote: "Odhad zahŕňa pobytovú taxu dospelých (650 Ft alebo 2 € / noc).",
      transferBtn: "Preniesť odhad do prihlášky",
    },
  },
  heritage: {
    heading: "Náš zakladateľ a rehoľná rodina",
    arnold: {
      title: "Sv. Arnold Janssen",
      years: "1837 – 1909",
      p1: "Arnold Janssen sa narodil v roku 1837 v nemeckom Gochu. Po kňazskej vysviacke dlhé roky učil matematiku a šíril Apoštolát modlitby, až kým nerozpoznal potrebu založiť misijný dom.",
      p2: "Pre Kulturkampf odišiel v roku 1875 do holandskej pohraničnej obce Steyl, kde kúpil bývalý hostinec a založil Spoločnosť Božieho Slova (verbistov).",
      p3: "Páter Arnold založil aj dve ženské kongregácie: Misijné sestry služobnice Ducha Svätého a Klauzúrne sestry večnej poklony. Dnes tieto tri rodiny pôsobia vo vyše 70 krajinách.",
    },
    verbita: {
      title: "Misionári verbisti (SVD)",
      p1: "Sme bratia a kňazi Spoločnosti Božieho Slova (Societas Verbi Divini — SVD), prichádzajúci z rozličných krajín a kultúr, aby sme žili a pôsobili v Maďarsku pre šírenie Kristovho evanjelia.",
      p2: "V našom budapeštianskom areáli spolunažíva rehoľná komunita Misijného domu Nazaret a Exercičný dom sv. Arnolda, ktorý víta každého hosťa.",
      links: [
        { label: "www.divineword.org (SVD Svet)", url: "https://www.divineword.org" },
        { label: "www.verbita.hu (SVD Maďarsko)", url: "https://www.verbita.hu" },
        { label: "www.steyler.eu/svd (Európa)", url: "https://www.steyler.eu/svd" },
      ],
    },
  },
  forms: {
    heading: "Prihlasovacie a kontaktné formuláre",
    notice:
      "Pripomíname, že prihlásenie vopred minimálne 1 týždeň je potrebné v každom prípade. Tel.: +36 30 749 1379, +36 30 726 5312 alebo pevná linka +36 1 424 0347.",
    demoDisclaimer:
      "Demo náhľad: v ostrej prevádzke sa požiadavky odosielajú priamo na e-mail kancelárie domu.",
    tabs: {
      stay: "Pobyt / Exercície",
      confession: "Svätá spoveď",
      spiritual: "Duchovný rozhovor",
      question: "Všeobecná otázka",
    },
    fields: {
      name: "Celé meno (alebo názov skupiny) *",
      email: "E-mailová adresa *",
      phone: "Telefónne číslo *",
      programType: "Typ pobytu",
      programOptions: [
        "Rekolekcia „Do ticha“",
        "Osobne vedené exercície",
        "Ubytovanie pre pútnikov / tranzit",
        "2–5 dňová návšteva Budapešti / Maďarska",
        "Skupinová obnova / konferencia",
      ],
      arrival: "Dátum príchodu *",
      departure: "Dátum odchodu *",
      guests: "Počet osôb *",
      rooms: "Preferencia izby (1- / 2-lôžková)",
      meals: "Požadovaná strava (raňajky / obed / večera)",
      confessor: "Uprednostňovaný kňaz",
      confessors: [
        "P. Ferenc (František) Juhos, SVD",
        "P. Lourdu, SVD",
        "P. Benvin Sebastian, SVD",
        "Ktorýkoľvek dostupný kňaz SVD",
      ],
      language: "Preferovaný jazyk",
      languages: [
        "Slovenčina / Angličtina",
        "Maďarčina",
        "Poľština",
        "Indonézština / Hindčina / Rumunčina / Portugalčina (uveďte nižšie)",
      ],
      slot1: "1. navrhovaný termín *",
      slot2: "2. navrhovaný termín",
      slot3: "3. navrhovaný termín",
      message: "Správa / osobitné požiadavky",
      gdprConsent: "Oboznámil som sa a súhlasím s",
      gdprLinkText: "Zásadami ochrany údajov (GDPR PDF)",
      submitStay: "Odoslať prihlášku",
      submitConfession: "Požiadať o spoveď",
      submitSpiritual: "Požiadať o rozhovor",
      submitQuestion: "Odoslať otázku",
      successTitle: "Ďakujeme za vašu správu!",
      successBody:
        "Demo potvrdenie: v produkcii sa požiadavka odošle na irodaszentarnold@gmail.com a szentarnold@verbita.hu.",
      resetBtn: "Odoslať ďalší formulár",
    },
  },
  contact: {
    heading: "Adresy, telefóny a doprava",
    gpsWarning:
      "Dôležité pre GPS: pri zadávaní ulice do navigácie vždy skontrolujte PSČ 1223 Budapešť (XXII. obvod)!",
    addressTitle: "Adresa",
    addressLines: [
      "Exercičný dom sv. Arnolda (Szent Arnold Lelkigyakorlatos Ház)",
      "1223 Budapešť (XXII. obvod), Bajcsy-Zsilinszky utca 3–5., Maďarsko",
    ],
    directorLabel: "Riaditeľ (P. Ferenc)",
    officeLabel: "Kancelária a prihlášky",
    landlineLabel: "Pevná linka",
    openMaps: "Otvoriť v Google Maps",
    loadMapTitle: "Interaktívna mapa Google",
    loadMapDesc:
      "Z dôvodu ochrany súkromia (GDPR) sa Google Maps načíta až po kliknutí.",
    loadMapBtn: "Načítať mapu",
    transitHeading: "Verejná doprava v Budapešti",
    bkkTimetableLabel: "Oficiálne cestovné poriadky BKK",
    bus150Warning:
      "Upozornenie k autobusu 150: na zastávke „Őszibarack utca“ často nikto nečaká, preto vždy vopred stlačte tlačidlo znamenia na zastavenie!",
    routes: [
      {
        station: "Zo stanice Kelenföld",
        paths: [["Kelenföld vasútállomás → Őszibarack utca: Autobus č. 150"]],
      },
      {
        station: "Zo stanice Keleti (Východná stanica)",
        paths: [
          [
            "Keleti pályaudvar → Kelenföld vasútállomás: Metro linka M4 (na konečnú)",
            "Kelenföld vasútállomás → Őszibarack utca: Autobus č. 150",
          ],
        ],
      },
      {
        station: "Zo stanice Nyugati (Západná stanica)",
        paths: [
          [
            "Možnosť 1: Nyugati pu. → Kálvin tér (Metro M3, 4 zastávky) → Kelenföld (Metro M4) → Őszibarack utca (Autobus č. 150)",
          ],
          [
            "Možnosť 2: Nyugati pu. → Móricz Zsigmond körtér (Električka č. 6) → Jókai Mór utca (Autobus č. 33) → Őszibarack utca (Autobus č. 150, 3 zastávky)",
          ],
        ],
      },
      {
        station: "Zo stanice Déli (Južná stanica)",
        paths: [
          [
            "Možnosť 1: Déli pu. → Móricz Zsigmond körtér (Električka č. 61) → Kelenföld (Metro M4) → Őszibarack utca (Autobus č. 150)",
          ],
          [
            "Možnosť 2: Déli pu. → Móricz Zsigmond körtér (Električka č. 61) → Jókai Mór utca (Autobus č. 33) → Őszibarack utca (Autobus č. 150, 3 zastávky)",
          ],
        ],
      },
    ],
    partnersHeading: "Partnerské diela a ochrana údajov",
    gdprLabel: "Zásady ochrany osobných údajov (PDF)",
  },
};
