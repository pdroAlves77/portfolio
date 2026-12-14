import { notFound } from 'next/navigation';
import { PortfolioPage } from '@/features/portfolio/components/PortfolioPage';
import { isLocale } from '@/lib/i18n';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <PortfolioPage locale={locale} />;
}
