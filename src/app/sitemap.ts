import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/contact';
import { locales, localePath } from '@/lib/i18n';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  if (!base || process.env.NEXT_PUBLIC_SITE_INDEXABLE !== 'true') return [];
  const languages = Object.fromEntries(locales.map(locale => [locale, new URL(localePath(locale), base).href]));
  return locales.map(locale => ({ url: languages[locale], alternates: { languages } }));
}
