import type { Metadata } from "next";
import { Cinzel, EB_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin", "latin-ext"],
  variable: "--font-cinzel",
  display: "swap",
});

const ebGaramond = EB_Garamond({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  variable: "--font-eb-garamond",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Szent Arnold Lelkigyakorlatos Ház — Budatétény",
    template: "%s | Szent Arnold Lelkigyakorlatos Ház",
  },
  description:
    "Názáret Missziósház és Szent Arnold Lelkigyakorlatos Ház Budapesten (1223 Budapest, Bajcsy-Zsilinszky u. 3–5.). Verbita lelkigyakorlatos és zarándokház.",
  icons: {
    icon: "/images/logo.jpeg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="hu"
      className={`${cinzel.variable} ${ebGaramond.variable} ${plusJakarta.variable}`}
    >
      <body className="font-serif bg-linen text-ink paper-grain selection:bg-oxblood selection:text-chalk">
        {children}
      </body>
    </html>
  );
}
