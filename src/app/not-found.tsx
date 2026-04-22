import Link from "next/link";
import { InfoPanel } from "@/components/info-panel";

export default function NotFoundPage() {
  return (
    <main className="section">
      <div className="container">
        <InfoPanel>
          <p className="eyebrow">404</p>
          <h1>Halaman tidak ditemukan</h1>
          <p>
            Jalur yang Anda buka tidak tersedia, sudah dipindahkan, atau membutuhkan token preview yang valid.
          </p>
          <div className="hero-actions">
            <Link href="/id" className="button button-primary">
              Kembali ke beranda
            </Link>
            <Link href="/id/informasi" className="button button-secondary">
              Lihat informasi sekolah
            </Link>
          </div>
        </InfoPanel>
      </div>
    </main>
  );
}
