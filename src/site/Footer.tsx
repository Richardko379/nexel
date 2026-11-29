import React from 'react';
import { PHONE, PHONE_HREF, EMAIL, FACEBOOK_HREF, INSTAGRAM_HREF, useGoTo } from './lib';
import { BASE, getServices, servicePath, useLang, useT } from './i18n';
import { Link } from 'react-router-dom';
import { Facebook, Instagram } from 'lucide-react';
import { Container } from './ui';
import { Logo } from './Header';

export const Footer: React.FC = () => {
  const goTo = useGoTo();
  const lang = useLang();
  const t = useT();
  const base = BASE[lang];
  const linkCls = 'text-t3-night-muted transition-colors hover:text-white';
  return (
    <footer className="v3-dark border-t border-t3-night-line bg-t3-night text-white">
      <Container className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
        <div className="col-span-2 lg:col-span-1">
          <Link to={base} aria-label={t.header.home}>
            <Logo />
          </Link>
          <p className="mt-5 max-w-[22rem] leading-relaxed text-t3-night-muted">{t.footer.about}</p>
        </div>

        <nav aria-label="Pätička: sekcie">
          <p className="text-[0.85rem] font-semibold text-white">{t.footer.page}</p>
          <ul className="mt-4 grid gap-2.5">
            {t.nav.map((n) => (
              <li key={n.id}>
                <a
                  href={`${base}#${n.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    goTo(n.id);
                  }}
                  className={linkCls}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t.footer.services}>
          <p className="text-[0.85rem] font-semibold text-white">{t.footer.services}</p>
          <ul className="mt-4 grid gap-2.5">
            {getServices(lang).map((sv) => (
              <li key={sv.slug}>
                <Link to={servicePath(lang, sv.slug)} className={linkCls}>
                  {sv.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 sm:col-span-1">
          <p className="text-[0.85rem] font-semibold text-white">{t.footer.contact}</p>
          <ul className="mt-4 grid gap-2.5">
            <li>
              <a href={PHONE_HREF} className={`${linkCls} v3-num`}>
                {PHONE}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className={linkCls}>
                {EMAIL}
              </a>
            </li>
          </ul>
          <div className="mt-5 flex gap-2">
            <a href={FACEBOOK_HREF} target="_blank" rel="noopener noreferrer" aria-label="Facebook Nexel" className="v3-press grid h-10 w-10 place-items-center rounded-[4px] border border-t3-night-line text-white/80 hover:border-white hover:text-white">
              <Facebook size={18} />
            </a>
            <a href={INSTAGRAM_HREF} target="_blank" rel="noopener noreferrer" aria-label="Instagram Nexel" className="v3-press grid h-10 w-10 place-items-center rounded-[4px] border border-t3-night-line text-white/80 hover:border-white hover:text-white">
              <Instagram size={18} />
            </a>
          </div>
        </div>
      </Container>
      <div className="border-t border-t3-night-line">
        <Container className="flex flex-wrap justify-between gap-3 py-5 text-[0.88rem] text-t3-night-muted">
          <p>© {new Date().getFullYear()} Nexel Systems s.r.o.</p>
          <p>{t.footer.photos}</p>
        </Container>
      </div>
    </footer>
  );
};
