import Image from 'next/image';
import { Arrow } from '@/components/ui/Arrow';
import { contactEmail } from '@/lib/contact';
import { messages } from '@/content/translations';
import type { Locale } from '@/lib/i18n';
import { profile } from '@/content/profile';

interface ContactItem { label: string; description: string; icon: string; href?: string }

function ContactRow({ item }: { item: ContactItem }) {
  const content = <><span className="contact-icon"><Image src={item.icon} alt="" width={23} height={23} unoptimized /></span><span><strong>{item.label}</strong><span className="contact-detail">{item.description}</span></span>{item.href && <Arrow />}</>;
  if (!item.href) return <div className="contact-row contact-unconfigured">{content}</div>;
  const external = item.href.startsWith('https://');
  return <a className="contact-row" href={item.href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{content}</a>;
}

export function Contact({ locale }: { locale: Locale }) {
  const t = messages[locale];
  const email = contactEmail(process.env.NEXT_PUBLIC_CONTACT_EMAIL);
  const contacts: ContactItem[] = [
    { label: t.email, description: email ?? t.emailUnconfigured, icon: '/brands/mail.svg', ...(email ? { href: `mailto:${email}` } : {}) },
    { label: 'LinkedIn', description: profile.handle, icon: '/brands/linkedin.svg', href: profile.linkedin },
    { label: 'GitHub', description: profile.handle, icon: '/brands/github-white.svg', href: profile.github },
  ];
  return <footer id="contact" className="contact-section" aria-labelledby="contact-heading"><div className="shell section contact-inner"><p className="eyebrow">05 / {t.contact}</p><h2 id="contact-heading">{t.contactTitle[0]}<br />{t.contactTitle[1]}</h2><p className="contact-intro">{t.contactIntro}</p><div className="contact-list">{contacts.map(item => <ContactRow key={item.label} item={item} />)}</div><div className="footer-bottom"><span>© {new Date().getFullYear()} {profile.name} / {profile.handle}</span><a href="#home">{t.backToTop} <Arrow direction="up" /></a></div></div></footer>;
}
