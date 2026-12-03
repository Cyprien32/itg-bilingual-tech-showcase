import type { T } from "./prefs";

export type Service = {
  slug: string;
  icon: "globe" | "card" | "cloud" | "server" | "life";
  title: T;
  tagline: T;
  intro: T;
  tags: string[];
  sections: { title: T; points: T[] }[];
};

const t = (fr: string, en: string): T => ({ fr, en });

export const services: Service[] = [
  {
    slug: "externalisation",
    icon: "globe",
    title: t("Externalisation professionnelle", "Professional outsourcing"),
    tagline: t("Outsourcing & Nearsourcing pour l'Afrique et l'Europe", "Outsourcing & nearsourcing across Africa and Europe"),
    intro: t(
      "ITGStore opère au Cameroun, dans la sous-région (Tchad, RCA, Congo, Niger…) et sur le marché de l'Outsourcing et du Nearsourcing. Grâce à notre partenariat stratégique avec AxelIT (France), nous accompagnons les entreprises européennes et leurs filiales africaines.",
      "ITGStore operates in Cameroon, across the sub-region (Chad, CAR, Congo, Niger…) and on the outsourcing and nearsourcing market. Through our strategic partnership with AxelIT (France), we serve European companies and their African subsidiaries.",
    ),
    tags: ["Near Sourcing", "Out Sourcing", "MCO"],
    sections: [
      {
        title: t("Notre catalogue", "Our catalogue"),
        points: [
          t("Industrialisation des processus de production IT", "Industrialising IT production processes"),
          t("Outillage et Maintien en Condition Opérationnelle (MCO) des plateformes IT", "Tooling and operational maintenance of IT service platforms"),
          t("Industrialisation du support technique et de la maintenance des équipements et logiciels", "Industrialising technical support and maintenance of hardware and software"),
          t("Détection d'incidents, corrélation d'évènements et mesure du niveau de service", "Incident detection, event correlation and service-level measurement"),
          t("Gestion des incidents et soutien aux utilisateurs", "Incident management and user support"),
        ],
      },
    ],
  },
  {
    slug: "monetique",
    icon: "card",
    title: t("Solutions monétiques", "Payment solutions"),
    tagline: t("Intégration, hébergement et management de plateformes monétiques", "Integration, hosting and management of card payment platforms"),
    intro: t(
      "Notre département monétique assure l'intégration, le développement, l'hébergement et le management des plateformes de services monétiques, en mode externalisé ou internalisé.",
      "Our payments department integrates, develops, hosts and manages card payment platforms, either outsourced or in-house.",
    ),
    tags: ["Visa", "Mastercard", "AMEX", "JCB", "UnionPay"],
    sections: [
      {
        title: t("Émission / Acquisition", "Issuing / Acquiring"),
        points: [
          t("Intégration de l'émission de cartes privatives et internationales", "Integration of private-label and international card issuing"),
          t("Personnalisation des services et optimisation des revenus (commissions, frais)", "Service customisation and revenue optimisation (fees, commissions)"),
          t("Distribution des terminaux de paiement", "Payment terminal distribution"),
        ],
      },
      {
        title: t("Exploitation", "Operations"),
        points: [
          t("Gestion des back-offices monétiques (BIN, porteurs, marchands, cartes, terminaux)", "Back-office management (BIN, cardholders, merchants, cards, terminals)"),
          t("Compensation, rapprochement et gestion des litiges", "Clearing, reconciliation and dispute management"),
        ],
      },
      {
        title: t("Développement, sécurité & projets", "Development, security & projects"),
        points: [
          t("Développement d'interfaces et de services à valeur ajoutée", "Interface and value-added service development"),
          t("Optimisation et sécurisation des plateformes", "Platform optimisation and security"),
          t("Management de projets monétiques", "Payment project management"),
          t("Émission instantanée de cartes", "Instant card issuing"),
        ],
      },
    ],
  },
  {
    slug: "cloud",
    icon: "cloud",
    title: t("Services Cloud & virtualisation", "Cloud & virtualisation services"),
    tagline: t("SaaS, PaaS, IaaS, NaaS", "SaaS, PaaS, IaaS, NaaS"),
    intro: t(
      "Nous concevons, déployons et exploitons des environnements systèmes, virtualisés et cloud, adaptés à vos exigences de performance, de disponibilité et de coûts.",
      "We design, deploy and run system, virtualised and cloud environments tailored to your performance, availability and cost requirements.",
    ),
    tags: ["SaaS", "PaaS", "IaaS", "NaaS"],
    sections: [
      {
        title: t("Nos offres", "Our offering"),
        points: [
          t("Logiciels en tant que service (SaaS)", "Software as a Service (SaaS)"),
          t("Plateformes en tant que service (PaaS)", "Platform as a Service (PaaS)"),
          t("Infrastructures en tant que service (IaaS)", "Infrastructure as a Service (IaaS)"),
          t("Réseau en tant que service (NaaS)", "Network as a Service (NaaS)"),
          t("Virtualisation de serveurs et consolidation de datacenters", "Server virtualisation and datacenter consolidation"),
        ],
      },
    ],
  },
  {
    slug: "infrastructure",
    icon: "server",
    title: t("Infrastructure, données & sécurité", "Infrastructure, data & security"),
    tagline: t("Cycle de vie de la donnée, réseaux, gouvernance IT", "Data lifecycle, networks, IT governance"),
    intro: t(
      "De la conception à l'exploitation, nous couvrons tous les métiers stratégiques des infrastructures IT et datacenters.",
      "From design to operations, we cover every strategic discipline of IT infrastructure and datacenters.",
    ),
    tags: ["SAN", "NAS", "iSCSI", "FC"],
    sections: [
      {
        title: t("Gestion du cycle de vie de la donnée", "Data lifecycle management"),
        points: [
          t("Stockage de données : NAS, SAN (FC, iSCSI…)", "Data storage: NAS, SAN (FC, iSCSI…)"),
          t("Solutions de sauvegarde et de protection des données", "Backup and data protection solutions"),
        ],
      },
      {
        title: t("Réseau, sécurité & gouvernance", "Network, security & governance"),
        points: [
          t("Infrastructures réseau et sécurité", "Network and security infrastructure"),
          t("Gouvernance IT et bonnes pratiques", "IT governance and best practices"),
          t("Systèmes de gestion de bases de données", "Database management systems"),
          t("Développement applicatif", "Application development"),
        ],
      },
    ],
  },
  {
    slug: "support-formation",
    icon: "life",
    title: t("Support, S.A.V & formation", "Support, after-sales & training"),
    tagline: t("Centre de services, TMA-I et certifications", "Service centre, managed maintenance and certifications"),
    intro: t(
      "ITGStore est organisé en véritable centre de services : nous orchestrons la gestion de votre système d'information selon les bonnes pratiques et assurons l'assistance technique.",
      "ITGStore operates as a true service centre: we orchestrate the management of your information system according to best practices and provide technical assistance.",
    ),
    tags: ["N1 · N2 · N3", "TMA-I", "Pearson VUE"],
    sections: [
      {
        title: t("Support", "Support"),
        points: [
          t("Tierce maintenance applicative et infrastructurelle (TMA-I) pour de grands groupes", "Application and infrastructure third-party maintenance for major groups"),
          t("Experts certifiés par les équipementiers et éditeurs", "Experts certified by vendors and software publishers"),
          t("Support niveau 1, 2 et 3 encadré par une convention de services", "Level 1, 2 and 3 support governed by a service agreement"),
        ],
      },
      {
        title: t("Formation & certification", "Training & certification"),
        points: [
          t("Formations techniques sur nos domaines d'expertise", "Technical training across our areas of expertise"),
          t("Centre de passage de certifications Pearson VUE", "Pearson VUE certification test centre"),
        ],
      },
    ],
  },
];

