"use client";

import { useRef, useState, type KeyboardEvent } from 'react';
import { nextTabIndex } from '@/lib/tab-navigation';
import { Arrow } from '@/components/ui/Arrow';
import type { TechnologyGroup } from '../model';
import { TechnologyIcon } from './TechnologyIcon';

export function ToolkitTabs({ groups, label, placeholderLabel }: { groups: readonly TechnologyGroup[]; label: string; placeholderLabel: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  if (groups.length === 0) return null;

  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = nextTabIndex(event.key, index, groups.length);
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return <div className="toolkit-layout">
    <div className="toolkit-tabs" role="tablist" aria-label={label} aria-orientation="vertical">
      {groups.map((group, index) => <button key={group.id} type="button" id={`tab-${group.id}`} role="tab" aria-controls={`panel-${group.id}`} aria-selected={active === index} tabIndex={active === index ? 0 : -1} ref={element => { tabs.current[index] = element; }} onClick={() => setActive(index)} onKeyDown={event => handleKey(event, index)}>{group.title}<Arrow /></button>)}
    </div>
    <div className="toolkit-panels">{groups.map((group, index) => <section key={group.id} id={`panel-${group.id}`} role="tabpanel" aria-labelledby={`tab-${group.id}`} hidden={active !== index} tabIndex={0}>
      <h3>{group.title}</h3><ul className="technology-grid">{group.technologies.map(technology => <TechnologyIcon key={technology.id} technology={technology} placeholderLabel={placeholderLabel} />)}</ul>
    </section>)}</div>
  </div>;
}
