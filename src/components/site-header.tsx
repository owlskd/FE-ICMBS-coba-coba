import { getNavigationDataSafe } from "@/lib/api";
import { SiteHeaderClient } from "@/components/site-header-client";
import { type Locale, localizeNavigationItems } from "@/lib/i18n";

export async function SiteHeader({
  lang,
}: {
  lang: Locale;
}) {
  const navigation = await getNavigationDataSafe();

  return <SiteHeaderClient items={localizeNavigationItems(navigation.items, lang)} locale={lang} />;
}
