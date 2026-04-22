"use client";

import { useState } from "react";
import { EmptyState } from "@/components/empty-state";
import { InfoPanel } from "@/components/info-panel";
import styles from "./e-suggestion-panel.module.css";
import type { Locale } from "@/lib/i18n";

type ContactItem = {
  title: string;
  body: string[];
  actionHref?: string;
  actionLabel?: string;
};

type ESuggestionPanelProps = {
  locale: Locale;
  safeEmail: string;
  safePhone?: string;
  ppdbUrl: string;
  contacts: ContactItem[];
};

type FormState = {
  name: string;
  email: string;
  category: string;
  message: string;
};

const initialFormState: FormState = {
  name: "",
  email: "",
  category: "",
  message: "",
};

const categories = {
  id: [
    { value: "saran", label: "Saran" },
    { value: "kritik", label: "Kritik" },
    { value: "pertanyaan", label: "Pertanyaan" },
    { value: "lainnya", label: "Lainnya" },
  ],
  en: [
    { value: "suggestion", label: "Suggestion" },
    { value: "criticism", label: "Criticism" },
    { value: "question", label: "Question" },
    { value: "other", label: "Other" },
  ],
} as const;

export function ESuggestionPanel({
  locale,
  safeEmail,
  safePhone,
  ppdbUrl,
  contacts,
}: ESuggestionPanelProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormState>(initialFormState);
  const copy =
    locale === "en"
      ? {
          formTitle: "Suggestion Form",
          formDescription:
            "This form currently stores feedback only in the browser UI state. Use the contact actions below for official submission.",
          successTitle: "Thank you",
          successDescription: "Your message draft has been captured locally. Use email or phone contact for official follow-up.",
          name: "Name",
          email: "Email",
          category: "Category",
          message: "Message",
          namePlaceholder: "Enter your name",
          emailPlaceholder: "Enter your email",
          categoryPlaceholder: "Select category",
          messagePlaceholder: "Write your message here",
          submit: "Save Draft",
          quickTitle: "Need a faster response?",
          quickDescription: "Use the school's official contact below for urgent communication.",
          quickButton: safePhone ? "Call School" : "Open PPDB Portal",
          contactTitle: "School Contact",
          mapTitle: "School Location",
          mapDescription: "Map embed is still kept as frontend-static until the admin field is available.",
        }
      : {
          formTitle: "Formulir Saran",
          formDescription:
            "Form ini saat ini masih menyimpan masukan di state UI lokal. Gunakan aksi kontak resmi di samping untuk pengiriman formal.",
          successTitle: "Terima kasih",
          successDescription: "Draft pesan Anda sudah ditangkap secara lokal. Gunakan email atau telepon sekolah untuk tindak lanjut resmi.",
          name: "Nama",
          email: "Email",
          category: "Kategori",
          message: "Pesan",
          namePlaceholder: "Masukkan nama",
          emailPlaceholder: "Masukkan email",
          categoryPlaceholder: "Pilih kategori",
          messagePlaceholder: "Tulis pesan Anda di sini",
          submit: "Simpan Draft",
          quickTitle: "Butuh respons cepat?",
          quickDescription: "Gunakan kontak resmi sekolah di samping untuk komunikasi yang mendesak.",
          quickButton: safePhone ? "Hubungi Sekolah" : "Buka Portal PPDB",
          contactTitle: "Kontak Sekolah",
          mapTitle: "Lokasi Sekolah",
          mapDescription: "Embed peta masih dipertahankan sebagai frontend-static sampai field admin tersedia.",
        };

  return (
    <div className={styles.layout}>
      <article className={`card ${styles.formCard}`}>
        <div className={styles.cardHead}>
          <p className="eyebrow">{copy.formTitle}</p>
          <h2>{copy.formTitle}</h2>
          <p>{copy.formDescription}</p>
        </div>

        {submitted ? (
          <EmptyState title={copy.successTitle}>{copy.successDescription}</EmptyState>
        ) : (
          <form
            className={styles.form}
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
              setForm(initialFormState);
            }}
          >
            <div className={styles.formGrid}>
              <label className={styles.field}>
                <span>{copy.name}</span>
                <input
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  placeholder={copy.namePlaceholder}
                  required
                />
              </label>
              <label className={styles.field}>
                <span>{copy.email}</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  placeholder={copy.emailPlaceholder}
                  required
                />
              </label>
            </div>

            <label className={styles.field}>
              <span>{copy.category}</span>
              <select
                value={form.category}
                onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
                required
              >
                <option value="">{copy.categoryPlaceholder}</option>
                {categories[locale].map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>

            <label className={styles.field}>
              <span>{copy.message}</span>
              <textarea
                value={form.message}
                onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                placeholder={copy.messagePlaceholder}
                rows={6}
                required
              />
            </label>

            <div className="hero-actions">
              <button type="submit" className="button button-primary">
                {copy.submit}
              </button>
              <a href={`mailto:${safeEmail}`} className="button button-secondary">
                Email
              </a>
            </div>
          </form>
        )}
      </article>

      <div className={styles.side}>
        <InfoPanel>
          <p className="eyebrow">{copy.quickTitle}</p>
          <h3>{copy.quickTitle}</h3>
          <p>{copy.quickDescription}</p>
          {safePhone ? (
            <a href={`tel:${safePhone}`} className="button button-secondary">
              {copy.quickButton}
            </a>
          ) : (
            <a href={ppdbUrl} className="button button-secondary" target="_blank" rel="noopener noreferrer external">
              {copy.quickButton}
            </a>
          )}
        </InfoPanel>

        <article className={`card ${styles.contactCard}`}>
          <p className="eyebrow">{copy.contactTitle}</p>
          <div className={styles.contactList}>
            {contacts.map((item) => (
              <div key={item.title} className={styles.contactItem}>
                <strong>{item.title}</strong>
                {item.body.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                {item.actionHref && item.actionLabel ? (
                  <a href={item.actionHref} className="button button-secondary">
                    {item.actionLabel}
                  </a>
                ) : null}
              </div>
            ))}
          </div>
        </article>

        <article className={`card ${styles.mapCard}`}>
          <p className="eyebrow">{copy.mapTitle}</p>
          <h3>{copy.mapTitle}</h3>
          <p>{copy.mapDescription}</p>
        </article>
      </div>
    </div>
  );
}
