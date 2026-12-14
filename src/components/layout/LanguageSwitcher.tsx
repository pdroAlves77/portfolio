'use client';

import type { MouseEvent } from 'react';
import { locales, localePath, type Locale } from '@/lib/i18n';

const labels = { en: 'EN', 'pt-BR': 'PT-BR' } as const;
const names = { en: 'English', 'pt-BR': 'Português (Brasil)' } as const;

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  function switchLocale(event: MouseEvent<HTMLAnchorElement>, next: Locale) {
    if (next === locale || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    // Keep the native link navigation, including the current query and section.
    event.currentTarget.search = window.location.search;
    event.currentTarget.hash = window.location.hash;
  }
  return <nav className="language-switch" aria-label={label}>
    {locales.map(value => <a key={value} href={localePath(value)} hrefLang={value} lang={value} aria-label={names[value]} aria-current={value === locale ? 'page' : undefined} onClick={event => switchLocale(event, value)}>{labels[value]}</a>)}
  </nav>;
}
