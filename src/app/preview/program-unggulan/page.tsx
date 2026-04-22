import { notFound } from "next/navigation";
import FeaturedProgramsPage from "@/app/program-unggulan/page";
import { normalizePreviewToken } from "@/lib/preview";

export default async function PreviewFeaturedProgramsPage({
  searchParams,
}: {
  searchParams?: Promise<{ previewToken?: string }>;
}) {
  const previewToken = normalizePreviewToken((await searchParams)?.previewToken);

  if (!previewToken) {
    notFound();
  }

  return <FeaturedProgramsPage searchParams={Promise.resolve({ previewToken })} />;
}
