import React from 'react';
import { Container, Photo, Reveal } from './ui';
import { useT } from './i18n';

export const About: React.FC = () => {
  const t = useT().about;
  return (
  <section id="o-nas" aria-labelledby="o-nas-title" className="py-20 lg:py-28">
    <Container>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
        <figure className="order-2 lg:order-1">
          <Reveal kind="clip" className="overflow-hidden rounded-[6px]">
          <Photo
            src="https://res.cloudinary.com/duvaxlkw3/image/upload/v1770568890/20230708_090651_mlgsop.jpg"
            alt={t.photoAlt}
            sizes="(min-width: 1024px) 34vw, 92vw"
            widths={[500, 800, 1100]}
            className="aspect-[4/3] w-full object-[50%_50%] md:aspect-[2/1] lg:aspect-[5/6]"
          />
          </Reveal>
          <figcaption className="v3-num mt-3 text-[0.9rem] text-t3-muted">{t.photoCaption}</figcaption>
        </figure>

        <div className="order-1 lg:order-2">
          <Reveal>
            <h2 id="o-nas-title" className="v3-display text-[2.4rem] sm:text-[3.2rem] lg:text-[3.2rem] xl:text-[3.8rem]">
              {t.title}
            </h2>
          </Reveal>
          <p className="mt-6 max-w-[40rem] text-[1.15rem] leading-relaxed text-t3-muted">
            {t.intro}
          </p>

          <dl className="mt-10 grid gap-8">
            {t.principles.map((p, i) => (
              <Reveal key={p.title} delay={[0, 70, 130][i]} className="grid gap-2 border-t border-t3-line pt-6 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-8">
                <dt className="v3-title text-[1.25rem]">{p.title}</dt>
                <dd className="leading-relaxed text-t3-muted">{p.text}</dd>
              </Reveal>
            ))}
          </dl>

        </div>
      </div>
    </Container>
  </section>
);
};
