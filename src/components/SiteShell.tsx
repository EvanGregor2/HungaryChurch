"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { LANGUAGES, isValidLang, type Language } from "@/data/languages";
import {
  BudapestSanctuaryClock,
  ChiRhoEmblem,
} from "@/components/EditorialCraft";

export interface ShellDictionary {
  brandMain: string;
  orderName: string;
  orderLatin: string;
  locationLine: string;
  noticeText: string;
  addressTitle: string;
  directorLabel: string;
  officeLabel: string;
  gdprLabel: string;
  reserveLabel: string;
  navHouse: string;
  navPrograms: string;
  navCommunity: string;
  navRates: string;
  navContact: string;
}

const ROMAN_NUMERALS = ["I", "II", "III", "IV", "V", "VI"] as const;

const SHELL_LABELS: Record<
  Language,
  {
    homeLabel: string;
    homeSub: string;
    houseSub: string;
    retreatsSub: string;
    communitySub: string;
    contactSub: string;
    headerSub: string;
    closeLabel: string;
  }
> = {
  hu: {
    homeLabel: "Kezdőlap",
    homeSub: "Bevezetés",
    houseSub: "Kápolna, szobák, kert",
    retreatsSub: "Csend és lelkigyakorlat",
    communitySub: "Havi est & Verbiták",
    contactSub: "Útvonal & jelentkezés",
    headerSub: "Názáret Missziósház • Budatétény",
    closeLabel: "Bezárás",
  },
  en: {
    homeLabel: "Index",
    homeSub: "Threshold",
    houseSub: "Chapel, rooms & grounds",
    retreatsSub: "Silence & spiritual stays",
    communitySub: "Monthly evening & SVD",
    contactSub: "Directions & booking",
    headerSub: "Nazareth Mission House • Budapest",
    closeLabel: "Close",
  },
  pl: {
    homeLabel: "Start",
    homeSub: "Wprowadzenie",
    houseSub: "Kaplica, pokoje, ogród",
    retreatsSub: "Rekolekcje i pielgrzymki",
    communitySub: "Misje i historia SVD",
    contactSub: "Dojazd i zgłoszenia",
    headerSub: "Dom Misyjny Nazaret • Budatétény",
    closeLabel: "Zamknij",
  },
  de: {
    homeLabel: "Startseite",
    homeSub: "Eingang",
    houseSub: "Kapelle, Zimmer & Garten",
    retreatsSub: "Stille & Exerzitien",
    communitySub: "Missionsabend & SVD",
    contactSub: "Anfahrt & Anmeldung",
    headerSub: "Missionshaus Nazareth • Budapest",
    closeLabel: "Schließen",
  },
  it: {
    homeLabel: "Indice",
    homeSub: "Soglia",
    houseSub: "Cappella, camere, giardino",
    retreatsSub: "Silenzio ed esercizi",
    communitySub: "Serata mensile & SVD",
    contactSub: "Indirizzo e prenotazioni",
    headerSub: "Casa Missionaria Nazaret • Budapest",
    closeLabel: "Chiudi",
  },
  es: {
    homeLabel: "Inicio",
    homeSub: "Umbral",
    houseSub: "Capilla, habitaciones y jardín",
    retreatsSub: "Silencio y ejercicios",
    communitySub: "Tarde mensual y SVD",
    contactSub: "Cómo llegar y reservas",
    headerSub: "Casa Misionera Nazaret • Budapest",
    closeLabel: "Cerrar",
  },
  fr: {
    homeLabel: "Accueil",
    homeSub: "Parvis",
    houseSub: "Chapelle, chambres, jardin",
    retreatsSub: "Silence & retraites",
    communitySub: "Soirée mensuelle & SVD",
    contactSub: "Accès & réservations",
    headerSub: "Maison Missionnaire Nazareth • Budapest",
    closeLabel: "Fermer",
  },
  sk: {
    homeLabel: "Úvod",
    homeSub: "Vstup",
    houseSub: "Kaplnka, izby, záhrada",
    retreatsSub: "Ticho a exercície",
    communitySub: "Mesačný večer a SVD",
    contactSub: "Cesta a prihlášky",
    headerSub: "Misijný dom Nazaret • Budapešť",
    closeLabel: "Zavrieť",
  },
};

