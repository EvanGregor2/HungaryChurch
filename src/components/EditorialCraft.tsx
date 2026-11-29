"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import type { Language } from "@/data/languages";

/**
 * Scroll-linked editorial reveal using IntersectionObserver
 * Zero external heavy animation libraries — pure 60fps CSS cubic-bezier choreography
 */
export function Reveal({
  children,
  delay = 0,
  variant = "up",
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  variant?: "up" | "mask";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const baseClass = variant === "mask" ? "reveal-mask" : "reveal-item";

  return (
    <div
      ref={ref}
      style={{ transitionDelay: delay ? `${delay}ms` : undefined }}
      className={`${baseClass} ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Classical Roman Chi-Rho (☧) Labarum Sacred Monogram with Alpha (Α) & Omega (Ω)
 */
export function ChiRhoEmblem({
  className = "w-7 h-7",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r="29"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      <circle
        cx="32"
        cy="32"
        r="25"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeOpacity="0.35"
      />
      {/* Vertical shaft & Rho loop (Ρ) */}
      <path
        d="M32 10 V54 M32 12 H39 C44 12 46 15.5 46 19.5 C46 23.5 44 27 39 27 H32"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Intersecting Chi (Χ) diagonal arms */}
      <path
        d="M17 21 L47 45 M47 21 L17 45"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      {/* Alpha (Α) & Omega (Ω) flanking arms */}
      <path
        d="M12 37 L15 29 L18 37 M13.2 34.5 H16.8"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.85"
      />
      <path
        d="M46.5 36.8 H49 C47.8 35.5 47.4 33.8 47.7 32 C48.2 29.8 50.2 29 51.8 29.8 C53.4 30.6 53.8 33.2 52.3 36.8 H54.8"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.85"
      />
    </svg>
  );
}

/**
 * Continuous Roman Architectural Meander / Greek-Key Frieze Border
 */
export function RomanMeanderDivider({
  variant = "gold",
  className = "",
}: {
  variant?: "gold" | "porphyry";
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const patternId = `roman-meander-${variant}-${uid}`;
  const strokeColor = variant === "gold" ? "#9A7B4F" : "#8F1D24";
  const opacityClass = "opacity-30";

  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden border-y border-rule ${className}`}
    >
      <svg
        width="100%"
        height="14"
        xmlns="http://www.w3.org/2000/svg"
        className={`block w-full ${opacityClass}`}
      >
        <defs>
          <pattern
            id={patternId}
            width="28"
            height="14"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 11 H11 V3 H3 V8 H7 V6 M11 11 H14 V3 H25 V11 H17 V6 H21 V8"
              fill="none"
              stroke={strokeColor}
              strokeWidth="1.15"
              strokeLinecap="square"
            />
          </pattern>
        </defs>
        <rect width="100%" height="14" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/**
 * Architectural Cross-Section SVG of Szent Arnold Retreat House
 * Shows the real 4 levels described in their text:
 * Level +2 & +1 (Guest Rooms w/ Elevator), Ground (Dining, Parlor & Garden), Level -1 (Chapel & 5 Lecture Halls)
 */
export function HouseSectionDiagram({
  activeId,
  onSelect,
  lang,
}: {
  activeId?: string;
  onSelect?: (id: string) => void;
  lang: Language;
}) {
  const labels = (
    {
      hu: {
        roof: "Szent Arnold Ház • Metszet",
        f2: "I–II. emelet: 1–2 ágyas szobák + Lift",
        f0: "Földszint: Ebédlő, Társalgó & Kert",
        fSub: "Alagsor: Kápolna & 5 Előadóterem",
      },
      en: {
        roof: "St. Arnold House • Architectural Section",
        f2: "Floors I–II: En-suite Rooms + Elevator",
        f0: "Ground: Dining Hall, Parlor & Garden",
        fSub: "Lower Level: Chapel & 5 Conference Rooms",
      },
      pl: {
        roof: "Dom Św. Arnolda • Przekrój domu",
        f2: "I–II piętro: Pokoje z łazienkami + Winda",
        f0: "Parter: Jadalnia, Salonik i Ogród",
        fSub: "Przyziemie: Kaplica i 5 Sal konferencyjnych",
      },
      de: {
        roof: "St.-Arnold-Haus • Gebäudeschnitt",
        f2: "1.–2. Stock: Zimmer mit Bad + Aufzug",
        f0: "Erdgeschoss: Speisesaal, Salon & Garten",
        fSub: "Untergeschoss: Kapelle & 5 Seminarräume",
      },
      it: {
        roof: "Casa S. Arnoldo • Sezione architettonica",
        f2: "Piani I–II: Camere con bagno + Ascensore",
        f0: "Piano terra: Refettorio, Salotto & Giardino",
        fSub: "Piano inferiore: Cappella & 5 Sale riunioni",
      },
      es: {
        roof: "Casa San Arnoldo • Sección del edificio",
        f2: "Plantas I–II: Habitaciones con baño + Ascensor",
        f0: "Planta baja: Comedor, Salón y Jardín",
        fSub: "Planta inferior: Capilla y 5 Salas",
      },
      fr: {
        roof: "Maison Saint-Arnold • Coupe du bâtiment",
        f2: "Étages I–II : Chambres avec SDB + Ascenseur",
        f0: "Rez-de-chaussée : Réfectoire, Salon & Jardin",
        fSub: "Niveau inférieur : Chapelle & 5 Salles",
      },
      sk: {
        roof: "Dom sv. Arnolda • Prierez budovou",
        f2: "I.–II. poschodie: Izby s kúpeľňou + Výťah",
        f0: "Prízemie: Jedáleň, Salónik a Záhrada",
        fSub: "Suterén: Kaplnka a 5 Prednáškových sál",
      },
    } satisfies Record<
      Language,
      { roof: string; f2: string; f0: string; fSub: string }
    >
  )[lang];

  return (
    <div className="border border-rule bg-chalk text-ink p-6 sm:p-8 select-none">
      <div className="flex items-center justify-between border-b border-rule pb-3 mb-6 font-sans text-[10px] uppercase tracking-[0.2em] text-umber">
        <span>{labels.roof}</span>
        <span className="text-oxblood font-semibold">MCCXXIII • BUDAPEST</span>
      </div>

      <svg
        viewBox="0 0 420 250"
        className="w-full h-auto text-ink"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={labels.roof}
      >
        {/* Pitched roof in crisp charcoal */}
        <path
          d="M40 68 L210 16 L380 68 Z"
          stroke="currentColor"
          strokeWidth="1.4"
          fill="rgba(var(--charcoal-rgb), 0.04)"
        />
        {/* Muted bronze cross finial */}
        <line x1="210" y1="2" x2="210" y2="16" stroke="var(--brass)" strokeWidth="1.5" />
        <line x1="204" y1="7" x2="216" y2="7" stroke="var(--brass)" strokeWidth="1.5" />

        {/* Upper Floors: Guest Rooms (I-II) with Roman arched windows */}
        <g
          onClick={() => onSelect?.("rooms")}
          className={onSelect ? "cursor-pointer group" : ""}
        >
          <rect
            x="52"
            y="68"
            width="316"
            height="62"
            fill={activeId === "rooms" ? "rgba(var(--oxblood-rgb), 0.09)" : "transparent"}
            stroke="currentColor"
            strokeWidth="1.2"
          />
          {/* Elevator shaft */}
          <rect
            x="194"
            y="68"
            width="32"
            height="120"
            stroke="var(--brass)"
            strokeWidth="1"
            strokeDasharray="3 2"
          />
          {/* Roman arched room windows */}
          {[78, 118, 154, 246, 282, 322].map((x) => (
            <path
              key={x}
              d={`M${x} 110 V91 A9 9 0 0 1 ${x + 18} 91 V110 Z`}
              stroke="currentColor"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
          ))}
        </g>

        {/* Ground Floor: Dining, Parlor & Cypress Garden */}
        <g
          onClick={() => onSelect?.("dining")}
          className={onSelect ? "cursor-pointer" : ""}
        >
          <rect
            x="52"
            y="130"
            width="316"
            height="58"
            fill={
              activeId === "dining" || activeId === "garden"
                ? "rgba(var(--oxblood-rgb), 0.09)"
                : "transparent"
            }
            stroke="currentColor"
            strokeWidth="1.2"
          />
          {/* Ground line */}
          <line
            x1="8"
            y1="188"
            x2="412"
            y2="188"
            stroke="var(--brass)"
            strokeWidth="1.8"
          />
          {/* Stylized Cypress Trees */}
          <path d="M24 188 L30 142 L36 188 Z" fill="rgba(var(--imperial-rgb), 0.14)" stroke="var(--imperial)" strokeWidth="1" />
          <path d="M386 188 L393 136 L400 188 Z" fill="rgba(var(--imperial-rgb), 0.14)" stroke="var(--imperial)" strokeWidth="1" />
        </g>

        {/* Lower Level: Sanctuary Chapel & Lecture Halls */}
        <g
          onClick={() => onSelect?.("chapel")}
          className={onSelect ? "cursor-pointer" : ""}
        >
          <rect
            x="68"
            y="188"
            width="284"
            height="52"
            fill={
              activeId === "chapel" || activeId === "halls"
                ? "rgba(var(--oxblood-rgb), 0.14)"
                : "rgba(var(--charcoal-rgb), 0.03)"
            }
            stroke="currentColor"
            strokeWidth="1.2"
          />
          {/* Chapel Arch & Altar */}
          <path
            d="M95 240 L95 208 Q135 194 175 208 L175 240"
            stroke="var(--oxblood)"
            strokeWidth="1.35"
          />
          <rect x="125" y="224" width="20" height="10" stroke="var(--brass)" strokeWidth="1.2" />
          {/* Lecture Hall Divider */}
          <line x1="210" y1="188" x2="210" y2="240" stroke="currentColor" strokeOpacity="0.4" />
        </g>
      </svg>

      {/* Interactive Floor Legend with Roman Numerals */}
      <div className="mt-5 divide-y divide-rule border-t border-rule font-sans text-xs">
        {[
          { id: "rooms", code: "+I / +II", text: labels.f2 },
          { id: "dining", code: "00", text: labels.f0 },
          { id: "chapel", code: "−I", text: labels.fSub },
        ].map((lvl) => (
          <button
            key={lvl.id}
            type="button"
            onClick={() => onSelect?.(lvl.id)}
            className={`w-full py-2.5 flex items-center justify-between gap-3 text-left transition-colors ${
              activeId === lvl.id
                ? "text-oxblood font-bold"
                : "text-umber hover:text-ink"
            }`}
          >
            <span className="font-display text-[11px] font-semibold text-oxblood w-16 shrink-0">
              {lvl.code}
            </span>
            <span className="flex-1">{lvl.text}</span>
            {onSelect && <span className="text-[11px] text-brass-deep">→</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Live Budapest Liturgical & Sanctuary Clock
 * Shows local time in Budatétény and the house's quiet rhythm
 */
export function BudapestSanctuaryClock({ lang }: { lang: Language }) {
  const [timeStr, setTimeStr] = useState<string>("");

  useEffect(() => {
    const update = () => {
      try {
        const fmt = new Intl.DateTimeFormat("hu-HU", {
          timeZone: "Europe/Budapest",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setTimeStr(fmt);
      } catch {
        setTimeStr("");
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  const prefix = (
    {
      hu: "Budapest helyi idő",
      en: "Budapest local time",
      pl: "Czas lokalny (Budapeszt)",
      de: "Ortszeit Budapest",
      it: "Ora locale (Budapest)",
      es: "Hora local (Budapest)",
      fr: "Heure locale (Budapest)",
      sk: "Miestny čas (Budapešť)",
    } satisfies Record<Language, string>
  )[lang];

  if (!timeStr) return null;

  return (
    <span className="inline-flex items-center gap-2">
      <span className="w-1.5 h-1.5 rounded-full bg-brass-light animate-pulse" />
      <span>
        {prefix}: <strong className="text-chalk font-semibold">{timeStr}</strong> CET
      </span>
    </span>
  );
}
