import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { profile, profileCopy } from '@/content/profile';
import { siteUrl } from '@/lib/contact';
import { isLocale, locales, localePath } from '@/lib/i18n';
import '../globals.css';

type Props = { children: ReactNode; params: Promise<{ locale: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return locales.map(locale => ({ locale })); }

export async function generateMetadata({ params }: Pick<Props, 'params'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = profileCopy[locale];
  const base = siteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  const indexable = process.env.NEXT_PUBLIC_SITE_INDEXABLE === 'true' && !!base;
  const title = `${profile.name} — ${copy.role}`;
  const path = localePath(locale);
  return {
    title, description: copy.description,
    ...(base ? { metadataBase: base, alternates: { canonical: path, languages: { en: '/en', 'pt-BR': '/pt-BR', 'x-default': '/en' } } } : {}),
    openGraph: { title, description: copy.description, type: 'website', locale: locale === 'en' ? 'en_US' : 'pt_BR', alternateLocale: [locale === 'en' ? 'pt_BR' : 'en_US'], ...(base ? { url: new URL(path, base) } : {}) },
    robots: { index: indexable, follow: indexable },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <html lang={locale}><body>{children}</body></html>;
}
