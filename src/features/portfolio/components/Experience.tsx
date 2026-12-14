import { profile, profileCopy } from '@/content/profile';
import { messages } from '@/content/translations';
import type { Locale } from '@/lib/i18n';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function Experience({ locale }: { locale: Locale }) {
  const experience = profileCopy[locale].experience;
  const t = messages[locale];
  return <section className="shell section" id="experience" aria-labelledby="experience-heading">
    <SectionHeading id="experience-heading" index="02" label={t.experienceLabel}>{t.experienceTitle}</SectionHeading>
    <article className="experience-grid">
      <div><h3>{profile.company}</h3><p className="eyebrow">{experience.client}</p></div>
      <div>
        <h3>{experience.title}</h3><p className="experience-summary">{experience.summary}</p>
        <ul className="feature-list experience-contributions">{experience.contributions.map(item => <li key={item}>{item}</li>)}</ul>
        <div className="experience-stack"><h4>{experience.stackLabel}</h4><ul className="tag-list" aria-label={experience.stackLabel}>{profile.professionalStack.map(tech => <li key={tech}>{tech}</li>)}</ul></div>
        <div className="experience-environment"><h4>{experience.environmentLabel}</h4><p>{experience.environmentNote}</p><ul className="tag-list" aria-label={experience.environmentLabel}>{profile.environmentStack.map(tech => <li key={tech}>{tech}</li>)}</ul></div>
      </div>
    </article>
  </section>;
}
