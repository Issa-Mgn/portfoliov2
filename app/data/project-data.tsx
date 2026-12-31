import { StaticImageData } from "next/image"
import { Phase } from "../components/ProjectSection/ApproachSection"
import { REVIEW_MAP, type ReviewProps } from "./review-data"
import { ApproachTabsImage } from "../components/ProjectSection/ApproachTabsImage"

import lotusbusinessCover from "@/app/images/lotusbusiness.webp"
import writedInCover from "@/app/images/writedin.webp"
import mikeCover from "@/app/images/mike.webp"
import okazCover from "@/app/images/okaz.webp"
import getcommandCover from "@/app/images/getcommand.webp"
import lefocusCover from "@/app/images/lefocus.webp"
import generatemycvCover from "@/app/images/generatemycv.webp"
import educmeCover from "@/app/images/educme.webp"
import connectCover from "@/app/images/connect.webp"
import shopeatCover from "@/app/images/shop-eat.webp"
import vitiligoCover from "@/app/images/vitiligocommunity.webp"
import bodybloomCover from "@/app/images/bodybloom.webp"
import docfusionCover from "@/app/images/docfusion.webp"
import youandmeCover from "@/app/images/youandme.webp"
import todolistCover from "@/app/images/todolist.webp"
import emilienCover from "@/app/images/emilien.webp"
import marketplaceCover from "@/app/images/marketplace.webp"
import igliveCover from "@/app/images/iglive.webp"

export interface ProjectHeroProps {
  title: string | React.ReactNode
  client: string
  year: string
  description: string | React.ReactNode
  categories: string[]
  link: string
  actions?: { label: string; href: string }[]
}

export type ProjectData = {
  hero: ProjectHeroProps
  preview?: StaticImageData | string
  beforeAfter?: {
    heroBefore: StaticImageData | string
    heroBeforeMobile: StaticImageData | string
    iframe?: string
    heroAfter?: StaticImageData | string
    beforeAltText: string
    beforeMobileAltText: string
    afterAltText: string
  }
  phases: Phase[]
  review: ReviewProps
  slug: string
}

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const defaultReview = REVIEW_MAP["bespoke"]

function makePhases(slug: string, p1: [string,string,string], p2: [string,string,string], p3: [string,string,string]): Phase[] {
  return [
    { id:1, title:p1[0], subtitle:p1[1], description:p1[2], details:[], icon:"/assets/design-black.webp",  feature:<ApproachTabsImage src={`/assets/${slug}/1.webp`} alt={`${slug} phase 1`} /> },
    { id:2, title:p2[0], subtitle:p2[1], description:p2[2], details:[], icon:"/assets/tool-black.webp",    feature:<ApproachTabsImage src={`/assets/${slug}/2.webp`} alt={`${slug} phase 2`} /> },
    { id:3, title:p3[0], subtitle:p3[1], description:p3[2], details:[], icon:"/assets/notepad-black.webp", feature:<ApproachTabsImage src={`/assets/${slug}/3.webp`} alt={`${slug} phase 3`} /> },
  ]
}

// ─── LOTUS BUSINESS ───────────────────────────────────────────────────────────
export const lotusbusiness: ProjectData = {
  slug: "lotusbusiness",
  hero: {
    title: "Lotus Business — Gestion commerciale offline-first",
    client: "HoveYii (Stage)",
    year: "2024",
    description: "Application mobile de gestion commerciale développée en React Native/Expo avec un backend Node.js, Express et Prisma, conçue pour les petits commerçants béninois. Architecture offline-first : toutes les opérations (ventes, stock, factures) sont exécutées localement via SQLite. Fonctionnalités : impression de reçus Bluetooth, authentification par clé de licence, vitrine marchande automatique et génération de documents comptables assistée par IA. Paiement mobile via KKiaPay, deux formules Free et Premium.",
    categories: ["React Native", "Expo", "Node.js", "Express", "Prisma", "SQLite", "Supabase", "KKiaPay"],
    link: "https://lotusbusinesses.com",
  },
  beforeAfter: {
    heroBefore: "/assets/lotusbusiness/after-before.webp",
    heroBeforeMobile: "/assets/lotusbusiness/after-before.webp",
    heroAfter: "/assets/lotusbusiness/after-before.webp",
    beforeAltText: "Lotus Business - Avant",
    beforeMobileAltText: "Lotus Business - Avant mobile",
    afterAltText: "Lotus Business - Après",
  },
  phases: makePhases("lotusbusiness",
    ["Architecture offline", "SQLite + Sync différée", "L'app fonctionne entièrement hors ligne. La synchronisation avec Supabase se déclenche automatiquement au retour de la connexion."],
    ["Licences & Freemium", "Clé d'activation unique", "Système freemium avec clés générées côté backend. Les fonctionnalités premium se déverrouillent après paiement mobile money."],
    ["Paiement KKiaPay", "MTN & Moov Mobile Money", "Intégration KKiaPay pour paiements mobile money. Webhooks backend pour confirmer les transactions, reçus Brevo et impression Bluetooth."],
  ),
  review: defaultReview,
}

