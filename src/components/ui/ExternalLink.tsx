import type { ReactNode } from 'react';
import { Arrow } from './Arrow';

export function ExternalLink({ href, children, className = 'text-link' }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}<Arrow /></a>;
}