export function SiteShell({
  lang,
  dict,
  children,
}: {
  lang: Language;
  dict: ShellDictionary;
  children: React.ReactNode;
}) {
  const pathname = usePathname() || (lang === "hu" ? "/" : `/${lang}`);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [desktopLangOpen, setDesktopLangOpen] = useState(false);
  const [mobileLangOpen, setMobileLangOpen] = useState(false);
  const desktopLangRef = useRef<HTMLDivElement | null>(null);
  const mobileLangRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const labels = SHELL_LABELS[lang];
  const currentLangMeta =
    LANGUAGES.find((item) => item.code === lang) || LANGUAGES[0];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    setDrawerOpen(false);
    setDesktopLangOpen(false);
    setMobileLangOpen(false);
  }, [pathname]);

  // Outside click and Escape handlers for language dropdown & drawer
  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        desktopLangRef.current &&
        !desktopLangRef.current.contains(target)
      ) {
        setDesktopLangOpen(false);
      }
      if (mobileLangRef.current && !mobileLangRef.current.contains(target)) {
        setMobileLangOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        setDesktopLangOpen(false);
        setMobileLangOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  // Zero-React-re-render RAF scroll progress bar
  useEffect(() => {
    let ticking = false;
    const updateBar = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (progressBarRef.current) {
        const pct =
          docHeight > 0 ? Math.min(1, window.scrollY / docHeight) : 0;
        progressBarRef.current.style.transform = `scaleX(${pct})`;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateBar);
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    updateBar();
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  const switchLangHref = (targetLang: Language) => {
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length === 0) {
      return targetLang === "hu" ? "/" : `/${targetLang}`;
    }
    if (segments.length === 1 && isValidLang(segments[0])) {
      return targetLang === "hu" ? "/" : `/${targetLang}`;
    }
    if (isValidLang(segments[0])) {
      return `/${targetLang}/${segments.slice(1).join("/")}`;
    }
    return targetLang === "hu" ? "/" : `/${targetLang}`;
  };

  const navItems = [
    {
      href: lang === "hu" ? "/" : `/${lang}`,
      label: labels.homeLabel,
      subtitle: labels.homeSub,
      img: "/images/hero-exterior.jpg",
      exact: true,
    },
    {
      href: `/${lang}/house`,
      label: dict.navHouse,
      subtitle: labels.houseSub,
      img: "/images/orig-5833911.jpg",
    },
    {
      href: `/${lang}/retreats`,
      label: dict.navPrograms,
      subtitle: labels.retreatsSub,
      img: "/images/hall-large.jpg",
    },
    {
      href: `/${lang}/community`,
      label: dict.navCommunity,
      subtitle: labels.communitySub,
      img: "/images/mb/mb-3.jpg",
    },
    {
      href: `/${lang}/rates`,
      label: dict.navRates,
      subtitle: "2026 — HUF / EUR",
      img: "/images/room-1.jpg",
    },
    {
      href: `/${lang}/contact`,
      label: dict.navContact,
      subtitle: labels.contactSub,
      img: "/images/orig-5972839.jpg",
    },
  ];

  const [hoveredDrawerImg, setHoveredDrawerImg] = useState<string>(
    "/images/hero-exterior.jpg"
  );

  const isActive = (href: string, exact?: boolean) => {
    if (exact) {
      if (href === "/" && (pathname === "/" || pathname === "/hu")) return true;
      return pathname === href;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-linen text-ink">
      <header className="bg-imperial/95 backdrop-blur-md text-chalk border-b border-brass/25 sticky top-0 z-40">
        {/* Zero-rerender GPU scaleX antique-gold reading progress hairline */}
        <div
          ref={progressBarRef}
          aria-hidden="true"
          className="h-[2px] w-full bg-brass origin-left"
          style={{ transform: "scaleX(0)" }}
        />

        {/* Provenance Strip */}
        <div className="hidden md:block border-b border-white/10 bg-imperial-deep">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 h-9 flex items-center justify-between font-sans text-[11px] tracking-[0.04em] text-chalk/70">
            <div className="flex items-center gap-3.5 min-w-0">
              <ChiRhoEmblem className="w-4 h-4 text-brass-light shrink-0" />
              <span className="font-semibold text-brass-light uppercase tracking-[0.14em] whitespace-nowrap">
                {dict.orderLatin}
              </span>
              <span className="hidden lg:inline text-white/20">|</span>
              <span className="hidden lg:inline truncate">{dict.locationLine}</span>
            </div>

            <div className="flex items-center gap-6">
              <BudapestSanctuaryClock lang={lang} />
              <span className="text-white/20">|</span>

              {/* Obsidian & Gold 8-Language Switcher Dropdown */}
              <div ref={desktopLangRef} className="relative">
                <button
                  type="button"
                  aria-label="Language"
                  aria-expanded={desktopLangOpen}
                  onClick={() => setDesktopLangOpen((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-2.5 py-1 border border-brass/35 hover:border-brass-light bg-imperial text-chalk hover:text-brass-light transition-colors text-[11px] uppercase tracking-[0.14em] font-semibold"
                >
                  <span className="text-brass-light">
                    {currentLangMeta.shortCode}
                  </span>
                  <span className="text-chalk/80 font-normal normal-case tracking-normal">
                    {currentLangMeta.nativeName}
                  </span>
                  <span aria-hidden="true" className="text-[9px] text-brass-light">
                    ▾
                  </span>
                </button>

                {desktopLangOpen && (
                  <nav
                    aria-label="Language"
                    className="absolute right-0 top-full mt-2 z-50 bg-imperial-deep border border-brass/40 shadow-2xl p-2 grid grid-cols-2 gap-1 min-w-[260px]"
                  >
                    {LANGUAGES.map((l) => {
                      const active = l.code === lang;
                      return (
                        <Link
                          key={l.code}
                          href={switchLangHref(l.code)}
                          onClick={() => setDesktopLangOpen(false)}
                          className={`px-3 py-2 flex items-center justify-between gap-2 text-xs transition-colors border ${
                            active
                              ? "bg-oxblood/50 border-brass/50 text-brass-light font-semibold"
                              : "border-transparent text-chalk/80 hover:bg-white/5 hover:text-brass-light"
                          }`}
                        >
                          <span>{l.nativeName}</span>
                          <span className="font-mono text-[10px] opacity-75">
                            {l.shortCode}
                          </span>
                        </Link>
                      );
                    })}
                  </nav>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Main Architectural Obsidian Masthead */}
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-3 sm:gap-6">
          <Link
            href={lang === "hu" ? "/" : `/${lang}`}
            className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 group"
          >
            <Image
              src="/images/logo.jpeg"
              alt="SVD"
              width={36}
              height={36}
              className="w-8 h-8 sm:w-9 sm:h-9 bg-chalk p-0.5 border border-brass/40 object-contain shrink-0"
            />
            <div className="leading-none min-w-0">
              <span className="block font-display text-[14px] sm:text-[20px] xl:text-[22px] font-normal tracking-[0.03em] text-chalk group-hover:text-brass-light transition-colors truncate sm:whitespace-nowrap">
                {dict.brandMain}
              </span>
              <span className="hidden sm:block font-sans text-[10px] uppercase tracking-[0.18em] text-brass-light/70 mt-1 whitespace-nowrap">
                {labels.headerSub}
              </span>
            </div>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden xl:flex items-center gap-7 font-sans text-[13px] font-medium"
          >
            {navItems.map((item) => {
              const active = isActive(item.href, item.exact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-2 relative transition-colors whitespace-nowrap ${
                    active
                      ? "text-brass-light font-semibold after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-brass"
                      : "text-chalk/75 hover:text-chalk"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Mobile Language Dropdown */}
            <div ref={mobileLangRef} className="relative md:hidden">
              <button
                type="button"
                aria-label="Language"
                aria-expanded={mobileLangOpen}
                onClick={() => setMobileLangOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 border border-brass/35 px-2.5 py-2.5 font-sans text-xs uppercase tracking-[0.12em] font-semibold text-brass-light"
              >
                <span>{currentLangMeta.shortCode}</span>
                <span aria-hidden="true" className="text-[9px]">
                  ▾
                </span>
              </button>

              {mobileLangOpen && (
                <nav
                  aria-label="Language"
                  className="absolute right-0 top-full mt-2 z-50 bg-imperial-deep border border-brass/40 shadow-2xl p-2 grid grid-cols-2 gap-1 min-w-[230px] max-w-[calc(100vw-2rem)]"
                >
                  {LANGUAGES.map((l) => {
                    const active = l.code === lang;
                    return (
                      <Link
                        key={l.code}
                        href={switchLangHref(l.code)}
                        onClick={() => setMobileLangOpen(false)}
                        className={`px-2.5 py-2 flex items-center justify-between gap-2 text-xs transition-colors border ${
                          active
                            ? "bg-oxblood/50 border-brass/50 text-brass-light font-semibold"
                            : "border-transparent text-chalk/80 hover:bg-white/5 hover:text-brass-light"
                        }`}
                      >
                        <span>{l.nativeName}</span>
                        <span className="font-mono text-[10px] opacity-75">
                          {l.shortCode}
                        </span>
                      </Link>
                    );
                  })}
                </nav>
              )}
            </div>

            <Link
              href={`/${lang}/contact#register`}
              className="hidden sm:inline-block font-sans text-xs uppercase tracking-[0.16em] font-semibold bg-oxblood hover:bg-oxblood-deep text-chalk border border-brass/45 px-5 py-3 transition-colors whitespace-nowrap"
            >
              {dict.reserveLabel}
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open full index"
              className="font-sans text-xs uppercase tracking-[0.16em] font-semibold border border-brass/35 hover:border-brass-light px-3 py-2.5 sm:px-3.5 sm:py-3 text-chalk transition-colors"
            >
              Index
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Index Overlay */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-imperial text-chalk flex flex-col justify-between p-6 sm:p-12 lg:p-16 overflow-y-auto"
        >
          <div className="max-w-[1400px] w-full mx-auto flex items-center justify-between gap-4 border-b border-brass/25 pb-6">
            <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
              <ChiRhoEmblem className="w-7 h-7 text-brass-light shrink-0" />
              <div className="min-w-0">
                <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-brass-light/85 block truncate">
                  {dict.orderLatin}
                </span>
                <span className="font-display text-lg sm:text-2xl tracking-[0.04em] text-chalk leading-snug block">
                  {dict.brandMain}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="font-sans text-xs uppercase tracking-[0.2em] border border-brass/35 hover:border-brass-light text-chalk px-4 py-2.5 sm:px-5 transition-colors shrink-0"
            >
              ✕ {labels.closeLabel}
              <span className="hidden sm:inline"> (Esc)</span>
            </button>
          </div>

          <div className="max-w-[1400px] w-full mx-auto my-auto py-10 grid lg:grid-cols-12 gap-12 items-center">
            <nav className="lg:col-span-7 divide-y divide-white/15 border-y border-white/15">
              {navItems.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setHoveredDrawerImg(item.img)}
                  className="py-5 flex items-baseline justify-between gap-4 group"
                >
                  <div className="flex items-baseline gap-6">
                    <span className="font-display text-sm text-brass-light w-7 shrink-0">
                      {ROMAN_NUMERALS[idx]}
                    </span>
                    <div>
                      <span className="font-display text-2xl sm:text-4xl font-normal tracking-[0.02em] group-hover:text-brass-light transition-colors block">
                        {item.label}
                      </span>
                      <span className="font-sans text-xs text-white/55 mt-1 block">
                        {item.subtitle}
                      </span>
                    </div>
                  </div>
                  <span className="font-sans text-sm text-white/40 group-hover:text-white group-hover:translate-x-1 transition-all">
                    →
                  </span>
                </Link>
              ))}
            </nav>

            <div className="hidden lg:block lg:col-span-5">
              <div className="relative overflow-hidden border border-brass/35 bg-imperial-deep aspect-[4/3]">
                <Image
                  src={hoveredDrawerImg}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 38vw, 1px"
                  className="object-cover opacity-90 transition-opacity duration-300"
                />
              </div>
              <p className="font-sans text-xs text-white/55 mt-3 tracking-wide">
                {dict.locationLine} • +36 30 749 1379
              </p>
            </div>
          </div>

          <div className="max-w-[1400px] w-full mx-auto border-t border-brass/25 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-sans text-xs">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 uppercase tracking-[0.16em]">
              {LANGUAGES.map((l) => (
                <Link
                  key={l.code}
                  href={switchLangHref(l.code)}
                  className={
                    lang === l.code
                      ? "text-brass-light font-bold underline underline-offset-4 decoration-brass"
                      : "text-white/60 hover:text-chalk"
                  }
                >
                  {l.nativeName}
                </Link>
              ))}
            </div>
            <Link
              href={`/${lang}/contact#register`}
              className="bg-oxblood hover:bg-oxblood-deep border border-brass/45 text-chalk text-center uppercase tracking-[0.18em] font-semibold px-7 py-3.5 transition-colors shrink-0"
            >
              {dict.reserveLabel} →
            </Link>
          </div>
        </div>
      )}

      <main className="flex-1">{children}</main>

      {/* Matte Roman Obsidian Footer */}
      <footer className="bg-imperial text-linen border-t border-brass/30 mt-auto overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 pt-16 lg:pt-24 pb-12">
          <div className="grid md:grid-cols-12 gap-12 pb-16 border-b border-brass/20">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3.5">
                <Image
                  src="/images/logo.jpeg"
                  alt="SVD"
                  width={32}
                  height={32}
                  className="w-8 h-8 bg-chalk p-0.5 border border-brass/40 object-contain"
                />
                <ChiRhoEmblem className="w-5 h-5 text-brass-light shrink-0" />
                <span className="font-sans text-xs uppercase tracking-[0.18em] text-brass-light/85">
                  {dict.orderName}
                </span>
              </div>
              <p className="font-serif text-base text-linen/80 max-w-md leading-relaxed">
                {dict.noticeText}
              </p>
            </div>

            <div className="md:col-span-3 space-y-3 font-sans">
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-brass-light/85 font-semibold">
                Index
              </h3>
              <ul className="space-y-2 text-sm text-linen/85">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="hover:text-brass-light hover:underline underline-offset-4"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3 font-sans text-sm">
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-brass-light/85 font-semibold">
                {dict.addressTitle}
              </h3>
              <p className="text-linen/90">{dict.locationLine}</p>
              <div className="pt-1 space-y-1.5 text-linen/75">
                <p>
                  <span className="text-linen/50">{dict.directorLabel}: </span>
                  <a href="tel:+36307491379" className="hover:text-brass-light">
                    +36 30 749 1379
                  </a>{" "}
                  •{" "}
                  <a
                    href="mailto:szentarnold@verbita.hu"
                    className="hover:text-brass-light underline underline-offset-4"
                  >
                    szentarnold@verbita.hu
                  </a>
                </p>
                <p>
                  <span className="text-linen/50">{dict.officeLabel}: </span>
                  <a href="tel:+36307265312" className="hover:text-brass-light">
                    +36 30 726 5312
                  </a>{" "}
                  •{" "}
                  <a
                    href="mailto:irodaszentarnold@gmail.com"
                    className="hover:text-brass-light underline underline-offset-4"
                  >
                    irodaszentarnold@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="py-8 border-b border-brass/15 select-none overflow-hidden"
          >
            <p className="font-display font-normal text-[6.8vw] leading-[0.9] tracking-[0.08em] text-brass/[0.08] whitespace-nowrap">
              DOMUS SANCTI ARNOLDI • BUDAPEST
            </p>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 font-sans text-xs text-linen/60">
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="https://www.verbita.hu"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brass-light underline underline-offset-4"
              >
                verbita.hu
              </a>
              <a
                href="http://www.szentimre.verbita.hu/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brass-light underline underline-offset-4"
              >
                szentimre.verbita.hu
              </a>
              <a
                href="https://elza.szerzetesek.hu/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brass-light underline underline-offset-4"
              >
                elza.szerzetesek.hu
              </a>
              <a
                href="https://bizdramagad.hu/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brass-light underline underline-offset-4"
              >
                bizdramagad.hu
              </a>
            </div>

            <a
              href="/docs/adatkezelesi-tajekoztato.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brass-light underline underline-offset-4"
            >
              {dict.gdprLabel}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
