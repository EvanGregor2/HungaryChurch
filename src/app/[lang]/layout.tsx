import React from "react";
import { notFound } from "next/navigation";
import { SITE_CONTENT } from "@/data/siteContent";
import { VALID_LANGS, isValidLang, type Language } from "@/data/languages";
import { getShellDict } from "@/data/shellHelper";
import { SiteShell } from "@/components/SiteShell";

export const dynamicParams = false;

export function generateStaticParams() {
  return VALID_LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const l: Language = isValidLang(lang) ? lang : "hu";
  const t = SITE_CONTENT[l];

  return {
    title: t.meta.brandMain,
    description: t.hero.lead,
    alternates: {
      languages: {
        hu: "/",
        en: "/en",
        pl: "/pl",
        de: "/de",
        it: "/it",
        es: "/es",
        fr: "/fr",
        sk: "/sk",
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
  if (!isValidLang(lang)) {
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
