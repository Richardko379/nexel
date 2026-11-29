import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { btn, cld, useGoTo, galleryOf } from './lib';
import { useT } from './i18n';
import { X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import type { Project } from '../data/projects';
import { Photo, Bullet } from './ui';

// Bočný panel s detailom realizácie a galériou.
export const ProjectPanel: React.FC<{ project: Project; onClose: () => void }> = ({ project, onClose }) => {
  const t = useT().panel;
  const images = useMemo(() => galleryOf(project), [project]);
  const [index, setIndex] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [shown, setShown] = useState(false);
  const closing = useRef(false);

  // Otvorenie: zobraz na ďalší snímok, aby prebehol prechod. Zatvorenie: najprv animácia, potom odpojenie.
  useEffect(() => {
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setShown(true));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, []);
  const requestClose = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    setShown(false);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(onClose, reduce ? 200 : 300);
  }, [onClose]);
  const goTo = useGoTo();

  const next = useCallback(() => setIndex((i) => (i + 1) % images.length), [images.length]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + images.length) % images.length), [images.length]);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      before?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') requestClose();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [requestClose, next, prev]);

  useEffect(() => {
    [index + 1, index - 1].forEach((i) => {
      const img = new Image();
      img.src = cld(images[(i + images.length) % images.length], 1200);
    });
  }, [index, images]);

  const titleId = `v3-projekt-${project.id}`;

  return (
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-labelledby={titleId}>
      <button type="button" aria-label={t.closeDetail} onClick={requestClose} data-open={shown ? '' : undefined} className="v3-scrim absolute inset-0 h-full w-full cursor-default bg-t3-hero/70" tabIndex={-1} />
      <div data-open={shown ? '' : undefined} className="v3-drawer absolute inset-y-0 right-0 flex w-full max-w-[44rem] flex-col overflow-y-auto bg-t3-bg text-t3-ink shadow-[-24px_0_60px_-30px_rgba(0,0,0,0.6)]">
        <div className="sticky top-0 z-10 flex items-center justify-end gap-4 border-b border-t3-line bg-t3-bg px-5 py-3 sm:px-8">
          <button
            ref={closeRef}
            type="button"
            onClick={requestClose}
            className="v3-press inline-flex items-center gap-2 rounded-[4px] px-3 py-2 font-semibold hover:bg-t3-ink/5"
          >
            {t.close} <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="px-5 pb-10 pt-6 sm:px-8">
          <h2 id={titleId} className="v3-title text-[2rem] sm:text-[2.6rem]">
            {project.title}
          </h2>
          <p className="v3-num mt-2 text-t3-muted">
            {project.category} · {project.location}
          </p>

          <div className="relative mt-6">
            <Photo
              key={images[index]}
              src={images[index]}
              alt={t.photo(project.title, index + 1, images.length)}
              sizes="(min-width: 704px) 640px, 92vw"
              widths={[480, 800, 1200]}
              eager
              className="v3-crossfade aspect-[4/3] w-full rounded-[4px] object-contain bg-t3-ink"
            />
            {images.length > 1 && (
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
                <button type="button" onClick={prev} aria-label={t.prev} className="v3-press grid h-10 w-10 place-items-center rounded-[4px] bg-white text-t3-ink hover:bg-t3-ink hover:text-white">
                  <ChevronLeft size={20} />
                </button>
                <span className="v3-num rounded-[4px] bg-t3-ink/80 px-2.5 py-1 text-[0.85rem] font-semibold text-white">
                  {index + 1} / {images.length}
                </span>
                <button type="button" onClick={next} aria-label={t.next} className="v3-press grid h-10 w-10 place-items-center rounded-[4px] bg-white text-t3-ink hover:bg-t3-ink hover:text-white">
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </div>

          {images.length > 1 && (
            <div className="mt-3 grid grid-cols-5 gap-2">
              {images.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={t.thumb(i + 1)}
                  aria-current={i === index}
                  className="overflow-hidden rounded-[3px] opacity-60 transition-opacity hover:opacity-100 aria-[current=true]:opacity-100 aria-[current=true]:ring-2 aria-[current=true]:ring-t3-accent"
                >
                  <Photo src={img} alt="" sizes="8rem" widths={[480]} className="aspect-square w-full" />
                </button>
              ))}
            </div>
          )}

          <p className="mt-8 max-w-[62ch] text-[1.05rem] leading-relaxed">{project.details.about}</p>

          <h3 className="v3-title mt-8 text-[1.25rem]">{t.scope}</h3>
          <ul className="mt-4 grid gap-2.5">
            {project.details.scope.map((s) => (
              <Bullet key={s}>{s}</Bullet>
            ))}
          </ul>

          <div className="mt-10 rounded-[6px] bg-t3-paper p-6">
            <p className="v3-title text-[1.3rem]">{t.similar}</p>
            <p className="mt-2 text-t3-muted">{t.similarText}</p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  requestClose();
                  window.setTimeout(() => goTo('kontakt'), 320);
                }}
                className={btn('primary', 'v3-nudge')}
              >
                {t.cta} <ArrowRight size={18} aria-hidden="true" className="v3-arrow" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
