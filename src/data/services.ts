import { Zap, Network } from 'lucide-react';

export const SERVICES = [
  {
    id: 1,
    slug: 'elektroinstalacia',
    title: 'Elektroinštalácie',
    subtitle: 'Silnoprúd',
    icon: Zap,
    image: 'https://res.cloudinary.com/duvaxlkw3/image/upload/v1770568891/20230725_074555_unjj8s.jpg',
    imageAlt: 'Zapojený rozvádzač v domove dôchodcov v Nemecku',
    metaTitle: 'Elektroinštalácie | Nexel Systems',
    metaDescription:
      'Profesionálne elektroinštalácie pre rodinné domy, byty a priemyselné objekty. Silnoprúdové rozvody, rozvádzače a bezpečné inštalácie na mieru.',
    description: `Spoľahlivý základ každej budovy.

    Elektroinštalácia je základom bezpečnej a funkčnej budovy – od rodinných domov až po priemyselné objekty. V Nexel Systems sa zameriavame na presnú realizáciu elektroinštalácií podľa projektovej dokumentácie alebo technického zadania.

    Realizujeme silnoprúdové rozvody, rozvádzače a prípravu elektroinštalácie pre ďalšie technológie tak, aby bol systém pripravený na budúce rozšírenie a bezproblémovú prevádzku.`,
    features: [
      'Priemyselné a domové inštalácie',
      'Silnoprúdové rozvody a rozvádzače',
      'Príprava pre technológie',
    ],
  },
  {
    id: 2,
    slug: 'datove-siete',
    title: 'Dátové siete',
    subtitle: 'Slaboprúd',
    icon: Network,
    image: 'https://res.cloudinary.com/duvaxlkw3/image/upload/v1770580086/IMG_5854_gr5jxa.jpg',
    imageAlt: 'Dátový rozvádzač so switchmi a SD-WAN routerom',
    metaTitle: 'Dátové siete | Nexel Systems',
    metaDescription:
      'Štruktúrovaná kabeláž, optické trasy a sieťové rozvody pre kancelárske, bytové aj priemyselné objekty. Spoľahlivá infraštruktúra pre dáta a komunikáciu.',
    description: `Stabilná infraštruktúra pre dáta a komunikáciu.

    V dnešnej digitálnej dobe je spoľahlivá dátová sieť rovnako dôležitá ako elektrina. V Nexel Systems realizujeme dátové siete pre bytové, komerčné aj priemyselné objekty s dôrazom na stabilitu a prehľadnosť.

    Realizujeme štruktúrovanú kabeláž a sieťové rozvody podľa projektovej dokumentácie. Pre väčšie objekty inštalujeme optické trasy, rackové riešenia a sieťové prvky tak, aby bola sieť pripravená na vysokú záťaž.`,
    features: [
      'Štruktúrovaná kabeláž (metal/optika)',
      'Serverovne a rackové systémy',
      'Merania a dokumentácia',
    ],
  },
] as const;

export type ServiceSlug = (typeof SERVICES)[number]['slug'];