// ─── WRITEDIN ─────────────────────────────────────────────────────────────────
export const writedin: ProjectData = {
  slug: "writedin",
  hero: {
    title: "WritedIn — Créer du contenu social avec l'IA",
    client: "Projet Personnel",
    year: "2024",
    description: "Plateforme web conçue pour simplifier et booster la création de contenus sur les réseaux sociaux grâce à l'IA. Génération de publications optimisées, adaptation du ton selon le réseau ciblé, aide aux créateurs et entrepreneurs pour maintenir une présence active en ligne sans y passer des heures.",
    categories: ["React", "IA", "Netlify", "Web App"],
    link: "https://writedin.netlify.app",
  },
  beforeAfter: {
    heroBefore: "/assets/writedin/after-before.webp",
    heroBeforeMobile: "/assets/writedin/after-before.webp",
    heroAfter: "/assets/writedin/after-before.webp",
    beforeAltText: "WritedIn - Avant",
    beforeMobileAltText: "WritedIn - Avant mobile",
    afterAltText: "WritedIn - Après",
  },
  phases: makePhases("writedin",
    ["Interface de création", "UX simple et directe", "Formulaire guidé : l'utilisateur décrit son idée, choisit son réseau et obtient un post prêt à publier."],
    ["Intégration IA", "Prompts optimisés", "Prompts engineering par réseau pour un contenu adapté au ton et aux codes de chaque plateforme."],
    ["Déploiement", "Netlify CI/CD", "Application déployée sur Netlify avec CI/CD automatique à chaque push."],
  ),
  review: REVIEW_MAP["iao"],
}

// ─── MIKE ─────────────────────────────────────────────────────────────────────
export const mike: ProjectData = {
  slug: "mike",
  hero: {
    title: "Mike — Analyse tes conversations WhatsApp par IA",
    client: "Projet Personnel",
    year: "2024",
    description: "Application web propulsée par l'IA (Groq/Mistral) permettant d'analyser des conversations de groupe WhatsApp et de générer, en français, des portraits de personnalité humoristiques et incisifs. L'interface évolue vers une identité moderne : palette Signal Violet et Mist Gray.",
    categories: ["React", "Groq", "Mistral", "IA", "Web App"],
    link: "https://quepensemike.netlify.app",
  },
  beforeAfter: {
    heroBefore: "/assets/mike/after-before.webp",
    heroBeforeMobile: "/assets/mike/after-before.webp",
    heroAfter: "/assets/mike/after-before.webp",
    beforeAltText: "Mike - Avant",
    beforeMobileAltText: "Mike - Avant mobile",
    afterAltText: "Mike - Après",
  },
  phases: makePhases("mike",
    ["Parsing WhatsApp", "Extraction des données", "Import du fichier .txt WhatsApp. Parser custom qui extrait les messages, auteurs et fréquences d'écriture."],
    ["Génération IA", "Groq + Mistral", "Les données sont envoyées à l'API Groq/Mistral avec des prompts ciblés pour générer des portraits humoristiques en français."],
    ["Design", "Signal Violet & Mist Gray", "Refonte visuelle vers une identité moderne en rupture avec le style néomorphique initial."],
  ),
  review: REVIEW_MAP["automedics"],
}

// ─── OKAZ ─────────────────────────────────────────────────────────────────────
export const okaz: ProjectData = {
  slug: "okaz",
  hero: {
    title: "Okaz — App de covoiturage avec géolocalisation temps réel",
    client: "Projet Personnel",
    year: "2024",
    description: "Application mobile de covoiturage développée avec React Native et Expo, intégrant Mapbox pour la cartographie et le géopositionnement en temps réel. Design glassmorphisme avec typographie Outfit et vert signature. Maîtrise des problématiques de géolocalisation et de mise en relation en temps réel.",
    categories: ["React Native", "Expo", "Mapbox", "Géolocalisation", "Mobile"],
    link: "https://github.com/Issa-Mgn",
  },
  beforeAfter: {
    heroBefore: "/assets/okaz/after-before.webp",
    heroBeforeMobile: "/assets/okaz/after-before.webp",
    heroAfter: "/assets/okaz/after-before.webp",
    beforeAltText: "Okaz - Avant",
    beforeMobileAltText: "Okaz - Avant mobile",
    afterAltText: "Okaz - Après",
  },
  phases: makePhases("okaz",
    ["Cartographie Mapbox", "Géolocalisation temps réel", "Intégration Mapbox pour afficher la carte, géolocaliser l'utilisateur et tracer les trajets en temps réel."],
    ["Mise en relation", "Conducteur / Passager", "Système de matching permettant aux conducteurs de proposer des trajets et aux passagers de les rejoindre."],
    ["Design Glassmorphisme", "Vert signature + Outfit", "Identité visuelle avec effets glassmorphisme, palette vert signature et typographie Outfit."],
  ),
  review: defaultReview,
}

