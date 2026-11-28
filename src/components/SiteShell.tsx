"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import type { Language } from "@/data/siteContent";
import { BudapestSanctuaryClock } from "@/components/EditorialCraft";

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
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  // Zero-React-re-render RAF scroll progress bar!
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
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    updateBar();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, [pathname]);

  const switchLangHref = (targetLang: Language) => {
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length === 0) {
      return targetLang === "hu" ? "/" : `/${targetLang}`;
    }
    if (
      segments.length === 1 &&
      (segments[0] === "hu" || segments[0] === "en" || segments[0] === "pl")
    ) {
      return targetLang === "hu" ? "/" : `/${targetLang}`;
    }
    return `/${targetLang}/${segments.slice(1).join("/")}`;
  };

  const navItems = [
    {
      href: lang === "hu" ? "/" : `/${lang}`,
      label: lang === "hu" ? "Kezdőlap" : lang === "pl" ? "Start" : "Index",
      subtitle:
        lang === "hu"
          ? "Bevezetés"
          : lang === "pl"
          ? "Wprowadzenie"
          : "Threshold",
      img: "/images/hero-exterior.jpg",
      exact: true,
    },
    {
      href: `/${lang}/house`,
      label: dict.navHouse,
      subtitle:
        lang === "hu"
          ? "Kápolna, szobák, kert"
          : lang === "pl"
          ? "Kaplica, pokoje, ogród"
          : "Chapel, rooms & grounds",
      img: "/images/orig-5833911.jpg",
    },
    {
      href: `/${lang}/retreats`,
      label: dict.navPrograms,
      subtitle:
        lang === "hu"
          ? "Csend és lelkigyakorlat"
          : lang === "pl"
          ? "Rekolekcje i pielgrzymki"
          : "Silence & spiritual stays",
      img: "/images/orig-2032226.jpg",
    },
    {
      href: `/${lang}/community`,
      label: dict.navCommunity,
      subtitle:
        lang === "hu"
          ? "Havi est & Verbiták"
          : lang === "pl"
          ? "Misje i historia SVD"
          : "Monthly evening & SVD",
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
      subtitle:
        lang === "hu"
          ? "Útvonal & jelentkezés"
          : lang === "pl"
          ? "Dojazd i zgłoszenia"
          : "Directions & booking",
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
      <header className="border-b border-rule bg-linen/95 backdrop-blur-sm sticky top-0 z-40">
        {/* Zero-rerender GPU scaleX progress hairline */}
        <div
          ref={progressBarRef}
          aria-hidden="true"
          className="h-[2px] w-full bg-brick origin-left"
          style={{ transform: "scaleX(0)" }}
        />

        {/* Provenance Strip */}
        <div className="hidden md:block border-b border-rule/60 bg-sand/40">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 h-9 flex items-center justify-between font-sans text-[11px] tracking-[0.04em] text-umber">
            <div className="flex items-center gap-4">
              <span className="font-semibold text-brick uppercase tracking-[0.14em]">
                {dict.orderLatin}
              </span>
              <span className="text-rule">|</span>
              <span>{dict.locationLine}</span>
            </div>

            <div className="flex items-center gap-6">
              <BudapestSanctuaryClock lang={lang} />
              <span className="text-rule">|</span>
              <nav aria-label="Language" className="flex items-center gap-2.5">
                {(
                  [
                    { code: "hu", name: "Magyar" },
                    { code: "en", name: "English" },
                    { code: "pl", name: "Polski" },
                  ] as const
                ).map((l, idx) => (
                  <React.Fragment key={l.code}>
                    {idx > 0 && <span className="text-rule">/</span>}
                    <Link
                      href={switchLangHref(l.code)}
                      className={`transition-colors ${
                        lang === l.code
                          ? "font-bold text-ink underline underline-offset-4 decoration-brick"
                          : "text-umber hover:text-ink"
                      }`}
                    >
                      {l.name}
                    </Link>
                  </React.Fragment>
                ))}
              </nav>
            </div>
          </div>
        </div>

        {/* Main Masthead */}
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
          <Link
            href={lang === "hu" ? "/" : `/${lang}`}
            className="flex items-center gap-3.5 shrink-0 group"
          >
            <Image
              src="/images/logo.jpeg"
              alt="SVD"
              width={36}
              height={36}
              className="w-9 h-9 object-contain mix-blend-multiply shrink-0"
            />
            <div className="leading-none">
              <span className="block font-display text-[21px] sm:text-[25px] font-light tracking-[-0.015em] text-ink group-hover:text-brick transition-colors whitespace-nowrap">
                {dict.brandMain}
              </span>
              <span className="block font-sans text-[10px] uppercase tracking-[0.18em] text-umber mt-1 whitespace-nowrap">
                {lang === "hu"
                  ? "Názáret Missziósház • Budatétény"
                  : lang === "pl"
                  ? "Dom Misyjny Nazaret • Budatétény"
                  : "Nazareth Mission House • Budapest"}
              </span>
            </div>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden xl:flex items-center gap-8 font-sans text-[13px] font-medium"
          >
            {navItems.map((item) => {
              const active = isActive(item.href, item.exact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-2 relative transition-colors whitespace-nowrap ${
                    active
                      ? "text-brick font-semibold after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-brick"
                      : "text-ink/80 hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex md:hidden items-center gap-1 font-sans text-xs font-semibold mr-1">
              {(["hu", "en", "pl"] as const).map((c) => (
                <Link
                  key={c}
                  href={switchLangHref(c)}
                  className={`px-1.5 py-1 uppercase ${
                    lang === c
                      ? "text-brick underline underline-offset-4"
                      : "text-umber"
                  }`}
                >
                  {c}
                </Link>
              ))}
            </div>

            <Link
              href={`/${lang}/contact#register`}
              className="hidden sm:inline-block font-sans text-xs uppercase tracking-[0.16em] font-semibold bg-cypress hover:bg-brick text-chalk px-5 py-3 transition-colors whitespace-nowrap"
            >
              {dict.reserveLabel}
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open full index"
              className="font-sans text-xs uppercase tracking-[0.16em] font-semibold border border-ink/25 hover:border-ink px-3.5 py-3 text-ink transition-colors"
            >
              Index
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Index Overlay (Images only fetched when opened!) */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#161513] text-chalk flex flex-col justify-between p-6 sm:p-12 lg:p-16 overflow-y-auto"
        >
          <div className="max-w-[1400px] w-full mx-auto flex items-center justify-between border-b border-white/15 pb-6">
            <div>
              <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-sand/60 block">
                {dict.orderLatin}
              </span>
              <span className="font-display text-2xl font-light">
                {dict.brandMain}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="font-sans text-xs uppercase tracking-[0.2em] border border-white/30 hover:border-white px-5 py-2.5 transition-colors"
            >
              ✕ {lang === "hu" ? "Bezárás" : lang === "pl" ? "Zamknij" : "Close"} (Esc)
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
                    <span className="font-mono text-xs text-brick">
                      0{idx + 1}
                    </span>
                    <div>
                      <span className="font-display text-3xl sm:text-5xl font-light group-hover:italic group-hover:text-sand transition-all block">
                        {item.label}
                      </span>
                      <span className="font-sans text-xs text-white/50 mt-1 block">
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
              <div className="relative overflow-hidden border border-white/15 bg-black aspect-[4/3]">
                <Image
                  src={hoveredDrawerImg}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 38vw, 1px"
                  className="object-cover opacity-90 transition-opacity duration-300"
                />
              </div>
              <p className="font-sans text-xs text-white/50 mt-3">
                {dict.locationLine} • +36 30 749 1379
              </p>
            </div>
          </div>

          <div className="max-w-[1400px] w-full mx-auto border-t border-white/15 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-sans text-xs">
            <div className="flex items-center gap-5 uppercase tracking-[0.18em]">
              {(["hu", "en", "pl"] as const).map((c) => (
                <Link
                  key={c}
                  href={switchLangHref(c)}
                  className={
                    lang === c
                      ? "text-white font-bold underline underline-offset-4 decoration-brick"
                      : "text-white/55 hover:text-white"
                  }
                >
                  {c === "hu" ? "Magyar" : c === "en" ? "English" : "Polski"}
                </Link>
              ))}
            </div>
            <Link
              href={`/${lang}/contact#register`}
              className="bg-brick hover:bg-brick-deep text-white text-center uppercase tracking-[0.18em] font-semibold px-7 py-3.5 transition-colors"
            >
              {dict.reserveLabel} →
            </Link>
          </div>
        </div>
      )}

      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-[#161513] text-linen border-t border-rule mt-auto overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 pt-16 lg:pt-24 pb-12">
          <div className="grid md:grid-cols-12 gap-12 pb-16 border-b border-white/15">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <Image
                  src="/images/logo.jpeg"
                  alt="SVD"
                  width={32}
                  height={32}
                  className="w-8 h-8 bg-white p-0.5 object-contain"
                />
                <span className="font-sans text-xs uppercase tracking-[0.18em] text-linen/65">
                  {dict.orderName}
                </span>
              </div>
              <p className="font-serif text-base text-linen/80 max-w-md leading-relaxed">
                {dict.noticeText}
              </p>
            </div>

            <div className="md:col-span-3 space-y-3 font-sans">
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-linen/45 font-semibold">
                Index
              </h3>
              <ul className="space-y-2 text-sm text-linen/85">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="hover:text-white hover:underline underline-offset-4"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3 font-sans text-sm">
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-linen/45 font-semibold">
                {dict.addressTitle}
              </h3>
              <p className="text-linen/90">{dict.locationLine}</p>
              <div className="pt-1 space-y-1.5 text-linen/75">
                <p>
                  <span className="text-linen/45">{dict.directorLabel}: </span>
                  <a href="tel:+36307491379" className="hover:text-white">
                    +36 30 749 1379
                  </a>{" "}
                  •{" "}
                  <a
                    href="mailto:szentarnold@verbita.hu"
                    className="hover:text-white underline"
                  >
                    szentarnold@verbita.hu
                  </a>
                </p>
                <p>
                  <span className="text-linen/45">{dict.officeLabel}: </span>
                  <a href="tel:+36307265312" className="hover:text-white">
                    +36 30 726 5312
                  </a>{" "}
                  •{" "}
                  <a
                    href="mailto:irodaszentarnold@gmail.com"
                    className="hover:text-white underline"
                  >
                    irodaszentarnold@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="py-8 border-b border-white/10 select-none overflow-hidden"
          >
            <p className="font-display font-light text-[11vw] leading-[0.86] tracking-[-0.03em] text-white/[0.07] whitespace-nowrap">
              Szent Arnold • Budatétény
            </p>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 font-sans text-xs text-linen/55">
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="https://www.verbita.hu"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline underline-offset-4"
              >
                verbita.hu
              </a>
              <a
                href="http://www.szentimre.verbita.hu/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline underline-offset-4"
              >
                szentimre.verbita.hu
              </a>
              <a
                href="https://elza.szerzetesek.hu/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline underline-offset-4"
              >
                elza.szerzetesek.hu
              </a>
              <a
                href="https://bizdramagad.hu/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline underline-offset-4"
              >
                bizdramagad.hu
              </a>
            </div>

            <a
              href="/docs/adatkezelesi-tajekoztato.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white underline underline-offset-4"
            >
              {dict.gdprLabel}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
