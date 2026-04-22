"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getSiteDictionary } from "@/dictionaries/site";
import { type Locale } from "@/lib/i18n";
import { resolveImageUrl, resolveMediaUrl } from "@/lib/media";
import type { HeroSlide, SchoolProfile } from "@/lib/types";
import styles from "./hero-carousel.module.css";
import { SpotlightTitle } from "./spotlight-title";

export function HeroCarousel({
  slides,
  lang,
}: {
  slides: HeroSlide[];
  lang: Locale;
}) {
  const cx = (...classNames: Array<string | false | null | undefined>) => classNames.filter(Boolean).join(" ");
  const [activeIndex, setActiveIndex] = useState(0);
  const copy = getSiteDictionary(lang).home;

  useEffect(() => {
    if (slides.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  if (!slides.length) {
    return null;
  }

  const activeSlide = slides[activeIndex];
  const headline = activeSlide.title?.trim() ?? "";
  const summary = activeSlide.subtitle?.trim() ?? "";
  const kicker = activeSlide.kicker?.trim() ?? "";
  const tagline = activeSlide.tagline?.trim() ?? "";

  return (
    <section className={styles.heroBanner}>
      <div className={styles.heroBackground}>
        {slides.map((slide, index) => {
          const safeVideoUrl = resolveMediaUrl(slide.video_url);

          return (
            <div key={slide.id} className={cx(styles.heroImageLayer, index === activeIndex && styles.heroImageLayerActive)}>
              {slide.media_type === "video" && safeVideoUrl ? (
                <video
                  className="cover hero-video"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload={index === activeIndex ? "metadata" : "none"}
                  poster={slide.image ? resolveImageUrl(slide.image, "hero") : undefined}
                >
                  <source src={safeVideoUrl} type={safeVideoUrl.toLowerCase().includes(".webm") ? "video/webm" : "video/mp4"} />
                </video>
              ) : (
                <Image
                  src={resolveImageUrl(slide.image, "hero")}
                  alt={slide.title}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  className="cover"
                />
              )}
            </div>
          );
        })}
      </div>
      <div className={styles.heroOverlay} />

      <div className={cx("container", styles.heroContent)}>
        <div className={styles.heroCopyShell}>
          <div className={styles.heroCopy}>
            {kicker && <span className={styles.heroSchoolTag}>{kicker}</span>}
            {headline && (
              <SpotlightTitle 
                as="h1" 
                baseColor="#ffffff" 
                spotlightTextColor="var(--accent-dark, #213a78)" 
                spotlightBgColor="#ffffff"
              >
                {headline}
              </SpotlightTitle>
            )}
            {summary && <p className={styles.heroLead}>{summary}</p>}
            {tagline && <p className={styles.heroTagline}>{tagline}</p>}
          </div>
        </div>
      </div>

        <div className={styles.heroSlideIndicators} aria-label={lang === "en" ? "Hero slides" : "Slide hero"}>
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={cx(styles.heroSlideIndicator, index === activeIndex && styles.heroSlideIndicatorActive)}
              aria-label={`${lang === "en" ? "Go to slide" : "Pindah ke slide"} ${index + 1}`}
            />
          ))}
        </div>
    </section>
  );
}
