import React, { useEffect, useState } from 'react';
import { WHATSAPP_HREF, btn, useGoTo } from './lib';
import { BASE, counterpartPath, useLang, useT, type Lang } from './i18n';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Mark } from './Mark';

export const Logo: React.FC = () => (
  <span className="inline-flex items-center gap-2.5">
    <Mark className="h-7 w-7" />
    <span className="font-arch text-[1.05rem] font-bold uppercase leading-none tracking-[0.14em] text-white [font-stretch:115%]">
      Nexel
      <span className="ml-2 hidden font-medium tracking-[0.1em] text-t3-night-muted min-[420px]:inline">Systems</span>
    </span>
  </span>
);

// Prepínač jazyka SK / DE: vedie na tú istú stránku v druhom jazyku.
export const LangSwitch: React.FC<{ className?: string; onNavigate?: () => void }> = ({ className = '', onNavigate }) => {
  const lang = useLang();
  const t = useT();
  const { pathname } = useLocation();
  const items: Lang[] = ['sk', 'de'];
  return (
    <nav aria-label={t.header.lang} className={`relative grid grid-cols-2 rounded-full border border-white/15 p-1 ${className}`}>
      <span
        aria-hidden="true"
        className="v3-switch-pill absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-white"
        style={{ transform: lang === 'de' ? 'translateX(100%)' : 'translateX(0)' }}
      />
      {items.map((l) => (
        <Link
          key={l}
          to={l === lang ? pathname : counterpartPath(pathname)}
          onClick={onNavigate}
          hrefLang={l}
          lang={l}
          aria-current={lang === l ? 'true' : undefined}
          aria-label={l === 'sk' ? 'Slovensky' : 'Deutsch'}
          className={`v3-press relative z-10 rounded-full px-3 py-1.5 text-center text-[0.8rem] font-semibold uppercase tracking-[0.06em] transition-colors duration-300 ${
            lang === l ? 'text-t3-ink' : 'text-white/65 hover:text-white'
          }`}
        >
          {l}
        </Link>
      ))}
    </nav>
  );
};

// Tmavá hlavička: priehľadná nad úvodom, plná po zoskrolovaní.
export const Header: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const goTo = useGoTo();
  const lang = useLang();
  const t = useT();
  const { pathname } = useLocation();
  const base = BASE[lang];
  const overHero = pathname === base;

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setOpen(false);
    goTo(id);
  };

  const filled = solid || open || !overHero;

  return (
    <header
      className={`v3-dark fixed inset-x-0 top-0 z-50 text-white transition-[background-color,box-shadow] duration-300 ${
        filled ? 'bg-t3-bar shadow-[0_1px_0_rgba(255,255,255,0.08)]' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-[84rem] items-center justify-between gap-5 px-5 sm:px-8 lg:px-12">
        <Link to={base} aria-label={t.header.home} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <Logo />
        </Link>

        <nav aria-label={t.header.mainNav} className="hidden items-center gap-7 lg:flex">
          {t.nav.map((n) => (
            <a
              key={n.id}
              href={`${base}#${n.id}`}
              onClick={(e) => go(e, n.id)}
              className="text-[0.95rem] font-medium text-white/75 transition-colors duration-200 hover:text-white"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LangSwitch />
          <a href={`${base}#kontakt`} onClick={(e) => go(e, 'kontakt')} className={btn('primary-dark', 'hidden min-h-[2.75rem] px-4 text-[0.95rem] lg:inline-flex')}>
            {t.header.cta}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="v3-menu"
            aria-label={open ? t.header.menuClose : t.header.menuOpen}
            className="v3-press grid h-11 w-11 place-items-center rounded-[4px] border border-white/25 text-white lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        id="v3-menu"
        className={`fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto bg-t3-bar px-5 pb-8 pt-2 transition-[opacity,transform] duration-200 ease-out sm:px-8 lg:hidden ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <nav aria-label={t.header.mobileNav} className="flex flex-col border-t border-white/10">
          {t.nav.map((n) => (
            <a
              key={n.id}
              href={`${base}#${n.id}`}
              onClick={(e) => go(e, n.id)}
              className="v3-title flex items-center justify-between border-b border-white/10 py-4 text-[1.6rem]"
            >
              {n.label}
              <ArrowRight size={20} aria-hidden="true" />
            </a>
          ))}
        </nav>
        <div className="mt-6 grid gap-2">
          <a href={`${base}#kontakt`} onClick={(e) => go(e, 'kontakt')} className={btn('primary-dark', 'w-full')}>
            {t.header.cta}
          </a>
          <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={btn('outline-dark', 'w-full')}>
            {t.header.whatsapp}
          </a>
        </div>
      </div>
    </header>
  );
};
