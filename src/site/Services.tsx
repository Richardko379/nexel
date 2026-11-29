import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getServices, servicePath, useLang, useT } from './i18n';
import { Container, Photo, Bullet, Reveal } from './ui';

const paragraphs = (t: string) =>
  t
    .split('\n\n')
    .map((p) => p.trim())
    .filter(Boolean);

export const Services: React.FC = () => {
  const lang = useLang();
  const t = useT();
  const services = getServices(lang);
  return (
  <section id="sluzby" aria-labelledby="sluzby-title" className="py-20 lg:py-28">
    <Container>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_28rem] lg:items-end">
        <Reveal>
          <h2 id="sluzby-title" className="v3-display text-[2.4rem] sm:text-[3.2rem] lg:text-[3.8rem]">
            {t.services.title}
          </h2>
        </Reveal>
        <Reveal as="p" delay={80} className="text-[1.1rem] leading-relaxed text-t3-muted">
          {t.services.intro}
        </Reveal>
      </div>

      <div className="mt-12 grid gap-14 md:gap-16 lg:mt-16 lg:grid-cols-2 lg:gap-12">
        {services.map((s, i) => {
          const [lead, ...rest] = paragraphs(s.description);
          return (
            <article key={s.slug} aria-labelledby={`v3-${s.slug}`} className="group flex flex-col md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:items-start md:gap-8 lg:flex lg:gap-0">
              <Reveal kind="clip" delay={i * 120} className="overflow-hidden rounded-[6px]">
              <Link to={servicePath(lang, s.slug)} tabIndex={-1} aria-hidden="true" className="v3-zoom block overflow-hidden">
                <Photo
                  src={s.image}
                  alt=""
                  sizes="(min-width: 768px) 46vw, 92vw"
                  widths={[500, 800, 1100, 1400]}
                  className="aspect-[3/2] w-full object-[50%_45%]"
                />
              </Link>
              </Reveal>
              <Reveal delay={i * 120 + 120}>
              <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 md:mt-0 lg:mt-6">
                <h3 id={`v3-${s.slug}`} className="v3-title text-[1.85rem] sm:text-[2.2rem] md:text-[2rem] xl:text-[2.2rem]">
                  {s.title}
                </h3>
                <span className="text-[0.9rem] text-t3-muted">{s.subtitle}</span>
              </div>
              <p className="mt-3 text-[1.15rem] font-semibold leading-snug">{lead}</p>
              <p className="mt-3 max-w-[60ch] leading-relaxed text-t3-muted">{rest[0]}</p>
              <ul className="mt-5 grid gap-2.5">
                {s.features.map((f) => (
                  <Bullet key={f}>{f}</Bullet>
                ))}
              </ul>
              <Link
                to={servicePath(lang, s.slug)}
                className="v3-nudge mt-7 inline-flex w-fit items-center gap-2 font-semibold text-t3-ink hover:text-t3-accent"
              >
                <span className="v3-link">{t.services.more}</span>
                <span className="sr-only">{s.title}</span>
                <ArrowRight size={18} aria-hidden="true" className="v3-arrow" />
              </Link>
              </Reveal>
            </article>
          );
        })}
      </div>
    </Container>
  </section>
);
};