// ─── PORTFOLIOV1 ───────────────────────────────────────────────────────────────
export const portfoliov1: ProjectData = {
  slug: "portfoliov1",
  hero: {
    title: "Portfolio v1 — Ancienne version de mon portfolio",
    client: "Projet Personnel",
    year: "2023",
    description: "Ancienne version de mon portfolio personnel développé avec React et Next.js, présentant mes projets et compétences en développement web et mobile.",
    categories: ["React", "Next.js", "Portfolio"],
    link: "https://issa.is-a.dev/",
  },
  beforeAfter: {
    heroBefore: "/assets/portfoliov1/after-before.webp",
    heroBeforeMobile: "/assets/portfoliov1/after-before.webp",
    heroAfter: "/assets/portfoliov1/after-before.webp",
    beforeAltText: "Portfolio v1 - Avant",
    beforeMobileAltText: "Portfolio v1 - Avant mobile",
    afterAltText: "Portfolio v1 - Après",
  },
  phases: makePhases("portfoliov1",
    ["Design & Planning", "Interface design et planification des fonctionnalités", "Création de l'arborescence et des maquettes."],
    ["Development", "Code & implémentation", "Développement avec React, Next.js et Tailwind CSS."],
    ["Deployment", "Mise en ligne", "Déploiement sur Vercel/Netlify."],
  ),
  review: defaultReview,
}

// ─── GETCOMMAND ───────────────────────────────────────────────────────────────
export const getcommand: ProjectData = {
  slug: "getcommand",
  hero: {
    title: "GetCommand — Outil CLI & automatisation",
    client: "Projet Personnel",
    year: "2024",
    description: "Projet orienté développement et automatisation, structuré autour de scripts (Python et JavaScript) et d'interfaces en ligne de commande. Conçu pour exécuter des commandes techniques, rationaliser la gestion des tâches dans le terminal et fluidifier le flux de travail quotidien pour gagner en efficacité lors des phases de développement.",
    categories: ["Python", "JavaScript", "CLI", "Automatisation", "Dev Tools"],
    link: "https://getcommand.netlify.app",
  },
  beforeAfter: {
    heroBefore: "/assets/getcommand/after-before.webp",
    heroBeforeMobile: "/assets/getcommand/after-before.webp",
    heroAfter: "/assets/getcommand/after-before.webp",
    beforeAltText: "GetCommand - Avant",
    beforeMobileAltText: "GetCommand - Avant mobile",
    afterAltText: "GetCommand - Après",
  },
  phases: makePhases("getcommand",
    ["Interface CLI", "Commandes en ligne", "Interface en ligne de commande simple pour exécuter des scripts et automatiser des tâches répétitives."],
    ["Scripts Python/JS", "Automatisation", "Ensemble de scripts Python et JavaScript pour rationaliser les flux de développement."],
    ["Déploiement", "Netlify", "Interface web déployée sur Netlify pour accéder aux commandes depuis un navigateur."],
  ),
  review: defaultReview,
}

// ─── LE FOCUS ─────────────────────────────────────────────────────────────────
export const lefocus: ProjectData = {
  slug: "lefocus",
  hero: {
    title: "Le Focus — Site d'actualités béninois",
    client: "Projet Personnel",
    year: "2024",
    description: "Site d'actualités béninois développé avec React et Vite, hébergé sur Netlify, avec un backend Express et Supabase déployé sur Render. Indexation complète sur Google Search Console et sitemap généré dynamiquement pour garantir la découverte rapide de chaque nouvel article par les moteurs de recherche.",
    categories: ["React", "Vite", "Express", "Supabase", "PostgreSQL", "SEO"],
    link: "https://lefocus.netlify.app",
  },
  beforeAfter: {
    heroBefore: "/assets/lefocus/after-before.webp",
    heroBeforeMobile: "/assets/lefocus/after-before.webp",
    heroAfter: "/assets/lefocus/after-before.webp",
    beforeAltText: "Le Focus - Avant",
    beforeMobileAltText: "Le Focus - Avant mobile",
    afterAltText: "Le Focus - Après",
  },
  phases: makePhases("lefocus",
    ["Frontend React/Vite", "Interface de lecture rapide", "React + Vite pour un build ultra-rapide. Catégories d'articles, moteur de recherche et navigation fluide."],
    ["Backend Express", "API REST + Supabase", "Node.js/Express avec Supabase PostgreSQL. API RESTful pour la gestion des articles et catégories."],
    ["SEO & Sitemap", "Google Search Console", "Stratégie SEO aboutie avec indexation complète et sitemap dynamique pour chaque nouvel article."],
  ),
  review: defaultReview,
}

