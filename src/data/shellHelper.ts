import { SITE_CONTENT, Language } from "@/data/siteContent";
import type { ShellDictionary } from "@/components/SiteShell";

export function getShellDict(lang: Language): ShellDictionary {
  const t = SITE_CONTENT[lang];
  return {
    brandMain: t.meta.brandMain,
    orderName: t.meta.orderName,
    orderLatin: t.meta.orderLatin,
    locationLine: t.meta.locationLine,
    noticeText: t.meta.noticeText,
    addressTitle: t.contact.addressTitle,
    directorLabel: t.contact.directorLabel,
    officeLabel: t.contact.officeLabel,
    gdprLabel: t.contact.gdprLabel,
    reserveLabel: t.nav.reserve,
    navHouse: t.nav.house,
    navPrograms: t.nav.programs,
    navCommunity: t.nav.community,
    navRates: t.nav.rates,
    navContact: t.nav.contact,
  };
}
