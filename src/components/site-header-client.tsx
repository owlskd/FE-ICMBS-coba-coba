/**
 * SiteHeaderClient — client-side navigation header
 *
 * Features:
 *  • Desktop dropdown menus (hover + click) with `aria-expanded`
 *  • Mobile slide-down menu with per-group accordion
 *  • Transparent mode on the homepage (floats over hero image)
 *    – becomes frosted-glass white after scrolling 50 px
 *    – reverts to white immediately on all non-home pages
 *  • Locale switcher (link, not a form submit — safe, no CSRF token needed)
 *
 * Security notes:
 *  • All hrefs pass through `sanitizeHref` which blocks javascript: / data: URIs
 *  • No dangerouslySetInnerHTML used anywhere in this component
 *  • `aria-hidden="true"` on decorative SVG icons
 *
 * Accessibility:
 *  • `aria-expanded` on all dropdown triggers (ARIA Authoring Practices § disclosure-navigation)
 *  • `aria-haspopup="true"` signals popup behaviour to assistive technology
 *  • `aria-controls` links hamburger button to the mobile nav region
 *  • `aria-hidden` on the mobile nav shell when closed
 *
 * @see https://nextjs.org/docs/app/building-your-application/routing/linking-and-navigating
 * @see https://www.w3.org/WAI/ARIA/apg/patterns/disclosure-navigation/
 * @see https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener#passive
 */
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  getAlternateLocale,
  getHeaderCopy,
  getLocaleSwitchLabel,
  prefixHref,
  stripLocaleFromPathname,
  type Locale,
} from "@/lib/i18n";
import type { NavigationItem } from "@/lib/types";
import { sanitizeHref } from "@/lib/urls";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Type guard: item has a non-empty children array. */
function hasChildren(
  item: NavigationItem,
): item is NavigationItem & { children: NavigationItem[] } {
  return Array.isArray(item.children) && item.children.length > 0;
}

/**
 * Returns true when `href` matches (or is a prefix of) the current `pathname`.
 * Hash fragments (#section) are stripped before comparison so anchor links
 * never erroneously mark a parent route as active.
 */
function isActivePath(pathname: string, href?: string): boolean {
  const safeHref = sanitizeHref(href);
  if (!safeHref || !safeHref.startsWith("/")) return false;
  const [pathOnly] = safeHref.split("#");
  
  if (pathOnly === "/") return pathname === "/";

  // Prevent locale roots (e.g.,/id) from highlighting on nested paths (/id/profil-sekolah)
  if (/^\/[a-z]{2}\/?$/.test(pathOnly)) {
    const normalizedPathname = pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
    const normalizedPathOnly = pathOnly.endsWith("/") ? pathOnly.slice(0, -1) : pathOnly;
    return normalizedPathname === normalizedPathOnly;
  }

  return pathname === pathOnly || pathname.startsWith(`${pathOnly}/`);
}

/**
 * Inline SVG chevron-down icon.
 *
 * Design rationale over an icon font or text character (⌄):
 *  1. No extra network request / no FOUT (Flash Of Unstyled Text)
 *  2. `currentColor` stroke inherits from parent, so no extra CSS needed
 *  3. `aria-hidden="true"` + `focusable="false"` — fully invisible to AT
 *  4. Works identically in both light and transparent-nav modes
 *
 * @see https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/aria-hidden
 */
function ChevronDownIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function SiteHeaderClient({
  items,
  locale,
}: {
  items: NavigationItem[];
  locale: Locale;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);

  /**
   * Scroll-based transparency.
   *
   * `isHome`   — true when the route is the locale root (e.g. /id, /en)
   * `scrolled` — true after the user has scrolled > 50 px
   *
   * Header adds `.is-transparent` only while `isHome && !scrolled`.
   * CSS in globals.css defines the transparent-state overrides.
   *
   * The scroll threshold (50 px) matches the Frontend reference:
   * @see Frontend/app/src/components/Navbar.tsx — `window.scrollY > 50`
   */
  const [scrolled, setScrolled] = useState(false);

  // Locale root pattern: /id, /en, /id/, /en/ — no further path segments.
  const isHome = /^\/[a-z]{2}\/?$/.test(pathname) || pathname === "/";

  useEffect(() => {
    // Reset all open states whenever the route changes (SPA navigation).
    setMobileOpen(false);
    setOpenGroup(null);
    setOpenMobileGroup(null);
  }, [pathname]);

  useEffect(() => {
    // Scroll detection is only relevant on the homepage.
    if (!isHome) {
      setScrolled(false);
      return;
    }

    const SCROLL_THRESHOLD = 50;

    const handleScroll = () => {
      setScrolled(window.scrollY > SCROLL_THRESHOLD);
    };

    // Seed the state immediately — handles users who arrive mid-page via anchor.
    handleScroll();

    // `passive: true` tells the browser this listener never calls preventDefault(),
    // allowing it to optimise scroll performance on mobile.
    // @see https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener#passive
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const alternateLocale = getAlternateLocale(locale);
  const localeSwitchHref =
    prefixHref(stripLocaleFromPathname(pathname), alternateLocale) ??
    `/${alternateLocale}`;
  const localeSwitchLabel = getLocaleSwitchLabel(locale);
  const copy = getHeaderCopy(locale);

  // Compute header class: add `.is-transparent` on the homepage before scroll.
  const headerClassName = ["site-header", isHome && !scrolled ? "is-transparent" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={headerClassName}>
      <div className="container nav-shell">
        {/* ── Brand / Logo ────────────────────────────────────────────── */}
        <Link href={`/${locale}`} className="brand brand-lockup">
          <span className="brand-wordmark-shell">
            <Image
              src="/icmbs.webp"
              alt={copy.brandAlt}
              width={560}
              height={104}
              sizes="(max-width: 640px) 260px, (max-width: 1024px) 420px, 560px"
              priority
              className="brand-wordmark"
            />
          </span>
        </Link>

        {/* ── Hamburger toggle (mobile) ────────────────────────────────── */}
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={copy.menuToggleLabel}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        {/* ── Desktop navigation ──────────────────────────────────────── */}
        <nav className="nav nav-desktop" aria-label={copy.primaryNavigationLabel}>
          {items.map((item) =>
            hasChildren(item) ? (
              /**
               * Dropdown group (desktop).
               * Opens on hover for mouse users; also toggleable via click /
               * keyboard for accessibility.
               *
               * @see https://www.w3.org/WAI/ARIA/apg/patterns/disclosure-navigation/
               */
              <div
                key={item.label}
                className="nav-group"
                onMouseEnter={() => setOpenGroup(item.label)}
                onMouseLeave={() =>
                  setOpenGroup((cur) => (cur === item.label ? null : cur))
                }
              >
                <button
                  type="button"
                  className={`nav-link nav-group-trigger ${
                    item.children[0] && isActivePath(pathname, item.children[0].href)
                      ? "is-active"
                      : ""
                  }`}
                  aria-expanded={openGroup === item.label}
                  aria-haspopup="true"
                  onClick={() =>
                    setOpenGroup((cur) =>
                      cur === item.label ? null : item.label,
                    )
                  }
                >
                  {item.label}
                  <span
                    className={`nav-caret ${openGroup === item.label ? "is-open" : ""}`}
                  >
                    <ChevronDownIcon />
                  </span>
                </button>

                <div
                  className={`nav-dropdown ${openGroup === item.label ? "is-open" : ""}`}
                  role="region"
                  aria-label={item.label}
                >
                  <div className="nav-dropdown-list">
                    {item.children.map((child) => (
                      <Link
                        key={child.href ?? child.label}
                        // sanitizeHref rejects javascript: / data: URIs.
                        href={sanitizeHref(child.href) ?? `/${locale}`}
                        className="nav-dropdown-link"
                        onClick={() => setOpenGroup(null)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : item.cta ? (
              <Link
                key={item.href ?? item.label}
                href={sanitizeHref(item.href) ?? `/${locale}`}
                className="nav-cta"
              >
                {item.label}
              </Link>
            ) : (
              <Link
                key={item.href ?? item.label}
                href={sanitizeHref(item.href) ?? `/${locale}`}
                className={`nav-link ${isActivePath(pathname, item.href) ? "is-active" : ""}`}
              >
                {item.label}
              </Link>
            ),
          )}

          {/* Locale switcher — implemented as a plain Next.js Link (no form,
              no POST), so no CSRF protection is required. */}
          <Link
            href={localeSwitchHref}
            className="nav-lang"
            aria-label={`${copy.switchLocaleLabel} ${copy.alternateLocaleName[alternateLocale]}`}
          >
            {localeSwitchLabel}
          </Link>
        </nav>
      </div>

      {/* ── Mobile navigation ───────────────────────────────────────── */}
      <div
        id="mobile-nav"
        className={`mobile-nav-shell ${mobileOpen ? "is-open" : ""}`}
        aria-hidden={!mobileOpen}
      >
        <nav
          className="container mobile-nav"
          aria-label={copy.mobileNavigationLabel}
        >
          {items.map((item) =>
            hasChildren(item) ? (
              <div key={item.label} className="mobile-nav-group">
                <button
                  type="button"
                  className={`mobile-nav-link mobile-nav-trigger ${
                    item.children[0] && isActivePath(pathname, item.children[0].href)
                      ? "is-active"
                      : ""
                  }`}
                  aria-expanded={openMobileGroup === item.label}
                  aria-haspopup="true"
                  onClick={() =>
                    setOpenMobileGroup((cur) =>
                      cur === item.label ? null : item.label,
                    )
                  }
                >
                  {item.label}
                  <span
                    className={`nav-caret ${openMobileGroup === item.label ? "is-open" : ""}`}
                  >
                    <ChevronDownIcon />
                  </span>
                </button>

                <div
                  className={`mobile-nav-children ${openMobileGroup === item.label ? "is-open" : ""}`}
                >
                  {item.children.map((child) => (
                    <Link
                      key={child.href ?? child.label}
                      href={sanitizeHref(child.href) ?? `/${locale}`}
                      className="mobile-nav-sublink"
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : item.cta ? (
              <Link
                key={item.href ?? item.label}
                href={sanitizeHref(item.href) ?? `/${locale}`}
                className="nav-cta mobile-nav-cta"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ) : (
              <Link
                key={item.href ?? item.label}
                href={sanitizeHref(item.href) ?? `/${locale}`}
                className={`mobile-nav-link ${isActivePath(pathname, item.href) ? "is-active" : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ),
          )}

          <Link
            href={localeSwitchHref}
            className="mobile-nav-link mobile-nav-lang"
            onClick={() => setMobileOpen(false)}
          >
            {copy.mobileLocaleLabel[alternateLocale]}
          </Link>
        </nav>
      </div>
    </header>
  );
}
