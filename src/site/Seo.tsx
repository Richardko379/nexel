import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { counterpartPath, DICT, langOf, SITE_URL, type Lang } from './i18n';
import { OG_IMAGE } from './schema';
const OG_LOCALE: Record<Lang, string> = { sk: 'sk_SK', de: 'de_DE' };

// Adresa tej istej stránky v zadanom jazyku
const pathIn = (pathname: string, lang: Lang) => (langOf(pathname) === lang ? pathname : counterpartPath(pathname));

interface SeoProps {
  title: string;
  description: string;
  jsonLd?: object;
}

// Titulok, popis, kanonická adresa, jazykové verzie a náhľady pre sociálne siete.
export const Seo: React.FC<SeoProps> = ({ title, description, jsonLd }) => {
  const { pathname } = useLocation();
  const lang = langOf(pathname);
  const url = `${SITE_URL}${pathname}`;
  const sk = `${SITE_URL}${pathIn(pathname, 'sk')}`;
  const de = `${SITE_URL}${pathIn(pathname, 'de')}`;

  return (
    <Helmet htmlAttributes={{ lang: DICT[lang].htmlLang }}>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <link rel="alternate" hrefLang="sk" href={sk} />
      <link rel="alternate" hrefLang="de" href={de} />
      <link rel="alternate" hrefLang="x-default" href={sk} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Nexel Systems" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:locale" content={OG_LOCALE[lang]} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={OG_IMAGE} />

      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  );
};
