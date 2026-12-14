import type { Locale } from '@/lib/i18n';
import { messages } from '@/content/translations';
import { Header } from '@/components/layout/Header';
import { Hero } from './Hero';
import { Work } from './Work';
import { About } from './About';
import { Experience } from './Experience';
import { Toolkit } from './Toolkit';
import { Contact } from './Contact';

export function PortfolioPage({ locale }: { locale: Locale }) {
  return <><a className="skip-link" href="#main">{messages[locale].skip}</a><Header locale={locale} /><main id="main"><Hero locale={locale} /><Work locale={locale} /><About locale={locale} /><Experience locale={locale} /><Toolkit locale={locale} /></main><Contact locale={locale} /></>;
}
