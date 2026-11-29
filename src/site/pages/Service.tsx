import { Link, Navigate, useParams } from 'react-router-dom';
import { btn } from '../lib';
import { BASE, getServices, servicePath, slugFromParam, useLang, useT } from '../i18n';
import { Seo } from '../Seo';
import { serviceSchema } from '../schema';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Container, Photo, Bullet, Reveal } from '../ui';
import { Projects } from '../Projects';
import { Contact } from '../Contact';

const paragraphs = (t: string) =>
  t
    .split('\n\n')
    .map((p) => p.trim())
    .filter(Boolean);

export const Service: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const lang = useLang();
  const t = useT();
  const services = getServices(lang);
  const service = services.find((s) => s.slug === slugFromParam(lang, slug));
  if (!service) return <Navigate to={BASE[lang]} replace />;

  const [lead, ...rest] = paragraphs(service.description);
  const other = services.find((s) => s.slug !== service.slug);
  const type = service.slug === 'datove-siete' ? 'data' : 'elektro';

  return (
    <>
      <Seo title={service.metaTitle} description={service.metaDescription} jsonLd={serviceSchema(lang, service)} />
      <main>
        <section aria-labelledby="v3-service-title" className="v3-hero-in pb-20 pt-8 sm:pt-12 lg:pb-28">
          <Container>
            <nav aria-label={t.service.breadcrumb} className="text-[0.95rem] text-t3-muted">
              <Link to={BASE[lang]} className="inline-flex items-center gap-1.5 hover:text-t3-ink">
                <ArrowLeft size={16} aria-hidden="true" /> {t.service.home}
              </Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <span aria-current="page" className="text-t3-ink">
                {service.title} <span className="text-t3-muted">({service.subtitle.toLowerCase()})</span>
              </span>
            </nav>

            <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
              <div>
                <h1 id="v3-service-title" className="v3-display v3-up text-[2.15rem] min-[400px]:text-[2.4rem] sm:text-[3.6rem] lg:text-[3.9rem] xl:text-[4.25rem]">
                  <span className="block pb-[0.06em]">
                    <span>{service.title}</span>
                  </span>
                </h1>
                <p className="v3-up mt-6 max-w-[40rem] text-[1.25rem] font-semibold leading-snug" style={{ '--d': '120ms' } as React.CSSProperties}>{lead}</p>
                {rest.map((p) => (
                  <p key={p.slice(0, 20)} className="mt-4 max-w-[62ch] text-[1.075rem] leading-relaxed text-t3-muted">
                    {p}
                  </p>
                ))}

                <h2 className="v3-title mt-10 text-[1.35rem]">{t.service.includes}</h2>
                <ul className="mt-4 grid gap-2.5">
                  {service.features.map((f) => (
                    <Bullet key={f}>{f}</Bullet>
                  ))}
                </ul>

                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={`${BASE[lang]}#kontakt`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('kontakt')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={btn('primary')}
                  >
                    {t.service.cta} <ArrowRight size={18} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <figure className="lg:sticky lg:top-24 lg:self-start">
                <Reveal kind="clip" className="overflow-hidden rounded-[6px]">
                  <Photo
                    src={service.image}
                    alt={service.imageAlt}
                    sizes="(min-width: 1024px) 36vw, 92vw"
                    widths={[500, 800, 1100, 1400]}
                    eager
                    className="aspect-[4/3] w-full object-[50%_40%]"
                  />
                </Reveal>
              </figure>
            </div>
          </Container>
        </section>


        {other && (
          <section aria-label={t.service.other} className="py-16 lg:py-20">
            <Container>
              <Link
                to={servicePath(lang, other.slug)}
                className="group grid items-center gap-6 border-y border-t3-line py-8 sm:grid-cols-[minmax(0,1fr)_auto]"
              >
                <span>
                  <span className="block text-[0.95rem] text-t3-muted">{t.service.other} · {other.subtitle}</span>
                  <span className="v3-display mt-2 block text-[2rem] group-hover:text-t3-accent sm:text-[2.8rem]">{other.title}</span>
                </span>
                <span className="inline-flex items-center gap-2 font-semibold text-t3-accent">
                  {t.service.seeService} <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Container>
          </section>
        )}

        <Projects
          type={type}
          id="realizacie-sluzby"
          title={t.service.fromProjects}
          intro={t.service.projectsIntro(service.title)}
        />

        <Contact />
      </main>
    </>
  );
};
