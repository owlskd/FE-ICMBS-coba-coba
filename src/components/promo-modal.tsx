"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { type Locale } from "@/lib/i18n";
import { PPDB_EXTERNAL_URL } from "@/lib/site";

export function PromoModal({
  image,
  title,
  description,
  lang = "id",
}: {
  image: string | null;
  title: string;
  description: string;
  lang?: Locale;
}) {
  const [open, setOpen] = useState(true);
  const copy =
    lang === "en"
      ? {
          dialogLabel: "Admission information",
          closeLabel: "Close popup",
          chip: "Admission Open",
          eyebrow: "Admission 2026/2027",
          heading: "A more structured and focused admission system",
          points: [
            "Academic test and interview",
            "Boarding school program",
            "Limited quota for each wave",
            "Regular and achievement-based admission tracks",
          ],
          primaryCta: "View Admission Details",
          secondaryCta: "Maybe Later",
        }
      : {
          dialogLabel: "Informasi SPMB",
          closeLabel: "Tutup popup",
          chip: "Pendaftaran Dibuka",
          eyebrow: "SPMB 2026/2027",
          heading: "Sistem penerimaan yang lebih terarah dan terstruktur",
          points: [
            "Tes akademik dan wawancara",
            "Program boarding school",
            "Kuota terbatas tiap gelombang",
            "Seleksi jalur reguler dan prestasi",
          ],
          primaryCta: "Lihat Detail SPMB",
          secondaryCta: "Nanti Saja",
        };

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open || !image) {
    return null;
  }

  return (
    <div className="promo-backdrop" role="dialog" aria-modal="true" aria-label={copy.dialogLabel}>
      <div className="promo-shell">
        <button type="button" className="promo-close" onClick={() => setOpen(false)} aria-label={copy.closeLabel}>
          x
        </button>
        <div className="promo-grid">
          <div className="promo-media">
            <Image src={image} alt={title} fill priority className="cover" />
            <div className="promo-media-overlay" />
            <div className="promo-media-copy">
              <p className="promo-chip">{copy.chip}</p>
              <h2>{title}</h2>
            </div>
          </div>
          <div className="promo-copy">
            <p className="eyebrow">{copy.eyebrow}</p>
            <h3>{copy.heading}</h3>
            <p>{description}</p>
            <div className="promo-points">
              {copy.points.map((point) => (
                <span key={point}>{point}</span>
              ))}
            </div>
            <div className="hero-actions">
              <a className="button button-primary" href={PPDB_EXTERNAL_URL} target="_blank" rel="noopener noreferrer external">
                {copy.primaryCta}
              </a>
              <button type="button" className="button button-secondary" onClick={() => setOpen(false)}>
                {copy.secondaryCta}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
