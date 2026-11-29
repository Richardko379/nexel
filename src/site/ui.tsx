import React from 'react';
import { cld } from './lib';

export const Container: React.FC<{ className?: string; children: React.ReactNode }> = ({ className = '', children }) => (
  <div className={`mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>
);

interface PhotoProps {
  src: string;
  alt: string;
  sizes: string;
  widths?: number[];
  className?: string;
  eager?: boolean;
}

export const Photo: React.FC<PhotoProps> = ({ src, alt, sizes, widths = [480, 800, 1200, 1600], className = '', eager }) => (
  <img
    src={cld(src, widths[Math.min(1, widths.length - 1)])}
    srcSet={Array.from(new Map(widths.map((w) => [cld(src, w), w])).entries()).map(([u, w]) => `${u} ${w}w`).join(', ')}
    sizes={sizes}
    alt={alt}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
    decoding="async"
    draggable={false}
    className={`block bg-t3-ph object-cover ${className}`}
  />
);

export const Bullet: React.FC<{ children: React.ReactNode; dark?: boolean }> = ({ children, dark }) => (
  <li className="flex gap-3 leading-snug">
    <svg viewBox="0 0 16 16" className={`mt-[0.2em] h-4 w-4 shrink-0 ${dark ? 'text-white' : 'text-t3-accent'}`} aria-hidden="true">
      <path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <span>{children}</span>
  </li>
);

type RevealKind = 'up' | 'clip' | 'line';

interface RevealProps {
  as?: 'div' | 'li' | 'figure' | 'span' | 'h2' | 'p' | 'ul';
  kind?: RevealKind;
  delay?: number;
  className?: string;
  children?: React.ReactNode;
}

// Prvok sa raz odkryje, keď vojde do zobrazenia (pohyb rieši CSS v site.css).
export const Reveal: React.FC<RevealProps> = ({ as = 'div', kind = 'up', delay = 0, className = '', children }) => {
  const ref = React.useRef<HTMLElement>(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      el.dataset.in = '';
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.dataset.in = '';
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const Tag = as as React.ElementType;
  return (
    <Tag
      ref={ref}
      data-reveal={kind === 'up' ? '' : kind}
      style={delay ? ({ '--d': `${delay}ms` } as React.CSSProperties) : undefined}
      className={className}
    >
      {children}
    </Tag>
  );
};
