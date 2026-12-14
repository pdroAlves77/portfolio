import type { ReactNode } from 'react';

interface Props { id: string; index: string; label: string; children: ReactNode; aside?: ReactNode }

export function SectionHeading({ id, index, label, children, aside }: Props) {
  return <header className="section-heading">
    <div><p className="eyebrow">{index} / {label}</p><h2 id={id}>{children}</h2></div>
    {aside && <span className="section-aside">{aside}</span>}
  </header>;
}
