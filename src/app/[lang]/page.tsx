import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SITE_CONTENT } from "@/data/siteContent";
import { isValidLang, type Language } from "@/data/languages";
import { ChiRhoEmblem, Reveal } from "@/components/EditorialCraft";

const translations: Record<
  Language,
  {
    headline: string;
    welcomeLine: string;
    note: string;
    explore: string;
    about: string;
    spaces: string;
    visit: string;
    gathering: string;
    blessing: string;
    mottoSub: string;
    confessionLabel: string;
    confessionCta: string;
    houseKicker: string;
    retreatsKicker: string;
    gardenAlt: string;
    warmWelcome: string;
  }
> = {
  hu: {
    headline: "Egy hely, ahol megpihenhet a lélek.",
    welcomeLine: "Lelkigyakorlatos ház Budatétényben",
    note: "Kérjük, látogatását legalább egy héttel korábban jelezze.",
    explore: "Ismerje meg a házat",
    about: "A Szent Arnold Házról",
    spaces: "Hely a csendnek, a hitnek és a találkozásnak",
    visit: "Fedezze fel lehetőségeinket",
    gathering: "A közösség alkalmai",
    blessing: "Szeretettel várjuk Budatétényben.",
    mottoSub:
      "„Éljen az Egy és Szentháromság Isten a mi szívünkben!” — Szent Arnold Janssen, SVD",
    confessionLabel: "Szentgyónás és lelki beszélgetés 7 nyelven",
    confessionCta: "Időpont egyeztetése",
    houseKicker: "Kápolna, szobák és kert",
    retreatsKicker: "Egyénileg és közösségben",
    gardenAlt: "A kertbe vezető út a Szent Arnold Háznál",
    warmWelcome: "Szeretettel",
  },
  en: {
    headline: "A house with room for quiet and prayer.",
    welcomeLine: "A retreat house in Budatétény",
    note: "Please arrange your visit at least one week in advance.",
    explore: "Discover the house",
    about: "A place shaped by welcome",
    spaces: "Room for quiet, faith and fellowship",
    visit: "Find the right way to visit",
    gathering: "Life in community",
    blessing: "You are warmly welcome in Budatétény.",
    mottoSub:
      "“May the Triune God live in our hearts!” — St. Arnold Janssen, SVD",
    confessionLabel: "Confession & Spiritual Direction in 7 Languages",
    confessionCta: "Arrange a time",
    houseKicker: "Chapel, rooms and garden",
    retreatsKicker: "Individually or together",
    gardenAlt: "The garden path at St. Arnold House",
    warmWelcome: "With a warm welcome",
  },
  pl: {
    headline: "Dom, w którym można odnaleźć ciszę.",
    welcomeLine: "Dom rekolekcyjny w Budatétény",
    note: "Prosimy zgłosić przyjazd co najmniej tydzień wcześniej.",
    explore: "Poznaj nasz dom",
    about: "Dom otwarty dla gości",
    spaces: "Miejsce ciszy, wiary i spotkania",
    visit: "Znajdź sposób, aby nas odwiedzić",
    gathering: "Życie wspólnoty",
    blessing: "Serdecznie witamy w Budatétény.",
    mottoSub:
      "„Niech żyje Święty Trójjedyny Bóg w sercach naszych!” — św. Arnold Janssen, SVD",
    confessionLabel: "Spowiedź i rozmowa duchowa w 7 językach",
    confessionCta: "Umów termin",
    houseKicker: "Kaplica, pokoje i ogród",
    retreatsKicker: "Indywidualnie i we wspólnocie",
    gardenAlt: "Ogród przy Domu św. Arnolda",
    warmWelcome: "Serdecznie",
  },
  de: {
    headline: "Ein Ort der Stille und des Gebets.",
    welcomeLine: "Exerzitienhaus in Budapest-Budatétény",
    note: "Bitte melden Sie Ihren Besuch mindestens eine Woche im Voraus an.",
    explore: "Das Haus entdecken",
    about: "Über das St.-Arnold-Haus",
    spaces: "Raum für Stille, Glauben und Begegnung",
    visit: "Unsere Angebote entdecken",
    gathering: "Leben in der Gemeinschaft",
    blessing: "Herzlich willkommen in Budatétény.",
    mottoSub:
      "„Es lebe der eine dreieinige Gott in unseren Herzen!“ — Hl. Arnold Janssen, SVD",
    confessionLabel: "Beichte & geistliche Begleitung in 7 Sprachen",
    confessionCta: "Termin anfragen",
    houseKicker: "Kapelle, Zimmer und Garten",
    retreatsKicker: "Einzeln oder in der Gruppe",
    gardenAlt: "Der Gartenweg am Exerzitienhaus St. Arnold",
    warmWelcome: "Herzlich willkommen",
  },
  it: {
    headline: "Una casa dove l’anima ritrova la pace.",
    welcomeLine: "Casa di esercizi a Budapest-Budatétény",
    note: "Si prega di prenotare la visita con almeno una settimana di anticipo.",
    explore: "Scopri la casa",
    about: "La Casa S. Arnoldo",
    spaces: "Spazio per il silenzio, la fede e l’incontro",
    visit: "Scopri le nostre proposte",
    gathering: "Vita di comunità",
    blessing: "Benvenuti a Budatétény.",
    mottoSub:
      "«Viva il Dio Uno e Trino nei nostri cuori!» — San Arnoldo Janssen, SVD",
    confessionLabel: "Confessioni e direzione spirituale in 7 lingue",
    confessionCta: "Prenota un orario",
    houseKicker: "Cappella, camere e giardino",
    retreatsKicker: "Individualmente o in gruppo",
    gardenAlt: "Il viale del giardino alla Casa S. Arnoldo",
    warmWelcome: "Cordialmente",
  },
  es: {
    headline: "Un hogar donde el alma descansa en paz.",
    welcomeLine: "Casa de ejercicios en Budapest-Budatétény",
    note: "Por favor, solicite su visita con al menos una semana de antelación.",
    explore: "Explorar la casa",
    about: "Sobre la Casa San Arnoldo",
    spaces: "Espacio para el silencio, la fe y el encuentro",
    visit: "Descubra nuestras propuestas",
    gathering: "Vida en comunidad",
    blessing: "Le damos la bienvenida a Budatétény.",
    mottoSub:
      "«¡Viva el Dios Uno y Trino en nuestros corazones!» — San Arnoldo Janssen, SVD",
    confessionLabel: "Confesión y dirección espiritual en 7 idiomas",
    confessionCta: "Concertar cita",
    houseKicker: "Capilla, habitaciones y jardín",
    retreatsKicker: "Individual o en comunidad",
    gardenAlt: "El sendero del jardín en la Casa San Arnoldo",
    warmWelcome: "Cordialmente",
  },
  fr: {
    headline: "Un lieu paisible où l’âme reprend souffle.",
    welcomeLine: "Maison de retraite à Budapest-Budatétény",
    note: "Merci d’annoncer votre venue au moins une semaine à l’avance.",
    explore: "Découvrir la maison",
    about: "À propos de la Maison Saint-Arnold",
    spaces: "Lieu de silence, de foi et de rencontre",
    visit: "Découvrir nos propositions",
    gathering: "Vie en communauté",
    blessing: "Soyez les bienvenus à Budatétény.",
    mottoSub:
      "« Vive Dieu Un et Trine dans nos cœurs ! » — Saint Arnold Janssen, SVD",
    confessionLabel: "Confession et accompagnement en 7 langues",
    confessionCta: "Prendre rendez-vous",
    houseKicker: "Chapelle, chambres et jardin",
    retreatsKicker: "Seul ou en groupe",
    gardenAlt: "L’allée du jardin à la Maison Saint-Arnold",
    warmWelcome: "Fraternellement",
  },
  sk: {
    headline: "Dom, v ktorom si duša odpočinie v tichu.",
    welcomeLine: "Exercičný dom v Budatétény",
    note: "Prosíme o nahlásenie vašej návštevy najmenej týždeň vopred.",
    explore: "Spoznajte náš dom",
    about: "O Exercičnom dome sv. Arnolda",
    spaces: "Miesto ticha, viery a stretnutia",
    visit: "Objavte naše možnosti",
    gathering: "Život spoločenstva",
    blessing: "Srdečne vás vítame v Budatétény.",
    mottoSub:
      "„Nech žije Svätý Trojjediný Boh v našich srdciach!“ — sv. Arnold Janssen, SVD",
    confessionLabel: "Svätá spoveď a duchovný rozhovor v 7 jazykoch",
    confessionCta: "Dohodnúť termín",
    houseKicker: "Kaplnka, izby a záhrada",
    retreatsKicker: "Individuálne aj v spoločenstve",
    gardenAlt: "Záhradný chodník pri Dome sv. Arnolda",
    warmWelcome: "Srdečne",
  },
};

