import { useLocation } from 'react-router-dom';
import { SERVICES } from '../data/services';
import { projects as PROJECTS_SK, type Project } from '../data/projects';

// Preklady webu: slovenčina (/) a nemčina (/de).

export type Lang = 'sk' | 'de';

export const SITE_URL = 'https://www.nxl.sk';

export const BASE: Record<Lang, string> = { sk: '/', de: '/de' };

export const langOf = (pathname: string): Lang =>
  pathname === '/de' || pathname.startsWith('/de/') ? 'de' : 'sk';

// Služby majú v nemčine vlastné adresy (zachované z pôvodného webu kvôli vyhľadávačom).
const DE_SLUG: Record<string, string> = {
  elektroinstalacia: 'elektroinstallation',
  'datove-siete': 'datennetze',
};

export const servicePath = (lang: Lang, slug: string) =>
  lang === 'de' ? `/de/leistungen/${DE_SLUG[slug] ?? slug}` : `/sluzby/${slug}`;

// Slovenský slug služby z adresy v danom jazyku
export const slugFromParam = (lang: Lang, param: string | undefined): string | undefined =>
  lang === 'de' ? Object.keys(DE_SLUG).find((k) => DE_SLUG[k] === param) : param;

// Rovnaká stránka v druhom jazyku
export const counterpartPath = (pathname: string): string => {
  const sk = pathname.match(/^\/sluzby\/([^/]+)/);
  if (sk) return servicePath('de', sk[1]);
  const de = pathname.match(/^\/de\/leistungen\/([^/]+)/);
  if (de) return servicePath('sk', slugFromParam('de', de[1]) ?? '');
  return langOf(pathname) === 'de' ? BASE.sk : BASE.de;
};

export const useLang = (): Lang => langOf(useLocation().pathname);

export interface HeroContent {
  markLabel: string;
  title: string;
  sub: string;
  primary: { label: string; target: string };
  secondary: { label: string; target: string };
  facts: { label: string; value: string }[];
  next: { label: string; target: string };
  photo: { src: string; alt: string; caption: string; meta: string; position?: string; label: string };
}

interface ServiceText {
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  imageAlt: string;
  metaTitle: string;
  metaDescription: string;
}

interface ProjectText {
  title: string;
  category: string;
  description: string;
  about: string;
  scope: string[];
}

export interface Dict {
  htmlLang: string;
  meta: { title: string; description: string };
  nav: { id: string; label: string }[];
  header: { cta: string; home: string; mainNav: string; mobileNav: string; menuOpen: string; menuClose: string; whatsapp: string; skip: string; lang: string };
  hero: HeroContent;
  services: { title: string; intro: string; more: string };
  audience: {
    title: string;
    onPhoto: string;
    groups: { id: string; title: string; text: string; items: string[]; photo: string; alt: string; caption: string; position: string }[];
  };
  about: {
    title: string;
    intro: string;
    principles: { title: string; text: string }[];
    fitsTitle: string;
    fits: string[];
    photoAlt: string;
    photoCaption: string;
  };
  process: { title: string; intro: string; steps: { title: string; text: string }[] };
  projects: {
    title: string;
    intro: (n: number, countries: string) => string;
    filters: { all: string; elektro: string; data: string };
    filterLabel: string;
    listLabel: string;
    swipe: string;
    open: string;
    more: (n: number) => string;
    less: string;
    photos: (n: number) => string;
  };
  panel: {
    close: string;
    closeDetail: string;
    scope: string;
    similar: string;
    similarText: string;
    cta: string;
    prev: string;
    next: string;
    photo: (title: string, i: number, n: number) => string;
    thumb: (i: number) => string;
  };
  contact: {
    title: string;
    intro: string;
    topics: string[];
    subject: string;
    placeholder: string;
    phone: string;
    whatsapp: string;
    writeMsg: string;
    email: string;
    need: string;
    phoneLabel: string;
    optional: string;
    message: string;
    send: string;
    sending: string;
    sent: string;
    error: string;
    formLabel: string;
    emailPh: string;
    phonePh: string;
    notGiven: string;
  };
  service: { home: string; breadcrumb: string; includes: string; cta: string; other: string; seeService: string; fromProjects: string; projectsIntro: (title: string) => string };
  footer: { about: string; page: string; services: string; contact: string; photos: string };
  location: (sk: string) => string;
  serviceText?: Record<string, ServiceText>;
  projectText?: Record<number, ProjectText>;
}

