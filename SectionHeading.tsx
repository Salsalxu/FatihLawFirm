import type { ReactNode } from 'react';

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: Props) {
  const centered = align === 'center';
  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && (
        <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-gold">
          {!centered && <span className="h-px w-8 bg-gold/60" aria-hidden="true" />}
          {eyebrow}
          {centered && <span className="sr-only">—</span>}
        </p>
      )}
      <h2 className="mt-3 font-display text-3xl font-semibold uppercase leading-tight text-cream sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted">{description}</p>
      )}
    </div>
  );
}
