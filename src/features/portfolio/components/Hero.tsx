import { profile, profileCopy } from '@/content/profile';
import { messages } from '@/content/translations';
import type { Locale } from '@/lib/i18n';
import { Arrow } from '@/components/ui/Arrow';
import { ExternalLink } from '@/components/ui/ExternalLink';

export function Hero({ locale }: { locale: Locale }) {
  const copy = profileCopy[locale];
  const t = messages[locale];
  const [firstName, ...surnames] = profile.name.split(' ');
  return <section id="home" className="shell hero" aria-labelledby="hero-heading">
    <p className="eyebrow hero-kicker"><span className="status-dot" aria-hidden="true" />{t.heroKicker}</p>
    <h1 id="hero-heading"><span>{firstName}</span><span>{surnames.join(' ')}<span className="hero-period">.</span></span></h1>
    <div className="hero-bottom">
      <div><p className="hero-role">{copy.role}.</p><p className="eyebrow location">{copy.location}</p></div>
      <div><p className="hero-description">{copy.introduction}</p><div className="hero-actions"><a className="button" href="#work">{t.explore} <Arrow direction="down" /></a><ExternalLink href={profile.github}>GitHub</ExternalLink></div></div>
    </div>
    <div className="hero-index" aria-label={t.interestsLabel}>{t.interests.map((interest, i) => <span key={interest}>0{i + 1} / {interest}</span>)}</div>
  </section>;
}
