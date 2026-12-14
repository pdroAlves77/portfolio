import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/contact';

export default function robots(): MetadataRoute.Robots {
  const base = siteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  const publicSite = !!base && process.env.NEXT_PUBLIC_SITE_INDEXABLE === 'true';
  return { rules: { userAgent: '*', ...(publicSite ? { allow: '/' } : { disallow: '/' }) }, ...(publicSite && base ? { sitemap: new URL('/sitemap.xml', base).href } : {}) };
}
