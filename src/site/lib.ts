import { useLocation, useNavigate } from 'react-router-dom';
import type { Project } from '../data/projects';
import { BASE, langOf } from './i18n';

export const PHONE = '+421 952 205 797';
export const PHONE_HREF = 'tel:+421952205797';
export const EMAIL = 'info@nxl.sk';
export const WHATSAPP_HREF = 'https://wa.me/421952205797';
export const FACEBOOK_HREF = 'https://www.facebook.com/profile.php?id=61565370802315';
export const INSTAGRAM_HREF = 'https://www.instagram.com/nexel_systems/';

// Cloudinary: automatický formát, kvalita a šírka.
// Lokálne fotky (/projekty/…) majú pripravené zmenšeniny 480 / 800 / 1200 px.
const LOCAL_WIDTHS = [480, 800, 1200];
export const cld = (url: string, w: number) => {
  if (url.includes('res.cloudinary.com')) return url.replace(/\/upload\/(?:[^/]+\/)?v/, `/upload/f_auto,q_auto,c_limit,w_${w}/v`);
  if (url.startsWith('/projekty/')) {
    const best = LOCAL_WIDTHS.find((x) => x >= w) ?? LOCAL_WIDTHS[LOCAL_WIDTHS.length - 1];
    return url.replace(/\.jpg$/, `-${best}.jpg`);
  }
  return url;
};

// Tlačidlá: grafitové na svetlom, biele na tmavom. Modrá ostáva len ako svetlo loga.
type BtnVariant = 'primary' | 'primary-dark' | 'outline' | 'outline-dark';

const btnBase =
  'inline-flex items-center justify-center gap-2.5 rounded-[4px] px-5 min-h-[3rem] font-arch font-semibold text-[1rem] leading-none whitespace-nowrap v3-press disabled:cursor-not-allowed disabled:opacity-60';

const btnVariant: Record<BtnVariant, string> = {
  primary: 'bg-t3-ink text-white hover:bg-[#2B3037]',
  'primary-dark': 'border border-white/20 bg-white/[0.08] text-white hover:border-white/40 hover:bg-white/[0.14]',
  outline: 'border border-t3-ink/25 text-t3-ink hover:border-t3-ink',
  'outline-dark': 'border border-white/30 text-white hover:border-white hover:bg-white/5',
};

export const btn = (variant: BtnVariant, extra = '') => `${btnBase} ${btnVariant[variant]} ${extra}`;

// Posun na sekciu úvodnej stránky v aktuálnom jazyku (aj z podstránky).
export const useGoTo = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const base = BASE[langOf(pathname)];
  return (id: string) => {
    const el = document.getElementById(id);
    if (pathname === base && el) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', `${base}#${id}`);
    } else {
      navigate(`${base}#${id}`);
    }
  };
};

// Fotky IMG_1559 a IMG_1560 sú v dátach pri hoteli aj pri kanceláriách. Kým nie je jasné,
// ku ktorému projektu patria, vo v3 ich nezobrazujeme pri žiadnom z nich.
const DISPUTED = ['/IMG_1559_', '/IMG_1560_'];

export const galleryOf = (p: Project): string[] =>
  Array.from(
    new Set([p.image, ...p.details.gallery].map((u) => u.replace('/upload/f_auto,q_auto/', '/upload/'))),
  ).filter((u) => !DISPUTED.some((d) => u.includes(d)));
