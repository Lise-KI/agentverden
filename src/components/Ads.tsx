/* eslint-disable @next/next/no-img-element -- annonsebildene ligger i public/annonser/ og trenger <picture> for egne mobilbilder */
import Link from "next/link";
import { AD_LABEL, BANNER_SIZE, ads } from "@/data/sponsors";
import type { Lang } from "@/i18n/lang";

// Én komponent per annonseplass. En plass som ikke er solgt, viser ingenting.
// preview=true viser en tom, merket plass i stedet (bare på /sponsor/plasser/).
// Solgte plasser merkes alltid, og lenkene har rel="sponsored".

const REL = "sponsored noopener";

export function AdBanner({ slot, lang, preview = false }: { slot: "topp" | "midt"; lang: Lang; preview?: boolean }) {
  const l = AD_LABEL[lang];
  const ad = ads[slot];
  const size = BANNER_SIZE[slot];
  if (!ad && !preview) return null;
  return (
    <aside className={`ad ad--${slot}`} id={`annonse-${slot}`} aria-label={l.ad}>
      <span className="ad__label">{ad ? `${l.adFrom} ${ad.firm}` : l.ad}</span>
      {ad ? (
        <a className="ad__link" href={ad.href} rel={REL} target="_blank">
          <picture>
            {ad.imageMobile && <source media="(max-width: 40rem)" srcSet={ad.imageMobile} />}
            <img src={ad.image} alt={ad.alt} />
          </picture>
        </a>
      ) : (
        <div className="ad__slot">
          <span>
            {l.slot} «{slot}»
          </span>
          <small>
            {size.desktop} {l.desktop}, {size.mobile} {l.mobile}
          </small>
        </div>
      )}
    </aside>
  );
}

const SAMPLE = {
  no: { firm: "Partnernavn", topic: "Plass for partner", title: "Sponset eksempel: verktøyet ditt i bruk", text: "Samme format som de andre eksemplene, alltid merket som annonse.", tool: "Ditt verktøy" },
  en: { firm: "Partner name", topic: "Partner spot", title: "Sponsored example: your tool in use", text: "The same format as our examples, always marked as an ad.", tool: "Your tool" },
};

// Et kort i listen «Nyeste eksempler». Rendres som <li> i .cards.
export function SponsoredExampleCard({ lang, preview = false }: { lang: Lang; preview?: boolean }) {
  const l = AD_LABEL[lang];
  const ad = ads.sponsetEksempel ?? (preview ? { ...SAMPLE[lang], href: "/sponsor/#sponset-eksempel" } : null);
  if (!ad) return null;
  const sold = Boolean(ads.sponsetEksempel);
  return (
    <li style={{ display: "grid" }}>
      <article className="card card--ad" id="annonse-sponset-eksempel">
        <p className="card__topic">
          <span className="tag">{l.ad}</span>
          <span>{ad.topic}</span>
        </p>
        <h3>
          {sold ? (
            <a href={ad.href} rel={REL} target="_blank">
              {ad.title}
            </a>
          ) : (
            <Link href={ad.href}>{ad.title}</Link>
          )}
        </h3>
        <p className="card__desc">{ad.text}</p>
        <div className="card__meta">
          <span className="card__agent">{ad.tool}</span>
          <span>{ad.firm}</span>
        </div>
      </article>
    </li>
  );
}

export function PartnerRow({ lang, preview = false }: { lang: Lang; preview?: boolean }) {
  const l = AD_LABEL[lang];
  if (ads.partnere.length === 0 && !preview) return null;
  return (
    <section className="home-section ad-partners" id="annonse-partnere" aria-labelledby="partnere">
      <div className="home-section__head">
        <h2 id="partnere">{l.partners}</h2>
        {lang === "no" && <Link href="/sponsor">Annonser hos oss</Link>}
      </div>
      <ul>
        {ads.partnere.length > 0
          ? ads.partnere.map((p) => (
              <li key={p.firm}>
                <a href={p.href} rel={REL} target="_blank">
                  <img src={p.logo} alt={p.firm} />
                </a>
              </li>
            ))
          : [1, 2, 3].map((n) => (
              <li key={n} className="ad-partners__slot">
                Logo
              </li>
            ))}
      </ul>
    </section>
  );
}

// Feltet nederst i skjermbildet, på alle sider.
export function SponsorBar({ lang, preview = false }: { lang: Lang; preview?: boolean }) {
  const l = AD_LABEL[lang];
  const ad = ads.sponsorfelt;
  if (!ad && !preview) return null;
  return (
    <aside className="ad-bar" id="annonse-sponsorfelt" aria-label={l.bar}>
      <div className="container ad-bar__inner">
        <span className="tag">{l.bar}</span>
        {ad ? (
          <a href={ad.href} rel={REL} target="_blank">
            {ad.logo && <img src={ad.logo} alt="" width={24} height={24} />}
            <strong>{ad.firm}</strong> <span>{ad.line}</span>
          </a>
        ) : (
          <span className="ad-bar__slot">
            {l.slot} «sponsorfelt»: logo og én setning
          </span>
        )}
      </div>
    </aside>
  );
}
