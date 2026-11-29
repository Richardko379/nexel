import { DICT, getServices, servicePath, SITE_URL, type Lang } from './i18n';
import { EMAIL, FACEBOOK_HREF, INSTAGRAM_HREF, PHONE_HREF } from './lib';

export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

// Štruktúrované údaje pre vyhľadávače (schema.org).
const provider = {
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#firma`,
  name: 'Nexel Systems s.r.o.',
  url: SITE_URL,
};

export const businessSchema = (lang: Lang) => ({
  '@context': 'https://schema.org',
  ...provider,
  image: OG_IMAGE,
  telephone: PHONE_HREF.replace('tel:', ''),
  email: EMAIL,
  address: { '@type': 'PostalAddress', addressCountry: 'SK' },
  areaServed: ['SK', 'DE', 'AT'],
  description: DICT[lang].meta.description,
  sameAs: [FACEBOOK_HREF, INSTAGRAM_HREF],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: lang === 'de' ? 'Leistungen' : 'Služby',
    itemListElement: getServices(lang).map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, url: `${SITE_URL}${servicePath(lang, s.slug)}` },
    })),
  },
});

export const serviceSchema = (lang: Lang, s: { slug: string; title: string; metaDescription: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: s.title,
  description: s.metaDescription,
  url: `${SITE_URL}${servicePath(lang, s.slug)}`,
  areaServed: ['SK', 'DE', 'AT'],
  provider,
});