// ─── GENERATEMYCV ─────────────────────────────────────────────────────────────
export const generatemycv: ProjectData = {
  slug: "generatemycv",
  hero: {
    title: "GenerateMyCV — Créez votre CV professionnel en ligne",
    client: "Projet de Groupe",
    year: "2024",
    description: "Application web développée en React et Vite permettant aux utilisateurs de créer facilement des curriculum vitae professionnels avec export direct au format PDF. Interface intuitive guidant l'utilisateur à travers les différentes sections du CV, avec une génération de document final soignée et prête à l'emploi.",
    categories: ["React", "Vite", "PDF", "Netlify", "Projet de Groupe"],
    link: "https://generate-my-cv.netlify.app",
  },
  beforeAfter: {
    heroBefore: "/assets/generatemycv/after-before.webp",
    heroBeforeMobile: "/assets/generatemycv/after-before.webp",
    heroAfter: "/assets/generatemycv/after-before.webp",
    beforeAltText: "GenerateMyCV - Avant",
    beforeMobileAltText: "GenerateMyCV - Avant mobile",
    afterAltText: "GenerateMyCV - Après",
  },
  phases: makePhases("generatemycv",
    ["Formulaire de CV", "Sections guidées", "Interface guidant l'utilisateur section par section : infos personnelles, expériences, compétences, formations."],
    ["Génération PDF", "Export direct", "Génération automatique d'un CV propre et professionnel au format PDF, prêt à envoyer."],
    ["Déploiement", "Netlify CI/CD", "Déployé sur Netlify dans le cadre d'un projet de groupe avec workflow collaboratif."],
  ),
  review: defaultReview,
}

// ─── EDUCME ───────────────────────────────────────────────────────────────────
export const educme: ProjectData = {
  slug: "educme",
  hero: {
    title: "EducMe — Plateforme d'épreuves et ressources académiques",
    client: "Projet Personnel",
    year: "2024",
    description: "Plateforme web développée en React.js dédiée à la recherche et au téléchargement d'épreuves d'examens. Conçue pour les étudiants souvent confrontés à la difficulté de trouver des ressources académiques organisées et fiables. Centralise les documents dans une interface simple facilitant la révision et la préparation aux examens.",
    categories: ["React.js", "Education", "Web App"],
    link: "https://educ-me.netlify.app",
  },
  beforeAfter: {
    heroBefore: "/assets/educme/after-before.webp",
    heroBeforeMobile: "/assets/educme/after-before.webp",
    heroAfter: "/assets/educme/after-before.webp",
    beforeAltText: "EducMe - Avant",
    beforeMobileAltText: "EducMe - Avant mobile",
    afterAltText: "EducMe - Après",
  },
  phases: makePhases("educme",
    ["Catalogue d'épreuves", "Recherche & Filtres", "Interface de recherche par matière, niveau et année pour trouver rapidement les épreuves pertinentes."],
    ["Téléchargement", "PDF direct", "Accès et téléchargement direct des épreuves en PDF sans inscription requise."],
    ["Déploiement", "Netlify", "Application déployée sur Netlify, accessible partout depuis un navigateur."],
  ),
  review: defaultReview,
}

// ─── CONNECT ──────────────────────────────────────────────────────────────────
export const connect: ProjectData = {
  slug: "connect",
  hero: {
    title: "Connect — Génération de requêtes SQL par langage naturel",
    client: "Projet Personnel",
    year: "2024",
    description: "Outil web innovant permettant de générer automatiquement des requêtes SQL à partir de commandes en langage naturel, grâce aux API Groq et Mistral. Développé en React.js avec une interface au thème sombre rehaussé d'accents orange. Rend l'écriture SQL accessible même aux non-initiés.",
    categories: ["React.js", "Groq", "Mistral", "IA", "SQL", "Dark Theme"],
    link: "https://github.com/Issa-Mgn",
  },
  beforeAfter: {
    heroBefore: "/assets/connect/after-before.webp",
    heroBeforeMobile: "/assets/connect/after-before.webp",
    heroAfter: "/assets/connect/after-before.webp",
    beforeAltText: "Connect - Avant",
    beforeMobileAltText: "Connect - Avant mobile",
    afterAltText: "Connect - Après",
  },
  phases: makePhases("connect",
    ["Langage naturel", "Saisie intuitive", "L'utilisateur décrit en français ce qu'il veut faire. L'IA traduit automatiquement en requête SQL."],
    ["IA Groq/Mistral", "Génération précise", "API Groq/Mistral pour générer des requêtes SQL précises et optimisées à partir de descriptions textuelles."],
    ["Interface Dark", "Accents orange", "Design sombre avec accents orange, pensé pour les développeurs et DBA qui travaillent en environnement sombre."],
  ),
  review: defaultReview,
}

