import { Cookie } from 'lucide-react';

/** Infinite horizontal ticker. Pure CSS, paused for reduced-motion users. */
export function Marquee({ items, className = '' }: { items: string[]; className?: string }) {
  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 animate-marquee items-center gap-8 pr-8 motion-reduce:animate-none"
    >
      {items.map((item) => (
        <li key={item} className="flex items-center gap-8 whitespace-nowrap">
          <span>{item}</span>
          <Cookie className="size-6 shrink-0" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className={`flex overflow-hidden ${className}`}>
      {row(false)}
      {row(true)}
    </div>
  );
}
