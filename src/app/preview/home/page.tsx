import { notFound } from "next/navigation";
import HomePage from "@/app/home-page";
import { normalizePreviewToken } from "@/lib/preview";

export default async function PreviewHomePage({
  searchParams,
}: {
  searchParams?: Promise<{ previewToken?: string }>;
}) {
  const previewToken = normalizePreviewToken((await searchParams)?.previewToken);

  if (!previewToken) {
    notFound();
  }

  return <HomePage searchParams={Promise.resolve({ previewToken })} />;
}
