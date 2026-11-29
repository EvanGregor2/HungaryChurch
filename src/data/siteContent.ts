import {
  type Language,
  VALID_LANGS,
  isValidLang,
  LANGUAGES,
} from "./languages";
import { deContent } from "./locales/de";
import { itContent } from "./locales/it";
import { esContent } from "./locales/es";
import { frContent } from "./locales/fr";
import { skContent } from "./locales/sk";

export { type Language, VALID_LANGS, isValidLang, LANGUAGES };

export interface ProgramItem {
  id: string;
  category: "group" | "individual" | "locals" | "pilgrims";
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  externalLinks?: { label: string; url: string }[];
  actionType: "stay" | "confession" | "spiritual";
  actionLabel: string;
  image: string;
}

export interface SiteContent {
  meta: {
    brandMain: string;
    brandSub: string;
    locationLine: string;
    orderName: string;
    orderLatin: string;
    noticeText: string;
  };
  nav: {
    house: string;
    programs: string;
    community: string;
    rates: string;
    about: string;
    contact: string;
    reserve: string;
  };
  hero: {
    locationLabel: string;
    headline: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
  };
  welcome: {
    heading: string;
    p1: string;
    p2: string;
    p3: string;
    signoff: string;
    directorName: string;
    directorRole: string;
    facts: { title: string; desc: string }[];
  };
  silenceInterlude: {
    quote: string;
    reference: string;
    context: string;
  };
  spaces: {
    heading: string;
    intro: string;
    items: {
      id: string;
      name: string;
      summary: string;
      description: string;
      notes: string[];
      images: string[];
    }[];
  };
  programs: {
    heading: string;
    intro: string;
    tabs: {
      all: string;
      group: string;
      individual: string;
      locals: string;
      pilgrims: string;
    };
    categoryIntros: {
      group: string;
      individual: string;
      locals: string;
      pilgrims: string;
    };
    items: ProgramItem[];
  };
  community: {
    heading: string;
    timing: string;
    lead: string;
    steps: { time: string; title: string; desc: string }[];
    galleryLabel: string;
    galleryExpand: string;
    galleryCollapse: string;
  };
  scheduleAndReflection: {
    scheduleHeading: string;
    scheduleNote: string;
    recurringBox: {
      label: string;
      title: string;
      desc: string;
    };
    pastArchiveLabel: string;
    events: {
      date: string;
      title: string;
      link: string;
    }[];
    reflectionLabel: string;
    reflectionTitle: string;
    scripture: string;
    scriptureRef: string;
    paragraphs: string[];
    closingThought: string;
  };
  pricing: {
    heading: string;
    effectiveDate: string;
    intro: string;
    currencyDefault: "HUF" | "EUR";
    currencyToggleNote: string;
    huf: {
      accommodationTitle: string;
      accommodation: { label: string; note: string; price: string }[];
      mealsTitle: string;
      meals: { label: string; note: string; price: string }[];
      hallsTitle: string;
      halls: { label: string; note: string; price: string }[];
      hallsWaiver: string;
      discountsNote: string;
    };
    eur: {
      accommodationTitle: string;
      accommodation: { label: string; note: string; price: string }[];
      mealsTitle: string;
      meals: { label: string; note: string; price: string }[];
      missionSupportNote: string;
    };
    calculator: {
      heading: string;
      subtitle: string;
      currencyLabel: string;
      adultsDouble: string;
      adultsSingle: string;
      students: string;
      children13_18: string;
      children6_12: string;
      nightsLabel: string;
      mealsHeading: string;
      breakfast: string;
      lunch: string;
      dinner: string;
      hallHeading: string;
      hallNone: string;
      hallLarge: string;
      hallSmall: string;
      hallHours: string;
      freeHallMessage: string;
      estimatedTotal: string;
      taxNote: string;
      transferBtn: string;
    };
  };
  heritage: {
    heading: string;
    arnold: {
      title: string;
      years: string;
      p1: string;
      p2: string;
      p3: string;
    };
    verbita: {
      title: string;
      p1: string;
      p2: string;
      links: { label: string; url: string }[];
    };
  };
  forms: {
    heading: string;
    notice: string;
    demoDisclaimer: string;
    tabs: {
      stay: string;
      confession: string;
      spiritual: string;
      question: string;
    };
    fields: {
      name: string;
      email: string;
      phone: string;
      programType: string;
      programOptions: string[];
      arrival: string;
      departure: string;
      guests: string;
      rooms: string;
      meals: string;
      confessor: string;
      confessors: string[];
      language: string;
      languages: string[];
      slot1: string;
      slot2: string;
      slot3: string;
      message: string;
      gdprConsent: string;
      gdprLinkText: string;
      submitStay: string;
      submitConfession: string;
      submitSpiritual: string;
      submitQuestion: string;
      successTitle: string;
      successBody: string;
      resetBtn: string;
    };
  };
  contact: {
    heading: string;
    gpsWarning: string;
    addressTitle: string;
    addressLines: string[];
    directorLabel: string;
    officeLabel: string;
    landlineLabel: string;
    openMaps: string;
    loadMapTitle: string;
    loadMapDesc: string;
    loadMapBtn: string;
    transitHeading: string;
    bkkTimetableLabel: string;
    bus150Warning: string;
    routes: {
      station: string;
      paths: string[][];
    }[];
    partnersHeading: string;
    gdprLabel: string;
  };
}

