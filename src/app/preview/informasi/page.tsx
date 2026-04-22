import { notFound } from "next/navigation";
import InformationPage from "@/app/informasi/page";
import { normalizePreviewToken } from "@/lib/preview";

export default async function PreviewInformationPage({
  searchParams,
}: {
  searchParams?: Promise<{ previewToken?: string }>;
}) {
  const previewToken = normalizePreviewToken((await searchParams)?.previewToken);

  if (!previewToken) {
    notFound();
  }

  return <InformationPage searchParams={Promise.resolve({ previewToken })} />;
}
