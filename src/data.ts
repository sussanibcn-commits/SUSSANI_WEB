/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { QueFemItem, FilosofiaItem, ValorItem } from "./types";

export const QUE_FEM_ITEMS: QueFemItem[] = [
  {
    id: "negocis-digitals",
    title: "Negocis Digitals",
    shortDesc: "Dissenyem i definim models de negoci escalables preparats per competir en l'economia moderna.",
    longDesc: "Analitzem el mercat, identifiquem oportunitats i creem estructures de negoci digitals sòlides. Des de la proposta de valor fins a l'estratègia de monetització, t'ajudem a crear una plataforma de creixement continu.",
    benefits: [
      "Models de subscripció (SaaS)",
      "Anàlisi de viabilitat financera i operativa",
      "Arquitectura de mercat i captació de clients",
      "Escalabilitat d'infraestructura i processos"
    ],
    icon: "Briefcase",
    tag: "Negocis"
  },
  {
    id: "ecommerce",
    title: "eCommerce",
    shortDesc: "Botigues en línia d'alt rendiment optimitzades per a la conversió i l'experiència d'usuari.",
    longDesc: "L'eCommerce és més que tenir una botiga oberta; és dissenyar una experiència de compra immillorable. Desenvolupem plataformes ràpides, intuïtives i perfectament integrades amb la teva logística i sistemes de gestió.",
    benefits: [
      "Optimització de la taxa de conversió (CRO)",
      "Checkout ultraràpid i passarel·les de pagament segures",
      "Integració amb ERP, CRM i gestors d'estoc",
      "Personalització de l'experiència de compra"
    ],
    icon: "ShoppingBag",
    tag: "Vendes"
  },
  {
    id: "amazon-fba",
    title: "Amazon FBA",
    shortDesc: "Consultoria avançada, optimització de llistats i gestió de logística global a Amazon.",
    longDesc: "Dominem l'ecosistema d'Amazon FBA (Fulfillment by Amazon). T'ajudem a llançar marques de distribució pròpia, optimitzar el posicionament orgànic dels teus productes (SEO d'Amazon), gestionar campanyes de publicitat PPC i estructurar una cadena logístic-operativa d'alt rendiment per maximitzar els teus marges de benefici.",
    benefits: [
      "Optimització SEO de llistats i contingut A+",
      "Gestió integral de campanyes Amazon PPC",
      "Planificació d'estocs i logística global FBA",
      "Estratègies de llançament i creació de Marca Privada (Private Label)"
    ],
    icon: "Package",
    tag: "Amazon"
  },
  {
    id: "emprenedoria",
    title: "Emprenedoria",
    shortDesc: "Acompanyem fundadors i startups des de la idea inicial fins al llançament i finançament.",
    longDesc: "L'emprenedoria requereix passió, però també mètode. T'ajudem a validar les teves hipòtesis de negoci ràpidament mitjançant metodologies Lean Startup, minimitzant el risc i accelerant el temps de llançament.",
    benefits: [
      "Validació de MVP (Mínim Producte Viable)",
      "Metodologies àgils i Lean Startup",
      "Preparació per a rondes de finançament",
      "Mentoria de creixement i estratègia"
    ],
    icon: "Rocket",
    tag: "Startups"
  },
  {
    id: "tecnologia",
    title: "Tecnologia",
    shortDesc: "Desenvolupament frontend i backend modern, robust, ràpid i preparat pel futur.",
    longDesc: "Construïm aplicacions web i mòbils amb les millors pràctiques d'enginyeria. Utilitzem arquitectures modernes que garanteixen velocitat de càrrega excel·lent, seguretat de dades i un manteniment senzill.",
    benefits: [
      "Desenvolupament web modern i SPA (Single Page Apps)",
      "Arquitectures Serverless i API-first",
      "Alt rendiment i Core Web Vitals optimitzats",
      "Seguretat robusta i protocols de privacitat"
    ],
    icon: "Code2",
    tag: "Sistemes"
  },
  {
    id: "ia",
    title: "Intel·ligència Artificial",
    shortDesc: "Integrem solucions d'IA darrera generació per automatitzar i millorar productes.",
    longDesc: "Portem el poder del processament del llenguatge natural, la generació de contingut intel·ligent i el machine learning directament al teu negoci per oferir serveis personalitzats i anàlisis predictives d'alt nivell.",
    benefits: [
      "Implementació de models LLM i xatbots intel·ligents",
      "Anàlisi de sentiments i de dades massives",
      "Generació dinàmica de contingut personalitzat",
      "Sistemes de recomanació avançats"
    ],
    icon: "Cpu",
    tag: "Futur"
  },
  {
    id: "automatitzacio",
    title: "Automatització",
    shortDesc: "Optimitzem els teus processos operatius eliminant tasques repetitives.",
    longDesc: "Reduïm el treball manual creant fluxos d'informació automàtics entre les teves diferents aplicacions (CRM, eCommerce, correu, xarxes socials), permetent que el teu equip es concentri en allò que realment aporta valor.",
    benefits: [
      "Connexió d'eines via APIs i plataformes d'automatització",
      "Automatització de màrqueting i comunicació amb clients",
      "Sincronització de dades en temps real",
      "Estalvi massiu d'hores de treball operatiu"
    ],
    icon: "Zap",
    tag: "Eficiència"
  },
  {
    id: "estrategia",
    title: "Estratègia Digital",
    shortDesc: "Marquem el full de ruta per posicionar la teva marca i multiplicar la teva visibilitat.",
    longDesc: "No fem accions aïllades. Dissenyem estratègies de creixement integral que connecten el teu posicionament de marca, el contingut, el SEO i els canals publicitaris per generar un flux constant de leads i vendes.",
    benefits: [
      "Auditoria digital i anàlisi de la competència",
      "Posicionament SEO de màxima precisió",
      "Estratègia d'inbound marketing i embuts de conversió",
      "Branding i arquitectura de marca digital"
    ],
    icon: "Compass",
    tag: "Estratègia"
  },
  {
    id: "innovacio",
    title: "Innovació",
    shortDesc: "Explorem noves fronteres per mantenir el teu negoci un pas per davant de la competència.",
    longDesc: "La innovació no és una opció, és un requisit per sobreviure. T'ajudem a implementar noves tendències de mercat, experimentar de manera controlada i adoptar canvis culturals orientats a la millora contínua.",
    benefits: [
      "Recerca de noves tendències de l'ecosistema digital",
      "Tallers de disseny de futur i creativitat",
      "Prototipat ràpid de nous serveis",
      "Cultura empresarial de disrupció i obertura"
    ],
    icon: "Lightbulb",
    tag: "Idea"
  },
  {
    id: "creixement",
    title: "Creixement Empresarial",
    shortDesc: "Accelerem el creixement del teu projecte augmentant vendes i fidelització.",
    longDesc: "Treballem sota metodologies de Growth Hacking per trobar els punts de palanca del teu negoci. Analitzem cada etapa de l'embut (adquisició, activació, retenció, recomanació i ingressos) per multiplicar els teus resultats.",
    benefits: [
      "Optimització del Customer Journey i fidelització",
      "Estratègies d'adquisició orgàniques i de pagament",
      "Anàlisi exhaustiva d'analítica i KPIs clau",
      "Tests A/B per a la millora contínua del producte"
    ],
    icon: "TrendingUp",
    tag: "Growth"
  },
  {
    id: "transformacio",
    title: "Transformació Digital",
    shortDesc: "Digitalitzem el negoci tradicional per adaptar-lo als nous hàbits de consum.",
    longDesc: "Acompanyem les empreses consolidades en el seu procés d'evolució digital. Redissenyem canals de distribució, facilitem el teletreball eficient i introduïm una cultura de presa de decisions basada en dades.",
    benefits: [
      "Digitalització de canals de venda tradicionals",
      "Cultura de dades (Data-Driven Decision Making)",
      "Eines de col·laboració en el núvol i teletreball",
      "Capacitació digital d'equips i líders"
    ],
    icon: "Layers",
    tag: "Evolució"
  }
];

