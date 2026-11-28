import React from "react";
import { notFound } from "next/navigation";
import { SITE_CONTENT, Language } from "@/data/siteContent";
import { getShellDict } from "@/data/shellHelper";
import { SiteShell } from "@/components/SiteShell";

const VALID_LANGS: Language[] = ["hu", "en", "pl"];

export function generateStaticParams() {
  return VALID_LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const l = (VALID_LANGS.includes(lang as Language) ? lang : "hu") as Language;
  const t = SITE_CONTENT[l];

  return {
    title: t.meta.brandMain,
    description: t.hero.lead,
    alternates: {
      languages: {
        hu: "/",
        en: "/en",
        pl: "/pl",
      },
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!VALID_LANGS.includes(lang as Language)) {
    notFound();
  }

  const l = lang as Language;
  const dict = getShellDict(l);

  return (
    <SiteShell lang={l} dict={dict}>
      {children}
    </SiteShell>
  );
}
