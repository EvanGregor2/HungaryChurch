import React from "react";
import { SITE_CONTENT, Language } from "@/data/siteContent";
import { CommunityClient } from "@/components/CommunityClient";

export default async function CommunityPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const l = (lang as Language) || "hu";
  const t = SITE_CONTENT[l];

  return <CommunityClient community={t.community} heritage={t.heritage} />;
}