export const FILOSOFIA_ITEMS: FilosofiaItem[] = [
  {
    id: "canvi",
    title: "El canvi com a única constant",
    description: "El món digital no s'atura. El nostre objectiu és anticipar-nos, adaptar-nos ràpidament i convertir el canvi en la teva major oportunitat competitiva.",
    icon: "RefreshCw",
    highlight: "Adaptació activa"
  },
  {
    id: "marques",
    title: "Marques amb ànima i propòsit",
    description: "No creem projectes passatgers. Dissenyem i construïm marques sòlides amb una identitat inconfusible, capaces de connectar realment amb la seva comunitat.",
    icon: "ShieldCheck",
    highlight: "Sòlides i memorables"
  },
  {
    id: "valor",
    title: "Creació de valor real",
    description: "La tecnologia és només el vehicle; el destí és aportar valor autèntic. Qualsevol eina, IA o disseny ha d'anar enfocat a millorar la vida dels usuaris.",
    icon: "Heart",
    highlight: "Orientació humana"
  },
  {
    id: "llarg-termini",
    title: "Pensar a llarg termini, actuar avui",
    description: "L'èxit sostenible no s'aconsegueix d'un dia per l'altre. Tracem rutes d'execució immediata però sempre enfocades cap a la sostenibilitat i el futur del projecte.",
    icon: "Calendar",
    highlight: "Visió sostenible"
  },
  {
    id: "innovacio",
    title: "Innovació tecnològica integrada",
    description: "La disrupció no ha de ser caòtica. Implementem solucions d'Intel·ligència Artificial i automatització de forma estratègica per augmentar l'eficiència operacional.",
    icon: "Sparkles",
    highlight: "Tecnologia intel·ligent"
  }
];

export const VALORS_ITEMS: ValorItem[] = [
  {
    id: "visio",
    title: "Visió de futur",
    description: "Anem un pas per davant. Estudiem les macrotendències tecnològiques per saber cap a on va el mercat i avançar-nos-hi.",
    icon: "Eye"
  },
  {
    id: "innovacio-constant",
    title: "Innovació constant",
    description: "Rebutgem les solucions genèriques i repetitives. Cada projecte rep l'avantguarda tècnica i el disseny més innovador.",
    icon: "Sparkles"
  },
  {
    id: "solucions-adaptades",
    title: "Solucions a mida",
    description: "Cada empresa és un món únic. No apliquem plantilles buides, sinó que creem estratègies i plataformes adaptades a la teva realitat.",
    icon: "Sliders"
  },
  {
    id: "compromis",
    title: "Compromís absolut",
    description: "La teva confiança és el nostre motor. Formem un sol equip amb tu, implicant-nos fins al final per fer realitat la teva visió.",
    icon: "HeartHandshake"
  },
  {
    id: "mentalitat-emprenedora",
    title: "Mentalitat emprenedora",
    description: "Entenem el risc, la il·lusió i l'agilitat. Tenim sang fundadora i això es nota en com decidim i com executem.",
    icon: "Target"
  },
  {
    id: "resultats",
    title: "Orientació a resultats",
    description: "No busquem només un disseny bonic; busquem resultats reals: més vendes, millor conversió, major eficiència i un creixement clar.",
    icon: "Award"
  }
];