const CONFESSION_LANGS = ["HU", "EN", "PL", "ID", "HI", "RO", "PT"] as const;

const GATEWAY_ROMAN = ["I", "II", "III", "IV"] as const;

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLang(lang)) {
    notFound();
  }
  const l = lang as Language;
  const t = SITE_CONTENT[l];
  const copy = translations[l];

  const gateways = [
    {
      href: `/${l}/house`,
      title: t.nav.house,
      kicker: copy.houseKicker,
      desc: t.spaces.intro,
      img: "/images/orig-2609030.jpg",
      pos: "object-[45%_55%]",
    },
    {
      href: `/${l}/retreats`,
      title: t.nav.programs,
      kicker: copy.retreatsKicker,
      desc: t.programs.intro,
      img: "/images/hall-large.jpg",
      pos: "object-center",
    },
    {
      href: `/${l}/community`,
      title: t.nav.community,
      kicker: t.community.timing,
      desc: t.community.lead,
      img: "/images/group-retreat.jpg",
      pos: "object-[50%_35%]",
    },
    {
      href: `/${l}/rates`,
      title: t.nav.rates,
      kicker: t.pricing.effectiveDate,
      desc: t.pricing.intro,
      img: "/images/room-1.jpg",
      pos: "object-[72%_65%]",
    },
  ];

  return (
    <div>
      {/* Band I: Basilica Chiaroscuro Hero with Real House Architectural Plate */}
      <section className="roman-hero basilica-band">
        <Image
          src="/images/sacred-basilica-nave.jpg"
          alt=""
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover object-center opacity-[0.24] hero-breath pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0E0D0B]/75 via-[#151311]/55 to-[#0E0D0B]/92 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute inset-7 border border-brass/20 pointer-events-none z-[1]"
        />

        <div className="relative z-10 w-full max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14 pt-12 pb-12 sm:pt-16 sm:pb-14 my-auto grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3.5 text-brass-light font-sans text-[11px] uppercase tracking-[0.2em] font-semibold">
              <ChiRhoEmblem className="w-5 h-5 text-brass-light shrink-0" />
              <span className="w-8 h-[1px] bg-brass" aria-hidden="true" />
              <span>{copy.welcomeLine}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[4.15rem] leading-[1.08] tracking-[0.025em] text-brass-light font-normal">
              {copy.headline}
            </h1>

            <p className="font-serif italic text-2xl sm:text-[1.75rem] text-chalk leading-snug">
              {copy.blessing}
            </p>

            <p className="font-serif text-[18px] sm:text-[19px] text-chalk/85 max-w-xl leading-[1.78]">
              {t.hero.lead}
            </p>

            <div className="bg-oxblood/25 border border-brass/25 border-l-2 border-l-oxblood px-5 py-3.5 max-w-xl font-sans text-xs text-chalk/85 leading-relaxed">
              {copy.note}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={`/${l}/contact#register`}
                className="w-full sm:w-auto justify-center bg-oxblood hover:bg-oxblood-deep text-chalk border border-brass/50 px-7 py-4 font-sans text-xs uppercase tracking-[0.18em] font-semibold transition-colors inline-flex items-center gap-3"
              >
                <span>{t.hero.primaryCta}</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href={`/${l}/house`}
                className="w-full sm:w-auto justify-center border border-brass/35 hover:border-brass-light text-chalk hover:text-brass-light px-7 py-4 font-sans text-xs uppercase tracking-[0.18em] font-semibold transition-colors inline-flex items-center gap-3"
              >
                <span>{copy.explore}</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden border border-brass/30 bg-imperial-deep/85 p-3.5 sm:p-5 shadow-2xl">
              <ChiRhoEmblem className="w-24 h-24 text-brass/[0.06] absolute -right-3 -bottom-3 pointer-events-none" />
              <div className="roman-arch overflow-hidden relative aspect-[4/3.4] border border-brass/45 bg-imperial">
                <Image
                  src="/images/orig-5972839.jpg"
                  alt={t.meta.brandMain}
                  fill
                  priority
                  quality={90}
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover object-[58%_50%] saturate-[0.84] sepia-[0.12] contrast-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0E0D0B]/45 via-transparent to-[#0E0D0B]/15 pointer-events-none"
                />
              </div>
              <div className="pt-4 mt-1 flex items-center justify-between gap-4 border-t border-brass/20 font-sans text-[10px] uppercase tracking-[0.18em]">
                <span className="text-brass-light font-semibold">
                  {t.meta.brandMain}
                </span>
                <span className="text-chalk/65">
                  BUDATÉTÉNY · BUDAPEST XXII.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Plinth Bar */}
        <div className="relative z-10 bg-imperial-deep/85 backdrop-blur-md border-t border-brass/25">
          <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-brass/20 font-sans text-xs text-chalk/80">
            <div className="py-4 md:pr-6 flex items-baseline gap-3">
              <span className="font-display text-brass-light">I ·</span>
              <div>
                <span className="uppercase tracking-[0.16em] text-chalk font-semibold block">
                  {t.meta.orderLatin}
                </span>
                <span className="text-[10px] uppercase tracking-[0.16em] text-brass-light/75">
                  BUDAPEST · ANNO MMVI
                </span>
              </div>
            </div>
            <div className="py-4 md:px-6 flex items-baseline gap-3">
              <span className="font-display text-brass-light">II ·</span>
              <div>
                <span className="text-chalk font-medium block">
                  1223 Budapest, Bajcsy-Zsilinszky u. 3–5.
                </span>
                <span className="text-[10px] uppercase tracking-[0.16em] text-chalk/55">
                  Budatétény • Budapest XXII.
                </span>
              </div>
            </div>
            <div className="py-4 md:pl-6 flex items-baseline gap-3">
              <span className="font-display text-brass-light">III ·</span>
              <p className="text-chalk/80 leading-relaxed">{copy.note}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Band II: The Director's Monograph on Warm Roman Travertine */}
      <section className="bg-linen py-24 lg:py-32 border-b border-rule">
        <div className="max-w-[1340px] mx-auto px-6 sm:px-10 lg:px-14 grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="overflow-hidden roman-arch border border-brass/50 bg-sand shadow-lg">
              <div className="p-2">
                <div className="relative roman-arch overflow-hidden aspect-[4/4.2] bg-imperial">
                  <Image
                    src="/images/orig-5833911.jpg"
                    alt={copy.gardenAlt}
                    fill
                    sizes="(min-width: 1024px) 36vw, 100vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
              <div className="bg-oxblood text-chalk border-t border-brass/45 px-5 py-3 flex items-center justify-between font-sans text-[10px] uppercase tracking-[0.18em]">
                <span>ANNO MMVI · BUDATÉTÉNY</span>
                <span className="text-brass-light">SVD</span>
              </div>
            </div>

            <div className="bg-chalk border border-rule p-5 flex items-center gap-5 shadow-sm">
              <Image
                src="/images/director-juhos-ferenc.jpg"
                alt={t.welcome.directorName}
                width={64}
                height={80}
                className="w-16 h-20 object-cover object-top border border-brass/40 shrink-0"
              />
              <div>
                <small className="block font-sans text-[10px] uppercase tracking-[0.16em] text-oxblood font-semibold">
                  {copy.warmWelcome}
                </small>
                <p className="font-display text-xl text-ink mt-1">
                  {t.welcome.directorName}
                </p>
                <span className="block font-sans text-xs text-umber mt-1">
                  {t.welcome.directorRole}
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={90} className="lg:col-span-7">
            <div className="monograph-sheet p-8 sm:p-12 lg:p-14 space-y-6">
              <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-oxblood font-semibold flex items-center gap-3">
                <span>I</span>
                <span className="w-7 h-[1px] bg-brass" aria-hidden="true" />
                <span>{copy.about}</span>
              </p>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.14] text-ink font-normal">
                {t.welcome.heading}
              </h2>

              <p className="font-serif text-[19px] leading-[1.78] text-ink drop-cap">
                {t.welcome.p1}
              </p>
              <p className="font-serif text-[17px] leading-[1.82] text-umber">
                {t.welcome.p2}
              </p>
              <p className="font-serif text-[17px] leading-[1.82] text-umber">
                {t.welcome.p3}
              </p>

              <div className="pt-6 border-t border-rule grid sm:grid-cols-3 gap-6">
                {t.welcome.facts.map((fact) => (
                  <div key={fact.title} className="space-y-1.5">
                    <strong className="block font-sans text-[10px] uppercase tracking-[0.14em] text-oxblood font-bold">
                      {fact.title}
                    </strong>
                    <span className="block font-sans text-xs text-umber leading-relaxed">
                      {fact.desc}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Authentic SVD Latin Motto Frieze */}
      <div className="bg-imperial text-chalk border-b border-brass/30 py-8 sm:py-10 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <ChiRhoEmblem className="w-6 h-6 text-brass-light mx-auto mb-3" />
          <p className="font-display text-base sm:text-xl tracking-[0.14em] text-brass-light uppercase">
            VIVAT DEUS UNUS ET TRINUS IN CORDIBUS NOSTRIS
          </p>
          <p className="font-serif italic text-sm sm:text-base text-chalk/70 mt-1.5">
            {copy.mottoSub}
          </p>
        </div>
      </div>

      {/* Band III: The Roman Arcade Colonnade of Spaces */}
      <section className="bg-sand/70 py-24 lg:py-32 border-b border-rule">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <ChiRhoEmblem className="w-7 h-7 text-oxblood mx-auto" />
            <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-oxblood font-semibold">
              II · {copy.visit}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl text-ink font-normal leading-[1.12]">
              {copy.spaces}
            </h2>
            <p className="font-serif text-lg text-umber leading-relaxed">
              {t.spaces.intro}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-7 lg:gap-8 mt-14 items-stretch">
            {gateways.map((gateway, idx) => (
              <Reveal key={gateway.href} delay={idx * 60} className="h-full">
                <Link
                  href={gateway.href}
                  className="group roman-arch-card flex flex-col h-full transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="relative aspect-[4/3.1] w-full overflow-hidden bg-imperial shrink-0">
                    <Image
                      src={gateway.img}
                      alt={gateway.title}
                      fill
                      sizes="(min-width: 1024px) 22vw, (min-width: 768px) 45vw, 100vw"
                      quality={85}
                      className={`object-cover ${gateway.pos} transition-transform duration-700 group-hover:scale-105`}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#151311]/70 via-transparent to-transparent"
                    />
                  </div>

                  {/* Bronze Roman Numeral Keystone seated on the impost divider */}
                  <div className="relative z-20 -mt-4 mx-auto w-8 h-8 rotate-45 bg-imperial-deep border border-brass/75 flex items-center justify-center shadow-md shrink-0">
                    <span className="-rotate-45 font-display text-[11px] text-brass-light">
                      {GATEWAY_ROMAN[idx]}
                    </span>
                  </div>

                  <div className="flex-1 flex flex-col bg-imperial px-6 pt-3 pb-7 border-t border-brass/30 -mt-4 text-chalk">
                    <div className="pt-5 space-y-2.5 flex-1 flex flex-col">
                      <span className="block font-sans text-[10px] uppercase tracking-[0.18em] text-brass-light font-semibold truncate">
                        {gateway.kicker}
                      </span>
                      <h3 className="font-display text-xl xl:text-2xl font-normal text-chalk group-hover:text-brass-light transition-colors flex items-baseline justify-between gap-2 min-h-[2.8rem]">
                        <span>{gateway.title}</span>
                        <span
                          aria-hidden="true"
                          className="text-brass-light text-base shrink-0"
                        >
                          ↗
                        </span>
                      </h3>
                      <p className="font-serif text-[14px] leading-relaxed text-chalk/80 line-clamp-3 mt-auto">
                        {gateway.desc}
                      </p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* 7 Confession Languages Architectural Plinth */}
          <div className="mt-14 bg-chalk border border-brass/40 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-sm">
            <div className="space-y-2.5">
              <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-oxblood font-semibold">
                {copy.confessionLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {CONFESSION_LANGS.map((code) => (
                  <span
                    key={code}
                    className="border border-rule bg-linen px-3 py-1 font-display text-xs tracking-[0.14em] text-ink"
                  >
                    {code}
                  </span>
                ))}
              </div>
            </div>
            <Link
              href={`/${l}/contact?tab=confession#register`}
              className="bg-oxblood hover:bg-oxblood-deep text-chalk border border-brass/45 px-6 py-3.5 font-sans text-xs uppercase tracking-[0.16em] font-semibold transition-colors inline-flex items-center gap-3 self-start lg:self-center shrink-0"
            >
              <span>{copy.confessionCta}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Band IV: Candlelit Basilica Sanctuary Band */}
      <section className="relative overflow-hidden basilica-band text-chalk py-24 lg:py-32 border-y border-brass/25">
        <Image
          src="/images/sacred-candlelight-scripture.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-[0.18] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0E0D0B]/85 via-[#151311]/75 to-[#0E0D0B]/92 pointer-events-none"
        />
        <div className="relative z-10 max-w-[1340px] mx-auto px-6 sm:px-10 lg:px-14 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 relative overflow-hidden border border-brass/30 bg-imperial-deep/80 p-8 sm:p-10 space-y-6">
            <ChiRhoEmblem className="w-32 h-32 text-brass/[0.07] absolute -right-5 -bottom-5 pointer-events-none" />
            <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-brass-light font-semibold flex items-center gap-3">
              <span>III</span>
              <span className="w-6 h-[1px] bg-brass" aria-hidden="true" />
              <span>{t.scheduleAndReflection.reflectionLabel}</span>
            </p>

            <blockquote className="font-serif italic text-3xl sm:text-[2.2rem] text-chalk leading-[1.25]">
              {t.scheduleAndReflection.scripture}
            </blockquote>

            <span className="block font-sans text-[10px] uppercase tracking-[0.18em] text-brass-light font-semibold">
              {t.scheduleAndReflection.scriptureRef}
            </span>

            <div className="mt-6 pt-6 border-t border-brass/25 space-y-3 bg-oxblood/20 border-l-2 border-l-oxblood p-5">
              <small className="block font-sans text-[10px] uppercase tracking-[0.16em] text-brass-light font-semibold">
                {copy.gathering}
              </small>
              <p className="font-serif text-xl text-chalk leading-snug">
                {t.scheduleAndReflection.recurringBox.title}
              </p>
              <Link
                href={`/${l}/community`}
                className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.16em] text-brass-light hover:text-chalk font-semibold pt-1"
              >
                <span>{t.nav.community}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl text-brass-light leading-[1.16] font-normal">
              {t.scheduleAndReflection.reflectionTitle}
            </h2>
            {t.scheduleAndReflection.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="font-serif text-[17px] leading-[1.84] text-chalk/85"
              >
                {paragraph}
              </p>
            ))}
            <p className="pt-6 border-t border-brass/25 font-serif italic text-xl text-brass-light">
              {t.scheduleAndReflection.closingThought}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
