import { permanentRedirect } from "next/navigation";
import { resolveLocale } from "@/lib/i18n";

export default async function LocalizedSelfDevelopmentAliasPage({
  params,
}: {
  params: Promise<{ lang?: string }>;
}) {
  const locale = resolveLocale((await params).lang);

  permanentRedirect(`/${locale}/program-unggulan`);
}