export const SITE_CONTENT: Record<Language, SiteContent> = {
  hu: {
    meta: {
      brandMain: "Szent Arnold Lelkigyakorlatos Ház",
      brandSub: "Budatétény • Názáret Missziósház",
      locationLine: "1223 Budapest, Bajcsy-Zsilinszky utca 3–5.",
      orderName: "Isteni Ige Társasága (Verbiták)",
      orderLatin: "Societas Verbi Divini (SVD)",
      noticeText:
        "Minden esetben — egyéni vendégek és családok érkezésekor is — szükséges a minimum egy héttel előtti bejelentkezés a megadott elérhetőségeken.",
    },
    nav: {
      house: "A Ház",
      programs: "Programok",
      community: "Missziós Barátok",
      rates: "Árak",
      about: "Rólunk",
      contact: "Elérhetőség",
      reserve: "Jelentkezés",
    },
    hero: {
      locationLabel: "Budatétény, Budapest XXII. kerület",
      headline: "Csendes lelkigyakorlatos ház Magyarország nem csendes fővárosában.",
      lead: "Isten hozta a verbita misszionáriusok budatétényi lelkigyakorlatos házában. Nyitott kapukkal várjuk az egyéni elcsendesedésre vágyókat, családokat, plébániai és iskolai közösségeket családi házas, kertvárosi környezetben.",
      primaryCta: "Bejelentkezés és időpontkérés",
      secondaryCta: "A ház megtekintése",
    },
    welcome: {
      heading: "Szeretettel köszöntjük a Szent Arnold Lelkigyakorlatos Ház honlapján!",
      p1: "Mi, az Isteni Ige Társaságának tagjai — a Magyarországon élő verbita misszionáriusok — 2006-ban nyitottuk meg budatétényi kapuinkat mindazok előtt, akik lelki feltöltődést keresnek. Ugyanebben az évben Dr. Erdő Péter bíboros szentelte meg a Szent Arnold Lelkigyakorlatos Házat.",
      p2: "A budatétényi lelki központba hívjuk mindazokat, akik lelki frissülésükre csendes helyet és tartalmas programot keresnek. Egyéni személyek vagy csoportok, idősek és fiatalok, katolikusok és nem katolikusok felé egyaránt nyitott figyelemmel fordulunk: verbita misszionáriusi lelkiségünk nem engedi meg, hogy bezárjuk kapuinkat bárki előtt, aki lelki támogatást keres.",
      p3: "Remélem, hogy a különböző programok között Ön is talál olyat, amely lelki életét újra előmozdíthatja. Szeretettel várjuk Budatétényben!",
      signoff: "Szeretettel várjuk Budatétényben:",
      directorName: "P. Juhos Ferenc SVD",
      directorRole: "a Szent Arnold Lelkigyakorlatos Ház igazgatója",
      facts: [
        {
          title: "Egy busznyi vendég (kb. 50+ fő)",
          desc: "1 és 2 ágyas, saját zuhanyzós-WC-s szobák az első és második emeleten, lifttel.",
        },
        {
          title: "Kápolna és 5 terem",
          desc: "Alagsori kápolna, egy 70–100 fős kivetítős nagyterem és négy 8–12 fős kiscsoportos terem.",
        },
        {
          title: "12 km a belvárostól",
          desc: "Budapest nyugodt, kertvárosi részén, zárt személyautó- és nagybusz-parkolóval.",
        },
      ],
    },
    silenceInterlude: {
      quote: "„Gyertek velem külön valamilyen csendes helyre, és pihenjetek egy kicsit!”",
      reference: "Márk evangéliuma 6,31",
      context:
        "Ezt mondta Jézus az elfáradt apostoloknak. Nekünk is mindig szükségünk lesz olyan pillanatokra, amikor elvonulhatunk a világ zajától, és csendben találkozhatunk Istennel.",
    },
    spaces: {
      heading: "A ház terei és kertje",
      intro:
        "Bár a ház a fővárosban fekszik, Budapest egyik csendes, családi házakkal körülvett kerületében áll — autóval mintegy húsz percre a belvárostól, jó tömegközlekedési kapcsolattal.",
      items: [
        {
          id: "chapel",
          name: "Kápolna",
          summary: "Csendes imádság, szentmise és szentségimádás",
          description:
            "Az alagsorban elhelyezkedő kápolnát vendégeink igény szerint használhatják saját vallásos jellegű programjaikra. A budatétényi verbita papok előzetes megegyezés alapján szívesen vállalnak szolgálatot miséző papként, illetve gyóntatóként különböző nyelveken.",
          notes: [
            "Nyitva egyéni imádságra és csoportos liturgiára",
            "Szentmise és gyóntatás előzetes egyeztetéssel több nyelven",
            "Meghitt, téglaburkolatú szakrális tér",
          ],
          images: ["/images/chapel.jpg", "/images/group-retreat.jpg"],
        },
        {
          id: "rooms",
          name: "Szobák és akadálymentes közlekedés",
          summary: "1 és 2 ágyas, saját fürdőszobás szobák lifttel",
          description:
            "Egyszerre egy busznyi embert tudunk fogadni 1 és 2 ágyas, saját WC-vel és zuhanyzóval felszerelt szobáinkban. Vendégeink az első és a második emeleten laknak; mivel lift is rendelkezésre áll, az idős embereknek sem okoz gondot a lépcső.",
          notes: [
            "1 és 2 ágyas szobák saját zuhanyzóval és WC-vel",
            "Lift az épületben az első és második emeletre",
            "Csendes, világos szobák íróasztallal",
          ],
          images: ["/images/room-1.jpg", "/images/room-2.jpg", "/images/room-bath.jpg"],
        },
        {
          id: "halls",
          name: "Előadó- és szekciótermek",
          summary: "1 nagyterem (70–100 fő) és 4 kisebb terem (8–12 fő)",
          description:
            "Az alagsorban egy nagy (70–100 fős) és négy kisebb (8–12 fős) konferenciaterem található. A kivetítővel felszerelt nagyterem alkalmas számítógépes prezentációk bemutatására, a négy kisebb teremben pedig kiscsoportos megbeszéléseket, műhelyfoglalkozásokat lehet tartani.",
          notes: [
            "70–100 fős nagy előadóterem kivetítővel",
            "4 db 8–12 fős terem kiscsoportos beszélgetésekhez",
            "Éjszakára maradó csoportoknak a teremhasználat díjmentes",
          ],
          images: ["/images/hall-large.jpg", "/images/hall-small.jpg"],
        },
        {
          id: "dining",
          name: "Ebédlő, társalgó és gyóntatószoba",
          summary: "Körülbelül 50 fős ebédlő és közösségi terek",
          description:
            "Az ebédlőben körülbelül 50 főnek biztosítunk kényelmes helyet napi háromszori étkezés lehetőséggel. Vendégeink emellett gyakran igénybe veszik a kényelmes társalgót baráti beszélgetésekre, valamint a nyugodt lelki beszélgetésre kialakított gyóntatószobát.",
          notes: [
            "Körülbelül 50 fős, világos ebédlő saját konyhával",
            "Társalgó könyvekkel és kényelmes ülőhelyekkel",
            "Külön kialakított szoba gyónáshoz és lelki beszélgetéshez",
          ],
          images: ["/images/dining.jpg", "/images/orig-2609030.jpg", "/images/orig-5963830.jpg"],
        },
        {
          id: "garden",
          name: "Kert és zárt buszparkoló",
          summary: "Parkosított udvar sétához, autó- és nagybusz-beállással",
          description:
            "A ház körüli kert elég tágas ahhoz, hogy vendégeink sétát tegyenek, vagy csendes padot találjanak olvasásra és elmélkedésre. Zárt parkolónk több személyautó és nagy turistabuszok fogadására is alkalmas; a rendkívül széles kapu segíti a buszsofőröket a biztonságos bekanyarodásban.",
          notes: [
            "Gondozott kert padokkal olvasáshoz és csendes sétához",
            "Zárt udvari parkoló személyautóknak és nagybuszoknak",
            "Széles kapubejáró a kis utcáról való könnyű behajtáshoz",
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
      heading: "Lelkigyakorlatok és lelki alkalmak",
      intro:
        "Közösségi lelkigyakorlatok, csendes egyéni elvonulások, valamint a Budapesten és környékén élők számára nyitott lelkipásztori alkalmak.",
      tabs: {
        all: "Minden alkalom",
        group: "Csoportos programok",
        individual: "Egyéni elvonulás",
        locals: "Budapestieknek",
        pilgrims: "Zarándokoknak",
      },
      categoryIntros: {
        group:
          "Ahogyan Isten közösségben vezette népét a pusztán át, ma is hív minket arra, hogy közösségben keressük akaratát. A keresztény élet növekedéséhez a közösségi együttlét jelentősen hozzájárul.",
        individual:
          "Programjainkban azokhoz fordulunk, akik ideiglenesen csendet keresnek, és szeretnének néhány napra elvonulni a mindennapok zajától.",
        locals:
          "A Budapesten és környékén élők közül sokan keresnek otthonukhoz közeli lelki feltöltődést: előzetes egyeztetéssel gyónási és lelki beszélgetési lehetőséget, havonta pedig nyitott missziós találkozót kínálunk.",
        pilgrims:
          "Rendszeresen fogadunk hosszabb zarándoklatra (pl. Rómába vagy Međugorjéba) tartó, illetve Budapestet felkereső csoportokat, családokat és egyéni utazókat.",
      },
      items: [
        {
          id: "mecs",
          category: "group",
          title: "MÉCS Napok",
          subtitle: "Gabriel Calvo atya kétnapos lelkigyakorlatos programjai",
          description:
            "Tanúságtételekből, elmélkedésből, beszélgetésből és imádságból álló kétnapos programok fiataloknak, felnőtteknek, fiatal pároknak, házaspároknak, papoknak és szerzeteseknek. Vallástól és felekezettől függetlenül mindenkit várunk, aki szeretne közelebb kerülni önmagához, embertársaihoz és Istenhez.",
          details: [
            "Papok által vezetett és MÉCS-es házaspárok által szervezett hétvégék",
            "Nemcsak MÉCS-tagoknak, hanem felekezettől függetlenül minden keresőnek",
          ],
          externalLinks: [{ label: "www.mecsnapok.hu", url: "https://www.mecsnapok.hu" }],
          actionType: "stay",
          actionLabel: "Érdeklődés / Jelentkezés",
          image: "/images/group-retreat.jpg",
        },
        {
          id: "cursillo",
          category: "group",
          title: "Cursillo",
          subtitle: "Három és fél napos bentlakásos keresztény tanfolyam",
          description:
            "A cursillo (spanyol eredetű szó) a kereszténységről szóló rövid, intenzív tanfolyamot jelent (csütörtök 17:30-tól vasárnap 17:00 óráig, teljes ellátással). A katolikus egyház szervezi, nagyrészt világiak tartják, és mára több tízezer ember végezte el hazánkban.",
          details: [
            "Elsősorban a 25 és 65 év közötti aktív korosztálynak ajánlott",
            "A részvétel térítésmentes — a cursillókat adományokból fedezik",
            "Vallásosság mértékétől függetlenül nyitott személyes lelki élmény",
          ],
          externalLinks: [
            { label: "www.tetenyicursillo.hu", url: "http://www.tetenyicursillo.hu/" },
            { label: "www.bpcursillo.hu", url: "https://www.bpcursillo.hu" },
          ],
          actionType: "stay",
          actionLabel: "Érdeklődés",
          image: "/images/hall-large.jpg",
        },
        {
          id: "diakok",
          category: "group",
          title: "Lelki napok diákoknak",
          subtitle: "Iskolai, plébániai és ifjúsági rekollekciók",
          description:
            "Házunk rendszeresen ad otthont iskolai és plébániai lelkigyakorlatoknak, közösségi alkalmaknak, rekollekcióknak. Szívesen fogadunk diák- vagy ifjúsági csoportokat egy vagy több napra; igény szerint mi, verbiták is tudunk segíteni a lelki napok vezetésében.",
          details: [
            "Kedvezményes tanuló ifjúsági szállásdíj: 8 000 Ft / fő / éj",
            "Igény szerint verbita szerzetesek lelkipásztori közreműködésével",
          ],
          actionType: "stay",
          actionLabel: "Csoport bejelentése",
          image: "/images/orig-6635640.jpg",
        },
        {
          id: "tovabbkepzesek",
          category: "group",
          title: "Továbbképzések és konferenciák",
          subtitle: "Egyházi és nem vallási jellegű képzések nyugodt környezetben",
          description:
            "A kivetítővel felszerelt nagyterem (70–100 fő) és a négy kisebb terem (8–12 fő) jó lehetőséget nyújt plébániai csoportok, lelkiségi mozgalmak, iskolák vagy egyéb, nem vallási jellegű továbbképzések és műhelyfoglalkozások lebonyolítására.",
          details: [
            "Éjszakára maradó csoportok számára a teremhasználat díjmentes",
            "Teljes étkezési ellátás igényelhető saját konyhánkból",
          ],
          actionType: "stay",
          actionLabel: "Terem- és szállásigénylés",
          image: "/images/hall-small.jpg",
        },
        {
          id: "elcsendesedes",
          category: "individual",
          title: "Elcsendesedési lelkigyakorlat",
          subtitle: "Pár napos csendes elvonulás és lelki feltöltődés",
          description:
            "Időnként mindannyiunknak szüksége van a csendre. Szeretettel várunk mindenkit — akár katolikus hívőt, akár nem —, aki úgy érzi, eljött az ideje egy pár napos csendes feltöltődésnek. Közben lehetőséget biztosítunk lelki beszélgetésre egy pappal vagy szerzetessel.",
          details: [
            "Egyéni ritmusban végezhető csendes napok",
            "Igény szerint lelki beszélgetés verbita pappal vagy testvérrel",
          ],
          actionType: "stay",
          actionLabel: "Jelentkezési lap kitöltése",
          image: "/images/orig-2032226.jpg",
        },
        {
          id: "vezetett",
          category: "individual",
          title: "Vezetett egyéni lelkigyakorlat",
          subtitle: "Szentírási elmélkedés napi személyes lelki kíséréssel",
          description:
            "Erősen a Szentírásra, az Egyház tanítására és keresztény szövegekre épülő egyéni lelkigyakorlat. A résztvevő csendben elmélkedik a kapott szövegek alapján; a program egyénileg alakul az előzetes megbeszélés szerint, és része napi egy beszélgetés a lelki vezetővel.",
          details: [
            "Személyre szabott szentírási szövegek csendes meditációhoz",
            "Napi egyszeri személyes találkozás a lelkigyakorlat vezetőjével",
          ],
          actionType: "stay",
          actionLabel: "Jelentkezés vezetett lelkigyakorlatra",
          image: "/images/orig-2609030.jpg",
        },
        {
          id: "gyonas",
          category: "locals",
          title: "Gyónási lehetőség",
          subtitle: "Szentgyónás előzetes időpont-egyeztetéssel",
          description:
            "Néhány verbita atyánk rendelkezésre áll, hogy lehetőséget nyújtson a gyónás szentségében való részesülésre. Magyar nyelven kívül angolul (valamint nemzetközi közösségünk révén több más nyelven) is tudunk gyóntatni. Gyóntató atyáink a magyar honlapon: Feri atya, Lourdu atya és Benvin Sebastian atya.",
          details: [
            "Előzetes időpontkérés online (3 javasolt időponttal) vagy telefonon",
            "Telefon: +36 30 749 1379",
          ],
          actionType: "confession",
          actionLabel: "Gyónásra való jelentkezés",
          image: "/images/orig-5963830.jpg",
        },
        {
          id: "lelkibeszelgetes",
          category: "locals",
          title: "Lelki beszélgetés",
          subtitle: "Személyes meghallgatás és lelki kísérés",
          description:
            "Sokat beszélgetünk mindennapi anyagi ügyekről, de másképpen néz ki minden, amikor a lelki dolgokra irányítjuk figyelmünket. Nem mindenki beszél ezekről könnyen — azokat azonban, akik vágynak egy őszinte lelki beszélgetésre, különösen nagy szeretettel várjuk.",
          details: [
            "Nyugodt, külön kialakított beszélgetőszoba",
            "Időpontkérés három javasolt időpont megadásával",
          ],
          actionType: "spiritual",
          actionLabel: "Időpont kérése beszélgetésre",
          image: "/images/orig-6398544.jpg",
        },
        {
          id: "zarandokszallas",
          category: "pilgrims",
          title: "Zarándokszállás és budapesti pihenő",
          subtitle: "Átutazó zarándokcsoportok, családok és egyéni vendégek fogadása",
          description:
            "Gyakran adunk szállást hosszabb zarándoklatra (például Rómába vagy Međugorjéba) tartó csoportoknak, valamint olyan családoknak és utazóknak, akik nyugodt, megfizethető helyen szeretnének megpihenni és feltöltődni Budapesten.",
          details: [
            "Minimum egy héttel korábbi bejelentkezés szükséges",
            "Reggeli, ebéd és vacsora igény szerint kérhető",
          ],
          actionType: "stay",
          actionLabel: "Szállásfoglalás",
          image: "/images/exterior-2.jpg",
        },
      ],
    },
    community: {
      heading: "Missziós Barátok Találkozója",
      timing: "Minden hónap utolsó vasárnapján",
      lead: "Nyitott havi közösségi estünk a Szent Arnold Lelkigyakorlatos Házban — minden korosztály számára, kortól és felekezettől függetlenül.",
      steps: [
        {
          time: "Délután",
          title: "Ifjúsági találkozó",
          desc: "Kora délután a missziós ifjúsági csoport közös felkészülése és találkozója.",
        },
        {
          time: "17:15",
          title: "Szentségimádás",
          desc: "Elcsendesedés és közös imádság az Oltáriszentség előtt a kápolnában.",
        },
        {
          time: "18:00",
          title: "Szentmise és missziós előadás",
          desc: "Szentmise ifjúsági zenekarral és vendég misszionáriusokkal, utána előadás a misszióról és evangelizációról.",
        },
        {
          time: "Zárás",
          title: "„Missziós pogácsa” és tea",
          desc: "Kötetlen együttlét, beszélgetés és megosztás a ház ebédlőjében hagyományos pogácsa és tea mellett.",
        },
      ],
      galleryLabel: "Pillanatképek a találkozókról (20 felvétel)",
      galleryExpand: "Összes kép megtekintése (20)",
      galleryCollapse: "Kevesebb kép mutatása",
    },
    scheduleAndReflection: {
      scheduleHeading: "Programajánló",
      scheduleNote:
        "Az aktuális szabad időpontokról és a meghirdetett lelkigyakorlatokról érdeklődjön elérhetőségeinken, vagy kövesse rendszeres alkalmainkat.",
      recurringBox: {
        label: "Rendszeres havi alkalom",
        title: "Missziós Barátok Találkozója — minden hónap utolsó vasárnapján 17:15-től",
        desc: "Szentségimádás, 18:00 szentmise ifjúsági zenekarral, missziós beszámoló és agapé. Bejelentkezés nélkül, szabadon látogatható.",
      },
      pastArchiveLabel: "Korábban meghirdetett programok a honlapon (archívum):",
      events: [
        {
          date: "Március 12.",
          title: "A Szentírás és mindennapjaink",
          link: "/images/poster-szit.jpg",
        },
        {
          date: "Március 13–16.",
          title: "Esztergomi Férfi Cursillo",
          link: "https://www.bpcursillo.hu/jelentkezes",
        },
        {
          date: "Március 20–23.",
          title: "Női Cursillo",
          link: "https://www.bpcursillo.hu/jelentkezes",
        },
        {
          date: "Március 28–30.",
          title: "Nagyböjti lelkigyakorlat",
          link: "https://verbita.hu/hu/news/item:Nagybojti-lelkigyakorlat-2025",
        },
        {
          date: "Március 30.",
          title: "Missziós Barátok Találkozója",
          link: "https://verbita.hu/hu/news/item:Misszios-Baratok-Talalkozoja-2025-03",
        },
        {
          date: "Április 24–27.",
          title: "Női Cursillo",
          link: "https://www.par-beszed.hu/programok",
        },
        {
          date: "Május 2–4.",
          title: "MÉCS Napok",
          link: "https://mecshonlap.hu/mnhreszletek26530098/",
        },
      ],
      reflectionLabel: "Lelki idézet egy kérdéssel • Útravaló",
      reflectionTitle: "Világosság a mindennapok útján",
      scripture: "„Benne élet volt, és ez az élet volt az emberek világossága.”",
      scriptureRef: "Jn 1,4",
      paragraphs: [
        "Jézus eljött közénk, elhozta az Atya szeretetét — itt van közöttünk, mint Emmánuel. Mégis sokszor sötétséget látunk emberi szívekben és elmékben. Pedig Ő éppen azért született a világba, hogy ezt a sötétséget legyőzze a szeretet erejével.",
        "Megfogalmazódhat bennünk a kérdés: Jézus mégsem tudja mindezt legyőzni? De igen — csakhogy nem egyedül, hanem a mi segítségünkkel! Azért lett emberré, hogy együtt vívja meg velünk harcainkat, segítve bennünket az élet sokszor göröngyös útján az örök cél, az üdvösség felé.",
      ],
      closingThought:
        "Csak együttes erővel, a szeretet erejével tudjuk legyőzni a sötétséget a világban — akkor, ha Általa, Vele és Benne élünk.",
    },
    pricing: {
      heading: "Árak",
      effectiveDate: "Érvényes: 2026. február 1-től",
      intro:
        "Törekszünk arra, hogy fővárosi fekvésünk ellenére árainkat elérhető szinten tartsuk egyéni elvonulók, családok és közösségek számára. Az adományok és díjak a verbita szerzetesrend magyarországi missziós szolgálatát is támogatják.",
      currencyDefault: "HUF",
      currencyToggleNote: "Belföldi díjszabás (Ft) / Nemzetközi zarándok díjszabás (€)",
      huf: {
        accommodationTitle: "Szállás",
        accommodation: [
          {
            label: "Felnőttek — 2 ágyas szobában",
            note: "+ 650 Ft idegenforgalmi adó (IFA, 18 év felett)",
            price: "10 000 Ft / fő / éj",
          },
          {
            label: "Felnőttek — 1 ágyas szobában",
            note: "+ 650 Ft idegenforgalmi adó (IFA, 18 év felett)",
            price: "12 000 Ft / fő / éj",
          },
          {
            label: "Tanuló ifjúság",
            note: "Diák- és ifjúsági csoportok részére",
            price: "8 000 Ft / fő / éj",
          },
          {
            label: "Szülőkkel érkező 13–18 éves gyermek",
            note: "Családi kedvezmény",
            price: "7 000 Ft / fő / nap",
          },
          {
            label: "Szülőkkel érkező 6–12 éves gyermek",
            note: "Családi kedvezmény",
            price: "6 000 Ft / fő / nap",
          },
          {
            label: "Szülőkkel érkező 0–6 éves gyermek",
            note: "Külön ágyat nem igénylő kisgyermekek",
            price: "Ingyenes",
          },
        ],
        mealsTitle: "Étkezés",
        meals: [
          {
            label: "Reggeli vagy hideg vacsora",
            note: "Házunk ebédlőjében",
            price: "2 200 Ft / fő",
          },
          {
            label: "Ebéd vagy meleg vacsora",
            note: "Meleg főétkezés",
            price: "3 200 Ft / fő",
          },
        ],
        hallsTitle: "Teremdíjak*",
        halls: [
          {
            label: "Nagy előadóterem (minimum 4 óra)",
            note: "4 óránál rövidebb időre: 6 000 Ft / óra",
            price: "5 500 Ft / óra",
          },
          {
            label: "Kis előadóterem (minimum 4 óra)",
            note: "4 óránál rövidebb időre: 4 500 Ft / óra",
            price: "3 500 Ft / óra",
          },
          {
            label: "Több terem egyidejű igénybevétele",
            note: "A termek számától függetlenül",
            price: "5 500 Ft / óra",
          },
        ],
        hallsWaiver:
          "* A teremdíjat nem fizetik azok a csoportok, amelyek éjszakára is maradnak a házban.",
        discountsNote:
          "Kedvezmények: nagyobb csoportlétszám (45–50 fő) vagy különleges helyzetek alapján a lelkigyakorlat szervezői kedvezményes szállást kérhetnek.",
      },
      eur: {
        accommodationTitle: "Nemzetközi díjszabás (EUR — 2026. 02. 01-től)",
        accommodation: [
          {
            label: "Felnőtt — 1 ágyas szobában",
            note: "+ 2 € idegenforgalmi adó (18 év felett)",
            price: "35 € / fő / éj",
          },
          {
            label: "Felnőtt — 2 ágyas szobában",
            note: "+ 2 € idegenforgalmi adó (18 év felett)",
            price: "30 € / fő / éj",
          },
          {
            label: "Tanuló ifjúság / diákok",
            note: "2 ágyas elhelyezéssel",
            price: "20 € / fő / éj",
          },
          {
            label: "Szülőkkel érkező gyermek (13–18 év)",
            note: "Családi kedvezmény",
            price: "18 € / fő / éj",
          },
          {
            label: "Szülőkkel érkező gyermek (6–12 év)",
            note: "Családi kedvezmény",
            price: "16 € / fő / éj",
          },
          {
            label: "Kisgyermek (6 év alatt)",
            note: "Szülőkkel érkező, külön ágy nélkül",
            price: "Ingyenes",
          },
        ],
        mealsTitle: "Étkezés (EUR)",
        meals: [
          {
            label: "Reggeli vagy hideg vacsora",
            note: "Házunk ebédlőjében",
            price: "10 € / fő",
          },
          {
            label: "Kétfogásos ebéd vagy meleg vacsora",
            note: "Meleg főétkezés",
            price: "12 € / fő",
          },
        ],
        missionSupportNote:
          "A külföldi zarándok- és vendégcsoportok számára hivatalos eurós díjszabásunk is elérhető.",
      },
      calculator: {
        heading: "Tájékoztató költségkalkulátor",
        subtitle: "Állítsa össze a résztvevők összetételét (családok és vegyes csoportok esetén is).",
        currencyLabel: "Pénznem",
        adultsDouble: "Felnőtt (2 ágyas)",
        adultsSingle: "Felnőtt (1 ágyas)",
        students: "Tanuló ifjúság",
        children13_18: "Gyermek (13–18 év)",
        children6_12: "Gyermek (6–12 év)",
        nightsLabel: "Éjszakák száma (0 = csak terem)",
        mealsHeading: "Étkezések naponta",
        breakfast: "Reggeli",
        lunch: "Ebéd",
        dinner: "Meleg vacsora",
        hallHeading: "Előadóterem igény",
        hallNone: "Nem kérünk külön termet",
        hallLarge: "Nagyterem vagy több terem",
        hallSmall: "Kis szekcióterem",
        hallHours: "Óraszám",
        freeHallMessage: "Éjszakára maradó vendégeknek a teremhasználat díjmentes.",
        estimatedTotal: "Tájékoztató végösszeg",
        taxNote: "A kalkuláció tájékoztató jellegű, tartalmazza a felnőtt IFA összegét.",
        transferBtn: "Átvitel a jelentkezési lapra",
      },
    },
    heritage: {
      heading: "Alapítónk és a verbita közösség",
      arnold: {
        title: "Janssen Szent Arnold",
        years: "1837 – 1909",
        p1: "Arnold Janssen a Kölnhöz közeli Gochban született 1837-ben. Papszentelése után sokáig matematikát tanított egy katolikus iskolában, és aktív terjesztője volt az Imaapostolkodás mozgalomnak. Ekkor érlelődött meg benne a gondolat, hogy szükség van egy misszionáriusokat képző intézményre.",
        p2: "A németországi Kulturkampf miatt a hollandiai Steylben tudta megvalósítani álmát 1875-ben: a szemináriummá alakított egykori épület idővel hatalmas missziósházzá fejlődött, s így született meg az Isteni Ige Társasága.",
        p3: "Arnold atya két női kongregációt is alapított: a Szentlélek Szolgálói Missziós Nővéreket és a Szentlélek Szolgálói Örökimádó Nővéreket. Mára a három rend a világ több mint 70 országában végez missziós szolgálatot.",
      },
      verbita: {
        title: "Verbiták Magyarországon — Názáret Missziósház",
        p1: "Nemzetközi római katolikus missziós szerzetesrend vagyunk: az Isteni Ige Társasága (Societas Verbi Divini — SVD). Különböző országokból és kultúrákból érkezett, különböző nyelveket beszélő papok és testvérek élünk és dolgozunk Magyarországon azért, hogy Jézus Krisztus evangéliuma éljen az emberek szívében.",
        p2: "A budatétényi Bajcsy-Zsilinszky utca 3–5. alatti rendházunk, a Názáret Missziósház közvetlen szomszédságában működik a Szent Arnold Lelkigyakorlatos Ház, így vendégeinket élő szerzetesi közösség fogadja.",
        links: [
          { label: "www.verbita.hu (Magyarországi Verbiták)", url: "https://www.verbita.hu" },
          { label: "www.divineword.org (SVD nemzetközi)", url: "https://www.divineword.org" },
        ],
      },
    },
    forms: {
      heading: "Bejelentkezés és időpontkérés",
      notice:
        "Kérjük, vegye figyelembe, hogy minden esetben legalább egy héttel korábbi bejelentkezés szükséges. Telefonon is hívhat bennünket: +36 30 749 1379 (Ferenc atya) vagy +36 30 726 5312 (foglalások).",
      demoDisclaimer:
        "Demó előnézet: az űrlap jelenleg bemutató módban működik; élesítéskor közvetlenül az iroda e-mail címére továbbítja a megkereséseket.",
      tabs: {
        stay: "Szállás / Lelkigyakorlat",
        confession: "Gyónásra jelentkezés",
        spiritual: "Lelki beszélgetés",
        question: "Kérdés / Üzenet",
      },
      fields: {
        name: "Név (vagy csoport neve) *",
        email: "E-mail cím *",
        phone: "Telefonszám *",
        programType: "Látogatás jellege",
        programOptions: [
          "Egyéni elcsendesedési lelkigyakorlat",
          "Egyéni vezetett lelkigyakorlat",
          "Csoportos lelkigyakorlat / Lelki nap",
          "Továbbképzés / Konferencia",
          "Egyéni vagy családi zarándokszállás",
        ],
        arrival: "Érkezés dátuma *",
        departure: "Távozás dátuma *",
        guests: "Létszám (fő) *",
        rooms: "Szobaigény (1 vagy 2 ágyas)",
        meals: "Étkezési igény (reggeli / ebéd / vacsora)",
        confessor: "Gyóntató atya kiválasztása",
        confessors: [
          "Feri atya (P. Juhos Ferenc SVD)",
          "Lourdu atya SVD",
          "Benvin Sebastian atya SVD",
          "Bármelyik elérhető verbita atya",
        ],
        language: "Nyelv",
        languages: [
          "Magyar",
          "Angol (English)",
          "Lengyel (Polski)",
          "Egyéb (kérjük, írja megjegyzésbe: RO / ID / HI / PT)",
        ],
        slot1: "1. javasolt időpont *",
        slot2: "2. javasolt időpont",
        slot3: "3. javasolt időpont",
        message: "Megjegyzés / Kérdés",
        gdprConsent: "Elolvastam és elfogadom az",
        gdprLinkText: "Adatkezelési tájékoztatót (PDF)",
        submitStay: "Jelentkezés elküldése",
        submitConfession: "Igen, szeretnék gyónni",
        submitSpiritual: "Igen, kérek egy időpontot",
        submitQuestion: "Üzenet elküldése",
        successTitle: "Köszönjük megkeresését!",
        successBody:
          "Demó visszaigazolás: éles környezetben megkeresése az irodaszentarnold@gmail.com / szentarnold@verbita.hu címre érkezik be, és munkatársaink hamarosan visszajeleznek.",
        resetBtn: "Új űrlap kitöltése",
      },
    },
    contact: {
      heading: "Elérhetőség és megközelítés",
      gpsWarning:
        "GPS használatakor kérjük, mindig ellenőrizze az irányítószámot: 1223 Budapest (Budatétény, XXII. kerület)!",
      addressTitle: "Címünk",
      addressLines: [
        "Názáret Missziósház és Szent Arnold Lelkigyakorlatos Ház",
        "1223 Budapest (XXII. kerület), Bajcsy-Zsilinszky utca 3–5.",
      ],
      directorLabel: "Ferenc atya (Igazgató)",
      officeLabel: "Foglalások (Iroda)",
      landlineLabel: "Vezetékes telefon",
      openMaps: "Megnyitás Google Térképen",
      loadMapTitle: "Interaktív Google Térkép",
      loadMapDesc:
        "Adatvédelmi okokból a külső Google Térkép csak az Ön jóváhagyásával töltődik be.",
      loadMapBtn: "Térkép betöltése",
      transitHeading: "Megközelítés tömegközlekedéssel",
      bkkTimetableLabel: "BKK hivatalos menetrendek",
      bus150Warning:
        "Fontos figyelmeztetés a 150-es buszhoz: az „Őszibarack utca” megállónál gyakran nincs felszálló utas, ilyenkor a busz nem áll meg magától — kérjük, időben jelezze leszállási szándékát!",
      routes: [
        {
          station: "Kelenföld vasútállomásról",
          paths: [["Kelenföld vasútállomás → Őszibarack utca: 150-es busz"]],
        },
        {
          station: "Keleti pályaudvarról",
          paths: [
            [
              "Keleti pályaudvar → Kelenföld vasútállomás: 4-es metró (végállomásig)",
              "Kelenföld vasútállomás → Őszibarack utca: 150-es busz",
            ],
          ],
        },
        {
          station: "Nyugati pályaudvarról",
          paths: [
            [
              "1. lehetőség: Nyugati pu. → Kálvin tér (3-as metró, 4 megálló) → Kelenföld vasútállomás (4-es metró) → Őszibarack utca (150-es busz)",
            ],
            [
              "2. lehetőség: Nyugati pu. → Móricz Zsigmond körtér (6-os villamos) → Jókai Mór utca (33-as busz) → Őszibarack utca (150-es busz, 3. megálló)",
            ],
          ],
        },
        {
          station: "Déli pályaudvarról",
          paths: [
            [
              "1. lehetőség: Déli pu. → Móricz Zsigmond körtér (61-es villamos) → Kelenföld vasútállomás (4-es metró) → Őszibarack utca (150-es busz)",
            ],
            [
              "2. lehetőség: Déli pu. → Móricz Zsigmond körtér (61-es villamos) → Jókai Mór utca (33-as busz) → Őszibarack utca (150-es busz, 3. megálló)",
            ],
          ],
        },
      ],
      partnersHeading: "Kapcsolódó közösségek és adatkezelés",
      gdprLabel: "Adatkezelési tájékoztató (PDF)",
    },
  },
  en: {
    meta: {
      brandMain: "St. Arnold Retreat House",
      brandSub: "Budapest-Budatétény • Nazareth Mission House",
      locationLine: "3–5 Bajcsy-Zsilinszky Street, 1223 Budapest, Hungary",
      orderName: "Society of the Divine Word (SVD)",
      orderLatin: "Societas Verbi Divini",
      noticeText:
        "IMPORTANT! In all cases — including individuals and families — a minimum of one week's advance notice is required via our contact details.",
    },
    nav: {
      house: "The House",
      programs: "Retreats",
      community: "Friends of Mission",
      rates: "Prices",
      about: "About Us",
      contact: "Contact",
      reserve: "Register",
    },
    hero: {
      locationLabel: "District XXII, Budapest — Quiet Garden Suburb",
      headline: "A quiet retreat house in Hungary’s lively capital.",
      lead: "A hearty welcome to St. Arnold Retreat House, run by the Divine Word Missionaries (Verbiták). Since 2006 we have welcomed individuals, families, pilgrim groups, and communities seeking silence, spiritual renewal, or simple, peaceful hospitality by the Danube.",
      primaryCta: "Registration & Appointments",
      secondaryCta: "Explore the House",
    },
    welcome: {
      heading: "A hearty welcome to St. Arnold Retreat House!",
      p1: "We, the members of the Society of the Divine Word — the Divine Word Missionaries living in Hungary — opened the gates of our retreat centre in Budatétény in 2006 for all who seek spiritual refreshment and guidance. In that very same year, St. Arnold Retreat House was blessed by Cardinal Péter Erdő.",
      p2: "Everyone is welcome at our house in Budapest: groups or individuals, youth and seniors, Catholics and non-Catholics alike. Our missionary spirituality does not allow us to close our doors to anyone in need of spiritual support or quiet rest.",
      p3: "We hope that among our retreats, pilgrim hospitality, and pastoral opportunities you will find something that fosters your spiritual life. You are very welcome to come to Budapest!",
      signoff: "Warmly welcoming you in Budapest:",
      directorName: "Fr. Ferenc (František) Juhos, SVD",
      directorRole: "Director of St. Arnold Retreat House",
      facts: [
        {
          title: "Around 50+ guests (one tour bus)",
          desc: "Single and twin rooms with private shower & WC on the 1st and 2nd floors, served by an elevator.",
        },
        {
          title: "Chapel & 5 meeting rooms",
          desc: "Downstairs chapel, a 70–100 seat lecture hall with projection, plus four 8–12 seat breakout rooms.",
        },
        {
          title: "12 km from central Budapest",
          desc: "Calm residential neighbourhood (~20 min by car), enclosed parking with wide gate for tour buses.",
        },
      ],
    },
    silenceInterlude: {
      quote: "“Let us go off by ourselves to some place where we can be alone and you can rest a while.”",
      reference: "Gospel of Mark 6:31",
      context:
        "Jesus spoke these words to His exhausted apostles. All of us need moments of solitude far from the noise of the world, where we can meet God in quietness.",
    },
    spaces: {
      heading: "Rooms, Chapel & Grounds",
      intro:
        "Although located within the capital, our house stands in a calm residential district surrounded by family homes and gardens, easily reached both by car and public transit.",
      items: [
        {
          id: "chapel",
          name: "Downstairs Chapel",
          summary: "Quiet prayer, Holy Mass, and multilingual Reconciliation",
          description:
            "There is a peaceful chapel downstairs that guest groups and individuals are free to use for prayer and liturgy. With prior arrangement, our international SVD priests gladly celebrate Holy Mass or hear confessions in several languages.",
          notes: [
            "Open to retreatants and pilgrim groups for Mass and prayer",
            "Pastoral support from international SVD priests by arrangement",
            "Warm brick sanctuary conducive to recollection",
          ],
          images: ["/images/chapel.jpg", "/images/group-retreat.jpg"],
        },
        {
          id: "rooms",
          name: "Guest Rooms",
          summary: "Single and twin rooms with private bathroom & elevator",
          description:
            "We can host around 50–60 guests at one time (a full tourist coach). Every room has one or two single beds and a private en-suite bathroom (shower and WC). Rooms are on the 1st and 2nd floors and served by an elevator for elderly guests.",
          notes: [
            "1-bed and 2-bed rooms, each with private shower & WC",
            "Elevator access to residential floors",
            "Simple, clean, restful rooms with natural light",
          ],
          images: ["/images/room-1.jpg", "/images/room-2.jpg", "/images/room-bath.jpg"],
        },
        {
          id: "halls",
          name: "Conference & Breakout Halls",
          summary: "Main hall (70–100 pax) + 4 seminar rooms (8–12 pax)",
          description:
            "Our lower level offers a large conference hall equipped with projection for lectures and workshops, alongside four smaller breakout rooms suited for small-group discussions, parish gatherings, or trainings.",
          notes: [
            "70–100 seat main lecture hall with projector",
            "Four 8–12 seat rooms for small-group work",
            "Complimentary hall usage for overnight residential groups",
          ],
          images: ["/images/hall-large.jpg", "/images/hall-small.jpg"],
        },
        {
          id: "dining",
          name: "Dining Hall, Parlor & Confession Room",
          summary: "50-person dining room, parlor, and counseling room",
          description:
            "Our dining hall seats approximately 50 guests for breakfast, lunch, and supper adjusted to your group's schedule. Guests also enjoy a comfortable parlor for friendly conversation and a dedicated room for spiritual direction and confession.",
          notes: [
            "Traditional Hungarian meals prepared in-house",
            "Cozy guest parlor with reading shelves",
            "Private room dedicated to spiritual conversation and Reconciliation",
          ],
          images: ["/images/dining.jpg", "/images/orig-2609030.jpg", "/images/orig-5963830.jpg"],
        },
        {
          id: "garden",
          name: "Garden & Coach Parking",
          summary: "Spacious garden paths and enclosed bus parking",
          description:
            "The grounds around the house offer space for quiet walks, outdoor reading, or rosary meditation. Our enclosed parking lot accommodates both cars and full-size tour buses thanks to an extra-wide entrance gate.",
          notes: [
            "Peaceful garden benches for reading and prayer",
            "Secure courtyard parking for cars and tourist coaches",
            "Extra-wide gate allowing easy bus entry from the residential street",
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
      heading: "Retreats, Pilgrim Stays & Ministry",
      intro:
        "From silent Scripture retreats and parish movements to spiritual tourism and stopover hospitality for pilgrims travelling across Europe.",
      tabs: {
        all: "All Offerings",
        group: "For Groups",
        individual: "Individual Retreats",
        locals: "For Budapest Locals",
        pilgrims: "Pilgrims & Visitors",
      },
      categoryIntros: {
        group:
          "Our Mission House supports parishes, dioceses, youth groups, movements, and secular organizations seeking quality time for spiritual refreshment, workshops, or rest.",
        individual:
          "We offer a quiet setting for individuals who wish to step back from daily noise for silent prayer or personally guided biblical retreats.",
        locals:
          "For Budapest residents and internationals living nearby, we offer the Sacrament of Reconciliation in multiple languages, spiritual direction, and monthly mission evenings.",
        pilgrims:
          "We regularly welcome pilgrim coaches en route to Rome or Međugorje, as well as families and travellers visiting Budapest for 2 to 5 days.",
      },
      items: [
        {
          id: "silence",
          category: "individual",
          title: "“Into the Silence” Retreat",
          subtitle: "Private days of silence and spiritual refreshment",
          description:
            "From time to time all of us need silence. We welcome anyone — Catholic and non-Catholic alike — who feels the urge to spend a few quiet days in prayer and rest. During your stay, a priest or brother is available for spiritual guidance if desired.",
          details: [
            "Open to all seekers regardless of denomination",
            "Optional one-on-one conversation with an SVD priest or religious",
          ],
          actionType: "stay",
          actionLabel: "Apply via Registration Form",
          image: "/images/orig-2032226.jpg",
        },
        {
          id: "guided",
          category: "individual",
          title: "Personally Guided Retreat",
          subtitle: "Scripture meditation with daily one-on-one direction",
          description:
            "Based on Sacred Scripture, Church teaching, and Christian writings, each retreat is shaped individually according to your life situation discussed beforehand. Participants spend extended time in silence meditating on selected texts and meet daily with the retreat director.",
          details: [
            "Individually tailored biblical texts and meditation",
            "Daily personal meeting with your retreat director",
          ],
          actionType: "stay",
          actionLabel: "Request a Guided Retreat",
          image: "/images/orig-2609030.jpg",
        },
        {
          id: "pilgrim-stopover",
          category: "pilgrims",
          title: "Accommodation for Pilgrims & Travellers",
          subtitle: "Stopovers en route to Rome or Međugorje & 2–5 day Hungary visits",
          description:
            "We frequently host groups and individuals on longer pilgrimages (e.g. to Rome or Međugorje) stopping for overnight board, as well as visitors spending 2–3 days in Budapest or 5–6 days exploring Buda, Pest, Eger, and Széchenyi Thermal Bath.",
          details: [
            "Around 50+ beds in single and twin en-suite rooms",
            "Breakfast, lunch, and dinner adjusted to your travel schedule",
            "Opportunity for Holy Mass and confession in our chapel",
          ],
          actionType: "stay",
          actionLabel: "Book Pilgrim / Visitor Stay",
          image: "/images/exterior-2.jpg",
        },
        {
          id: "spiritual-tourism",
          category: "pilgrims",
          title: "Spiritual Tourism in Budapest",
          subtitle: "Combining sightseeing, rest, and renewal of faith",
          description:
            "Regenerate both physically and spiritually in the historic city by the Danube. Alongside affordable comfort and traditional Hungarian meals, our staff can assist groups in combining sightseeing (Buda Castle, Cave Church, St. Stephen’s Basilica, Eger) with prayer and Mass.",
          details: [
            "Suggested 2–3 day short visit or 5-day Hungary itinerary",
            "Ideal for parish pilgrimages, families, and youth groups",
          ],
          actionType: "stay",
          actionLabel: "Inquire for Your Group",
          image: "/images/orig-5833911.jpg",
        },
        {
          id: "mecs-cursillo",
          category: "group",
          title: "MÉCS, Cursillo & Parish Retreats",
          subtitle: "Residential weekends for movements, youth, and schools",
          description:
            "Throughout the year our house hosts Hungarian MÉCS retreats (for youth and couples), 3.5-day Cursillo weekends (sustained by voluntary donations, with tens of thousands of graduates across Hungary), and school or confirmation spiritual days.",
          details: [
            "Full board and liturgical spaces for parish & school groups",
            "SVD priests available to help lead student recollections",
          ],
          externalLinks: [
            { label: "www.mecsnapok.hu", url: "https://www.mecsnapok.hu" },
            { label: "www.tetenyicursillo.hu", url: "http://www.tetenyicursillo.hu/" },
          ],
          actionType: "stay",
          actionLabel: "Group Retreat Inquiry",
          image: "/images/group-retreat.jpg",
        },
        {
          id: "conferences",
          category: "group",
          title: "Workshops & Conferences",
          subtitle: "Calm setting for religious and secular trainings",
          description:
            "With a 70–100 seat main hall and four breakout rooms, our house supports diocesan meetings, educational trainings, and non-religious workshops seeking a quiet, focused environment.",
          details: [
            "No conference room fee for groups staying overnight",
            "Projector, breakout rooms, and full catering on site",
          ],
          actionType: "stay",
          actionLabel: "Request Venue Availability",
          image: "/images/hall-small.jpg",
        },
        {
          id: "reconciliation",
          category: "locals",
          title: "Sacrament of Reconciliation",
          subtitle: "Confession in Hungarian, English & missionary languages",
          description:
            "Our SVD priests are available to help those looking for a quiet place to experience God’s mercy in the Sacrament of Reconciliation. Besides Hungarian and English, confessions can be heard (by prior arrangement) in Polish, Indonesian, Hindi, Romanian, and Portuguese.",
          details: [
            "By appointment via form or phone (+36 30 749 1379 / +36 1 424 0347)",
            "Resident confessors include Fr. Ferenc, Fr. Lourdu & Fr. Benvin Sebastian",
          ],
          actionType: "confession",
          actionLabel: "Schedule Confession",
          image: "/images/orig-5963830.jpg",
        },
        {
          id: "direction",
          category: "locals",
          title: "Spiritual Direction",
          subtitle: "Confidential conversation with a listening priest or brother",
          description:
            "For some it is not easy to open up about questions that touch their deepest life — yet many eagerly seek a spiritual conversation with someone who truly listens. You are warmly welcome at our house by prior arrangement.",
          details: [
            "Dedicated quiet parlor / counseling room",
            "Propose three preferred dates and times online",
          ],
          actionType: "spiritual",
          actionLabel: "Request Spiritual Talk",
          image: "/images/orig-6398544.jpg",
        },
      ],
    },
    community: {
      heading: "Meetings for the Friends of Mission",
      timing: "Every last Sunday of the month",
      lead: "Our monthly open gathering bringing together locals, youth, and international missionaries — open to everyone regardless of age.",
      steps: [
        {
          time: "Afternoon",
          title: "Youth for World Mission",
          desc: "Early in the afternoon, our missionary youth group gathers at the house.",
        },
        {
          time: "5:15 PM",
          title: "Eucharistic Adoration",
          desc: "Quiet prayer and adoration together in the chapel.",
        },
        {
          time: "6:00 PM",
          title: "Holy Mass & Mission Presentation",
          desc: "Mass with missionary preachers and live music by our youth choir, followed by a talk on missionary life and evangelization.",
        },
        {
          time: "Fellowship",
          title: "“Missziós pogácsa” & Tea",
          desc: "Informal conversation and sharing in the dining hall over traditional Hungarian savoury scones and tea.",
        },
      ],
      galleryLabel: "Community moments from Friends of Mission (20 photos)",
      galleryExpand: "View all 20 community photos",
      galleryCollapse: "Show fewer photos",
    },
    scheduleAndReflection: {
      scheduleHeading: "Calendar & Rhythm",
      scheduleNote:
        "Contact our office for open retreat dates and room availability, or join our recurring monthly mission evening.",
      recurringBox: {
        label: "Monthly Open Evening",
        title: "Friends of Mission — Last Sunday of every month from 5:15 PM",
        desc: "5:15 PM Adoration, 6:00 PM Mass with youth choir, mission presentation, and tea & pogácsa in the dining hall.",
      },
      pastArchiveLabel: "Recent Hungarian retreat archive from our bulletin:",
      events: [
        {
          date: "March 12",
          title: "Sacred Scripture & Our Daily Lives (HU)",
          link: "/images/poster-szit.jpg",
        },
        {
          date: "March 13–16",
          title: "Esztergom Men’s Cursillo (HU)",
          link: "https://www.bpcursillo.hu/jelentkezes",
        },
        {
          date: "March 20–23",
          title: "Women’s Cursillo (HU)",
          link: "https://www.bpcursillo.hu/jelentkezes",
        },
        {
          date: "March 28–30",
          title: "Lenten Retreat (HU)",
          link: "https://verbita.hu/hu/news/item:Nagybojti-lelkigyakorlat-2025",
        },
        {
          date: "May 2–4",
          title: "MÉCS Retreat Days (HU)",
          link: "https://mecshonlap.hu/mnhreszletek26530098/",
        },
      ],
      reflectionLabel: "Spiritual Reflection • Viaticum",
      reflectionTitle: "Walking in the Light of Love",
      scripture: "“In Him was life, and that life was the light of all mankind.”",
      scriptureRef: "John 1:4",
      paragraphs: [
        "Jesus came among us, bringing the love of the Father as Emmanuel — God with us. Yet looking at the world around us, we often see darkness in human hearts and minds. He was born into the world precisely to overcome that darkness through the power of love.",
        "Can Jesus conquer this darkness? Yes — yet not without us, but with our cooperation. He became one of us so that He might fight beside us along life’s rugged road toward eternal salvation.",
      ],
      closingThought:
        "Together, through the power of love, darkness is overcome whenever we live through Him, with Him, and in Him.",
    },
    pricing: {
      heading: "Prices",
      effectiveDate: "Effective from February 1, 2026",
      intro:
        "Despite our location in the capital, we keep our accommodation and meal prices modest so pilgrims, families, and retreatants can rest comfortably. Proceeds support the missionary work of the SVD congregation in Hungary.",
      currencyDefault: "EUR",
      currencyToggleNote: "Switch between International Rates (€) and Hungarian Rates (HUF)",
      huf: {
        accommodationTitle: "Accommodation (HUF)",
        accommodation: [
          {
            label: "Adults — 2-bed room",
            note: "+ 650 HUF tourist tax (IFA, over 18)",
            price: "10 000 Ft / person / night",
          },
          {
            label: "Adults — 1-bed room",
            note: "+ 650 HUF tourist tax (IFA, over 18)",
            price: "12 000 Ft / person / night",
          },
          {
            label: "Students / Youth",
            note: "Youth and student groups",
            price: "8 000 Ft / person / night",
          },
          {
            label: "Children 13–18 with parents",
            note: "Family discount",
            price: "7 000 Ft / person / day",
          },
          {
            label: "Children 6–12 with parents",
            note: "Family discount",
            price: "6 000 Ft / person / day",
          },
          {
            label: "Children under 6 with parents",
            note: "Not requiring a separate bed",
            price: "Free",
          },
        ],
        mealsTitle: "Meals (HUF)",
        meals: [
          {
            label: "Breakfast or cold supper",
            note: "Served in our dining hall",
            price: "2 200 Ft / person",
          },
          {
            label: "Lunch or hot dinner",
            note: "Warm main meal",
            price: "3 200 Ft / person",
          },
        ],
        hallsTitle: "Conference Halls (HUF)*",
        halls: [
          {
            label: "Main lecture hall (min. 4 hours)",
            note: "Under 4 hours: 6 000 Ft / hour",
            price: "5 500 Ft / hour",
          },
          {
            label: "Small breakout room (min. 4 hours)",
            note: "Under 4 hours: 4 500 Ft / hour",
            price: "3 500 Ft / hour",
          },
          {
            label: "Multiple halls used together",
            note: "Regardless of room count",
            price: "5 500 Ft / hour",
          },
        ],
        hallsWaiver:
          "* Groups staying overnight at the house do not pay conference hall fees.",
        discountsNote:
          "Group organizers bringing larger groups (45–50 people) may request a discounted accommodation rate.",
      },
      eur: {
        accommodationTitle: "Accommodation (EUR — from 01-02-2026)",
        accommodation: [
          {
            label: "Adults — Single room (1 bed)",
            note: "+ €2 tourist tax / night (over age 18)",
            price: "€35 / person / night",
          },
          {
            label: "Adults — Twin room (2 beds)",
            note: "+ €2 tourist tax / night (over age 18)",
            price: "€30 / person / night",
          },
          {
            label: "Students / Studying youth",
            note: "In 2-bed rooms",
            price: "€20 / person / night",
          },
          {
            label: "Children aged 13–18 (with parents)",
            note: "Family rate",
            price: "€18 / person / night",
          },
          {
            label: "Children aged 6–12 (with parents)",
            note: "Family rate",
            price: "€16 / person / night",
          },
          {
            label: "Children under age 6 (with parents)",
            note: "Not requiring an extra bed",
            price: "Free",
          },
        ],
        mealsTitle: "Meals (EUR)",
        meals: [
          {
            label: "Breakfast or cold supper",
            note: "In our house dining hall",
            price: "€10 / person",
          },
          {
            label: "Two-course lunch or hot dinner",
            note: "Adjusted to your schedule",
            price: "€12 / person",
          },
        ],
        missionSupportNote:
          "Official Euro tariff published for international guests and pilgrim groups. Conference halls are free for overnight groups.",
      },
      calculator: {
        heading: "Stay Cost Estimator",
        subtitle: "Combine adults, students, and children for an instant estimate.",
        currencyLabel: "Currency",
        adultsDouble: "Adults (Twin room)",
        adultsSingle: "Adults (Single room)",
        students: "Students",
        children13_18: "Children (13–18 yrs)",
        children6_12: "Children (6–12 yrs)",
        nightsLabel: "Nights (0 = day hall rental only)",
        mealsHeading: "Daily Meals",
        breakfast: "Breakfast",
        lunch: "Lunch",
        dinner: "Hot dinner",
        hallHeading: "Conference Hall (HUF day rates)",
        hallNone: "No hall needed",
        hallLarge: "Main hall / Multiple rooms",
        hallSmall: "Small breakout room",
        hallHours: "Hours",
        freeHallMessage: "Overnight stay: conference hall usage is complimentary.",
        estimatedTotal: "Estimated Total",
        taxNote: "Estimate includes adult tourist tax (650 Ft or €2 / adult / night).",
        transferBtn: "Include estimate in registration form",
      },
    },
    heritage: {
      heading: "Our Founder & Missionary Community",
      arnold: {
        title: "St. Arnold Janssen",
        years: "1837 – 1909",
        p1: "Arnold Janssen was born in 1837 in Goch near Cologne, Germany. Ordained a priest, he taught mathematics for many years while promoting the Apostleship of Prayer, recognizing the need for a missionary seminary.",
        p2: "Because of the Kulturkampf, he crossed into the Dutch village of Steyl in 1875, purchasing a former tavern that grew into a major mission house and founding the Society of the Divine Word.",
        p3: "Father Arnold also founded two women’s congregations: the Missionary Sisters Servants of the Holy Spirit and the Holy Spirit Adoration Sisters. Today the three congregations serve in more than 70 countries.",
      },
      verbita: {
        title: "The Divine Word Missionaries (Verbiták)",
        p1: "We are Brothers and Priests of the Society of the Divine Word (Societas Verbi Divini — SVD), coming from diverse nations and cultures, living and working in Hungary so that the Good News of Jesus Christ may live in human hearts.",
        p2: "Our Budapest campus houses both the Nazareth Mission House community and St. Arnold Retreat House, welcoming every guest into an active, praying missionary home.",
        links: [
          { label: "www.divineword.org (SVD Global)", url: "https://www.divineword.org" },
          { label: "www.verbita.hu (SVD Hungary)", url: "https://www.verbita.hu" },
          { label: "www.steyler.eu/svd (German)", url: "https://www.steyler.eu/svd" },
        ],
      },
    },
    forms: {
      heading: "Registration & Contact Forms",
      notice:
        "Please remember that at least one week's notice is required in all cases. You may also call us at +36 30 749 1379, +36 30 726 5312, or landline +36 1 424 0347.",
      demoDisclaimer:
        "Demo preview: form submissions are simulated in this preview and will be connected to the retreat office email at launch.",
      tabs: {
        stay: "Stay / Retreat Registration",
        confession: "Confession",
        spiritual: "Spiritual Direction",
        question: "General Question",
      },
      fields: {
        name: "Full Name (or Group Name) *",
        email: "Email Address *",
        phone: "Phone Number *",
        programType: "Type of Visit",
        programOptions: [
          "“Into the Silence” Retreat",
          "Personally Guided Retreat",
          "Pilgrim / Traveller Accommodation",
          "2–5 Day Visit to Budapest / Hungary",
          "Group Retreat / Conference",
        ],
        arrival: "Arrival Date *",
        departure: "Departure Date *",
        guests: "Number of Guests *",
        rooms: "Room Preference (Single / Twin)",
        meals: "Meals Requested (Breakfast / Lunch / Dinner)",
        confessor: "Preferred Priest",
        confessors: [
          "Fr. Ferenc Juhos, SVD",
          "Fr. Lourdu, SVD",
          "Fr. Benvin Sebastian, SVD",
          "Any available SVD priest",
        ],
        language: "Preferred Language",
        languages: [
          "English",
          "Hungarian",
          "Polish",
          "Indonesian / Hindi / Romanian / Portuguese (specify below)",
        ],
        slot1: "1st Proposed Time *",
        slot2: "2nd Proposed Time",
        slot3: "3rd Proposed Time",
        message: "Message / Special Requests",
        gdprConsent: "I have read and accept the",
        gdprLinkText: "Privacy Notice (GDPR PDF)",
        submitStay: "Submit Registration",
        submitConfession: "Request Confession",
        submitSpiritual: "Request Spiritual Talk",
        submitQuestion: "Send Question",
        successTitle: "Thank you for your message!",
        successBody:
          "Demo confirmation: in production your request is emailed directly to irodaszentarnold@gmail.com and szentarnold@verbita.hu.",
        resetBtn: "Send another form",
      },
    },
    contact: {
      heading: "Addresses, Phone Numbers & Transit",
      gpsWarning:
        "Important GPS tip: When entering our street into your GPS, always verify the ZIP code: 1223 Budapest (District 22)!",
      addressTitle: "Address",
      addressLines: [
        "St. Arnold Retreat House (Szent Arnold Lelkigyakorlatos Ház)",
        "3–5 Bajcsy-Zsilinszky Street, 1223 Budapest (District XXII), Hungary",
      ],
      directorLabel: "Director (Fr. Ferenc)",
      officeLabel: "Reservations Office",
      landlineLabel: "Landline",
      openMaps: "Open in Google Maps",
      loadMapTitle: "Interactive Google Map",
      loadMapDesc:
        "To protect your privacy (GDPR), Google Maps is loaded only when you click below.",
      loadMapBtn: "Load Map",
      transitHeading: "Public Transport in Budapest",
      bkkTimetableLabel: "Official BKK Timetables",
      bus150Warning:
        "Bus No. 150 Note: At the 'Őszibarack utca' stop there are often no passengers waiting, so the bus will not stop unless you press the stop-request button in advance!",
      routes: [
        {
          station: "From Kelenföld Railway Station",
          paths: [["Kelenföld vasútállomás → Őszibarack utca: Bus No. 150"]],
        },
        {
          station: "From Keleti (Eastern) Railway Station",
          paths: [
            [
              "Keleti pályaudvar → Kelenföld vasútállomás: Metro line M4 (to the terminus)",
              "Kelenföld vasútállomás → Őszibarack utca: Bus No. 150",
            ],
          ],
        },
        {
          station: "From Nyugati (Western) Railway Station",
          paths: [
            [
              "Option 1: Nyugati pu. → Kálvin tér (Metro M3, 4 stops) → Kelenföld (Metro M4) → Őszibarack utca (Bus No. 150)",
            ],
            [
              "Option 2: Nyugati pu. → Móricz Zsigmond körtér (Tram No. 6) → Jókai Mór utca (Bus No. 33) → Őszibarack utca (Bus No. 150, 3 stops)",
            ],
          ],
        },
        {
          station: "From Déli (Southern) Railway Station",
          paths: [
            [
              "Option 1: Déli pu. → Móricz Zsigmond körtér (Tram No. 61) → Kelenföld (Metro M4) → Őszibarack utca (Bus No. 150)",
            ],
            [
              "Option 2: Déli pu. → Móricz Zsigmond körtér (Tram No. 61) → Jókai Mór utca (Bus No. 33) → Őszibarack utca (Bus No. 150, 3 stops)",
            ],
          ],
        },
      ],
      partnersHeading: "Partner Ministries & Data Protection",
      gdprLabel: "Privacy Policy (GDPR PDF)",
    },
  },
  pl: {
    meta: {
      brandMain: "Dom Rekolekcyjny Św. Arnolda",
      brandSub: "Budapeszt-Budatétény • Dom Misyjny Nazaret",
      locationLine: "1223 Budapest (XXII. dzielnica), Bajcsy-Zsilinszky utca 3–5.",
      orderName: "Zgromadzenie Słowa Bożego (Werbiści)",
      orderLatin: "Societas Verbi Divini (SVD)",
      noticeText:
        "WAŻNE! We wszystkich przypadkach — zarówno dla osób indywidualnych, rodzin, jak i grup — wymagane jest zgłoszenie z co najmniej tygodniowym wyprzedzeniem!",
    },
    nav: {
      house: "Dom i Zdjęcia",
      programs: "Programy",
      community: "Przyjaciele Misji",
      rates: "Ceny",
      about: "O nas",
      contact: "Kontakt",
      reserve: "Zgłoszenie",
    },
    hero: {
      locationLabel: "Budapeszt, XXII dzielnica (Budatétény)",
      headline: "Cichy dom rekolekcyjny i pielgrzymkowy w stolicy Węgier.",
      lead: "Serdecznie witamy na stronie werbistowskiego Domu Rekolekcyjnego Świętego Arnolda! Od 2006 roku przyjmujemy pielgrzymów, zorganizowane grupy, rodziny oraz osoby szukające duchowej odnowy i spokojnego odpoczynku w Budapeszcie.",
      primaryCta: "Formularz zgłoszeniowy",
      secondaryCta: "Zobacz pokoje i kaplicę",
    },
    welcome: {
      heading: "Serdecznie witamy w Domu Rekolekcyjnym Świętego Arnolda!",
      p1: "Jako członkowie Zgromadzenia Słowa Bożego — popularnie nazywani werbistami — w 2006 roku otworzyliśmy nasze drzwi przed tymi, którzy szukają duchowej odnowy w naszym domu rekolekcyjnym w Budapeszcie. W tym samym roku dom pobłogosławił kardynał Péter Erdő.",
      p2: "Do naszego budapesztańskiego domu zapraszamy wszystkich, którzy szukają miejsca na wzmocnienie duchowe lub fizyczny i psychiczny odpoczynek. Przyjmujemy gości indywidualnych i zorganizowane grupy, starszych i młodych, katolików i niekatolików — nasza werbistowska duchowość nie pozwala nam zamknąć drzwi przed nikim.",
      p3: "Mamy nadzieję, że nasza strona ułatwi Państwu znalezienie dogodnego programu na rekolekcje, pielgrzymkę lub wypoczynek na Węgrzech.",
      signoff: "Serdecznie zapraszamy do Budapesztu:",
      directorName: "o. František (Ferenc) Juhos SVD",
      directorRole: "dyrektor Domu Rekolekcyjnego Świętego Arnolda",
      facts: [
        {
          title: "Ok. 50+ miejsc (pełny autokar)",
          desc: "Pokoje 1- i 2-osobowe z łazienkami na I i II piętrze, budynek wyposażony w windę.",
        },
        {
          title: "Kaplica i 5 sal konferencyjnych",
          desc: "Kaplica domowa, duża sala z rzutnikiem (70–100 os.) oraz cztery salki grupowe (8–12 os.).",
        },
        {
          title: "12 km od centrum Budapesztu",
          desc: "Spokojna dzielnica willowa, własny zamykany parking z szeroką bramą dla autokarów.",
        },
      ],
    },
    silenceInterlude: {
      quote: "„Pójdźcie wy sami osobno na miejsce pustynne i wypocznijcie nieco!”",
      reference: "Ewangelia wg św. Marka 6,31",
      context:
        "W ten sposób zwrócił się Jezus do zmęczonych apostołów. Zawsze będziemy potrzebować chwil, kiedy możemy sam na sam spotkać się z Bogiem z dala od codziennego hałasu.",
    },
    spaces: {
      heading: "Pokoje, kaplica i otoczenie domu",
      intro:
        "Choć nasz dom leży w granicach stolicy Węgier, znajduje się w spokojnej dzielnicy domów jednorodzinnych — około 20 minut jazdy od centrum i z wygodnym dojazdem komunikacją miejską.",
      items: [
        {
          id: "chapel",
          name: "Kaplica domowa",
          summary: "Msza Święta, adoracja i posługa sakramentalna",
          description:
            "W dolnej części budynku znajduje się kaplica otwarta dla gości i grup pielgrzymkowych. Po wcześniejszym uzgodnieniu nasi ojcowie werbiści chętnie posługują Mszą Świętą lub spowiedzią (również w języku polskim i angielskim).",
          notes: [
            "Dostępna dla grup pielgrzymkowych z własnym kapłanem",
            "Możliwość Mszy św. i spowiedzi m.in. w języku polskim",
            "Skupiona, ceglana przestrzeń modlitwy",
          ],
          images: ["/images/chapel.jpg", "/images/group-retreat.jpg"],
        },
        {
          id: "rooms",
          name: "Pokoje z łazienkami",
          summary: "Pokoje 1- i 2-osobowe z prysznicem, WC i windą",
          description:
            "Jednorazowo przyjmujemy do ok. 50–60 osób (jeden autokar turystyczny) w pokojach jedno- i dwuosobowych z własnymi łazienkami. Pokoje mieszczą się na pierwszym i drugim piętrze, a winda ułatwia poruszanie się osobom starszym.",
          notes: [
            "Pokoje 1- i 2-osobowe z własną łazienką (prysznic i WC)",
            "Winda osobowa w budynku",
            "Ciche warunki sprzyjające odpoczynkowi po podróży",
          ],
          images: ["/images/room-1.jpg", "/images/room-2.jpg", "/images/room-bath.jpg"],
        },
        {
          id: "halls",
          name: "Sale konferencyjne",
          summary: "Duża sala (70–100 os.) oraz 4 mniejsze salki (8–12 os.)",
          description:
            "Dysponujemy dużą salą wykładową z projektorem oraz czterema mniejszymi salkami na spotkania w grupach i warsztaty. Dla grup nocujących w domu korzystanie z sal jest bezpłatne.",
          notes: [
            "Aula na 70–100 osób wyposażona w projektor",
            "4 mniejsze sale do pracy w podgrupach",
            "Brak opłat za sale dla grup korzystających z noclegu",
          ],
          images: ["/images/hall-large.jpg", "/images/hall-small.jpg"],
        },
        {
          id: "dining",
          name: "Jadalnia, salonik i rozmównica",
          summary: "Domowe węgierskie posiłki dla ok. 50 osób",
          description:
            "W naszej jadalni serwujemy śniadania, dwudaniowe obiady, kolacje lub obiadokolacje dopasowane do planu grupy, dbając o to, by na stole nie zabrakło typowych potraw węgierskich. Goście mogą też korzystać z przytulnego saloniku i pokoju rozmów.",
          notes: [
            "Śniadania, obiady i gorące obiadokolacje z własnej kuchni",
            "Salonik do wspólnych rozmów przy herbacie",
            "Osobny pokój spowiedzi i rozmowy duchowej",
          ],
          images: ["/images/dining.jpg", "/images/orig-2609030.jpg", "/images/orig-5963830.jpg"],
        },
        {
          id: "garden",
          name: "Wokół domu i parking dla autokarów",
          summary: "Zielony ogród oraz bezpieczny wjazd dla autokarów",
          description:
            "Rozległy ogród pozwala na spokojny spacer, lekturę lub modlitwę na świeżym powietrzu. Wewnętrzny parking mieści samochody osobowe oraz duże autokary turystyczne dzięki bardzo szerokiej bramie wjazdowej.",
          notes: [
            "Alejki ogrodowe i ławki w cichej okolicy",
            "Zamykany parking dla samochodów i autokarów pielgrzymkowych",
            "Szeroka brama ułatwiająca manewrowanie kierowcom autobusów",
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
      heading: "Rekolekcje, pielgrzymki i turystyka z duchem",
      intro:
        "Pełna oferta naszego domu: od „Turystyki z duchem” i noclegów tranzytowych do Rzymu czy Međugorje po indywidualne dni wyciszenia i sakrament pojednania.",
      tabs: {
        all: "Wszystkie propozycje",
        pilgrims: "Pielgrzymki i Węgry",
        individual: "Indywidualne",
        group: "Grupy i Ruchy",
        locals: "Spowiedź i Misje",
      },
      categoryIntros: {
        pilgrims:
          "Zapraszamy polskie parafie, biura pielgrzymkowe, rodziny i turystów — zarówno na jedną noc w trasie na południe Europy, jak i na kilkudniowe poznawanie Budapesztu i Węgier.",
        individual:
          "Program naszego domu otwarty jest na każdą osobę szukającą kilku dni wyciszenia i osobistego spotkania z Bogiem.",
        group:
          "Służymy grupom parafialnym, diecezjalnym, młodzieży szkolnej oraz świeckim instytucjom szukającym duchowego wzmocnienia, dokształcenia i wypoczynku.",
        locals:
          "Dla Polaków i mieszkańców Budapesztu oraz okolic oferujemy spowiedź św. (także po polsku), rozmowę duchową i comiesięczne spotkania misyjne.",
      },
      items: [
        {
          id: "turystyka-z-duchem",
          category: "pilgrims",
          title: "Turystyka z duchem — Budapeszt",
          subtitle: "Zwiedzanie, umocnienie wiary i rekreacja (2–5 dni)",
          description:
            "Nasze zaproszenie łączy trzy elementy: zwiedzanie (Bazylika św. Stefana, Wzgórze Zamkowe, Parlament, Kaplica Skalna, Wzgórze Gellerta), umocnienie wiary („rekolekcje w drodze”: Msza św., spowiedź po polsku, krótkie konferencje o świętych polsko-węgierskich i Kościele na Węgrzech) oraz rekreację.",
          details: [
            "Pomoc w ułożeniu programu na 2–3 dni („Dla zabieganych”) lub 5–6 dni („Dla mających czas” z wycieczką do Egeru i termami Széchenyi)",
            "Konferencje o wspólnych świętych polsko-węgierskich i historii chrześcijaństwa",
          ],
          actionType: "stay",
          actionLabel: "Zapytaj o pobyt grupy lub rodziny",
          image: "/images/orig-5833911.jpg",
        },
        {
          id: "nocleg-w-drodze",
          category: "pilgrims",
          title: "Nocleg w drodze do Rzymu lub Međugorje",
          subtitle: "Przystanek ze śniadaniem i obiadokolacją dla autokarów i rodzin",
          description:
            "Niejednokrotnie goszczą u nas grupy i rodziny mające w planach dłuższą pielgrzymkę, np. do Rzymu czy Međugorje. Zapraszamy zarówno na jeden nocleg z gotowymi posiłkami, jak i na dodatkowy dzień zwiedzania stolicy Węgier.",
          details: [
            "Do ok. 50+ miejsc w pokojach 1- i 2-osobowych z łazienkami",
            "Bezpieczny parking dla autokaru i posiłki dopasowane do godziny wyjazdu",
          ],
          actionType: "stay",
          actionLabel: "Zarezerwuj nocleg tranzytowy",
          image: "/images/exterior-2.jpg",
        },
        {
          id: "wyciszenie",
          category: "individual",
          title: "Rekolekcje wyciszenia",
          subtitle: "Prywatne dni ciszy z dala od domu i pracy",
          description:
            "Serdecznie zapraszamy wszystkich chętnych — katolików, chrześcijan nie-katolików oraz poszukujących Boga — którzy odczuwają potrzebę parodniowego wyciszenia. W trakcie pobytu jeden z naszych ojców lub braci chętnie poświęci czas na rozmowę duchową.",
          details: [
            "Indywidualny rytm modlitwy w kaplicy i ogrodzie",
            "Możliwość rozmowy duchowej z ojcem lub bratem werbistą",
          ],
          actionType: "stay",
          actionLabel: "Uproszczony formularz zgłoszeniowy",
          image: "/images/orig-2032226.jpg",
        },
        {
          id: "prowadzone",
          category: "individual",
          title: "Rekolekcje prowadzone",
          subtitle: "Indywidualna medytacja Pisma Świętego z kierownikiem duchowym",
          description:
            "Rekolekcje silnie oparte na Piśmie Świętym, nauce Kościoła i pismach chrześcijańskich. Program dostosowywany jest indywidualnie do sytuacji życiowej uczestnika, a jego integralną częścią jest codzienna rozmowa sam na sam z ojcem prowadzącym.",
          details: [
            "Teksty medytacyjne dobierane indywidualnie",
            "Codzienne spotkanie z ojcem prowadzącym rekolekcje",
          ],
          actionType: "stay",
          actionLabel: "Zgłoś się na rekolekcje prowadzone",
          image: "/images/orig-2609030.jpg",
        },
        {
          id: "grupy-wspolnoty",
          category: "group",
          title: "Grupy parafialne, szkolne i ruchy (MÉCS, Cursillo)",
          subtitle: "Rekolekcje wspólnotowe, wycieczki szkolne i kolonie",
          description:
            "Dom św. Arnolda służy wspólnotom religijnym, ruchom odnowy (Cursillo, MÉCS), wycieczkom szkolnym oraz instytucjom świeckim, zapewniając kaplicę, aulę wykładową, salki grupowe i pełne wyżywienie.",
          details: [
            "Zniżki dla młodzieży uczącej się (20 € / 8 000 Ft za noc)",
            "Bezpłatne sale konferencyjne dla grup nocujących w domu",
          ],
          externalLinks: [{ label: "www.werbisci.pl", url: "https://www.werbisci.pl" }],
          actionType: "stay",
          actionLabel: "Zapytanie dla grupy",
          image: "/images/group-retreat.jpg",
        },
        {
          id: "spowiedz-pl",
          category: "locals",
          title: "Możliwość spowiedzi świętej (także po polsku)",
          subtitle: "Sakrament pojednania po wcześniejszym umówieniu",
          description:
            "Nasi ojcowie werbiści mieszkający w Budapeszcie są gotowi do posługi konfesjonału. Poza językiem węgierskim posługujemy obecnie w języku polskim, angielskim, rumuńskim, indonezyjskim, hinduskim i portugalskim.",
          details: [
            "Zgłoszenie przez formularz lub telefonicznie (+36 30 749 1379, +36 1 424 0347)",
            "Dyskretny pokój spowiedzi i rozmów",
          ],
          actionType: "confession",
          actionLabel: "Umów termin spowiedzi",
          image: "/images/orig-5963830.jpg",
        },
        {
          id: "rozmowa-pl",
          category: "locals",
          title: "Duchowa rozmowa",
          subtitle: "Indywidualne spotkanie w sprawach wiary i życia",
          description:
            "Nie każdemu łatwo otwarcie rozmawiać o sprawach duszy — tym bardziej serdecznie zapraszamy wszystkich, którzy szukają nowych dróg w życiu duchowym i pragną życzliwego wysłuchania.",
          details: [
            "Prosimy o wcześniejsze uzgodnienie terminu",
            "Możliwość zaproponowania 3 dogodnych dat w formularzu",
          ],
          actionType: "spiritual",
          actionLabel: "Poproś o rozmowę duchową",
          image: "/images/orig-6398544.jpg",
        },
      ],
    },
    community: {
      heading: "Miesięczne spotkanie dla Przyjaciół Misji",
      timing: "W każdą ostatnią niedzielę miesiąca",
      lead: "Nasze drzwi otwieramy w sposób szczególny przed wszystkimi przyjaciółmi misji — zarówno Węgrami, jak i obcokrajowcami, niezależnie od wieku.",
      steps: [
        {
          time: "Popołudnie",
          title: "Misyjna grupa młodzieżowa (IVM)",
          desc: "Wczesnym popołudniem zbiera się młodzież zaangażowana w dzieło misyjne.",
        },
        {
          time: "17:15",
          title: "Adoracja Najświętszego Sakramentu",
          desc: "Wspólna cicha modlitwa przed Najświętszym Sakramentem w kaplicy.",
        },
        {
          time: "18:00",
          title: "Msza św. i prezentacja misyjna",
          desc: "Eucharystia z oprawą muzyczną młodzieży, a po niej prelekcja o misjach ewangelizacyjnych w różnych krajach świata.",
        },
        {
          time: "Agapa",
          title: "„Misyjna pogácsa” i herbata",
          desc: "Swobodne rozmowy i wzajemne poznanie się w jadalni przy tradycyjnych węgierskich wypiekach i herbacie.",
        },
      ],
      galleryLabel: "Zdjęcia ze spotkań Przyjaciół Misji (20 fotografii)",
      galleryExpand: "Zobacz wszystkie 20 zdjęć",
      galleryCollapse: "Pokaż mniej zdjęć",
    },
    scheduleAndReflection: {
      scheduleHeading: "Kalendarz i Rytm Domu",
      scheduleNote:
        "W sprawie wolnych terminów dla grup pielgrzymkowych i osób indywidualnych prosimy o kontakt z biurem.",
      recurringBox: {
        label: "Stałe spotkanie miesięczne",
        title: "Spotkanie Przyjaciół Misji — ostatnia niedziela miesiąca od 17:15",
        desc: "17:15 Adoracja, 18:00 Msza św., prezentacja misyjna oraz agapa przy herbacie i pogácsa.",
      },
      pastArchiveLabel: "Archiwum wydarzeń z węgierskiej strony domu:",
      events: [
        {
          date: "12 marca",
          title: "Pismo Święte a nasza codzienność (HU)",
          link: "/images/poster-szit.jpg",
        },
        {
          date: "13–16 marca",
          title: "Męskie Cursillo (HU)",
          link: "https://www.bpcursillo.hu/jelentkezes",
        },
        {
          date: "20–23 marca",
          title: "Żeńskie Cursillo (HU)",
          link: "https://www.bpcursillo.hu/jelentkezes",
        },
        {
          date: "28–30 marca",
          title: "Rekolekcje Wielkopostne (HU)",
          link: "https://verbita.hu/hu/news/item:Nagybojti-lelkigyakorlat-2025",
        },
        {
          date: "2–4 maja",
          title: "Dni MÉCS (HU)",
          link: "https://mecshonlap.hu/mnhreszletek26530098/",
        },
      ],
      reflectionLabel: "Myśl duchowa • Słowo na drogę",
      reflectionTitle: "Światłość na drogach codzienności",
      scripture: "„W Nim było życie, a życie było światłością ludzi.”",
      scriptureRef: "J 1,4",
      paragraphs: [
        "Jezus przyszedł do nas jako Emmanuel — Bóg z nami — przynosząc miłość Ojca. Choć wokół nas często dostrzegamy mrok w ludzkich sercach, On narodził się właśnie po to, by tę ciemność zwyciężyć mocą miłości.",
        "Czy Chrystus może pokonać ten mrok? Tak — lecz nie sam, ale z naszą pomocą. Stał się człowiekiem, aby razem z nami toczyć duchowe zmagania na wyboistej drodze ku zbawieniu.",
      ],
      closingThought:
        "Tylko wspólnymi siłami, mocą miłości zwyciężamy ciemność wtedy, gdy żyjemy przez Niego, z Nim i w Nim.",
    },
    pricing: {
      heading: "Ceny",
      effectiveDate: "Obowiązuje od 1 lutego 2026 r.",
      intro:
        "Dokładamy wszelkich starań, by ceny noclegów i posiłków utrzymywać na możliwie niskim poziomie. Otrzymane środki wspierają także misję ewangelizacyjną naszego zgromadzenia zakonnego na Węgrzech — serdeczne Bóg zapłać!",
      currencyDefault: "EUR",
      currencyToggleNote: "Przełącz walutę: Cennik międzynarodowy (€) / Cennik węgierski (Ft)",
      huf: {
        accommodationTitle: "Noclegi (HUF / Ft)",
        accommodation: [
          {
            label: "Dorośli — pokój 2-osobowy",
            note: "+ 650 Ft podatku turystycznego (IFA, powyżej 18 lat)",
            price: "10 000 Ft / os. / noc",
          },
          {
            label: "Dorośli — pokój 1-osobowy",
            note: "+ 650 Ft podatku turystycznego (IFA, powyżej 18 lat)",
            price: "12 000 Ft / os. / noc",
          },
          {
            label: "Młodzież ucząca się",
            note: "Grupy szkolne i młodzieżowe",
            price: "8 000 Ft / os. / noc",
          },
          {
            label: "Dzieci 13–18 lat (z rodzicami)",
            note: "Zniżka rodzinna",
            price: "7 000 Ft / os. / dzień",
          },
          {
            label: "Dzieci 6–12 lat (z rodzicami)",
            note: "Zniżka rodzinna",
            price: "6 000 Ft / os. / dzień",
          },
          {
            label: "Dzieci poniżej 6 lat (z rodzicami)",
            note: "Niewymagające osobnego łóżka",
            price: "Bezpłatnie",
          },
        ],
        mealsTitle: "Wyżywienie (HUF / Ft)",
        meals: [
          {
            label: "Śniadanie lub zimna kolacja",
            note: "W jadalni domu",
            price: "2 200 Ft / os.",
          },
          {
            label: "Obiad lub gorąca kolacja",
            note: "Ciepły posiłek",
            price: "3 200 Ft / os.",
          },
        ],
        hallsTitle: "Wynajem sal (HUF)*",
        halls: [
          {
            label: "Duża sala wykładowa (min. 4 godz.)",
            note: "Poniżej 4 godzin: 6 000 Ft / godz.",
            price: "5 500 Ft / godz.",
          },
          {
            label: "Mała sala (min. 4 godz.)",
            note: "Poniżej 4 godzin: 4 500 Ft / godz.",
            price: "3 500 Ft / godz.",
          },
          {
            label: "Kilka sal jednocześnie",
            note: "Niezależnie od liczby sal",
            price: "5 500 Ft / godz.",
          },
        ],
        hallsWaiver:
          "* Opłaty za sale nie płacą grupy zatrzymujące się w domu na nocleg.",
        discountsNote:
          "Przy większych grupach (45–50 osób) organizatorzy mogą poprosić o zniżkę na zakwaterowanie.",
      },
      eur: {
        accommodationTitle: "Noclegi (EUR — od 01-02-2026)",
        accommodation: [
          {
            label: "Dorosły — pokój 1-osobowy z łazienką",
            note: "+ 2 € podatku turystycznego (od 18 lat)",
            price: "35 € / os. / noc",
          },
          {
            label: "Dorosły — pokój 2-osobowy z łazienką",
            note: "+ 2 € podatku turystycznego (od 18 lat)",
            price: "30 € / os. / noc",
          },
          {
            label: "Młodzież ucząca się (pokój 2-os.)",
            note: "Wycieczki szkolne i grupy młodzieżowe",
            price: "20 € / os. / dzień",
          },
          {
            label: "Dzieci 13–18 lat przyjeżdżające z rodzicami",
            note: "Zniżka rodzinna",
            price: "18 € / os. / dzień",
          },
          {
            label: "Dzieci 6–12 lat przyjeżdżające z rodzicami",
            note: "Zniżka rodzinna",
            price: "16 € / os. / dzień",
          },
          {
            label: "Dzieci poniżej 6 lat (z rodzicami)",
            note: "Bez osobnego łóżka",
            price: "Bezpłatnie",
          },
        ],
        mealsTitle: "Posiłki (EUR)",
        meals: [
          {
            label: "Śniadanie lub kolacja",
            note: "W naszej jadalni",
            price: "10 € / os.",
          },
          {
            label: "Obiad dwudaniowy lub gorąca obiadokolacja",
            note: "Ciepły posiłek z naszej kuchni",
            price: "12 € / os.",
          },
        ],
        missionSupportNote:
          "Oficjalny cennik w Euro dla pielgrzymów i gości zagranicznych. Sale konferencyjne dla grup nocujących są bezpłatne.",
      },
      calculator: {
        heading: "Orientacyjny kalkulator pobytu",
        subtitle: "Możesz połączyć dorosłych, młodzież i dzieci w jednym wyliczeniu.",
        currencyLabel: "Waluta",
        adultsDouble: "Dorośli (pokój 2-os.)",
        adultsSingle: "Dorośli (pokój 1-os.)",
        students: "Młodzież ucząca się",
        children13_18: "Dzieci (13–18 lat)",
        children6_12: "Dzieci (6–12 lat)",
        nightsLabel: "Liczba noclegów (0 = tylko sala)",
        mealsHeading: "Posiłki dzienne",
        breakfast: "Śniadanie",
        lunch: "Obiad",
        dinner: "Gorąca kolacja",
        hallHeading: "Wynajem sali (stawki HUF)",
        hallNone: "Bez sali konferencyjnej",
        hallLarge: "Duża sala / kilka sal",
        hallSmall: "Mała salka",
        hallHours: "Godziny",
        freeHallMessage: "Grupa z noclegiem: korzystanie z sali bezpłatne.",
        estimatedTotal: "Szacowany koszt",
        taxNote: "Wyliczenie orientacyjne, zawiera podatek turystyczny dla osób dorosłych.",
        transferBtn: "Dołącz wyliczenie do formularza",
      },
    },
    heritage: {
      heading: "Założyciel i Zgromadzenie Słowa Bożego",
      arnold: {
        title: "Święty Arnold Janssen",
        years: "1837 – 1909",
        p1: "Arnold Janssen urodził się w 1837 r. w niemieckim mieście Goch nieopodal granicy z Holandią. Po święceniach kapłańskich uczył matematyki i działał w Apostolstwie Modlitwy, dostrzegając potrzebę utworzenia seminarium misyjnego.",
        p2: "Z powodu Kulturkampfu swoje dzieło urzeczywistnił w 1875 r. w holenderskim Steylu, przekształcając skromny budynek w dom formacyjny przyszłych misjonarzy — tak powstało Zgromadzenie Słowa Bożego.",
        p3: "Ojciec Arnold założył także dwa zgromadzenia żeńskie: Służebnice Ducha Świętego oraz Służebnice Ducha Świętego od Wieczystej Adoracji. Dziś trzy zgromadzenia posługują w ponad 70 krajach świata.",
      },
      verbita: {
        title: "Werbiści na Węgrzech — Dom Misyjny Nazaret",
        p1: "Do naszej wspólnoty Zgromadzenia Słowa Bożego (Societas Verbi Divini — SVD) należą księża i bracia z różnych zakątków świata i kręgów kulturowych, posługujący na Węgrzech, by Dobra Nowina Jezusa Chrystusa żyła w ludzkich sercach.",
        p2: "Kompleks w Budatétény tworzy Dom Misyjny Nazaret oraz Dom Rekolekcyjny Św. Arnolda, dzięki czemu goście i pielgrzymi przyjmowani są przez żywą wspólnotę zakonną.",
        links: [
          { label: "www.werbisci.pl (Werbiści w Polsce)", url: "https://www.werbisci.pl" },
          { label: "www.verbita.hu (Werbiści na Węgrzech)", url: "https://www.verbita.hu" },
        ],
      },
    },
    forms: {
      heading: "Formularz zgłoszeniowy i kontakt",
      notice:
        "Przypominamy o konieczności zgłoszenia z co najmniej tygodniowym wyprzedzeniem. Numery telefonów: +36 30 749 1379 (Dyrektor), +36 30 726 5312 (Biuro) lub stacjonarny +36 1 424 0347.",
      demoDisclaimer:
        "Wersja demonstracyjna: formularz działa obecnie w trybie podglądu; po wdrożeniu zgłoszenia trafiają bezpośrednio na skrzynkę biura.",
      tabs: {
        stay: "Nocleg / Rekolekcje",
        confession: "Spowiedź święta",
        spiritual: "Rozmowa duchowa",
        question: "Masz pytanie?",
      },
      fields: {
        name: "Imię i nazwisko (lub nazwa grupy) *",
        email: "Adres e-mail *",
        phone: "Telefon *",
        programType: "Cel przyjazdu",
        programOptions: [
          "Turystyka z duchem — Budapeszt / Węgry (2–5 dni)",
          "Nocleg w drodze (np. Rzym / Međugorje)",
          "Rekolekcje wyciszenia",
          "Rekolekcje prowadzone",
          "Grupa parafialna / szkolna / konferencja",
        ],
        arrival: "Data przyjazdu *",
        departure: "Data wyjazdu *",
        guests: "Liczba osób *",
        rooms: "Pokoje (1-os. / 2-os.)",
        meals: "Posiłki (śniadanie / obiad / obiadokolacja)",
        confessor: "Spowiednik",
        confessors: [
          "o. František (Ferenc) Juhos SVD",
          "o. Lourdu SVD",
          "o. Benvin Sebastian SVD",
          "Dowolny dostępny ojciec werbista",
        ],
        language: "Język spowiedzi",
        languages: [
          "Polski",
          "Węgierski",
          "Angielski",
          "Inny (rumuński / indonezyjski / hinduski / portugalski)",
        ],
        slot1: "1. proponowany termin *",
        slot2: "2. proponowany termin",
        slot3: "3. proponowany termin",
        message: "Wiadomość / Dodatkowe informacje",
        gdprConsent: "Zapoznałem(-am) się i akceptuję",
        gdprLinkText: "Politykę prywatności (PDF)",
        submitStay: "Wyślij zgłoszenie",
        submitConfession: "Proszę o termin spowiedzi",
        submitSpiritual: "Proszę o rozmowę duchową",
        submitQuestion: "Wyślij pytanie",
        successTitle: "Bóg zapłać za wiadomość!",
        successBody:
          "Potwierdzenie wersji demo: po uruchomieniu strony zgłoszenie trafi na adres irodaszentarnold@gmail.com oraz szentarnold@verbita.hu.",
        resetBtn: "Wyślij kolejny formularz",
      },
    },
    contact: {
      heading: "Adresy, telefony i dojazd",
      gpsWarning:
        "UWAGA przy korzystaniu z GPS-u: prosimy zawsze sprawdzić, czy zgadza się kod pocztowy: 1223 Budapest (XXII dzielnica)!",
      addressTitle: "Adres domu",
      addressLines: [
        "Dom Rekolekcyjny Św. Arnolda (Szent Arnold Lelkigyakorlatos Ház)",
        "1223 Budapest (XXII. dzielnica), Bajcsy-Zsilinszky utca 3–5, Węgry",
      ],
      directorLabel: "Dyrektor (o. Ferenc)",
      officeLabel: "Biuro rezerwacji",
      landlineLabel: "Tel. stacjonarny",
      openMaps: "Otwórz w Google Maps",
      loadMapTitle: "Mapa Google",
      loadMapDesc:
        "Ze względów prywatności (RODO/GDPR) mapa Google ładuje się dopiero po kliknięciu przycisku.",
      loadMapBtn: "Załaduj mapę",
      transitHeading: "Dojazd komunikacją miejską z dworców w Budapeszcie",
      bkkTimetableLabel: "Rozkłady jazdy BKK Budapest",
      bus150Warning:
        "Ważna uwaga do autobusu nr 150: na przystanku „Őszibarack utca” nieraz nikt nie wsiada — wówczas autobus nie zatrzymuje się bez wcześniejszego naciśnięcia przycisku STOP!",
      routes: [
        {
          station: "Ze stacji Kelenföld vasútállomás",
          paths: [["Kelenföld vasútállomás → Őszibarack utca: autobus nr 150"]],
        },
        {
          station: "Z Dworca Wschodniego (Keleti pályaudvar)",
          paths: [
            [
              "Keleti pályaudvar → Kelenföld vasútállomás: metro linii M4 (do stacji końcowej)",
              "Kelenföld vasútállomás → Őszibarack utca: autobus nr 150",
            ],
          ],
        },
        {
          station: "Z Dworca Zachodniego (Nyugati pályaudvar)",
          paths: [
            [
              "Wariant 1: Nyugati pu. → Kálvin tér (metro M3, 4 stacje!) → Kelenföld (metro M4) → Őszibarack utca (autobus nr 150)",
            ],
            [
              "Wariant 2: Nyugati pu. → Móricz Zsigmond körtér (tramwaj nr 6) → Jókai Mór utca (autobus nr 33) → Őszibarack utca (autobus nr 150, 3. przystanek!)",
            ],
          ],
        },
        {
          station: "Z Dworca Południowego (Déli pályaudvar)",
          paths: [
            [
              "Wariant 1: Déli pu. → Móricz Zsigmond körtér (tramwaj nr 61) → Kelenföld (metro M4) → Őszibarack utca (autobus nr 150)",
            ],
            [
              "Wariant 2: Déli pu. → Móricz Zsigmond körtér (tramwaj nr 61) → Jókai Mór utca (autobus nr 33) → Őszibarack utca (autobus nr 150, 3. przystanek!)",
            ],
          ],
        },
      ],
      partnersHeading: "Dzieła partnerskie i ochrona danych",
      gdprLabel: "Polityka prywatności (GDPR PDF)",
    },
  },
  de: deContent,
  it: itContent,
  es: esContent,
  fr: frContent,
  sk: skContent,
};