// ─── SHOP-EAT ─────────────────────────────────────────────────────────────────
export const shopeat: ProjectData = {
  slug: "shopeat",
  hero: {
    title: "Shop-eat — Commande de repas en ligne",
    client: "Projet Personnel",
    year: "2023",
    description: "Site web de restauration en ligne développé en HTML, CSS et JavaScript, proposant des plats à petits prix dans une interface simple et directe. Permet de parcourir un menu, sélectionner des plats et passer commande. Démontre une solide maîtrise des fondamentaux du développement web sans framework.",
    categories: ["HTML", "CSS", "JavaScript", "E-commerce", "Food"],
    link: "https://shop-eat.netlify.app",
  },
  beforeAfter: {
    heroBefore: "/assets/shop-eat/after-before.webp",
    heroBeforeMobile: "/assets/shop-eat/after-before.webp",
    heroAfter: "/assets/shop-eat/after-before.webp",
    beforeAltText: "Shop-eat - Avant",
    beforeMobileAltText: "Shop-eat - Avant mobile",
    afterAltText: "Shop-eat - Après",
  },
  phases: makePhases("shop-eat",
    ["Menu & Catalogue", "Navigation produits", "Interface de navigation dans le menu avec catégories, photos des plats et prix affichés clairement."],
    ["Panier & Commande", "Processus d'achat", "Sélection des plats, ajout au panier et processus de commande simple en quelques clics."],
    ["Fondamentaux web", "HTML/CSS/JS pur", "Projet sans framework démontrant la maîtrise des bases : DOM, événements, manipulation dynamique du panier."],
  ),
  review: defaultReview,
}

// ─── VITILIGOCOMMUNITY ────────────────────────────────────────────────────────
export const vitiligocommunity: ProjectData = {
  slug: "vitiligocommunity",
  hero: {
    title: "VitiligoCommunity — Espace d'échange et de soutien",
    client: "Projet Personnel",
    year: "2024",
    description: "Plateforme communautaire développée en React.js, conçue pour rassembler les personnes atteintes de vitiligo autour d'un espace d'échange, de soutien mutuel et de partage d'expériences. Illustre une sensibilité aux enjeux d'inclusion et de bien-être, en offrant un espace numérique sécurisant.",
    categories: ["React.js", "Communauté", "Web App", "Social"],
    link: "https://vitiligocommunity.netlify.app",
  },
  beforeAfter: {
    heroBefore: "/assets/vitiligocommunity/after-before.webp",
    heroBeforeMobile: "/assets/vitiligocommunity/after-before.webp",
    heroAfter: "/assets/vitiligocommunity/after-before.webp",
    beforeAltText: "VitiligoCommunity - Avant",
    beforeMobileAltText: "VitiligoCommunity - Avant mobile",
    afterAltText: "VitiligoCommunity - Après",
  },
  phases: makePhases("vitiligocommunity",
    ["Espace d'échange", "Forum & Posts", "Espace où les membres peuvent partager leurs expériences, poser des questions et s'entraider."],
    ["Profils membres", "Identité communautaire", "Profils personnalisés permettant aux membres de se présenter et de s'identifier au sein de la communauté."],
    ["Design inclusif", "Accessibilité & Bienveillance", "Design pensé pour un environnement sécurisant et bienveillant, avec une interface claire et accessible."],
  ),
  review: defaultReview,
}

// ─── BODYBLOOM ────────────────────────────────────────────────────────────────
export const bodybloom: ProjectData = {
  slug: "bodybloom",
  hero: {
    title: "BodyBloom — App fitness & suivi bien-être",
    client: "Projet Personnel",
    year: "2024",
    description: "Application mobile de fitness développée en React Native, destinée à accompagner les utilisateurs dans le suivi de leurs objectifs sportifs et de bien-être au quotidien. Expérience mobile fluide pour organiser et suivre son parcours fitness.",
    categories: ["React Native", "Mobile", "Fitness", "Bien-être"],
    link: "https://github.com/Issa-Mgn",
  },
  beforeAfter: {
    heroBefore: "/assets/bodybloom/after-before.webp",
    heroBeforeMobile: "/assets/bodybloom/after-before.webp",
    heroAfter: "/assets/bodybloom/after-before.webp",
    beforeAltText: "BodyBloom - Avant",
    beforeMobileAltText: "BodyBloom - Avant mobile",
    afterAltText: "BodyBloom - Après",
  },
  phases: makePhases("bodybloom",
    ["Suivi objectifs", "Goals & Progress", "Définition et suivi d'objectifs sportifs personnalisés avec visualisation de la progression."],
    ["Entraînements", "Programmes & Séances", "Bibliothèque d'entraînements et programmes personnalisés selon le niveau et les objectifs."],
    ["UX Mobile", "React Native fluide", "Interface pensée pour une utilisation pendant l'entraînement : rapide, lisible et accessible."],
  ),
  review: defaultReview,
}

