/**
 * Case studies. Every figure here comes from a source Jordan can show:
 * SARA from his CI optimisation report (10 Nov 2026, GitLab API data), KANU
 * from the progress report and the observability repository, SchoolCam from
 * its git history. Do not add a number without a source.
 */

import type { Locale } from "@/i18n/routing";

export type CaseId = "sara" | "kanu" | "schoolcam" | "freelance";

type Localized<T> = Record<Locale, T>;

export type Range = { min: number; median: number; max: number };

export type CaseSection = {
  heading: string;
  body?: string[];
  list?: string[];
};

export type CaseCopy = {
  org: string;
  role: string;
  title: string;
  summary: string;
  figureLabel: string;
  intro: string[];
  sections: CaseSection[];
  source?: string;
};

export type CaseStudy = {
  id: CaseId;
  years: string;
  figure: string;
  stack: string[];
  link?: { href: string; label: string };
  /** Before/after table shown on the case page. */
  results?: {
    rows: Localized<string>[];
    before: string[];
    after: string[];
    delta: (string | Localized<string>)[];
  };
  copy: Localized<CaseCopy>;
};

/** SARA, `security` job on the 18 Java services, in seconds. */
export const saraSecurity = {
  before: { min: 174, median: 706, max: 1352 } satisfies Range,
  after: { min: 138, median: 424, max: 612 } satisfies Range,
  axisMax: 1400,
};

/** Short problem / decision / dropped columns for the featured home block. */
export const saraHome: Localized<{
  problem: string;
  decision: string;
  dropped: string;
  source: string;
}> = {
  fr: {
    problem:
      "Un job de sécurité sur trois échouait. Les erreurs venaient de Docker Hub et du téléchargement des bases de vulnérabilités de Trivy.",
    decision:
      "Mesurer d'abord : 3 365 jobs lus via l'API GitLab. Puis un miroir d'images interne, et les bases Trivy servies par le registre avec contrôle SHA\u2011256.",
    dropped:
      "Le cache GitLab. Sur les dépôts de test, le job passait 248 à 466 s à l'archiver, quand le registre sert la même base en une minute environ.",
    source:
      "Source : API GitLab, jobs du 23/10 au 10/11/2026. Avant : 314 jobs, 107 en échec. Après : 21 jobs, aucun échec.",
  },
  en: {
    problem:
      "One security job in three was failing. The errors came from Docker Hub and from downloading Trivy's vulnerability databases.",
    decision:
      "Measure first: 3,365 jobs pulled from the GitLab API. Then an internal image mirror, and the Trivy databases served from the package registry with a SHA\u2011256 check.",
    dropped:
      "GitLab's cache. On the test repositories the job spent 248 to 466 s just archiving it, while the registry serves the same database in about a minute.",
    source:
      "Source: GitLab API, jobs from 23 Oct to 10 Nov 2026. Before: 314 jobs, 107 failed. After: 21 jobs, none failed.",
  },
};

