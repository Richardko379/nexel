import React from 'react';
import { Mark } from './Mark';
import { useT } from './i18n';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { Container, Photo, Reveal } from './ui';
import { btn, useGoTo } from './lib';

export const Hero: React.FC = () => {
  const c = useT().hero;
  const goTo = useGoTo();
  const link = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    goTo(id);
  };

  return (
    <>
      <section
        aria-labelledby="v3-hero-title"
        className="v3-dark v3-hero v3-hero-in relative flex flex-col overflow-hidden text-white lg:min-h-[100svh]"
      >
        <div aria-hidden="true" className="v3-dust pointer-events-none absolute inset-0" />

        <div className="relative flex flex-1 flex-col items-center justify-center px-5 pb-12 pt-[104px] text-center sm:px-8 sm:pb-16 sm:pt-[128px] lg:pb-10 lg:pt-[104px]">
          {/* Znak N, jeho odraz a horizont */}
          <div className="relative flex flex-col items-center">
            <div className="v3-float">
              <div className="v3-mark-glow h-24 w-24 sm:h-32 sm:w-32 lg:h-36 lg:w-36" role="img" aria-label={c.markLabel}>
                <Mark draw strokeWidth={8} className="v3-mark h-full w-full" />
              </div>
            </div>
            <div aria-hidden="true" className="v3-reflection pointer-events-none mt-1 h-12 w-24 overflow-hidden opacity-[0.18] sm:h-16 sm:w-32 lg:w-36">
              <Mark strokeWidth={8} className="h-24 w-24 -scale-y-100 blur-[1.5px] sm:h-32 sm:w-32 lg:h-36 lg:w-36" />
            </div>
            <div aria-hidden="true" className="v3-horizon-wrap pointer-events-none absolute left-1/2 top-[calc(100%-2.4rem)] w-[min(1100px,140vw)] -translate-x-1/2 sm:top-[calc(100%-3.25rem)]">
              <div className="v3-horizon-glow absolute inset-x-[15%] -top-[13px]" />
              <div className="v3-horizon relative overflow-visible">
                <span className="v3-beam absolute" />
              </div>
            </div>
          </div>

          <h1
            id="v3-hero-title"
            className="v3-display v3-up mt-12 max-w-[16ch] text-[1.95rem] min-[400px]:text-[2.4rem] sm:mt-14 sm:text-[3.6rem] lg:text-[4.6rem] xl:text-[5.1rem]"
            style={{ '--d': '700ms' } as React.CSSProperties}
          >
            {c.title}
          </h1>
          <p
            className="v3-up mt-6 max-w-[36rem] text-[1.1rem] leading-relaxed text-white/70 sm:text-[1.2rem]"
            style={{ '--d': '820ms' } as React.CSSProperties}
          >
            {c.sub}
          </p>
          <div
            className="v3-up mt-9 flex w-full max-w-[22rem] flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row"
            style={{ '--d': '920ms' } as React.CSSProperties}
          >
            <a href={`#${c.primary.target}`} onClick={link(c.primary.target)} className={btn('primary-dark', 'v3-nudge w-full sm:w-auto')}>
              {c.primary.label} <ArrowRight size={18} aria-hidden="true" className="v3-arrow" />
            </a>
            <a href={`#${c.secondary.target}`} onClick={link(c.secondary.target)} className={btn('outline-dark', 'w-full sm:w-auto')}>
              {c.secondary.label}
            </a>
          </div>
        </div>

        {/* Fakty na spodku úvodu */}
        <Container className="relative pb-8">
          <a
            href={`#${c.next.target}`}
            onClick={link(c.next.target)}
            className="v3-up mx-auto hidden w-fit items-center gap-2 text-[0.9rem] text-white/55 transition-colors hover:text-white lg:flex"
            style={{ '--d': '1100ms' } as React.CSSProperties}
          >
            {c.next.label} <ArrowDown size={16} aria-hidden="true" />
          </a>
        </Container>
      </section>

      {/* Široká fotka zo stavby: odkryje sa pri skrolovaní */}
      <section aria-label={c.photo.label} className="v3-dark bg-t3-hero pb-20 text-white lg:pb-28">
        <Container>
          <Reveal as="figure" kind="clip" className="overflow-hidden rounded-[6px]">
            <Photo
              src={c.photo.src}
              alt={c.photo.alt}
              sizes="(min-width: 1344px) 1248px, 94vw"
              widths={[640, 960, 1400, 1900]}
              className={`aspect-[16/10] w-full sm:aspect-[2/1] lg:aspect-[3/1] ${c.photo.position ?? 'object-center'}`}
            />
          </Reveal>
          <Reveal className="mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 text-[0.9rem] text-white/55" delay={150}>
            <span>{c.photo.caption}</span>
            <span className="v3-num">{c.photo.meta}</span>
          </Reveal>
        </Container>
      </section>
    </>
  );
};
