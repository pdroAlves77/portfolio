import { profile } from '@/content/profile';
import { messages, sectionIds } from '@/content/translations';
import type { Locale } from '@/lib/i18n';
import { LanguageSwitcher } from './LanguageSwitcher';
import { InteractiveHeader } from './InteractiveHeader';

export function Header({ locale }: { locale: Locale }) {
  const t = messages[locale];
  const links = sectionIds.map((id, i) => ({ id, label: t.nav[i] }));
  return <InteractiveHeader links={links} contactLabel={t.contact} mainNav={t.mainNav} sectionNav={t.sectionNav}
    brand={<a href="#home" className="brand" aria-label={t.homeLabel}>{profile.handle}</a>}
    languageSwitcher={<LanguageSwitcher locale={locale} label={t.language} />} />;
}
