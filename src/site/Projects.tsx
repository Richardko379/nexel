import React, { useLayoutEffect, useRef, useState } from 'react';
import { cld } from './lib';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../data/projects';
import { getProjects, useLang, useT, type Dict } from './i18n';
import { Container, Photo, Reveal } from './ui';
import { btn, galleryOf } from './lib';
import { ProjectPanel } from './ProjectPanel';

type Filter = 'all' | Project['type'];

const FILTERS: Filter[] = ['all', 'elektro', 'data'];

// Vo v2 má obchodné centrum inú titulnú fotku, lebo pôvodná je v úvode stránky.
const COVER_OVERRIDE: Record<number, string> = {
  9: 'https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770571500/IMG_6380_ccyqjt.jpg',
};
const cover = (p: Project) => COVER_OVERRIDE[p.id] ?? p.image;

const photoCount = (p: Project) => galleryOf(p).length;


// Volvo vpredu, ostatné od najnovších.
// Volvo a Slnečnice vpredu, ostatné od najnovších
const PINNED = [11, 16];
const LIMIT = 6;
const order = (list: Project[]) =>
  [...list].sort((a, b) => {
    const pa = PINNED.indexOf(a.id);
    const pb = PINNED.indexOf(b.id);
    if (pa !== -1 || pb !== -1) return (pa === -1 ? 99 : pa) - (pb === -1 ? 99 : pb);
    const y = Number(b.year) - Number(a.year);
    return y !== 0 ? y : b.id - a.id;
  });

const STAGGER = [0, 160, 280, 380, 460, 520, 570, 610, 640, 660];

const Card: React.FC<{ project: Project; featured?: boolean; index: number; t: Dict['projects']; onOpen: () => void }> = ({ project, featured, index, t, onOpen }) => {
  const [shot, setShot] = useState(0);
  const shots = galleryOf(project);
  return (
  <Reveal as="li" delay={STAGGER[Math.min(index, STAGGER.length - 1)]} className={featured ? 'sm:col-span-2 lg:row-span-2' : ''}>
    <button
      type="button"
      onClick={onOpen}
      data-pid={project.id}
      className="group flex h-full w-full items-center gap-4 text-left sm:flex-col sm:items-stretch sm:gap-0"
      aria-label={`${project.title}, ${project.location}. ${t.open}`}
    >
      <div
        className={`relative w-[40%] shrink-0 overflow-hidden rounded-[6px] sm:w-full ${featured ? 'lg:min-h-[24rem] lg:flex-1' : ''}`}
        onPointerMove={(e) => {
          if (e.pointerType !== 'mouse' || shots.length < 2) return;
          const r = e.currentTarget.getBoundingClientRect();
          setShot(Math.min(shots.length - 1, Math.floor(((e.clientX - r.left) / r.width) * shots.length)));
        }}
        onPointerEnter={(e) => {
          if (e.pointerType !== 'mouse') return;
          shots.slice(1).forEach((u) => {
            const img = new Image();
            img.src = cld(u, 800);
          });
        }}
        onPointerLeave={() => setShot(0)}
      >
        <Photo
          key={shot === 0 ? 'cover' : shots[shot]}
          src={shot === 0 ? cover(project) : shots[shot]}
          alt=""
          sizes={featured ? '(min-width: 1024px) 60vw, 92vw' : '(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw'}
          widths={[480, 800]}
          className={`v3-lighton w-full ${shot ? 'v3-crossfade' : ''} ${
            featured ? 'aspect-[4/3] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full' : 'aspect-[4/3]'
          }`}
        />
        {shots.length > 1 && (
          <span aria-hidden="true" className="v3-scrub absolute inset-x-3 bottom-3 flex gap-1">
            {shots.map((u, i) => (
              <span key={u} className={`h-[3px] flex-1 rounded-full transition-colors duration-150 ${i === shot ? 'bg-white' : 'bg-white/35'}`} />
            ))}
          </span>
        )}
        <span className="absolute right-3 top-3 grid h-9 w-9 translate-y-1 place-items-center rounded-[4px] bg-white text-t3-ink opacity-0 transition-[opacity,transform] duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <ArrowUpRight size={18} aria-hidden="true" />
        </span>
      </div>
      <div className="min-w-0 flex-1 sm:flex-none">
      <div className="flex items-baseline justify-between gap-4 sm:mt-4">
        <h3 className={`v3-title ${featured ? 'text-[1.7rem] sm:text-[2.1rem]' : 'text-[1.05rem] sm:text-[1.25rem]'} group-hover:text-t3-accent-soft`}>
          {project.title}
        </h3>
      </div>
      <p className="mt-1 text-[0.88rem] text-t3-night-muted sm:text-[0.95rem]">
        {project.category} · {project.location}
        {photoCount(project) > 1 && (
          <>
            {' · '}
            <span className="v3-num">{t.photos(photoCount(project))}</span>
          </>
        )}
      </p>
      {featured && <p className="mt-3 max-w-[56ch] leading-relaxed text-white/85">{project.description}</p>}
      </div>
    </button>
  </Reveal>
  );
};

