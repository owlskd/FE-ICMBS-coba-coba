import { notFound } from "next/navigation";
import AlumniPage from "@/app/profil-alumni/page";
import { normalizePreviewToken } from "@/lib/preview";

export default async function PreviewAlumniPage({
  searchParams,
}: {
  searchParams?: Promise<{ previewToken?: string }>;
}) {
  const previewToken = normalizePreviewToken((await searchParams)?.previewToken);

  if (!previewToken) {
    notFound();
  }

  return <AlumniPage searchParams={Promise.resolve({ previewToken })} />;
}
