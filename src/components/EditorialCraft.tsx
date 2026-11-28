"use client";

import React, { useEffect, useRef, useState } from "react";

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
  lang: "hu" | "en" | "pl";
}) {
  const labels = {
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
  }[lang];

  return (
    <div className="border border-rule bg-chalk p-6 sm:p-8 select-none">
      <div className="flex items-center justify-between border-b border-rule pb-3 mb-6 font-sans text-[10px] uppercase tracking-[0.2em] text-umber">
        <span>{labels.roof}</span>
        <span className="text-brick">1223 BUDAPEST</span>
      </div>

      <svg
        viewBox="0 0 420 250"
        className="w-full h-auto text-ink"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={labels.roof}
      >
        {/* Pitched Terracotta Roof */}
        <path
          d="M40 68 L210 16 L380 68 Z"
          stroke="#944028"
          strokeWidth="1.5"
          fill="rgba(148, 64, 40, 0.07)"
        />
        {/* Cross finial */}
        <line x1="210" y1="4" x2="210" y2="16" stroke="#944028" strokeWidth="1.4" />
        <line x1="205" y1="8" x2="215" y2="8" stroke="#944028" strokeWidth="1.4" />

        {/* Upper Floors: Guest Rooms (I-II) */}
        <g
          onClick={() => onSelect?.("rooms")}
          className={onSelect ? "cursor-pointer group" : ""}
        >
          <rect
            x="52"
            y="68"
            width="316"
            height="62"
            fill={activeId === "rooms" ? "rgba(148, 64, 40, 0.12)" : "transparent"}
            stroke="currentColor"
            strokeWidth="1.2"
          />
          {/* Elevator shaft */}
          <rect
            x="194"
            y="68"
            width="32"
            height="120"
            stroke="#944028"
            strokeWidth="1"
            strokeDasharray="3 2"
          />
          {/* Room windows */}
          {[78, 118, 154, 246, 282, 322].map((x) => (
            <rect
              key={x}
              x={x}
              y="84"
              width="18"
              height="26"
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
                ? "rgba(39, 58, 45, 0.11)"
                : "transparent"
            }
            stroke="currentColor"
            strokeWidth="1.2"
          />
          {/* Ground line extending into cypress garden */}
          <line
            x1="8"
            y1="188"
            x2="412"
            y2="188"
            stroke="#273A2D"
            strokeWidth="1.8"
          />
          {/* Stylized Cypress Trees */}
          <path d="M24 188 L30 142 L36 188 Z" fill="rgba(39, 58, 45, 0.22)" stroke="#273A2D" strokeWidth="1" />
          <path d="M386 188 L393 136 L400 188 Z" fill="rgba(39, 58, 45, 0.22)" stroke="#273A2D" strokeWidth="1" />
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
                ? "rgba(148, 64, 40, 0.14)"
                : "rgba(24, 22, 20, 0.03)"
            }
            stroke="currentColor"
            strokeWidth="1.2"
          />
          {/* Chapel Arch & Altar */}
          <path
            d="M95 240 L95 208 Q135 194 175 208 L175 240"
            stroke="#944028"
            strokeWidth="1.2"
          />
          <rect x="125" y="224" width="20" height="10" stroke="#944028" strokeWidth="1.1" />
          {/* Lecture Hall Divider */}
          <line x1="210" y1="188" x2="210" y2="240" stroke="currentColor" strokeOpacity="0.4" />
        </g>
      </svg>

      {/* Interactive Floor Legend */}
      <div className="mt-5 divide-y divide-rule border-t border-rule font-sans text-xs">
        {[
          { id: "rooms", code: "+1 / +2", text: labels.f2 },
          { id: "dining", code: "00", text: labels.f0 },
          { id: "chapel", code: "−1", text: labels.fSub },
        ].map((lvl) => (
          <button
            key={lvl.id}
            type="button"
            onClick={() => onSelect?.(lvl.id)}
            className={`w-full py-2.5 flex items-center justify-between gap-3 text-left transition-colors ${
              activeId === lvl.id
                ? "text-brick font-bold"
                : "text-umber hover:text-ink"
            }`}
          >
            <span className="font-mono text-[11px] text-brick w-14 shrink-0">
              {lvl.code}
            </span>
            <span className="flex-1">{lvl.text}</span>
            {onSelect && <span className="text-[11px]">→</span>}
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
export function BudapestSanctuaryClock({ lang }: { lang: "hu" | "en" | "pl" }) {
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

  const prefix =
    lang === "hu"
      ? "Budapest helyi idő"
      : lang === "pl"
      ? "Czas lokalny (Budapeszt)"
      : "Budapest local time";

  if (!timeStr) return null;

  return (
    <span className="inline-flex items-center gap-2">
      <span className="w-1.5 h-1.5 rounded-full bg-cypress animate-pulse" />
      <span>
        {prefix}: <strong className="text-ink font-semibold">{timeStr}</strong> CET
      </span>
    </span>
  );
}
