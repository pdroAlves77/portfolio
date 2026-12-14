import { getProjects } from '@/content/projects';
import { messages } from '@/content/translations';
import type { Locale } from '@/lib/i18n';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProjectCard } from './ProjectCard';

export function Work({ locale }: { locale: Locale }) {
  const projects = getProjects(locale);
  const t = messages[locale];
  return <section className="shell section" id="work" aria-labelledby="work-heading">
    <SectionHeading id="work-heading" index="01" label={t.workLabel} aside={`${t.index} [${String(projects.length).padStart(2, '0')}]`}>{t.workTitle}</SectionHeading>
    {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} locale={locale} />)}
  </section>;
}