// ─── DOCFUSION ────────────────────────────────────────────────────────────────
export const docfusion: ProjectData = {
  slug: "docfusion",
  hero: {
    title: "DocFusion — Fusion de documents PDF sur mobile",
    client: "Projet Personnel",
    year: "2024",
    description: "Application mobile développée en React Native permettant la fusion de documents PDF et d'autres formats directement depuis un smartphone. Répond à un besoin pratique de gestion documentaire mobile, en simplifiant une tâche technique généralement réservée aux outils de bureau.",
    categories: ["React Native", "Mobile", "PDF", "Gestion documentaire"],
    link: "https://github.com/Issa-Mgn",
  },
  beforeAfter: {
    heroBefore: "/assets/docfusion/after-before.webp",
    heroBeforeMobile: "/assets/docfusion/after-before.webp",
    heroAfter: "/assets/docfusion/after-before.webp",
    beforeAltText: "DocFusion - Avant",
    beforeMobileAltText: "DocFusion - Avant mobile",
    afterAltText: "DocFusion - Après",
  },
  phases: makePhases("docfusion",
    ["Import documents", "Sélection fichiers", "Sélection de plusieurs documents PDF ou autres formats depuis le stockage du téléphone."],
    ["Fusion", "Traitement local", "Fusion des documents sélectionnés en un seul fichier, traitement optimisé directement sur le mobile."],
    ["Export & Partage", "PDF final", "Export du document fusionné et partage direct via les apps natives (WhatsApp, email, Drive...)."],
  ),
  review: defaultReview,
}

// ─── YOUANDME ─────────────────────────────────────────────────────────────────
export const youandme: ProjectData = {
  slug: "youandme",
  hero: {
    title: "YouAndMe — App sociale mobile",
    client: "Projet Personnel",
    year: "2024",
    description: "Application mobile développée avec React Native et Expo (SDK 57), intégrant une authentification sécurisée via Firebase et un backend construit sur Node.js et Supabase. Système de cache média inspiré de WhatsApp. Migration du système Google de expo-auth-session vers @react-native-google-signin/google-signin suite à l'évolution des standards OAuth 2.1.",
    categories: ["React Native", "Expo", "Firebase", "Supabase", "Node.js", "OAuth 2.1"],
    link: "https://github.com/Issa-Mgn",
  },
  beforeAfter: {
    heroBefore: "/assets/youandme/after-before.webp",
    heroBeforeMobile: "/assets/youandme/after-before.webp",
    heroAfter: "/assets/youandme/after-before.webp",
    beforeAltText: "YouAndMe - Avant",
    beforeMobileAltText: "YouAndMe - Avant mobile",
    afterAltText: "YouAndMe - Après",
  },
  phases: makePhases("youandme",
    ["Auth & Onboarding", "Firebase + Google Sign-In", "Authentification Firebase avec migration vers @react-native-google-signin pour OAuth 2.1."],
    ["Backend Supabase", "PostgreSQL + Realtime", "Backend Node.js/Supabase avec subscriptions temps réel et Row Level Security."],
    ["Cache Média", "Optimisation WhatsApp-like", "Système de cache média inspiré de WhatsApp pour un chargement rapide des contenus échangés."],
  ),
  review: defaultReview,
}

// ─── TODOLIST ─────────────────────────────────────────────────────────────────
export const todolist: ProjectData = {
  slug: "todolist",
  hero: {
    title: "ToDoList — Gestion de tâches mobile",
    client: "Projet Personnel",
    year: "2023",
    description: "Application mobile de gestion de tâches développée en React Native, offrant aux utilisateurs un outil simple et efficace pour organiser leur quotidien, planifier leurs activités et suivre l'avancement de leurs objectifs personnels ou professionnels.",
    categories: ["React Native", "Mobile", "Productivité"],
    link: "https://github.com/Issa-Mgn",
  },
  beforeAfter: {
    heroBefore: "/assets/todolist/after-before.webp",
    heroBeforeMobile: "/assets/todolist/after-before.webp",
    heroAfter: "/assets/todolist/after-before.webp",
    beforeAltText: "ToDoList - Avant",
    beforeMobileAltText: "ToDoList - Avant mobile",
    afterAltText: "ToDoList - Après",
  },
  phases: makePhases("todolist",
    ["Création de tâches", "Ajout rapide", "Interface d'ajout de tâches rapide avec titre, description, priorité et date d'échéance."],
    ["Organisation", "Catégories & Priorités", "Organisation par catégories et niveaux de priorité pour une gestion efficace du quotidien."],
    ["Suivi progression", "Check & Archive", "Validation des tâches terminées et archivage pour suivre sa productivité dans le temps."],
  ),
  review: defaultReview,
}

