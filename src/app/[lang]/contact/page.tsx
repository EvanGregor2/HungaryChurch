import React from "react";
import { SITE_CONTENT, Language } from "@/data/siteContent";
import { ContactClient } from "@/components/ContactClient";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const l = (lang as Language) || "hu";
  const t = SITE_CONTENT[l];

  return (
    <ContactClient
      brandSub={t.meta.brandSub}
      contact={t.contact}
      forms={t.forms}
    />
  );
}