export const Projects: React.FC<{ type?: Project['type']; title?: string; intro?: string; id?: string }> = ({
  type,
  title,
  intro,
  id = 'realizacie',
}) => {
  const lang = useLang();
  const t = useT().projects;
  const all = order(getProjects(lang));
  const countries = Array.from(new Set(all.map((p) => (['Valaliky', 'Bratislava'].includes(p.location) ? all.find((q) => q.id === 5)?.location ?? '' : p.location))));
  const [filter, setFilter] = useState<Filter>(type ?? 'all');
  const [openId, setOpenId] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const open = all.find((p) => p.id === openId) ?? null;
  const list = filter === 'all' ? all : all.filter((p) => p.type === filter);
  const listRef = useRef<HTMLUListElement>(null);
  const before = useRef<Map<string, DOMRect> | null>(null);

  // Filter: karty sa plynulo presunú na nové miesta (FLIP cez Web Animations API)
  const changeFilter = (f: Filter) => {
    const map = new Map<string, DOMRect>();
    listRef.current?.querySelectorAll<HTMLElement>('[data-pid]').forEach((el) => map.set(el.dataset.pid!, el.getBoundingClientRect()));
    before.current = map;
    setFilter(f);
  };
  useLayoutEffect(() => {
    const prev = before.current;
    before.current = null;
    if (!prev || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    listRef.current?.querySelectorAll<HTMLElement>('[data-pid]').forEach((el) => {
      const old = prev.get(el.dataset.pid!);
      if (!old) return;
      const now = el.getBoundingClientRect();
      const dx = old.left - now.left;
      const dy = old.top - now.top;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
      el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], {
        duration: 420,
        easing: 'cubic-bezier(0.77, 0, 0.175, 1)',
      });
    });
  }, [filter]);

  return (
    <>
    <section id={id} aria-labelledby={`${id}-title`} className="v3-dark bg-t3-night py-20 text-white lg:py-28">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_28rem] lg:items-end">
          <Reveal className="flex items-end gap-6">
            <h2 id={`${id}-title`} className="v3-display shrink-0 text-[2.4rem] sm:text-[3.2rem] lg:text-[3.8rem]">
              {title ?? t.title}
            </h2>
            <span aria-hidden="true" className="v3-houseline mb-[0.85rem] hidden min-w-[9rem] flex-1 items-end sm:flex lg:hidden xl:flex">
              <span className="v3-hl-a h-px flex-1" />
              <svg viewBox="0 0 64 44" className="h-[44px] w-[64px] shrink-0 overflow-visible">
                <path pathLength={1} d="M0 43.5 H8 V22 L32 3 L56 22 V43.5 H64" />
              </svg>
              <span className="v3-hl-b h-px flex-1" />
            </span>
          </Reveal>
          <p className="text-[1.1rem] leading-relaxed text-t3-night-muted">
            {intro ?? t.intro(all.length, countries.join(', '))}
          </p>
        </div>

        {!type && (
          <div role="group" aria-label={t.filterLabel} className="mt-10 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => changeFilter(f)}
                aria-pressed={filter === f}
                className="rounded-[4px] border border-t3-night-line px-4 py-2 text-[0.95rem] font-medium text-white/80 transition-colors hover:border-white/60 hover:text-white aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-t3-ink"
              >
                {t.filters[f]}
              </button>
            ))}
          </div>
        )}

        <ul
          ref={listRef}
          aria-label={t.listLabel}
          className="mt-10 grid gap-y-5 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3"
        >
          {(showAll ? list : list.slice(0, LIMIT)).map((p, i) => (
            <Card key={p.id} index={i} t={t} project={p} featured={false} onOpen={() => setOpenId(p.id)} />
          ))}
        </ul>
        {list.length > LIMIT && (
          <div className="mt-10 flex justify-center">
            <button type="button" onClick={() => setShowAll((v) => !v)} aria-expanded={showAll} className={btn('outline-dark')}>
              {showAll ? t.less : t.more(list.length)}
            </button>
          </div>
        )}
      </Container>
    </section>
    {open && <ProjectPanel project={open} onClose={() => setOpenId(null)} />}
    </>
  );
};
