"use client";

import { useEffect } from "react";
import { InfoPanel } from "@/components/info-panel";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="id">
      <body>
        <main className="section">
          <div className="container">
            <InfoPanel>
              <p className="eyebrow">Terjadi gangguan</p>
              <h1>Halaman tidak dapat dimuat</h1>
              <p>
                Sistem menghentikan render untuk mencegah tampilan yang tidak konsisten. Muat ulang halaman atau coba lagi beberapa saat lagi.
              </p>
              <div className="hero-actions">
                <button type="button" className="button button-primary" onClick={() => reset()}>
                  Coba lagi
                </button>
                <a href="/id" className="button button-secondary">
                  Kembali ke beranda
                </a>
              </div>
            </InfoPanel>
          </div>
        </main>
      </body>
    </html>
  );
}
