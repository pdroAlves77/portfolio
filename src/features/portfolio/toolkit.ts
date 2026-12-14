import { existsSync } from 'node:fs';
import { join } from 'node:path';
import data from '@/content/toolkit.json';
import type { TechnologyGroup } from './model';

/** Resolve local assets before handing serializable data to the client. */
export function getToolkit(): readonly TechnologyGroup[] {
  return (data as readonly TechnologyGroup[]).map(group => ({
    ...group,
    technologies: group.technologies.map(technology => {
      const exists = existsSync(join(process.cwd(), 'public', technology.icon.slice(1)));
      return !exists && technology.fallback
        ? { ...technology, icon: technology.fallback, isPlaceholder: true }
        : technology;
    }),
  }));
}
