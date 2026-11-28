import type { Metadata } from "next";
import { Fraunces, Source_Serif_4, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// Variable fonts: 1 compact WOFF2 file per family instead of 12 separate weight files!
const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-fraunces",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-source-serif",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: {
    default: "Szent Arnold Lelkigyakorlatos Ház — Budatétény",
    template: "%s | Szent Arnold Lelkigyakorlatos Ház",
  },
  description:
    "Názáret Missziósház és Szent Arnold Lelkigyakorlatos Ház Budapesten (1223 Budapest, Bajcsy-Zsilinszky u. 3–5.). Verbita lelkigyakorlatos és zarándokház.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="hu"
      className={`${fraunces.variable} ${sourceSerif.variable} ${jakarta.variable}`}
    >
      <body className="font-serif bg-linen text-ink paper-grain selection:bg-brick selection:text-chalk">
        {children}
      </body>
    </html>
  );
}