export const cases: CaseStudy[] = [
  {
    id: "sara",
    years: "2026",
    figure: "−40 %",
    stack: ["GitLab CI", "Docker", "Trivy", "Nexus", "SonarQube", "cosign"],
    link: {
      href: "https://play.google.com/store/apps/details?id=com.sara.customer",
      label: "Google Play",
    },
    results: {
      rows: [
        { fr: "security, durée médiane", en: "security, median duration" },
        { fr: "security, jobs en échec", en: "security, failed jobs" },
        { fr: "dependency-scan, durée médiane", en: "dependency-scan, median duration" },
        { fr: "dependency-scan, jobs en échec", en: "dependency-scan, failed jobs" },
        { fr: "Erreurs d'initialisation de la base Java", en: "Java DB initialisation errors" },
      ],
      before: ["706 s", "107 / 314", "564 s", "170 / 578", "25"],
      after: ["424 s", "0 / 21", "294 s", "7 / 33", "0"],
      delta: ["−40 %", "34 % → 0", "−48 %", { fr: "0 depuis le miroir", en: "0 since the mirror" }, "−100 %"],
    },
    copy: {
      fr: {
        org: "Afriland First Bank",
        role: "DevOps",
        title:
          "Des scans de sécurité qui ne bloquent plus la CI d'une application bancaire",
        summary:
          "Un job de sécurité sur trois échouait sur les services Java de SARA. Après mesure, miroir d'images et bases Trivy servies en interne, il n'échoue plus et tourne 40 % plus vite.",
        figureLabel: "durée médiane du job security",
        intro: [
          "SARA est l'application de banque mobile d'Afriland First Bank, publiée sur l'App Store et le Play Store. J'y ai travaillé comme ingénieur DevOps pour le PKFokam Research Center, sur 20 services : 18 en Java et 2 fronts Node.",
        ],
        sections: [
          {
            heading: "Le problème",
            body: [
              "En octobre 2026, le job security échouait 107 fois sur 314 sur les services Java, et dependency-scan 170 fois sur 578. Les échecs venaient de Docker Hub, qui servait l'image Trivy, et du téléchargement des bases de vulnérabilités, refait à chaque job.",
            ],
          },
          {
            heading: "Mesurer avant de changer",
            body: [
              "J'ai relevé 3 365 jobs via l'API GitLab, du 23 octobre au 10 novembre 2026, dont 685 avec leur journal complet. Ça m'a permis de classer les échecs par cause et de fixer des médianes de référence avant de toucher aux templates.",
            ],
          },
          {
            heading: "Ce qui a changé",
            list: [
              "Un miroir d'images interne : les jobs ne tirent plus l'image Trivy depuis Docker Hub.",
              "Les bases Trivy publiées dans le registre de paquets avec un contrôle SHA\u2011256, et lues depuis ce registre par chaque job.",
              "Des caches CI revus. Côté Node, seul le job build écrit le cache, validate et test le lisent. Côté Java, une clé Maven par projet au lieu d'une par branche, et target/ sorti du cache.",
            ],
          },
          {
            heading: "Ce que j'ai écarté",
            body: [
              "Le cache GitLab pour les bases Trivy. Sur les dépôts de test, le job passait 28 à 115 s à restaurer ce cache et 248 à 466 s à l'archiver (médianes sur 4 à 6 jobs). Lire l'archive depuis le registre prend environ une minute, alors je l'ai retiré de ces jobs.",
            ],
          },
          {
            heading: "Ce qui reste à faire",
            body: [
              "Les deux fronts Node lisent maintenant toute l'archive de 1,1 Go, base Java comprise. Leur job security est passé de 219 s à 411 s en médiane (8 jobs mesurés). La prochaine étape est de publier une archive sans la base Java pour le template Node.",
            ],
          },
        ],
        source:
          "Rapport d'optimisation CI rédigé le 10 novembre 2026. Données : API GitLab, 3 365 jobs du 23/10 au 10/11/2026. Les 7 échecs de dependency-scan après changement viennent de Docker Hub, avant la mise en service du miroir ; aucun sur les 11 jobs suivants. Autres gains mesurés : démarrage des conteneurs −70 % au 90e centile, archivage du cache Node −95 %.",
      },
      en: {
        org: "Afriland First Bank",
        role: "DevOps",
        title: "Security scans that no longer block a banking app's CI",
        summary:
          "One security job in three was failing on SARA's Java services. After measuring, mirroring images and serving the Trivy databases internally, it stopped failing and runs 40% faster.",
        figureLabel: "median security job time",
        intro: [
          "SARA is Afriland First Bank's mobile banking app, on the App Store and Google Play. I worked on it as a DevOps engineer for the PKFokam Research Center, across 20 services: 18 in Java and 2 Node front ends.",
        ],
        sections: [
          {
            heading: "The problem",
            body: [
              "In October 2026 the security job failed 107 times out of 314 on the Java services, and dependency-scan 170 times out of 578. The failures came from Docker Hub, which served the Trivy image, and from the vulnerability databases being downloaded again in every job.",
            ],
          },
          {
            heading: "Measuring first",
            body: [
              "I pulled 3,365 jobs from the GitLab API, from 23 October to 10 November 2026, 685 of them with full logs. That let me group failures by cause and set baseline medians before touching the templates.",
            ],
          },
          {
            heading: "What changed",
            list: [
              "An internal image mirror, so jobs no longer pull the Trivy image from Docker Hub.",
              "The Trivy databases published to the package registry with a SHA\u2011256 check, and read from there by every job.",
              "CI caches reworked. On Node, only the build job writes the cache; validate and test only read it. On Java, one Maven key per project instead of one per branch, and target/ taken out of the cache.",
            ],
          },
          {
            heading: "What I ruled out",
            body: [
              "GitLab's cache for the Trivy databases. On the test repositories the job spent 28 to 115 s restoring it and 248 to 466 s archiving it (medians over 4 to 6 jobs). Reading the archive from the registry takes about a minute, so I removed the cache from those jobs.",
            ],
          },
          {
            heading: "What is left",
            body: [
              "The two Node front ends now read the whole 1.1 GB archive, Java database included. Their security job went from 219 s to 411 s at the median (8 jobs measured). The next step is an archive without the Java database for the Node template.",
            ],
          },
        ],
        source:
          "CI optimisation report written on 10 November 2026. Data: GitLab API, 3,365 jobs from 23 Oct to 10 Nov 2026. The 7 dependency-scan failures after the change came from Docker Hub, before the mirror went live; none in the 11 jobs since. Other measured gains: container start −70% at p90, Node cache archiving −95%.",
      },
    },
  },
  {
    id: "kanu",
    years: "2025-2026",
    figure: "26",
    stack: [
      "Spring Boot",
      "RabbitMQ",
      "Keycloak",
      "Prometheus",
      "Grafana",
      "Loki",
      "Tempo",
      "GitLab CI",
    ],
    link: { href: "https://kanuthinktank.africa", label: "kanuthinktank.africa" },
    copy: {
      fr: {
        org: "PKFokam Research Center",
        role: "Lead tech",
        title: "Architecture, CI et observabilité d'un think tank panafricain",
        summary:
          "Équipe de sept. Microservices sur RabbitMQ, CI sur chacun des huit dépôts, puis métriques, logs, traces et alertes envoyées par e-mail à l'équipe.",
        figureLabel: "règles d'alerte en prod",
        intro: [
          "KANU (Think Tank Africa) est un réseau social de recherche panafricain. Je l'ai construit au PKFokam Research Center, d'août 2025 à novembre 2026, dans une équipe de sept où j'étais lead tech et architecte.",
        ],
        sections: [
          {
            heading: "Architecture",
            body: [
              "J'ai proposé une architecture en microservices qui échangent par messages RabbitMQ, derrière une passerelle Spring Cloud Gateway, avec Keycloak pour l'identité. J'ai écrit deux services de zéro : message-service, une messagerie temps réel en WebSocket/STOMP avec messages chiffrés en AES-256-GCM et recherche Elasticsearch, et notification-service, qui consomme RabbitMQ et pousse les notifications en WebSocket.",
              "Côté authentification : déconnexion et refresh token, vérification d'e-mail par code à usage unique, identifiant applicatif injecté dans le JWT par un mapper Keycloak.",
            ],
          },
          {
            heading: "Une CI sur chaque dépôt",
            body: [
              "Les huit dépôts suivent la même chaîne GitLab CI en six étapes : prebuild, build, test, qualité, docker, deploy. Une seule image est construite, puis promue d'un environnement à l'autre.",
            ],
          },
          {
            heading: "Observabilité",
            body: [
              "En octobre 2026, j'ai ajouté la supervision : Prometheus pour les métriques, Loki pour les journaux, Tempo pour les traces, Alloy pour la collecte, Alertmanager pour les alertes, et des sondes blackbox sur les adresses publiques. 14 cibles sont surveillées en production, des services Spring Boot jusqu'aux files RabbitMQ, en passant par PostgreSQL, MongoDB, Redis, Elasticsearch, Keycloak, MinIO et nginx.",
              "Deux tableaux de bord Grafana servent au quotidien : une vue d'ensemble de 28 panneaux et un suivi d'activité de 20 panneaux. La CI déploie la stack en test, avec un profil allégé, et en production.",
            ],
            list: [
              "6 alertes métier : connexions en erreur, inscriptions qui échouent, e-mails non envoyés, événements non publiés, registre de déduplication indisponible, erreurs d'upload de documents.",
              "20 alertes techniques : cible ou adresse publique injoignable, certificat TLS bientôt expiré, conteneur redémarré, taux d'erreur, latence du gateway, heap JVM, pool de connexions saturé, mémoire, disque et CPU de l'hôte, bases indisponibles, files RabbitMQ en retard, sans consommateur ou en dead-letter.",
            ],
          },
          {
            heading: "Durcissement",
            body: [
              "Avec l'équipe, nous avons ensuite resserré l'infrastructure : un compte RabbitMQ par service avec des droits limités, des rôles PostgreSQL restreints, Redis en persistance AOF, des certificats mTLS, un proxy qui ne journalise plus les corps de requête, et une entrée contrôlée pour le webhook de paiement Notch Pay.",
            ],
          },
          {
            heading: "Mon rôle",
            body: [
              "Le rapport d'avancement de février à mai 2026 me classe premier contributeur, avec 164 points de story, soit 2,28 fois la norme mensuelle quand la moyenne de l'équipe est à 0,95. De janvier à mai 2026, j'ai fait 231 commits sur sept dépôts.",
            ],
          },
        ],
        source:
          "Rapport d'avancement de l'équipe (février à mai 2026), historique Git, dépôt d'infrastructure de KANU (octobre 2026).",
      },
      en: {
        org: "PKFokam Research Center",
        role: "Tech lead",
        title: "Architecture, CI and observability for a pan-African think tank",
        summary:
          "Team of seven. Microservices on RabbitMQ, CI on all eight repositories, then metrics, logs, traces and alerts emailed to the team.",
        figureLabel: "alert rules in production",
        intro: [
          "KANU (Think Tank Africa) is a pan-African research social network. I built it at the PKFokam Research Center from August 2025 to November 2026, as tech lead and architect in a team of seven.",
        ],
        sections: [
          {
            heading: "Architecture",
            body: [
              "I proposed microservices that talk through RabbitMQ messages, behind a Spring Cloud Gateway, with Keycloak for identity. I wrote two services from scratch: message-service, real-time messaging over WebSocket/STOMP with AES-256-GCM encrypted messages and Elasticsearch search, and notification-service, which consumes RabbitMQ and pushes notifications over WebSocket.",
              "On authentication: logout and refresh tokens, email verification by one-time code, and an application user id injected into the JWT by a Keycloak mapper.",
            ],
          },
          {
            heading: "CI on every repository",
            body: [
              "All eight repositories run the same six-stage GitLab CI: prebuild, build, test, quality, docker, deploy. One image is built, then promoted from one environment to the next.",
            ],
          },
          {
            heading: "Observability",
            body: [
              "In October 2026 I added monitoring: Prometheus for metrics, Loki for logs, Tempo for traces, Alloy for collection, Alertmanager for alerts, and blackbox probes on the public addresses. 14 targets are watched in production, from the Spring Boot services to the RabbitMQ queues, through PostgreSQL, MongoDB, Redis, Elasticsearch, Keycloak, MinIO and nginx.",
              "Two Grafana dashboards are used day to day: a 28-panel overview and a 20-panel activity view. CI deploys the stack to test, with a lighter profile, and to production.",
            ],
            list: [
              "6 business alerts: failing logins, failing sign-ups, unsent emails, unpublished events, deduplication registry down, document upload errors.",
              "20 technical alerts: target or public address unreachable, TLS certificate about to expire, container restarted, error rate, gateway latency, JVM heap, saturated connection pool, host memory, disk and CPU, databases down, RabbitMQ queues backing up, without consumers or dead-lettering.",
            ],
          },
          {
            heading: "Hardening",
            body: [
              "With the team, we then tightened the infrastructure: one RabbitMQ account per service with limited rights, restricted PostgreSQL roles, Redis with AOF persistence, mTLS certificates, a proxy that no longer logs request bodies, and a controlled entry point for the Notch Pay payment webhook.",
            ],
          },
          {
            heading: "My role",
            body: [
              "The February to May 2026 progress report ranks me first contributor, with 164 story points, 2.28 times the monthly norm against a team average of 0.95. From January to May 2026 I made 231 commits across seven repositories.",
            ],
          },
        ],
        source:
          "Team progress report (February to May 2026), git history, KANU infrastructure repository (October 2026).",
      },
    },
  },
  {
    id: "schoolcam",
    years: "2026",
    figure: "9",
    stack: [
      "Spring Boot",
      "Kafka",
      "Keycloak",
      "PostgreSQL",
      "OpenTelemetry",
      "Prometheus",
      "Terraform",
      "GitHub Actions",
    ],
    copy: {
      fr: {
        org: "Projet personnel",
        role: "Conception et développement",
        title: "Une plateforme SaaS pour les écoles du Cameroun",
        summary:
          "Établissements isolés par RLS PostgreSQL, événements Kafka avec outbox transactionnelle et consommateurs idempotents, traces OpenTelemetry, infrastructure décrite en Terraform.",
        figureLabel: "microservices",
        intro: [
          "SchoolCam gère la vie d'une école (élèves, personnel, notes, facturation) pour plusieurs établissements sur une même instance. C'est un projet personnel. La v2 compte 152 commits côté backend et 86 côté frontend, de juin à août 2026.",
        ],
        sections: [
          {
            heading: "Découpage",
            body: [
              "Neuf microservices Spring Boot, dont tenant, auth, academic, hr, grading, billing, notification et audit, derrière Spring Cloud Gateway qui sert de BFF au frontend Next.js. Keycloak gère l'identité.",
            ],
          },
          {
            heading: "Isolation des établissements",
            body: [
              "Chaque établissement ne voit que ses propres lignes : PostgreSQL l'impose avec la Row Level Security.",
            ],
          },
          {
            heading: "Des événements qui ne se perdent pas",
            body: [
              "Les services publient leurs événements Kafka par une outbox transactionnelle : l'événement est écrit dans la même transaction que la donnée, puis relayé. Les consommateurs sont idempotents, donc un message rejoué ne crée pas de doublon.",
            ],
          },
          {
            heading: "Exploitation",
            body: [
              "Traces OpenTelemetry, métriques Prometheus et tableaux de bord Grafana. L'infrastructure est décrite en Terraform. La CI GitHub Actions passe gitleaks et Trivy, puis publie les images sur GHCR.",
            ],
          },
        ],
        source: "Historique Git du projet (dépôts privés).",
      },
      en: {
        org: "Personal project",
        role: "Design and build",
        title: "A SaaS platform for schools in Cameroon",
        summary:
          "Schools isolated with PostgreSQL RLS, Kafka events through a transactional outbox with idempotent consumers, OpenTelemetry traces, infrastructure in Terraform.",
        figureLabel: "microservices",
        intro: [
          "SchoolCam runs a school's day to day (students, staff, grades, billing) for several schools on one instance. It is a personal project. Version 2 has 152 backend commits and 86 frontend commits, from June to August 2026.",
        ],
        sections: [
          {
            heading: "Service split",
            body: [
              "Nine Spring Boot microservices, including tenant, auth, academic, hr, grading, billing, notification and audit, behind a Spring Cloud Gateway that acts as the BFF for the Next.js front end. Keycloak handles identity.",
            ],
          },
          {
            heading: "Isolating schools",
            body: [
              "Each school only sees its own rows: PostgreSQL enforces it with Row Level Security.",
            ],
          },
          {
            heading: "Events that do not get lost",
            body: [
              "Services publish Kafka events through a transactional outbox: the event is written in the same transaction as the data, then relayed. Consumers are idempotent, so a replayed message does not create a duplicate.",
            ],
          },
          {
            heading: "Operations",
            body: [
              "OpenTelemetry traces, Prometheus metrics and Grafana dashboards. The infrastructure is described in Terraform. GitHub Actions runs gitleaks and Trivy, then pushes images to GHCR.",
            ],
          },
        ],
        source: "Project git history (private repositories).",
      },
    },
  },
  {
    id: "freelance",
    years: "2026",
    figure: "15",
    stack: [
      "Docker",
      "nginx",
      "Let's Encrypt",
      "GitHub Actions",
      "Spring Boot",
      "React Native",
      "Next.js",
    ],
    copy: {
      fr: {
        org: "Douala, Yaoundé",
        role: "Freelance",
        title: "Des applications livrées et exploitées pour des clients",
        summary:
          "Mike Shipping (fret aérien Chine-Cameroun), Yannick Design Shoes (gestion de stock), le DOMAF (concours CoMakeSpace). Conteneurs, TLS, sauvegardes automatisées, APK Android signés.",
        figureLabel: "applications en production",
        intro: [
          "En parallèle de mes postes, je livre des applications pour des clients au Cameroun et je les exploite ensuite. Quinze sont en production aujourd'hui. Plusieurs tournent sur un VPS que j'administre, le même qui sert ce site.",
        ],
        sections: [
          {
            heading: "Mike Shipping",
            body: [
              "Logistique de fret aérien entre la Chine et le Cameroun : réception des colis, tarification, groupage, douane, livraison, suivi des dettes et notifications WhatsApp. Spring Boot, React Native et PostgreSQL, en conteneurs Docker, avec sauvegardes automatisées et CI GitHub Actions.",
            ],
          },
          {
            heading: "Yannick Design Shoes",
            body: [
              "Gestion de stock pour un commerce de chaussures à Douala, avec un rôle par poste (direction, gros, magasinier, boutique, caisse), des exports PDF et Excel, des APK Android signés et des mises à jour à chaud. Spring Boot 3.5, Java 21 et React Native.",
            ],
          },
          {
            heading: "DOMAF, CoMakeSpace 2026",
            body: [
              "La plateforme du concours de créativité du Douala Music Art Festival : inscription des équipes avec sept règles d'éligibilité vérifiées côté serveur, dépôt des livrables et back-office du jury. Next.js 16, React 19, Prisma 7, Cloudflare R2 et Resend.",
            ],
          },
          {
            heading: "Hébergement",
            body: [
              "Sur le VPS, chaque application tourne dans ses conteneurs derrière un seul nginx, avec des certificats Let's Encrypt renouvelés automatiquement.",
            ],
          },
        ],
      },
      en: {
        org: "Douala, Yaoundé",
        role: "Freelance",
        title: "Apps shipped and run for clients",
        summary:
          "Mike Shipping (China to Cameroon air freight), Yannick Design Shoes (stock management), DOMAF (CoMakeSpace contest). Containers, TLS, automated backups, signed Android APKs.",
        figureLabel: "apps in production",
        intro: [
          "Alongside my jobs, I build apps for clients in Cameroon and keep running them afterwards. Fifteen are in production today. Several run on a VPS I administer, the same one that serves this site.",
        ],
        sections: [
          {
            heading: "Mike Shipping",
            body: [
              "Air freight logistics between China and Cameroon: parcel intake, pricing, consolidation, customs, delivery, debt tracking and WhatsApp notifications. Spring Boot, React Native and PostgreSQL in Docker containers, with automated backups and GitHub Actions CI.",
            ],
          },
          {
            heading: "Yannick Design Shoes",
            body: [
              "Stock management for a shoe business in Douala, with one role per post (management, wholesale, storekeeper, shop, till), PDF and Excel exports, signed Android APKs and over-the-air updates. Spring Boot 3.5, Java 21 and React Native.",
            ],
          },
          {
            heading: "DOMAF, CoMakeSpace 2026",
            body: [
              "The platform for the Douala Music Art Festival's creativity contest: team registration with seven eligibility rules checked on the server, deliverable uploads and a jury back office. Next.js 16, React 19, Prisma 7, Cloudflare R2 and Resend.",
            ],
          },
          {
            heading: "Hosting",
            body: [
              "On the VPS, each app runs in its own containers behind a single nginx, with Let's Encrypt certificates renewed automatically.",
            ],
          },
        ],
      },
    },
  },
];

export function getCase(id: string): CaseStudy | undefined {
  return cases.find((c) => c.id === id);
}
