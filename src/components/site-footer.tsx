import Link from "next/link";
import { getNavigationDataSafe, getSchoolProfilePageDataSafe } from "@/lib/api";
import { getFooterCopy, localizeNavigationItems, type Locale } from "@/lib/i18n";
import { sanitizeEmailAddress, sanitizeExternalUrl, sanitizePhoneNumber } from "@/lib/urls";

const socialLabels: Record<string, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  youtube: "YouTube",
  tiktok: "TikTok",
  x: "X",
};

export async function SiteFooter({
  lang,
}: {
  lang: Locale;
}) {
  const [{ profile }, navigation] = await Promise.all([getSchoolProfilePageDataSafe(undefined, lang), getNavigationDataSafe()]);
  const socialEntries = Object.entries(profile.social_media ?? {}).filter(([, value]) => Boolean(value));
  const copy = getFooterCopy(lang);
  const localizedFooterLinks = localizeNavigationItems(navigation.items, lang).flatMap((item) =>
    item.children?.length ? item.children : [item],
  );
  const safePhone = sanitizePhoneNumber(profile.phone);
  const safeEmail = sanitizeEmailAddress(profile.email);

  return (
    <footer className="site-footer">
      <div className="header-accent" />
      <div className="container footer-grid">
        <section className="footer-block">
          <div className="brand brand-lockup footer-brand">
            <span>
              <strong>{profile.school_name}</strong>
              <small>{copy.tagline}</small>
            </span>
          </div>
          <p>{copy.description}</p>
        </section>

        <section className="footer-block">
          <h2>{copy.navigationTitle}</h2>
          <div className="footer-links">
            {localizedFooterLinks.filter((link) => link.href).map((link, index) => (
              <Link key={`${link.href}-${index}`} href={link.href ?? `/${lang}`} className="footer-link">
                {link.label}
              </Link>
            ))}
          </div>
        </section>

        <section className="footer-block">
          <h2>{copy.contactTitle}</h2>
          <div className="footer-contact-list">
            <p>{profile.address}</p>
            {safePhone ? (
              <a href={`tel:${safePhone}`} className="footer-link">
                {profile.phone}
              </a>
            ) : null}
            {safeEmail ? (
              <a href={`mailto:${safeEmail}`} className="footer-link">
                {profile.email}
              </a>
            ) : null}
          </div>
        </section>

        <section className="footer-block">
          <h2>{copy.channelsTitle}</h2>
          <div className="footer-links">
            {socialEntries.length ? (
              socialEntries.flatMap(([key, value]) => {
                const safeUrl = sanitizeExternalUrl(value);

                return safeUrl
                  ? [
                      <a key={key} href={safeUrl} target="_blank" rel="noopener noreferrer external" className="footer-link">
                        {socialLabels[key] ?? key}
                      </a>,
                    ]
                  : [];
              })
            ) : (
              <p>{copy.noSocialText}</p>
            )}
          </div>
        </section>
      </div>

      <div className="container footer-bottom">
        <p>{copy.bottomText}</p>
      </div>
    </footer>
  );
}
