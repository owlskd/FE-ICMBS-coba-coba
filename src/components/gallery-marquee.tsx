'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { resolveImageUrl } from '@/lib/media';
import type { Locale } from '@/lib/i18n';

type Props = {
  images: string[];
  galleryAlt: string;
  galleryCta: string;
  lang: Locale;
};

export function GalleryMarquee({ images, galleryAlt, galleryCta, lang }: Props) {
  const [activeBg, setActiveBg] = useState(0);

  // Ensure we have enough images to fill the marquee nicely
  const marqueeImages = images.length > 0
    ? Array.from({ length: Math.max(3, Math.ceil(12 / images.length)) }, () => images).flat()
    : [];

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = setInterval(() => {
      setActiveBg((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  if (!images.length) return null;

  return (
    <div className="gallery-marquee-shell">
      {/* ── Crossfading background images ── */}
      <div className="gallery-marquee-bg" aria-hidden="true">
        {images.map((img, i) => (
          <div
            key={img}
            className={`gallery-marquee-bg-layer ${i === activeBg ? 'is-active' : ''}`}
            style={{ backgroundImage: `url(${resolveImageUrl(img, 'gallery')})` }}
          />
        ))}
        {/* Gradient overlays for readability */}
        <div className="gallery-marquee-bg-overlay" />
      </div>

      {/* ── Header inside the banner ── */}
      <div className="container gallery-marquee-header">
        <div>
          <p className="gallery-marquee-eyebrow">Galeri &amp; Fasilitas</p>
          <h2 className="gallery-marquee-title">{galleryAlt}</h2>
        </div>
        <Link href={`/${lang}/informasi`} className="gallery-marquee-cta">
          {galleryCta}
          <svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18" aria-hidden="true">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </Link>
      </div>

      {/* ── Infinite scrolling thumbnail strip ── */}
      <div className="gallery-marquee-strip" aria-hidden="true">
        <div className="gallery-marquee-track">
          {/* Duplicate for seamless loop */}
          {[...marqueeImages, ...marqueeImages].map((img, i) => (
            <div key={`${img}-${i}`} className="gallery-marquee-thumb">
              <Image
                src={resolveImageUrl(img, 'gallery')}
                alt=""
                fill
                className="cover"
                sizes="200px"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
