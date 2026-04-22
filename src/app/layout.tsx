import type { Metadata } from "next";
import { buildSiteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(buildSiteUrl("/")),
  title: {
    default: "SMA ICMBS",
    template: "%s | SMA ICMBS",
  },
  description: "Frontend Next.js tersinkron dengan backend Laravel sekolah.",
  referrer: "strict-origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
  },
};

import { GlobalCursor } from "@/components/global-cursor";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        <GlobalCursor />
        {children}
      </body>
    </html>
  );
}
