import { notFound } from "next/navigation";
import SchoolProfilePage from "@/app/profil-sekolah/page";
import { normalizePreviewToken } from "@/lib/preview";

export default async function PreviewSchoolProfilePage({
  searchParams,
}: {
  searchParams?: Promise<{ previewToken?: string }>;
}) {
  const previewToken = normalizePreviewToken((await searchParams)?.previewToken);

  if (!previewToken) {
    notFound();
  }

  return <SchoolProfilePage searchParams={Promise.resolve({ previewToken })} />;
}