// ─── EMILIEN ──────────────────────────────────────────────────────────────────
export const emilien: ProjectData = {
  slug: "emilien",
  hero: {
    title: "Emilien — Prise de notes mobile",
    client: "Projet Personnel",
    year: "2023",
    description: "Application mobile de gestion de notes conçue en React Native, permettant aux utilisateurs de rédiger, organiser et retrouver facilement leurs notes personnelles depuis leur smartphone, dans une interface pensée pour la rapidité et la simplicité d'usage.",
    categories: ["React Native", "Mobile", "Notes", "Productivité"],
    link: "https://github.com/Issa-Mgn",
  },
  beforeAfter: {
    heroBefore: "/assets/emilien/after-before.webp",
    heroBeforeMobile: "/assets/emilien/after-before.webp",
    heroAfter: "/assets/emilien/after-before.webp",
    beforeAltText: "Emilien - Avant",
    beforeMobileAltText: "Emilien - Avant mobile",
    afterAltText: "Emilien - Après",
  },
  phases: makePhases("emilien",
    ["Rédaction rapide", "Éditeur mobile", "Éditeur de notes optimisé pour mobile avec formatage simple et saisie rapide."],
    ["Organisation", "Dossiers & Tags", "Organisation des notes par dossiers et tags pour les retrouver facilement."],
    ["Recherche", "Full-text search", "Recherche plein texte dans toutes les notes pour accéder instantanément au contenu voulu."],
  ),
  review: defaultReview,
}

// ─── MARKETPLACE ──────────────────────────────────────────────────────────────
export const marketplace: ProjectData = {
  slug: "marketplace",
  hero: {
    title: "Marketplace — E-commerce mobile React Native",
    client: "Projet Personnel",
    year: "2024",
    description: "Application mobile e-commerce développée en React Native, offrant une expérience d'achat en ligne fluide et intuitive. Couvre les fonctionnalités essentielles d'une plateforme marchande mobile, de la navigation catalogue jusqu'au processus de commande.",
    categories: ["React Native", "Mobile", "E-commerce"],
    link: "https://github.com/Issa-Mgn",
  },
  beforeAfter: {
    heroBefore: "/assets/marketplace/after-before.webp",
    heroBeforeMobile: "/assets/marketplace/after-before.webp",
    heroAfter: "/assets/marketplace/after-before.webp",
    beforeAltText: "Marketplace - Avant",
    beforeMobileAltText: "Marketplace - Avant mobile",
    afterAltText: "Marketplace - Après",
  },
  phases: makePhases("marketplace",
    ["Catalogue produits", "Navigation & Filtres", "Navigation fluide dans le catalogue avec filtres par catégorie, prix et disponibilité."],
    ["Panier & Checkout", "Processus d'achat", "Gestion du panier et processus de commande simplifié en quelques étapes."],
    ["UX E-commerce", "Conversion optimisée", "Interface pensée pour maximiser la conversion et le confort d'achat sur mobile."],
  ),
  review: defaultReview,
}

// ─── IG-LIVE ──────────────────────────────────────────────────────────────────
export const iglive: ProjectData = {
  slug: "iglive",
  hero: {
    title: "IG-Live — Mini réseau social universitaire ENEAM",
    client: "Projet Personnel",
    year: "2024",
    description: "Application mobile développée en React Native, Express et Supabase. Mini réseau social universitaire pour les étudiants de l'ENEAM (École Nationale d'Économie Appliquée et de Management). Espace de partage et d'échange dédié à la communauté estudiantine.",
    categories: ["React Native", "Express", "Supabase", "Mobile", "Social"],
    link: "https://github.com/Issa-Mgn",
  },
  beforeAfter: {
    heroBefore: "/assets/iglive/after-before.webp",
    heroBeforeMobile: "/assets/iglive/after-before.webp",
    heroAfter: "/assets/iglive/after-before.webp",
    beforeAltText: "IG-Live - Avant",
    beforeMobileAltText: "IG-Live - Avant mobile",
    afterAltText: "IG-Live - Après",
  },
  phases: makePhases("iglive",
    ["Feed universitaire", "Posts & Partage", "Feed de publications dédié aux étudiants de l'ENEAM pour partager actualités, cours et événements."],
    ["Backend Supabase", "Realtime + Auth", "Backend Express/Supabase avec authentification et subscriptions temps réel pour le feed."],
    ["Communauté", "Identité ENEAM", "Application pensée pour les codes et besoins spécifiques de la communauté ENEAM."],
  ),
  review: defaultReview,
}

