import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import './site.css';
import { Header } from './Header';
import { Footer } from './Footer';
import { Home } from './pages/Home';
import { Service } from './pages/Service';
import { BASE, DICT, langOf } from './i18n';

// Web Nexel Systems: slovenčina na /, nemčina na /de.
export default function SiteApp() {
  const { pathname, hash } = useLocation();

  const lang = langOf(pathname);

  useEffect(() => {
    document.documentElement.classList.add('v3-html');
    return () => {
      document.documentElement.classList.remove('v3-html');
      document.documentElement.lang = 'sk';
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = DICT[lang].htmlLang;
  }, [lang]);

  useEffect(() => {
    if (hash) {
      const t = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 50);
      return () => window.clearTimeout(t);
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);

  return (
    <div className="min-h-screen bg-t3-bg font-arch text-t3-ink">
      <a
        href="#v3-obsah"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[4px] focus:bg-t3-accent focus:px-4 focus:py-3 focus:font-semibold focus:text-white"
      >
        {DICT[lang].header.skip}
      </a>
      <Header />
      <div id="v3-obsah" className={pathname === BASE[lang] ? '' : 'pt-[72px]'}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sluzby/:slug" element={<Service />} />
          <Route path="/de" element={<Home />} />
          <Route path="/de/leistungen/:slug" element={<Service />} />
          {/* Staré podstránky sú teraz sekcie úvodnej stránky */}
          <Route path="/o-nas" element={<Navigate to="/#o-nas" replace />} />
          <Route path="/referencie" element={<Navigate to="/#realizacie" replace />} />
          <Route path="/kontakt" element={<Navigate to="/#kontakt" replace />} />
          <Route path="/de/ueber-uns" element={<Navigate to="/de#o-nas" replace />} />
          <Route path="/de/referenzen" element={<Navigate to="/de#realizacie" replace />} />
          <Route path="/de/kontakt" element={<Navigate to="/de#kontakt" replace />} />
          <Route path="/de/*" element={<Navigate to="/de" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
