// Realizácie Nexel Systems. Fotky sú skutočné zábery zo stavieb.

export interface Project {
  id: number;
  title: string;
  category: string;
  type: 'elektro' | 'data';
  location: string;
  year: string;
  image: string;
  description: string;
  tags: string[];
  details: {
    about: string;
    scope: string[];
    gallery: string[];
  };
}

export const projects: Project[] = [
  {
    id: 16,
    title: "Bytová výstavba Slnečnice",
    category: "Bytové domy",
    type: "elektro",
    location: "Bratislava",
    year: "",
    image: "/projekty/slnecnice-3.jpg",
    description: "Elektroinštalačné práce na bytovom projekte Slnečnice v Bratislave. Rozvody v technických a spoločných priestoroch, núdzové osvetlenie a svietidlá na pavlačiach.",
    tags: ["Bytové domy", "Bratislava", "Silnoprúd"],
    details: {
      about: "Elektroinštalačné práce na bytovom projekte Slnečnice v Bratislave. Realizovali sme povrchové rozvody v technických a spoločných priestoroch, núdzové a únikové osvetlenie a montáž svietidiel na pavlačiach.",
      scope: [
        "Povrchové rozvody v technických priestoroch",
        "Núdzové a únikové osvetlenie",
        "Osvetlenie spoločných priestorov a pavlačí",
        "Montáž svietidiel a rozvodných krabíc"
      ],
      gallery: [
        "/projekty/slnecnice-3.jpg",
        "/projekty/slnecnice-2.jpg",
        "/projekty/slnecnice-1.jpg"
      ]
    }
  },
  {
    id: 5,
    title: "Bytové inštalácie",
    category: "Domové inštalácie",
    type: "elektro",
    location: "Slovensko",
    year: "2025",
    image: "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770406058/IMG_6552_f6ilnq.jpg",
    description: "Komplexné elektroinštalačné práce pre rodinné domy a byty. Dôraz na detail, čistotu prevedenia a bezpečnosť podľa najnovších noriem.",
    tags: ["Rekonštrukcia", "Novostavba", "Silnoprúd"],
    details: {
      about: "Realizácia kompletných elektroinštalačných prác pre rodinné domy a byty. Projekty zahŕňali hrubú inštaláciu, drážkovanie, kompletáž vypínačov a zásuviek, ako aj výmenu a modernizáciu bytových rozvádzačov. Dôraz bol kladený na bezpečnosť, estetiku a prípravu pre moderné spotrebiče.",
      scope: [
        "Hrubá inštalácia a drážkovanie",
        "Kompletáž vypínačov a zásuviek",
        "Výmena a modernizácia bytových rozvádzačov",
        "Príprava pre indukčné dosky a spotrebiče",
        "Odborná prehliadka"
      ],
      gallery: [
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770406058/IMG_6552_f6ilnq.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770406057/IMG_6553_rav0xy.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770406056/IMG_6453_ouvfns.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/v1770571741/IMG_8410_fciexs.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/v1770571740/IMG_8403_byco8i.jpg"
      ]
    }
  },
  {
    id: 6,
    title: "Hotelový komplex",
    category: "Elektroinštalácie",
    type: "elektro",
    location: "Nemecko",
    year: "2025",
    image: "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770406551/IMG_4174_znsklv.jpg",
    description: "Rozsiahla elektroinštalácia pre moderný hotelový komplex v Nemecku. Realizácia silnoprúdových rozvodov, osvetlenia a technického zázemia.",
    tags: ["Hotel", "Zahraničie", "Silnoprúd"],
    details: {
      about: "Rozsiahla elektroinštalácia pre moderný hotelový komplex v Nemecku. Práce zahŕňali kompletné silnoprúdové inštalácie izieb, montáž hlavných rozvádzačov, inštaláciu núdzového a prevádzkového osvetlenia a kabeláž pre hotelové systémy v súlade s nemeckými normami.",
      scope: [
        "Kompletné silnoprúdové inštalácie izieb",
        "Montáž a zapojenie hlavných rozvádzačov",
        "Inštalácia núdzového a prevádzkového osvetlenia",
        "Kabeláž pre hotelové systémy",
        "Inštalácia dátových zásuviek a rozvádzačov"
      ],
      gallery: [
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770406550/IMG_7922_ahu4iv.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770406550/IMG_7923_huakuc.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770406549/IMG_1560_whceao.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770406549/IMG_1559_gsbppi.jpg"
      ]
    }
  },
  {
    id: 7,
    title: "Domov dôchodcov",
    category: "Elektroinštalácie",
    type: "elektro",
    location: "Nemecko",
    year: "2024",
    image: "https://res.cloudinary.com/duvaxlkw3/image/upload/v1770568891/20230725_074555_unjj8s.jpg",
    description: "Kompletné elektroinštalačné práce pre novostavbu pobytového zariadenia. Inštalácia silnoprúdových rozvodov, osvetlenia a dorozumievacích systémov.",
    tags: ["Zahraničie", "Zdravotníctvo", "Silnoprúd"],
    details: {
      about: "Komplexná realizácia elektroinštalácií pre novostavbu zariadenia sociálnych služieb. Projekt zahŕňal inštaláciu bezhalogénovej kabeláže v únikových trasách, systém privolania personálu, núdzové a zálohované osvetlenie a dátovú infraštruktúru pre administratívnu časť objektu.",
      scope: [
        "Kompletná kabeláž pre hosťovské izby",
        "Systém privolania sestry",
        "Montáž a zapojenie podružných rozvádzačov",
        "Inštalácia LED osvetlenia s riadením DALI",
        "Dátové rozvody pre administratívu"
      ],
      gallery: [
        "https://res.cloudinary.com/duvaxlkw3/image/upload/v1770568890/20230708_090651_mlgsop.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/v1770568891/20230724_083640_odguwb.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/v1770568891/20230530_080728_aqhahe.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/v1770568890/20230731_152539_xbuedt.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/v1770568891/20230621_133212_y6wrev.jpg"
      ]
    }
  },
  {
    id: 8,
    title: "Výroba trafostaníc",
    category: "Priemyselné inštalácie",
    type: "elektro",
    location: "Nemecko",
    year: "2023",
    image: "https://res.cloudinary.com/duvaxlkw3/image/upload/v1770569039/IMG_6836_nglhot.jpg",
    description: "Montáž a kompletizácia distribučných trafostaníc pre nemeckú energetickú sieť. Inštalácia VN/NN technológií.",
    tags: ["VN/NN", "Energetika", "Priemysel"],
    details: {
      about: "Montáž a kompletizácia distribučných trafostaníc pre energetickú sieť. Projekt zahŕňal osadenie transformátorov, prepojenie VN a NN rozvádzačov, inštaláciu meracích obvodov a kompletné uzemnenie technológií v kompaktných betónových skeletoch.",
      scope: [
        "Montáž VN rozvádzačov",
        "Inštalácia NN rozvádzačov",
        "Kabeláž a pripojenie transformátorov",
        "Uzemnenie a bezpečnostné prvky"
      ],
      gallery: [
        "https://res.cloudinary.com/duvaxlkw3/image/upload/v1770569041/IMG_6840_slv127.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/v1770569040/IMG_6796_m1uhvy.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/v1770569040/IMG_0630_segmd4.jpg"
      ]
    }
  },
  {
    id: 9,
    title: "Obchodné centrum",
    category: "Komerčné priestory",
    type: "elektro",
    location: "Rakúsko",
    year: "2024",
    image: "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770571500/IMG_6392_ozxcpy.jpg",
    description: "Elektroinštalácie pre obchodné priestory v Rakúsku. Realizácia osvetlenia, silnoprúdových rozvodov a dátovej infraštruktúry.",
    tags: ["Retail", "Zahraničie", "Osvetlenie"],
    details: {
      about: "Elektroinštalácie pre obchodné priestory s dôrazom na estetiku inštalácií. Realizovali sme montáž káblových trás pomocou plošín, inštaláciu dizajnového a technického osvetlenia, zapojenie rozvádzačov pre obchodné jednotky a prípravu pre slaboprúdové systémy.",
      scope: [
        "Montáž káblových žľabov a roštov",
        "Kabeláž pre osvetlenie a zásuvkové obvody",
        "Zapojenie rozvádzačov pre obchodné jednotky",
        "Inštalácia núdzového osvetlenia",
        "Príprava pre slaboprúdové systémy"
      ],
      gallery: [
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770571498/IMG_6170_abuoaw.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770571499/IMG_6241_hxuylr.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770571500/IMG_6380_ccyqjt.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770571499/IMG_6240_mnvgd4.jpg"
      ]
    }
  },
  {
    id: 10,
    title: "Kancelárske priestory",
    category: "Komerčné priestory",
    type: "elektro",
    location: "Rakúsko",
    year: "2023",
    image: "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770572084/IMG_3335_bb1eul.jpg",
    description: "Inštalácia silnoprúdových a slaboprúdových rozvodov pre moderné administratívne priestory. Dôraz na funkčnosť a flexibilitu pracovných miest.",
    tags: ["Office", "Zahraničie", "Dáta"],
    details: {
      about: "Inštalácia silnoprúdových a slaboprúdových rozvodov v administratívnej budove. Riešenie zahŕňalo komplexnú kabeláž v podlahových kanáloch, montáž zásuviek, dátové rozvody Cat.7, osvetlenie kancelárií a montáž požiarnych hlásičov.",
      scope: [
        "Montáž zásuviek",
        "Dátové rozvody Cat.7",
        "Úpravy a doplnenie rozvádzačov",
        "Osvetlenie chodieb a kancelárií",
        "Montáž požiarnych hlásičov"
      ],
      gallery: [
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770572088/IMG_1559_p5g0c4.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770572086/IMG_3333_q0ogfm.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770572087/IMG_2279_vdnphh.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770572085/IMG_1560_ojpnyj.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770572086/IMG_1567_ympu1o.jpg"
      ]
    }
  },
  {
    id: 11,
    title: "Výrobný závod Volvo",
    category: "Priemyselné inštalácie",
    type: "elektro",
    location: "Valaliky",
    year: "2025",
    image: "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770572338/IMG_9385_mocqif.jpg",
    description: "Elektroinštalačné práce na výstavbe nového strategického závodu pre elektromobily na východnom Slovensku.",
    tags: ["Automotive", "Priemysel", "Novostavba"],
    details: {
      about: "Elektroinštalačné práce na výstavbe strategického závodu. Realizácia zahŕňala montáž káblových žľabov, silnoprúdové rozvody pre technológie, priemyselné osvetlenie a zapojenie rozvádzačov v prostredí prebiehajúcej výstavby.",
      scope: [
        "Montáž káblových žľabov a roštov",
        "Silnoprúdové rozvody pre technológie",
        "Inštalácia priemyselného osvetlenia",
        "Zapojenie rozvádzačov NN"
      ],
      gallery: [
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770572338/IMG_9385_mocqif.jpg"
      ]
    }
  },
  {
    id: 13,
    title: "SD-WAN infraštruktúra",
    category: "Dátové siete",
    type: "data",
    location: "Slovensko",
    year: "2025",
    image: "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770580086/IMG_5854_gr5jxa.jpg",
    description: "Modernizácia sieťovej infraštruktúry pre sieť zdravotníckych prevádzok. Implementácia SD-WAN technológie pre bezpečné prepojenie.",
    tags: ["SD-WAN", "Zdravotníctvo", "Dáta"],
    details: {
      about: "Modernizácia sieťovej infraštruktúry pre sieť zdravotníckych prevádzok s cieľom zabezpečiť stabilné a bezpečné prepojenie. Implementácia zahŕňala kompletnú výmenu dátových rozvádzačov, nasadenie SD-WAN routerov, aktívnych prvkov a organizáciu kabeláže.",
      scope: [
        "Výmena a organizácia RACK skríň",
        "Inštalácia SD-WAN routerov a switchov",
        "Cable management (usporiadanie kabeláže)",
        "Záložné napájanie (UPS)"
      ],
      gallery: [
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770580086/IMG_5854_gr5jxa.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770580088/IMG_5527_sgcgmb.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770580083/IMG_6531_fmoetf.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770573475/IMG_6317_twywwh.jpg"
      ]
    }
  },
  {
    id: 14,
    title: "Štruktúrovaná kabeláž kancelárií",
    category: "Dátové siete",
    type: "data",
    location: "Slovensko",
    year: "2025",
    image: "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770580081/IMG_0070_hmu9nw.jpg",
    description: "Komplexná realizácia štruktúrovanej kabeláže pre kancelárske priestory. Zabezpečenie rýchlej a stabilnej konektivity pre pracovné stanice.",
    tags: ["Kancelárie", "Cat.6A", "Dáta"],
    details: {
      about: "Realizácia modernej dátovej infraštruktúry pre kancelárske priestory. Projekt zahŕňal ťahanie a vyväzovanie kabeláže v zdvojených podlahách a stropoch. Dôraz bol kladený na prehľadnosť a budúcu rozšíriteľnosť siete.",
      scope: [
        "Montáž káblových žľabov",
        "Ťahanie a vyväzovanie kabeláže",
        "Organizácia káblov v zdvojených podlahách",
        "Príprava trás pre slaboprúd"
      ],
      gallery: [
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770580081/IMG_0070_hmu9nw.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770580075/IMG_0056_b9naiz.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770580075/IMG_0047_tblgtz.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770580074/IMG_0041_t1bhef.jpg",
        "https://res.cloudinary.com/duvaxlkw3/image/upload/f_auto,q_auto/v1770580080/IMG_0069_qn690h.jpg"
      ]
    }
  }
];
