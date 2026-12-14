import Image from 'next/image';
import type { Technology } from '../model';

export function TechnologyIcon({ technology, placeholderLabel }: { technology: Technology; placeholderLabel: string }) {
  return <li className="technology">
    <span className="technology-mark" title={technology.isPlaceholder ? placeholderLabel : undefined}>
      <Image src={technology.icon} width={52} height={52} alt="" unoptimized />
    </span>
    <span className="technology-name">{technology.name}</span>
  </li>;
}