export const references: { name: string; project: T }[] = [
  { name: "Afriland First Bank", project: t("Mise en œuvre d'une solution de stockage SAN", "SAN storage solution deployment") },
  { name: "ALUCAM", project: t("Solution de messagerie et migration d'annuaire", "Messaging solution and directory migration") },
  { name: "BGFI Bank", project: t("Plateforme d'échange avec les partenaires économiques", "Exchange platform with business partners") },
  { name: "Bolloré AL", project: t("Support N1 & N2 des plateformes IT sur 44 pays", "Level 1 & 2 IT platform support across 44 countries") },
  { name: "CDE", project: t("Fourniture et installation d'une infrastructure serveurs", "Server infrastructure supply and installation") },
  { name: "DIT – Douala", project: t("Infrastructure et services IT", "IT infrastructure and services") },
  { name: "ENEO", project: t("Infrastructure et services IT", "IT infrastructure and services") },
  { name: "GIMAC", project: t("Plateforme monétique interbancaire", "Interbank payment platform") },
  { name: "MINTP", project: t("Infrastructure et services IT", "IT infrastructure and services") },
  { name: "MTN Cameroun", project: t("NOC / Infrastructure SAN", "NOC / SAN infrastructure") },
  { name: "ONECCA", project: t("Infrastructure et services IT", "IT infrastructure and services") },
  { name: "Orange Cameroun", project: t("Infrastructure et services IT", "IT infrastructure and services") },
  { name: "Port Autonome de Douala", project: t("Infrastructure et services IT", "IT infrastructure and services") },
  { name: "SDV", project: t("Infrastructure et services IT", "IT infrastructure and services") },
  { name: "SONARA", project: t("Infrastructure et services IT", "IT infrastructure and services") },
  { name: "SOPECAM", project: t("Infrastructure et services IT", "IT infrastructure and services") },
];

export const offices = ["Douala", "Yaoundé", "Niamey", "Paris"];
export const contactEmail = "contact@itgstore-consulting.com";
