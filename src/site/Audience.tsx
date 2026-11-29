import React from 'react';
import { Container, Photo, Bullet, Reveal } from './ui';
import { useT } from './i18n';

export const Audience: React.FC = () => {
  const t = useT().audience;
  return (
  <section id="pre-koho" aria-labelledby="pre-koho-title" className="bg-t3-paper py-20 lg:py-28">
    <Container>
      <Reveal>
        <h2 id="pre-koho-title" className="v3-display max-w-[18ch] text-[2.4rem] sm:text-[3.2rem] lg:text-[3.8rem]">
          {t.title}
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-px overflow-hidden rounded-[6px] bg-t3-line md:grid-cols-2 lg:mt-16">
        {t.groups.map((g, i) => (
          <article key={g.id} aria-labelledby={`v3-${g.id}`} className="flex flex-col bg-t3-paper">
            <Reveal as="figure" kind="clip" delay={i * 140} className="overflow-hidden">
              <Photo
                src={g.photo}
                alt={g.alt}
                sizes="(min-width: 1024px) 46vw, 92vw"
                widths={[500, 800, 1200]}
                className={`aspect-[16/10] w-full ${g.position}`}
              />
              <figcaption className="sr-only">{g.caption}</figcaption>
            </Reveal>
            <Reveal delay={i * 140 + 140} className="flex flex-1 flex-col pb-10 pt-7 sm:px-8 sm:pb-10 md:px-7 lg:px-10 lg:pb-12 lg:pt-9">
              <h3 id={`v3-${g.id}`} className="v3-title text-[1.7rem] sm:text-[2rem]">
                {g.title}
              </h3>
              <p className="mt-3 max-w-[58ch] leading-relaxed text-t3-muted">{g.text}</p>
              <ul className="mt-6 grid gap-2.5">
                {g.items.map((i) => (
                  <Bullet key={i}>{i}</Bullet>
                ))}
              </ul>
              <p className="v3-num mt-auto pt-8 text-[0.88rem] text-t3-muted" aria-hidden="true">
                {t.onPhoto} {g.caption}
              </p>
            </Reveal>
          </article>
        ))}
      </div>
    </Container>
  </section>
);
};