// ─── MONITOR ──────────────────────────────────────────────────────────────────
export const monitor: ProjectData = {
  slug: "monitor",
  hero: {
    title: "Monitor — Plateforme de gestion scolaire",
    client: "Monitor · Cofondateur & CTO",
    year: "2026 — En cours",
    description: "SaaS de gestion scolaire conçu pour les écoles au Bénin. Monitor relie les enseignants, l’administration et les parents au sein d’une même plateforme, disponible sur desktop et mobile.",
    categories: ["Node.js", "Express", "Socket.io", "PostgreSQL", "Supabase", "Prisma", "React Native", "Expo", "Turborepo"],
    link: "https://www.monitor.sarl",
    actions: [
      { label: "Télécharger pour desktop", href: "https://www.monitor.sarl/telechargements" },
      { label: "Monitor Plus · Google Play", href: "https://play.google.com/store/apps/details?id=com.litxx.monitorplus&pli=1" },
      { label: "Monitor Akowe · Google Play", href: "https://play.google.com/store/apps/details?id=com.monitor.akowe" },
    ],
  },
  beforeAfter: {
    heroBefore: "/assets/monitor/after-before.webp",
    heroBeforeMobile: "/assets/monitor/after-before.webp",
    heroAfter: "/assets/monitor/after-before.webp",
    beforeAltText: "Monitor — aperçu avant",
    beforeMobileAltText: "Monitor — aperçu mobile avant",
    afterAltText: "Monitor — aperçu final",
  },
  phases: [
    {
      id: 1,
      title: "Les informations circulent mal",
      subtitle: "Le problème",
      description: "Les informations sur un élève passent par les enseignants, l’administration et les parents. Quand chacun travaille de son côté, elles circulent mal et sont difficiles à suivre.",
      details: [],
      icon: "/assets/design-black.webp",
      feature: <ApproachTabsImage src="/assets/monitor/1.webp" alt="Monitor — espace école" />,
    },
    {
      id: 2,
      title: "Une plateforme pour toute l’école",
      subtitle: "La solution · Desktop · Mobile",
      description: "Monitor réunit les enseignants, l’administration et les parents dans un seul outil. La plateforme est disponible en application desktop téléchargeable et en applications mobiles sur le Play Store.",
      details: [],
      icon: "/assets/tool-black.webp",
      feature: <ApproachTabsImage src="/assets/monitor/2.webp" alt="Monitor — application desktop et mobile" />,
    },
    {
      id: 3,
      title: "Backend & architecture produit",
      subtitle: "Mon rôle · Cofondateur et CTO",
      description: "Je prends en charge le backend avec Node.js, Express, Socket.io, PostgreSQL via Supabase et Prisma, ainsi que l’architecture monorepo Turborepo pour les applications web, desktop et mobile. J’ai également contribué aux documents juridiques du produit.",
      details: [],
      icon: "/assets/notepad-black.webp",
      feature: <ApproachTabsImage src="/assets/monitor/3.webp" alt="Monitor — architecture technique" />,
    },
  ],
  review: defaultReview,
}

// ─── GET-HERE ────────────────────────────────────────────────────────────────
export const getHere: ProjectData = {
  slug: "get-here",
  hero: {
    title: "Get-Here — Site e-commerce",
    client: "Projet client",
    year: "2026",
    description: "Site e-commerce conçu pour un client, où l’on peut découvrir et acheter des articles de toute sorte.",
    categories: ["E-commerce", "Web App"],
    link: "https://get-here.netlify.app",
  },
  beforeAfter: {
    heroBefore: "/assets/get-here/after-before.webp",
    heroBeforeMobile: "/assets/get-here/after-before.webp",
    heroAfter: "/assets/get-here/after-before.webp",
    beforeAltText: "Get-Here — aperçu avant",
    beforeMobileAltText: "Get-Here — aperçu mobile avant",
    afterAltText: "Get-Here — aperçu final",
  },
  phases: [
    { id: 1, title: "Catalogue multi-catégories", subtitle: "Des articles de toute sorte", description: "Le site rassemble des articles de différentes catégories pour permettre aux visiteurs de découvrir l’offre du client.", details: [], icon: "/assets/design-black.webp", feature: <ApproachTabsImage src="/assets/get-here/1.webp" alt="Get-Here — catalogue e-commerce" /> },
    { id: 2, title: "Parcours de découverte", subtitle: "Explorer les articles", description: "Une expérience de navigation permet aux visiteurs de parcourir le catalogue et de consulter les articles proposés.", details: [], icon: "/assets/tool-black.webp", feature: <ApproachTabsImage src="/assets/get-here/2.webp" alt="Get-Here — découverte des articles" /> },
    { id: 3, title: "Projet client", subtitle: "Site e-commerce en ligne", description: "Get-Here est accessible en ligne à l’adresse get-here.netlify.app.", details: [], icon: "/assets/notepad-black.webp", feature: <ApproachTabsImage src="/assets/get-here/3.webp" alt="Get-Here — site e-commerce" /> },
  ],
  review: defaultReview,
}

// ─── LEGACY EXPORTS ───────────────────────────────────────────────────────────
export const bespoke = lotusbusiness
export const automedicsKirkland = writedin
export const iao = mike

export const ALL_PROJECT_DATA: Record<string, ProjectData> = {
  monitor, lotusbusiness, writedin, mike, okaz, portfoliov1, getcommand, lefocus, generatemycv, educme, connect, shopeat,
  "get-here": getHere,
  vitiligocommunity, bodybloom, docfusion, youandme, todolist, emilien, marketplace, iglive,
  bespoke, automedics: automedicsKirkland, "iron-and-oak": iao,
}
