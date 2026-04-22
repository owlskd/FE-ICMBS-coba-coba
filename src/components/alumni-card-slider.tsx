'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { Alumni } from '@/lib/types';
import { resolveImageUrl } from '@/lib/media';
import type { Locale } from '@/lib/i18n';

type Props = {
  alumni: Alumni[];
  lang: Locale;
};

export function AlumniCardSlider({ alumni, lang }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const dragDeltaX = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const count = alumni.length;

  const goTo = (index: number) => {
    setActiveIndex(((index % count) + count) % count);
  };

  const next = () => goTo(activeIndex + 1);
  const prev = () => goTo(activeIndex - 1);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(next, 4000);
  };

  useEffect(() => {
    if (count <= 1) return;
    timerRef.current = setInterval(next, 4000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [activeIndex, count]);

  // Mouse drag
  const handleMouseDown = (e: React.MouseEvent) => {
    dragStartX.current = e.clientX;
    dragDeltaX.current = 0;
    setIsDragging(true);
  };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    dragDeltaX.current = e.clientX - dragStartX.current;
  };
  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (Math.abs(dragDeltaX.current) > 50) {
      dragDeltaX.current < 0 ? next() : prev();
      resetTimer();
    }
  };

  // Touch swipe
  const touchStartX = useRef(0);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 50) {
      delta < 0 ? next() : prev();
      resetTimer();
    }
  };

  if (!count) return null;

  const item = alumni[activeIndex];

  return (
    <div className="alumni-slider">
      {/* Card */}
      <Link
        href={`/${lang}/profil-alumni`}
        className="alumni-slider-card"
        draggable={false}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{ userSelect: 'none', cursor: isDragging ? 'grabbing' : 'grab' }}
        aria-label={`${item.name} – Lihat profil alumni`}
      >
        {/* Photo */}
        <div className="alumni-slider-photo">
          <Image
            src={resolveImageUrl(item.photo, 'alumni')}
            alt={item.name}
            fill
            className="cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="alumni-slider-photo-overlay" aria-hidden="true" />
        </div>

        {/* Info */}
        <div className="alumni-slider-info">
          <span className="alumni-slider-year">{item.graduation_year}</span>
          <h3 className="alumni-slider-name">{item.name}</h3>
          <p className="alumni-slider-major">{item.major}</p>
          {(item.higher_education || item.current_job) && (
            <p className="alumni-slider-destination">
              {item.higher_education ?? item.current_job}
            </p>
          )}
          <span className="alumni-slider-cta">
            Lihat Profil Alumni
            <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16" aria-hidden="true">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </span>
        </div>
      </Link>

      {/* Dots Indicator */}
      {count > 1 && (
        <div className="alumni-slider-dots" role="tablist" aria-label="Alumni slides">
          {alumni.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === activeIndex}
              aria-label={`Alumni ${i + 1}`}
              className={`alumni-slider-dot ${i === activeIndex ? 'is-active' : ''}`}
              onClick={() => { goTo(i); resetTimer(); }}
              type="button"
            />
          ))}
        </div>
      )}
    </div>
  );
}
