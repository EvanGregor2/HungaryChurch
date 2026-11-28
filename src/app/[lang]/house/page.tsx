import React from "react";
import { SITE_CONTENT, Language } from "@/data/siteContent";
import { HouseClient } from "@/components/HouseClient";

export default async function HousePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const l = (lang as Language) || "hu";
  const t = SITE_CONTENT[l];

  return (
    <HouseClient
      l={l}
      spaces={t.spaces}
      brandSub={t.meta.brandSub}
      programsHeading={t.programs.heading}
      navPrograms={t.nav.programs}
      navReserve={t.nav.reserve}
    />
  );
}
