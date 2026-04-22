import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { buildPageMetadata } from "@/lib/metadata";
import { PPDB_EXTERNAL_URL } from "@/lib/site";

export default function SpmbRedirect() {
  redirect(PPDB_EXTERNAL_URL);
}

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    locale: "id",
    pathname: "/spmb",
    title: "SPMB",
    description: "Portal resmi PPDB SMA ICMBS.",
    keywords: ["SPMB", "PPDB", "penerimaan murid baru"],
  });
}