const HERO_PHOTO = 'https://res.cloudinary.com/duvaxlkw3/image/upload/v1770571500/IMG_6392_ozxcpy.jpg';
const PHOTO_FIRMS = 'https://res.cloudinary.com/duvaxlkw3/image/upload/v1770569041/IMG_6840_slv127.jpg';
const PHOTO_HOMES = 'https://res.cloudinary.com/duvaxlkw3/image/upload/v1770406057/IMG_6553_rav0xy.jpg';

const SK: Dict = {
  htmlLang: 'sk',
  meta: {
    title: 'Nexel Systems | Elektroinštalácie a dátové siete',
    description: 'Realizujeme elektroinštalácie a dátové siete pre firmy aj domácnosti na Slovensku aj v zahraničí.',
  },
  nav: [
    { id: 'sluzby', label: 'Služby' },
    { id: 'pre-koho', label: 'Pre koho' },
    { id: 'realizacie', label: 'Realizácie' },
    { id: 'kontakt', label: 'Kontakt' },
  ],
  header: {
    cta: 'Nezáväzná konzultácia',
    home: 'Nexel Systems, úvod',
    mainNav: 'Hlavná navigácia',
    mobileNav: 'Mobilná navigácia',
    menuOpen: 'Otvoriť menu',
    menuClose: 'Zavrieť menu',
    whatsapp: 'Napísať na WhatsApp',
    skip: 'Preskočiť na obsah',
    lang: 'Jazyk',
  },
  hero: {
    markLabel: 'Nexel Systems',
    title: 'Elektroinštalácie a dátové siete',
    sub: 'Od bytu po väčšie projekty. Na Slovensku aj v zahraničí.',
    primary: { label: 'Začať projekt', target: 'kontakt' },
    secondary: { label: 'Naše realizácie', target: 'realizacie' },
    facts: [
      { label: 'Kde', value: 'Slovensko, Nemecko, Rakúsko' },
      { label: 'Pre koho', value: 'Byty, firmy aj priemysel' },
      { label: 'Ako', value: 'Podľa projektovej dokumentácie' },
    ],
    next: { label: 'Čo robíme', target: 'sluzby' },
    photo: {
      src: HERO_PHOTO,
      alt: 'Rozvádzače a zväzky káblov počas montáže v obchodnom centre v Rakúsku',
      caption: 'Montáž rozvádzačov a káblových trás, obchodné centrum',
      meta: 'Rakúsko',
      position: 'object-[30%_55%]',
      label: 'Z našej stavby',
    },
  },
  services: {
    title: 'Čo robíme',
    intro: 'Dve oblasti, jeden realizačný tím. Každú zákazku robíme s dôrazom na detail a dlhodobú funkčnosť.',
    more: 'Viac o službe',
  },
  audience: {
    title: 'Pre veľké stavby aj jeden byt',
    onPhoto: 'Na fotke:',
    groups: [
      {
        id: 'firmy',
        title: 'Firmy a developeri',
        text: 'Výrobné a priemyselné objekty, hotely, obchodné a kancelárske priestory aj zariadenia sociálnych služieb. Pracujeme podľa projektovej dokumentácie, aj v Nemecku a Rakúsku.',
        items: [
          'Silnoprúdové rozvody a rozvádzače',
          'Káblové žľaby, trasy a osvetlenie',
          'Štruktúrovaná kabeláž a serverovne',
          'Práca v prostredí prebiehajúcej výstavby',
        ],
        photo: PHOTO_FIRMS,
        alt: 'Zapojený riadiaci rozvádzač pri montáži trafostanice v Nemecku',
        caption: 'Výroba trafostaníc, Nemecko',
        position: 'object-[50%_30%]',
      },
      {
        id: 'domacnosti',
        title: 'Byty a rodinné domy',
        text: 'Novostavby aj rekonštrukcie. Dôraz na čistotu prevedenia, bezpečnosť podľa platných noriem a prípravu na moderné spotrebiče.',
        items: [
          'Hrubá inštalácia a drážkovanie',
          'Kompletáž vypínačov a zásuviek',
          'Výmena a modernizácia rozvádzača',
          'Príprava pre indukčnú dosku a spotrebiče',
        ],
        photo: PHOTO_HOMES,
        alt: 'Hrubá elektroinštalácia v byte: vedenia a krabice v stenách pred omietkou',
        caption: 'Bytová inštalácia, Slovensko',
        position: 'object-[50%_50%]',
      },
    ],
  },
  about: {
    title: 'Funkčný výsledok je cieľ, nie bonus',
    intro:
      'Nexel Systems je realizačný partner pre elektroinštalácie a dátové siete v bytových, komerčných aj priemyselných objektoch na Slovensku, v Nemecku a Rakúsku.',
    principles: [
      {
        title: 'Individuálny prístup',
        text: 'Každý projekt vnímame ako jedinečný. Analyzujeme potreby klienta a navrhujeme riešenie, ktoré zodpovedá jeho očakávaniam aj budúcim požiadavkám.',
      },
      {
        title: 'Poriadok v inštaláciách',
        text: 'Presná realizácia podľa projektovej dokumentácie alebo technického zadania. Prehľadné rozvádzače a trasy, pripravené na budúce rozšírenie.',
      },
      {
        title: 'Funkčné odovzdanie',
        text: 'Či ide o byt, rodinný dom, kancelárie alebo väčší objekt, technické riešenie má slúžiť bez potreby neustálych zásahov.',
      },
    ],
    fitsTitle: 'Nexel Systems má zmysel, ak',
    fits: [
      'chcete kvalitnú elektroinštaláciu bez chaosu',
      'hľadáte realizačný tím, na ktorý sa dá spoľahnúť',
      'záleží vám na bezpečnosti a funkčnosti',
      'potrebujete riešenie pre dom, byt alebo firmu',
    ],
    photoAlt: 'Chodba novostavby domova dôchodcov s káblovými žľabmi pod stropom',
    photoCaption: 'Káblové trasy, domov dôchodcov, Nemecko',
  },
  process: {
    title: 'Ako prebieha zákazka',
    intro: 'Naším cieľom nie je len „niečo namontovať“, ale odovzdať systém, ktorý slúži bez neustálych zásahov.',
    steps: [
      { title: 'Ozvete sa', text: 'Zavolajte, napíšte na WhatsApp alebo pošlite krátky popis: typ objektu, rozsah prác a termín.' },
      {
        title: 'Konzultácia a návrh',
        text: 'Prejdeme projektovú dokumentáciu alebo priestor a navrhneme riešenie, ktoré zodpovedá vašim potrebám aj budúcemu rozšíreniu.',
      },
      { title: 'Realizácia', text: 'Montáž presne podľa projektu alebo technického zadania, s poriadkom na stavbe aj v rozvádzači.' },
      { title: 'Odovzdanie', text: 'Odovzdáme systém, ktorý funguje hneď po dokončení. Pri dátových sieťach aj s meraniami a dokumentáciou.' },
    ],
  },
  projects: {
    title: 'Realizácie',
    intro: (n, countries) => `${n} projektov: ${countries}. Všetky fotky sú priamo zo stavieb.`,
    filters: { all: 'Všetky', elektro: 'Elektroinštalácie', data: 'Dátové siete' },
    filterLabel: 'Filtrovať realizácie',
    listLabel: 'Zoznam realizácií',
    swipe: 'Potiahnite do strany pre ďalšie realizácie',
    open: 'Otvoriť detail',
    more: (n) => `Zobraziť všetky realizácie (${n})`,
    less: 'Zobraziť menej',
    photos: (n) => `${n} ${n === 1 ? 'fotka' : n < 5 ? 'fotky' : 'fotiek'}`,
  },
  panel: {
    close: 'Zavrieť',
    closeDetail: 'Zavrieť detail',
    scope: 'Rozsah prác',
    similar: 'Podobný projekt?',
    similarText: 'Opíšte nám ho a ozveme sa.',
    cta: 'Nezáväzná konzultácia',
    prev: 'Predchádzajúca fotka',
    next: 'Ďalšia fotka',
    photo: (title, i, n) => `${title}, fotka ${i} z ${n}`,
    thumb: (i) => `Fotka ${i}`,
  },
  contact: {
    title: 'Máte projekt? Poďme ho prebrať.',
    intro: 'Zavolajte alebo napíšte pár viet o objekte a rozsahu prác. Ozveme sa vám čo najskôr.',
    topics: ['Elektroinštalácia', 'Dátová sieť', 'Oboje'],
    subject: 'Nová správa z webu Nexel Systems',
    placeholder: 'Typ objektu, rozsah prác, mesto a približný termín…',
    phone: 'Telefón',
    whatsapp: 'WhatsApp',
    writeMsg: 'Napísať správu',
    email: 'E-mail',
    need: 'Čo potrebujete?',
    phoneLabel: 'Telefón',
    optional: '(nepovinné)',
    message: 'Správa',
    send: 'Odoslať správu',
    sending: 'Odosielam…',
    sent: 'Odoslané. Ďakujeme, ozveme sa čo najskôr.',
    error: 'Neodoslané. Skúste to znova alebo zavolajte.',
    formLabel: 'Kontaktný formulár',
    emailPh: 'vas@email.sk',
    phonePh: '+421 …',
    notGiven: 'neuvedené',
  },
  service: {
    home: 'Úvod',
    breadcrumb: 'Omrvinková navigácia',
    includes: 'Čo zahŕňa',
    cta: 'Nezáväzná konzultácia',
    other: 'Ďalšia služba',
    seeService: 'Pozrieť službu',
    fromProjects: 'Z našich realizácií',
    projectsIntro: (title) => `Projekty, kde sme robili ${title.toLowerCase()}. Kliknite pre detail a fotky.`,
  },
  footer: {
    about: 'Elektroinštalácie a dátové siete pre firmy aj domácnosti. Slovensko, Nemecko, Rakúsko.',
    page: 'Stránka',
    services: 'Služby',
    contact: 'Kontakt',
    photos: 'Fotky na webe sú z našich realizácií.',
  },
  location: (sk) => sk,
};

