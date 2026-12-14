'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { Arrow } from '@/components/ui/Arrow';
import { useScrollVisibility } from './useScrollVisibility';

type Link = { id: string; label: string };

export function InteractiveHeader({ brand, languageSwitcher, links, contactLabel, mainNav, sectionNav }: {
  brand: ReactNode; languageSwitcher: ReactNode; links: Link[]; contactLabel: string; mainNav: string; sectionNav: string;
}) {
  const visible = useScrollVisibility();
  const [active, setActive] = useState('');

  useEffect(() => {
    const sections = ['home', ...links.map(link => link.id), 'contact']
      .map(id => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(([{ rootBounds }]) => {
      if (!rootBounds) return;
      // The short footer may never reach the top of the observation area.
      // Keep it active near the end, including a small scroll up to reveal the header.
      const current = sections.findLast(section => {
        const { top, bottom } = section.getBoundingClientRect();
        return top < rootBounds.top || (section.id === 'contact' && bottom <= rootBounds.bottom);
      });
      setActive(current?.id ?? 'home');
    }, { rootMargin: '-35% 0px 5%', threshold: [0, 1] });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [links]);

  const navLinks = links.map(link => <a key={link.id} href={`#${link.id}`} aria-current={active === link.id ? 'location' : undefined}>{link.label}</a>);

  return <header className={`site-header${visible ? '' : ' site-header-hidden'}`} data-active-section={active}>
    <div className="shell header-inner">
      {brand}
      <nav className="desktop-nav" aria-label={mainNav}>{navLinks}</nav>
      <div className="header-actions">{languageSwitcher}<a href="#contact" className="button button-small header-contact" aria-current={active === 'contact' ? 'location' : undefined}>{contactLabel} <Arrow /></a></div>
    </div>
    <nav className="mobile-nav shell" aria-label={sectionNav}>{navLinks}<a className="mobile-contact" href="#contact" aria-current={active === 'contact' ? 'location' : undefined}>{contactLabel}</a></nav>
  </header>;
}
