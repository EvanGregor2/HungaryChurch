import React from "react";
import Link from "next/link";
import { SITE_CONTENT, Language } from "@/data/siteContent";
import { Reveal, HouseSectionDiagram } from "@/components/EditorialCraft";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const l = (lang as Language) || "hu";
  const t = SITE_CONTENT[l];

  const gateways = [
    {
      num: "01",
      href: `/${l}/house`,
      title: t.nav.house,
      kicker:
        l === "hu"
          ? "Terek, kápolna és kert"
          : l === "pl"
          ? "Kaplica, pokoje i ogród"
          : "Chapel, rooms & grounds",
      desc: t.spaces.intro,
      img: "/images/orig-5833911.jpg",
      span: "md:col-span-7",
      aspect: "aspect-[16/10]",
    },
    {
      num: "02",
      href: `/${l}/retreats`,
      title: t.nav.programs,
      kicker:
        l === "hu"
          ? "Csend, közösség és lelkivezetés"
          : l === "pl"
          ? "Cisza, pielgrzymki i spowiedź"
          : "Silence, pilgrimages & ministry",
      desc: t.programs.intro,
      img: "/images/orig-2032226.jpg",
      span: "md:col-span-5",
      aspect: "aspect-[4/3]",
    },
    {
      num: "03",
      href: `/${l}/community`,
      title: t.nav.community,
      kicker: t.community.timing,
      desc: t.community.lead,
      img: "/images/mb/mb-3.jpg",
      span: "md:col-span-5",
      aspect: "aspect-[4/3]",
    },
    {
      num: "04",
      href: `/${l}/rates`,
      title: t.nav.rates,
      kicker: t.pricing.effectiveDate,
      desc: t.pricing.intro,
      img: "/images/room-1.jpg",
      span: "md:col-span-7",
      aspect: "aspect-[16/10]",
    },
  ];

  return (
    <div>
      {/* =================================================================
          1. ARCHITECTURAL MONOGRAPH SPREAD
          Intersecting hairline grid, monumental optical Fraunces display,
          and curtain-revealed 2229x1254 campus plate
         ================================================================= */}
      <section className="border-b border-rule">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-16 pb-16 lg:pb-24">
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-4 mb-10 font-sans text-xs uppercase tracking-[0.18em] text-umber">
              <span className="text-brick font-semibold">
                {t.hero.locationLabel}
              </span>
              <span>Anno MMVI • {t.meta.orderName}</span>
            </div>

            <h1 className="font-display text-[2.65rem] sm:text-6xl lg:text-[4.85rem] font-light text-ink leading-[1.01] tracking-[-0.025em] max-w-5xl">
              {t.hero.headline}
            </h1>
          </Reveal>

          <div className="mt-12 lg:mt-16 grid lg:grid-cols-12 gap-10 lg:gap-14 items-end">
            <Reveal delay={120} className="lg:col-span-4 space-y-8 order-2 lg:order-1">
              <p className="text-[18px] leading-[1.72] text-ink/85">
                {t.hero.lead}
              </p>

              <div className="border-l-2 border-brick pl-4 py-1 font-sans text-xs leading-relaxed text-umber">
                {t.meta.noticeText}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-6 font-sans">
                <Link
                  href={`/${l}/contact#register`}
                  className="bg-cypress hover:bg-brick text-chalk text-xs uppercase tracking-[0.16em] font-semibold px-7 py-4 transition-colors"
                >
                  {t.hero.primaryCta} →
                </Link>
                <Link
                  href={`/${l}/house`}
                  className="text-xs uppercase tracking-[0.16em] font-semibold text-ink editorial-link"
                >
                  {t.hero.secondaryCta}
                </Link>
              </div>
            </Reveal>

            <Reveal
              variant="mask"
              delay={80}
              className="lg:col-span-8 order-1 lg:order-2"
            >
              <figure>
                <div className="curtain-frame border border-rule">
                  <img
                    src="/images/hero-exterior.jpg"
                    alt="Názáret Missziósház és Szent Arnold Lelkigyakorlatos Ház, Budatétény"
                    width={2229}
                    height={1254}
                    className="w-full aspect-[16/9] object-cover"
                  />
                </div>
                <figcaption className="mt-3 flex flex-wrap justify-between gap-2 font-sans text-[11px] uppercase tracking-[0.12em] text-umber">
                  <span>{t.meta.brandSub}</span>
                  <span>12 km / ~20 min — Budapest</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. DIRECTOR'S LETTER + ARCHITECTURAL ELEVATION DIAGRAM
         ================================================================= */}
      <section className="py-20 lg:py-32 bg-chalk border-b border-rule">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left 5 Cols: Author Signature + Bespoke Architectural Section SVG */}
            <Reveal className="lg:col-span-5 space-y-10">
              <div className="flex items-center gap-4 pb-8 border-b border-rule">
                <img
                  src="/images/director-juhos-ferenc.jpg"
                  alt={t.welcome.directorName}
                  width={76}
                  height={100}
                  className="w-[74px] h-[98px] object-cover border border-rule shrink-0"
                />
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-brick font-semibold">
                    {l === "hu"
                      ? "Igazgatói köszöntő"
                      : l === "pl"
                      ? "Słowo Dyrektora"
                      : "Director’s Note"}
                  </p>
                  <p className="font-display text-2xl font-light text-ink mt-0.5">
                    {t.welcome.directorName}
                  </p>
                  <p className="font-sans text-xs text-umber mt-0.5">
                    {t.welcome.directorRole}
                  </p>
                </div>
              </div>

              {/* Architectural Elevation SVG Preview */}
              <HouseSectionDiagram lang={l} />
            </Reveal>

            {/* Right 7 Cols: Long-Form Book Typography + 3 Structural Pillars */}
            <Reveal delay={140} className="lg:col-span-7 lg:pl-6 space-y-8">
              <h2 className="font-display text-3xl sm:text-5xl font-light text-ink leading-[1.12]">
                {t.welcome.heading}
              </h2>

              <div className="space-y-5 max-w-2xl">
                <p className="drop-cap text-[19px] leading-[1.8] text-ink/90">
                  {t.welcome.p1}
                </p>
                <p className="text-[18px] leading-[1.8] text-ink/85">
                  {t.welcome.p2}
                </p>
                <p className="text-[18px] leading-[1.8] text-ink/85">
                  {t.welcome.p3}
                </p>
              </div>

              <div className="pt-8 border-t border-rule grid sm:grid-cols-3 gap-8 font-sans">
                {t.welcome.facts.map((f, i) => (
                  <div key={i} className="space-y-1.5">
                    <span className="font-mono text-[11px] text-brick block">
                      0{i + 1}
                    </span>
                    <h3 className="text-xs uppercase tracking-[0.12em] font-bold text-ink">
                      {f.title}
                    </h3>
                    <p className="text-xs text-umber leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =================================================================
          3. STAGGERED EDITORIAL EXHIBITION FOLIOS (7/5 & 5/7 Asymmetry)
         ================================================================= */}
      <section className="py-24 lg:py-32 border-b border-rule">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid md:grid-cols-12 gap-y-20 md:gap-x-10 lg:gap-x-16 items-start">
            {gateways.map((gw, idx) => (
              <Reveal
                key={gw.href}
                delay={(idx % 2) * 140}
                className={`${gw.span} ${idx % 2 === 1 ? "md:mt-16" : ""}`}
              >
                <Link href={gw.href} className="group block space-y-5">
                  <div className="curtain-frame border border-rule">
                    <img
                      src={gw.img}
                      alt={gw.title}
                      className={`w-full ${gw.aspect} object-cover`}
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between font-sans text-[11px] uppercase tracking-[0.18em]">
                      <span className="text-brick font-semibold">
                        {gw.num} — {gw.kicker}
                      </span>
                      <span className="text-umber group-hover:text-brick group-hover:translate-x-1 transition-all">
                        →
                      </span>
                    </div>
                    <h2 className="font-display text-3xl sm:text-4xl font-light text-ink group-hover:italic transition-all">
                      {gw.title}
                    </h2>
                    <p className="text-[17px] text-umber leading-relaxed max-w-xl">
                      {gw.desc}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          4. BREVIARY FOLIO: ÚTRAVALÓ & MONTHLY LITURGICAL RHYTHM
         ================================================================= */}
      <section className="py-24 lg:py-36 bg-cypress text-chalk">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
          <Reveal>
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5 space-y-6 lg:border-r lg:border-white/15 lg:pr-12">
                <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-sand/75">
                  {t.scheduleAndReflection.reflectionLabel}
                </p>
                <blockquote className="font-display italic text-3xl sm:text-[2.5rem] font-light leading-[1.18] text-white">
                  {t.scheduleAndReflection.scripture}
                </blockquote>
                <p className="font-sans text-xs uppercase tracking-[0.18em] text-sand/80">
                  — {t.scheduleAndReflection.scriptureRef}
                </p>

                <div className="pt-8 border-t border-white/15 space-y-2.5">
                  <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-sand/65">
                    {t.scheduleAndReflection.recurringBox.label}
                  </p>
                  <p className="font-display text-xl font-light text-white leading-snug">
                    {t.scheduleAndReflection.recurringBox.title}
                  </p>
                  <Link
                    href={`/${l}/community`}
                    className="pt-1 font-sans text-xs uppercase tracking-[0.16em] text-sand editorial-link"
                  >
                    <span>{t.nav.community}</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5 text-linen/90 text-[18px] leading-[1.8]">
                <h2 className="font-display text-3xl sm:text-4xl font-light text-white">
                  {t.scheduleAndReflection.reflectionTitle}
                </h2>
                {t.scheduleAndReflection.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
                <p className="pt-6 border-t border-white/15 font-display italic text-2xl font-light text-white leading-snug">
                  {t.scheduleAndReflection.closingThought}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