const DE_LOCATION: Record<string, string> = {
  Slovensko: 'Slowakei',
  Nemecko: 'Deutschland',
  Rakúsko: 'Österreich',
};

const DE: Dict = {
  htmlLang: 'de',
  meta: {
    title: 'Nexel Systems | Elektroinstallationen und Datennetze',
    description: 'Elektroinstallationen und Datennetze für Unternehmen und Privathaushalte in der Slowakei, in Deutschland und Österreich.',
  },
  nav: [
    { id: 'sluzby', label: 'Leistungen' },
    { id: 'pre-koho', label: 'Für wen' },
    { id: 'realizacie', label: 'Referenzen' },
    { id: 'kontakt', label: 'Kontakt' },
  ],
  header: {
    cta: 'Unverbindliche Beratung',
    home: 'Nexel Systems, Startseite',
    mainNav: 'Hauptnavigation',
    mobileNav: 'Mobile Navigation',
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
    whatsapp: 'Per WhatsApp schreiben',
    skip: 'Zum Inhalt springen',
    lang: 'Sprache',
  },
  hero: {
    markLabel: 'Nexel Systems',
    title: 'Elektroinstallationen und Datennetze',
    sub: 'Von der Wohnung bis zum Großprojekt. In der Slowakei und im Ausland.',
    primary: { label: 'Projekt starten', target: 'kontakt' },
    secondary: { label: 'Unsere Referenzen', target: 'realizacie' },
    facts: [
      { label: 'Wo', value: 'Slowakei, Deutschland, Österreich' },
      { label: 'Für wen', value: 'Wohnungen, Gewerbe und Industrie' },
      { label: 'Wie', value: 'Nach Projektunterlagen' },
    ],
    next: { label: 'Leistungen', target: 'sluzby' },
    photo: {
      src: HERO_PHOTO,
      alt: 'Verteiler und Kabelbündel während der Montage in einem Einkaufszentrum in Österreich',
      caption: 'Montage von Verteilern und Kabeltrassen, Einkaufszentrum',
      meta: 'Österreich',
      position: 'object-[30%_55%]',
      label: 'Von unserer Baustelle',
    },
  },
  services: {
    title: 'Leistungen',
    intro: 'Zwei Bereiche, ein Ausführungsteam. Jeden Auftrag führen wir mit Blick fürs Detail und auf langfristige Funktion aus.',
    more: 'Mehr zur Leistung',
  },
  audience: {
    title: 'Für Großbaustellen und einzelne Wohnungen',
    onPhoto: 'Im Bild:',
    groups: [
      {
        id: 'firmy',
        title: 'Unternehmen und Bauträger',
        text: 'Produktions- und Industrieobjekte, Hotels, Geschäfts- und Büroflächen sowie Sozialeinrichtungen. Wir arbeiten nach Projektunterlagen, auch in Deutschland und Österreich.',
        items: [
          'Starkstromleitungen und Verteiler',
          'Kabelrinnen, Trassen und Beleuchtung',
          'Strukturierte Verkabelung und Serverräume',
          'Arbeit auf laufenden Baustellen',
        ],
        photo: PHOTO_FIRMS,
        alt: 'Verdrahteter Steuerverteiler bei der Montage einer Trafostation in Deutschland',
        caption: 'Fertigung von Trafostationen, Deutschland',
        position: 'object-[50%_30%]',
      },
      {
        id: 'domacnosti',
        title: 'Wohnungen und Einfamilienhäuser',
        text: 'Neubauten und Sanierungen. Wir achten auf saubere Ausführung, Sicherheit nach geltenden Normen und die Vorbereitung für moderne Geräte.',
        items: [
          'Rohinstallation und Schlitzarbeiten',
          'Montage von Schaltern und Steckdosen',
          'Austausch und Modernisierung des Verteilers',
          'Vorbereitung für Induktionskochfeld und Geräte',
        ],
        photo: PHOTO_HOMES,
        alt: 'Elektro-Rohinstallation in einer Wohnung: Leitungen und Dosen in den Wänden vor dem Verputzen',
        caption: 'Wohnungsinstallation, Slowakei',
        position: 'object-[50%_50%]',
      },
    ],
  },
  about: {
    title: 'Ein funktionierendes Ergebnis ist das Ziel, kein Bonus',
    intro:
      'Nexel Systems ist Ausführungspartner für Elektroinstallationen und Datennetze in Wohn-, Gewerbe- und Industrieobjekten in der Slowakei, in Deutschland und Österreich.',
    principles: [
      {
        title: 'Individueller Ansatz',
        text: 'Jedes Projekt ist einzigartig. Wir analysieren die Anforderungen des Kunden und entwickeln eine Lösung, die seinen Erwartungen und künftigen Anforderungen entspricht.',
      },
      {
        title: 'Ordnung in der Installation',
        text: 'Präzise Ausführung nach Projektunterlagen oder technischer Vorgabe. Übersichtliche Verteiler und Trassen, bereit für künftige Erweiterungen.',
      },
      {
        title: 'Funktionierende Übergabe',
        text: 'Ob Wohnung, Einfamilienhaus, Büro oder größeres Objekt: Die technische Lösung soll ohne ständige Eingriffe funktionieren.',
      },
    ],
    fitsTitle: 'Nexel Systems passt zu Ihnen, wenn Sie',
    fits: [
      'eine hochwertige Elektroinstallation ohne Chaos wollen',
      'ein zuverlässiges Ausführungsteam suchen',
      'Wert auf Sicherheit und Funktion legen',
      'eine Lösung für Haus, Wohnung oder Unternehmen brauchen',
    ],
    photoAlt: 'Flur eines Seniorenheim-Neubaus mit Kabelrinnen unter der Decke',
    photoCaption: 'Kabeltrassen, Seniorenheim, Deutschland',
  },
  process: {
    title: 'So läuft ein Auftrag ab',
    intro: 'Unser Ziel ist nicht, „irgendetwas zu montieren“, sondern ein System zu übergeben, das ohne ständige Eingriffe funktioniert.',
    steps: [
      {
        title: 'Sie melden sich',
        text: 'Rufen Sie an, schreiben Sie per WhatsApp oder senden Sie eine kurze Beschreibung: Objektart, Leistungsumfang und Termin.',
      },
      {
        title: 'Beratung und Konzept',
        text: 'Wir prüfen die Projektunterlagen oder den Raum und schlagen eine Lösung vor, die Ihren Anforderungen und künftigen Erweiterungen entspricht.',
      },
      { title: 'Ausführung', text: 'Montage genau nach Projekt oder technischer Vorgabe, mit Ordnung auf der Baustelle und im Verteiler.' },
      { title: 'Übergabe', text: 'Wir übergeben ein System, das sofort funktioniert. Bei Datennetzen inklusive Messungen und Dokumentation.' },
    ],
  },
  projects: {
    title: 'Referenzen',
    intro: (n, countries) => `${n} Projekte: ${countries}. Alle Fotos stammen direkt von unseren Baustellen.`,
    filters: { all: 'Alle', elektro: 'Elektroinstallationen', data: 'Datennetze' },
    filterLabel: 'Referenzen filtern',
    listLabel: 'Liste der Referenzen',
    swipe: 'Zur Seite wischen für weitere Referenzen',
    open: 'Details öffnen',
    more: (n) => `Alle Referenzen anzeigen (${n})`,
    less: 'Weniger anzeigen',
    photos: (n) => `${n} ${n === 1 ? 'Foto' : 'Fotos'}`,
  },
  panel: {
    close: 'Schließen',
    closeDetail: 'Details schließen',
    scope: 'Leistungsumfang',
    similar: 'Ähnliches Projekt?',
    similarText: 'Beschreiben Sie es uns, wir melden uns.',
    cta: 'Unverbindliche Beratung',
    prev: 'Vorheriges Foto',
    next: 'Nächstes Foto',
    photo: (title, i, n) => `${title}, Foto ${i} von ${n}`,
    thumb: (i) => `Foto ${i}`,
  },
  contact: {
    title: 'Haben Sie ein Projekt? Sprechen wir darüber.',
    intro: 'Rufen Sie an oder schreiben Sie uns ein paar Sätze zu Objekt und Leistungsumfang. Wir melden uns so schnell wie möglich.',
    topics: ['Elektroinstallation', 'Datennetz', 'Beides'],
    subject: 'Neue Anfrage über die Website Nexel Systems (DE)',
    placeholder: 'Objektart, Leistungsumfang, Ort und ungefährer Termin…',
    phone: 'Telefon',
    whatsapp: 'WhatsApp',
    writeMsg: 'Nachricht schreiben',
    email: 'E-Mail',
    need: 'Was brauchen Sie?',
    phoneLabel: 'Telefon',
    optional: '(optional)',
    message: 'Nachricht',
    send: 'Nachricht senden',
    sending: 'Wird gesendet…',
    sent: 'Gesendet. Danke, wir melden uns so schnell wie möglich.',
    error: 'Nicht gesendet. Bitte erneut versuchen oder anrufen.',
    formLabel: 'Kontaktformular',
    emailPh: 'ihre@email.de',
    phonePh: '+49 …',
    notGiven: 'nicht angegeben',
  },
  service: {
    home: 'Startseite',
    breadcrumb: 'Brotkrumen-Navigation',
    includes: 'Was dazugehört',
    cta: 'Unverbindliche Beratung',
    other: 'Weitere Leistung',
    seeService: 'Leistung ansehen',
    fromProjects: 'Aus unseren Referenzen',
    projectsIntro: (title) => `Projekte aus dem Bereich ${title}. Klicken Sie für Details und Fotos.`,
  },
  footer: {
    about: 'Elektroinstallationen und Datennetze für Unternehmen und Privathaushalte. Slowakei, Deutschland, Österreich.',
    page: 'Seite',
    services: 'Leistungen',
    contact: 'Kontakt',
    photos: 'Alle Fotos stammen aus unseren Projekten.',
  },
  location: (sk) => DE_LOCATION[sk] ?? sk,
  serviceText: {
    elektroinstalacia: {
      title: 'Elektroinstallationen',
      subtitle: 'Starkstrom',
      description: `Die zuverlässige Grundlage jedes Gebäudes.

      Die Elektroinstallation ist die Basis eines sicheren und funktionsfähigen Gebäudes, vom Einfamilienhaus bis zum Industrieobjekt. Bei Nexel Systems konzentrieren wir uns auf die präzise Ausführung nach Projektunterlagen oder technischer Vorgabe.

      Wir realisieren Starkstromleitungen, Verteiler und die Vorbereitung der Elektroinstallation für weitere Gewerke, damit das System für künftige Erweiterungen und einen störungsfreien Betrieb bereit ist.`,
      features: ['Industrie- und Hausinstallationen', 'Starkstromleitungen und Verteiler', 'Vorbereitung für technische Anlagen'],
      imageAlt: 'Verdrahteter Verteiler in einem Seniorenheim in Deutschland',
      metaTitle: 'Elektroinstallationen | Nexel Systems',
      metaDescription:
        'Elektroinstallationen für Wohnungen, Einfamilienhäuser und Industrieobjekte: Starkstromleitungen, Verteiler und sichere Installationen nach Maß.',
    },
    'datove-siete': {
      title: 'Datennetze',
      subtitle: 'Schwachstrom',
      description: `Stabile Infrastruktur für Daten und Kommunikation.

      In der digitalen Welt ist ein zuverlässiges Datennetz genauso wichtig wie Strom. Wir realisieren Datennetze für Wohn-, Gewerbe- und Industrieobjekte mit Fokus auf Stabilität und Übersichtlichkeit.

      Wir verlegen strukturierte Verkabelung und Netzwerkleitungen nach Projektunterlagen. In größeren Objekten installieren wir Glasfasertrassen, Rack-Lösungen und Netzwerkkomponenten, damit das Netz auch hohen Lasten gewachsen ist.`,
      features: ['Strukturierte Verkabelung (Kupfer/Glasfaser)', 'Serverräume und Racksysteme', 'Messungen und Dokumentation'],
      imageAlt: 'Datenschrank mit Switches und SD-WAN-Router',
      metaTitle: 'Datennetze | Nexel Systems',
      metaDescription:
        'Strukturierte Verkabelung, Glasfasertrassen und Netzwerkleitungen für Büro-, Wohn- und Industrieobjekte. Zuverlässige Infrastruktur für Daten und Kommunikation.',
    },
  },
  projectText: {
    16: {
      title: 'Wohnbauprojekt Slnečnice',
      category: 'Wohngebäude',
      description:
        'Elektroinstallationsarbeiten im Wohnbauprojekt Slnečnice in Bratislava. Leitungen in Technik- und Gemeinschaftsräumen, Notbeleuchtung und Leuchten an den Laubengängen.',
      about:
        'Elektroinstallationsarbeiten im Wohnbauprojekt Slnečnice in Bratislava. Wir verlegten Aufputzleitungen in Technik- und Gemeinschaftsräumen, installierten Not- und Fluchtwegbeleuchtung und montierten die Leuchten an den Laubengängen.',
      scope: [
        'Aufputzleitungen in Technikräumen',
        'Not- und Fluchtwegbeleuchtung',
        'Beleuchtung von Gemeinschaftsräumen und Laubengängen',
        'Montage von Leuchten und Abzweigdosen',
      ],
    },
    5: {
      title: 'Wohnungsinstallationen',
      category: 'Wohninstallationen',
      description:
        'Komplette Elektroinstallationen für Einfamilienhäuser und Wohnungen. Fokus auf Details, saubere Ausführung und Sicherheit nach aktuellen Normen.',
      about:
        'Ausführung kompletter Elektroinstallationsarbeiten für Einfamilienhäuser und Wohnungen. Die Projekte umfassten Rohinstallation, Schlitzarbeiten, die Montage von Schaltern und Steckdosen sowie den Austausch und die Modernisierung von Wohnungsverteilern. Im Fokus standen Sicherheit, Ästhetik und die Vorbereitung für moderne Geräte.',
      scope: [
        'Rohinstallation und Schlitzarbeiten',
        'Montage von Schaltern und Steckdosen',
        'Austausch und Modernisierung von Wohnungsverteilern',
        'Vorbereitung für Induktionskochfelder und Geräte',
        'Fachprüfung',
      ],
    },
    6: {
      title: 'Hotelkomplex',
      category: 'Elektroinstallationen',
      description:
        'Umfangreiche Elektroinstallation für einen modernen Hotelkomplex in Deutschland. Starkstromleitungen, Beleuchtung und technische Infrastruktur.',
      about:
        'Umfangreiche Elektroinstallation für einen modernen Hotelkomplex in Deutschland. Die Arbeiten umfassten komplette Starkstrominstallationen der Zimmer, die Montage der Hauptverteiler, die Installation von Not- und Betriebsbeleuchtung sowie die Verkabelung der Hotelsysteme gemäß deutschen Normen.',
      scope: [
        'Komplette Starkstrominstallation der Zimmer',
        'Montage und Anschluss der Hauptverteiler',
        'Installation von Not- und Betriebsbeleuchtung',
        'Verkabelung der Hotelsysteme',
        'Installation von Datendosen und Verteilern',
      ],
    },
    7: {
      title: 'Seniorenheim',
      category: 'Elektroinstallationen',
      description: 'Komplette Elektroinstallationsarbeiten für den Neubau einer Pflegeeinrichtung. Starkstromleitungen, Beleuchtung und Rufsysteme.',
      about:
        'Komplette Ausführung der Elektroinstallation für den Neubau einer Sozialeinrichtung. Das Projekt umfasste halogenfreie Verkabelung in Fluchtwegen, ein Schwesternrufsystem, Not- und Sicherheitsbeleuchtung sowie die Dateninfrastruktur für den Verwaltungsbereich.',
      scope: [
        'Komplette Verkabelung der Bewohnerzimmer',
        'Schwesternrufsystem',
        'Montage und Anschluss der Unterverteiler',
        'LED-Beleuchtung mit DALI-Steuerung',
        'Datenleitungen für die Verwaltung',
      ],
    },
    8: {
      title: 'Fertigung von Trafostationen',
      category: 'Industrieinstallationen',
      description: 'Montage und Komplettierung von Verteilertrafostationen für das deutsche Stromnetz. Installation von MS/NS-Technik.',
      about:
        'Montage und Komplettierung von Verteilertrafostationen für das Stromnetz. Das Projekt umfasste das Setzen der Transformatoren, die Verbindung von MS- und NS-Schaltanlagen, die Installation von Messkreisen und die komplette Erdung der Technik in kompakten Betonstationen.',
      scope: ['Montage von MS-Schaltanlagen', 'Installation von NS-Verteilern', 'Verkabelung und Anschluss der Transformatoren', 'Erdung und Sicherheitselemente'],
    },
    9: {
      title: 'Einkaufszentrum',
      category: 'Gewerbeflächen',
      description: 'Elektroinstallationen für Verkaufsflächen in Österreich. Beleuchtung, Starkstromleitungen und Dateninfrastruktur.',
      about:
        'Elektroinstallationen für Verkaufsflächen mit Fokus auf eine saubere Optik der Installation. Wir montierten Kabeltrassen mithilfe von Hebebühnen, installierten Design- und technische Beleuchtung, schlossen die Verteiler der Geschäftseinheiten an und bereiteten Schwachstromsysteme vor.',
      scope: [
        'Montage von Kabelrinnen und Gitterrinnen',
        'Verkabelung für Beleuchtung und Steckdosenkreise',
        'Anschluss der Verteiler für Geschäftseinheiten',
        'Installation der Notbeleuchtung',
        'Vorbereitung für Schwachstromsysteme',
      ],
    },
    10: {
      title: 'Büroflächen',
      category: 'Gewerbeflächen',
      description: 'Installation von Stark- und Schwachstromleitungen für moderne Büroflächen. Fokus auf Funktionalität und flexible Arbeitsplätze.',
      about:
        'Installation von Stark- und Schwachstromleitungen in einem Verwaltungsgebäude. Die Lösung umfasste die komplette Verkabelung in Bodenkanälen, die Montage von Steckdosen, Datenleitungen Cat.7, die Bürobeleuchtung und die Montage von Brandmeldern.',
      scope: ['Montage von Steckdosen', 'Datenleitungen Cat.7', 'Anpassung und Erweiterung der Verteiler', 'Beleuchtung von Fluren und Büros', 'Montage von Brandmeldern'],
    },
    11: {
      title: 'Volvo-Werk',
      category: 'Industrieinstallationen',
      description: 'Elektroinstallationsarbeiten beim Bau eines neuen strategischen Werks für Elektrofahrzeuge in der Ostslowakei.',
      about:
        'Elektroinstallationsarbeiten beim Bau eines strategischen Werks. Die Ausführung umfasste die Montage von Kabelrinnen, Starkstromleitungen für die Produktionstechnik, Industriebeleuchtung und den Anschluss von Verteilern während des laufenden Baubetriebs.',
      scope: ['Montage von Kabelrinnen und Gitterrinnen', 'Starkstromleitungen für Produktionstechnik', 'Installation der Industriebeleuchtung', 'Anschluss der NS-Verteiler'],
    },
    13: {
      title: 'SD-WAN-Infrastruktur',
      category: 'Datennetze',
      description: 'Modernisierung der Netzwerkinfrastruktur für ein Netz von Gesundheitseinrichtungen. Einführung von SD-WAN für eine sichere Vernetzung.',
      about:
        'Modernisierung der Netzwerkinfrastruktur für ein Netz von Gesundheitseinrichtungen mit dem Ziel einer stabilen und sicheren Vernetzung. Die Umsetzung umfasste den kompletten Austausch der Datenschränke, den Einsatz von SD-WAN-Routern und aktiven Komponenten sowie die Ordnung der Verkabelung.',
      scope: ['Austausch und Ordnung der Rackschränke', 'Installation von SD-WAN-Routern und Switches', 'Kabelmanagement', 'Notstromversorgung (USV)'],
    },
    14: {
      title: 'Strukturierte Verkabelung von Büros',
      category: 'Datennetze',
      description: 'Komplette strukturierte Verkabelung für Büroflächen. Schnelle und stabile Konnektivität für alle Arbeitsplätze.',
      about:
        'Umsetzung einer modernen Dateninfrastruktur für Büroflächen. Das Projekt umfasste das Ziehen und Binden der Kabel in Doppelböden und Decken. Im Fokus standen Übersichtlichkeit und künftige Erweiterbarkeit des Netzes.',
      scope: ['Montage von Kabelrinnen', 'Ziehen und Binden der Kabel', 'Kabelführung in Doppelböden', 'Vorbereitung der Trassen für Schwachstrom'],
    },
  },
};

export const DICT: Record<Lang, Dict> = { sk: SK, de: DE };

export const useT = (): Dict => DICT[useLang()];

export const getServices = (lang: Lang) =>
  SERVICES.map((s) => {
    const tr = DICT[lang].serviceText?.[s.slug];
    return { ...s, ...(tr ?? {}), features: [...(tr?.features ?? s.features)] };
  });

export const getProjects = (lang: Lang): Project[] => {
  const d = DICT[lang];
  return PROJECTS_SK.map((p) => {
    const tr = d.projectText?.[p.id];
    return {
      ...p,
      location: d.location(p.location),
      ...(tr ? { title: tr.title, category: tr.category, description: tr.description } : {}),
      details: { ...p.details, ...(tr ? { about: tr.about, scope: tr.scope } : {}) },
    };
  });
};
