import { SectionHeading } from '@/components/ui/SectionHeading';
import { messages } from '@/content/translations';
import type { Locale } from '@/lib/i18n';
import { getToolkit } from '../toolkit';
import { ToolkitTabs } from './ToolkitTabs';

export function Toolkit({ locale }: { locale: Locale }) {
  const t = messages[locale];
  const groups = getToolkit().map(group => ({ ...group, title: (t.groups as Readonly<Record<string, string>>)[group.id] ?? group.title }));
  return <section className="shell section toolkit" id="stack" aria-labelledby="stack-heading">
    <SectionHeading id="stack-heading" index="03" label={t.toolkitLabel}>{t.toolkitTitle}</SectionHeading>
    <p className="toolkit-intro">{t.toolkitIntro}</p>
    <ToolkitTabs groups={groups} label={t.technologyCategories} placeholderLabel={t.placeholderIcon} />
  </section>;
}
