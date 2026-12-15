import Image from 'next/image';
import { messages } from '@/content/translations';
import type { Locale } from '@/lib/i18n';
import type { Project } from '@/content/projects';
import { ExternalLink } from '@/components/ui/ExternalLink';

function ProjectStack({ label, technologies, showLabel = false }: {
  label: string; technologies: readonly string[]; showLabel?: boolean;
}) {
  return <>
    {showLabel && <h4 className="eyebrow project-stack-label">{label}</h4>}
    <ul className="tag-list" aria-label={label}>{technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
  </>;
}

export function ProjectCard({ project, index, locale }: { project: Project; index: number; locale: Locale }) {
  const t = messages[locale];
  return <article className="project" aria-labelledby={`project-${project.slug}`}>
    <header className="project-heading"><div><p className="eyebrow">{project.category}</p><h3 id={`project-${project.slug}`}>{project.title}.</h3></div><span className="eyebrow">/ {String(index + 1).padStart(2, '0')}</span></header>
    <div className="project-grid">
      <figure className={`project-visual ${index % 2 ? 'project-visual-dark' : ''}`}>
        <Image src={project.visual} alt={project.visualAlt} width={720} height={450} sizes="(max-width: 760px) 92vw, 52vw" unoptimized />
        <figcaption>{project.visualLabel}</figcaption>
      </figure>
      <div className="project-copy"><p className="project-status">{project.status}</p><p>{project.description}</p>
        {project.features && <ul className="feature-list">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>}
        {project.localBackendStack && <ProjectStack technologies={project.localBackendStack} label={t.localBackend} showLabel />}
        <ProjectStack technologies={project.stack} label={project.demoUrl ? t.demoStack : t.projectStack} showLabel={!!project.demoUrl} />
        {(project.demoUrl || project.repository) && <div className="project-actions">
          {project.demoUrl && <ExternalLink href={project.demoUrl} className="button">{t.openDemo}</ExternalLink>}
          {project.repository && <ExternalLink href={project.repository}>{t.source}</ExternalLink>}
        </div>}
      </div>
    </div>
  </article>;
}
