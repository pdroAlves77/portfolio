import { profileCopy } from '@/content/profile';
import { messages } from '@/content/translations';
import type { Locale } from '@/lib/i18n';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function About({ locale }: { locale: Locale }) {
  const copy = profileCopy[locale];
  const t = messages[locale];
  return <section className="about-section" id="about" aria-labelledby="about-heading"><div className="shell section about-grid">
    <SectionHeading id="about-heading" index="02" label={t.aboutLabel}>{t.aboutTitle[0]}<br />{t.aboutTitle[1]}</SectionHeading>
    <div className="about-copy"><p className="about-statement">{copy.aboutHeading}</p>{copy.about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
  </div></section>;
}
