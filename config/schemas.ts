import { ProjectData } from "@/app/data/project-data"
import { DOMAIN_URL, SITE_CONFIG, SITE_NAP, SITE_SLUGS, externalLinks } from "./siteConfig"
import type { Graph, ItemList } from "schema-dts"
interface ProjectItem {
  name: string
  url: string // your case-study URL (internal) OR absolute external URL
  date: string
  description: string
  external?: string // when you host the case study, put the client URL here
  type?: "SoftwareSourceCode" | "SoftwareApplication" | "WebSite" | "WebApplication" | "CreativeWork"
}

// Project data for schema
const projectsData: ProjectItem[] = [
  {
    name: "Monitor",
    url: SITE_SLUGS.projectLinks.monitor,
    date: "2026-01-01",
    description: "Plateforme SaaS de gestion scolaire qui relie enseignants, administration et parents au Bénin",
    type: "WebApplication",
  },
  {
    name: "Portfolio v1",
    url: SITE_SLUGS.projectLinks.portfoliov1,
    date: "2023-01-01",
    description: "Ancienne version du portfolio personnel avec projets web et mobile",
    type: "WebSite",
  },
  {
    name: "Lotus Business",
    url: SITE_SLUGS.projectLinks.lotusbusiness,
    date: "2024-09-01",
    description: "App mobile offline-first de gestion commerciale pour petits commerçants béninois",
    type: "SoftwareApplication",
  },
  {
    name: "WritedIn",
    url: SITE_SLUGS.projectLinks.writedin,
    date: "2024-08-01",
    description: "Plateforme web de création de contenu social assistée par IA",
    type: "WebApplication",
  },
  {
    name: "Get-Here",
    url: SITE_SLUGS.projectLinks["get-here"],
    date: "2026-12-01",
    description: "Site e-commerce client proposant des articles de différentes catégories",
    external: "https://get-here.netlify.app",
    type: "WebSite",
  },
  {
    name: "Mike",
    url: SITE_SLUGS.projectLinks.mike,
    date: "2024-06-01",
    description: "Analyseur de conversations WhatsApp avec génération de portraits IA (Groq/Mistral)",
    type: "SoftwareApplication",
  },
  {
    name: "Okaz",
    url: SITE_SLUGS.projectLinks.okaz,
    date: "2024-04-01",
    description: "App de covoiturage React Native avec Mapbox et géolocalisation temps réel",
    type: "SoftwareApplication",
  },
  {
    name: "Le Focus",
    url: externalLinks.lefocus,
    date: "2024-03-01",
    description: "Site d'actualités béninois React/Vite + Express/Supabase",
    type: "WebSite",
  },
  {
    name: "GenerateMyCV",
    url: externalLinks.generatemycv,
    date: "2024-02-01",
    description: "Générateur de CV en ligne avec export PDF",
    type: "WebApplication",
  },
]

const SITE = DOMAIN_URL.replace(/\/$/, "")

const imgSrc = (x?: { src?: string } | string) => (typeof x === "string" ? x : x?.src)

export function buildProjectGraphMinimal(slug: string, pd: ProjectData, type = "CreativeWork" as const, locale: "fr" | "en" = "fr"): Graph {
  const id = `${SITE}${locale === "en" ? "/en" : ""}${SITE_SLUGS.projects}/${slug}`
  const title = typeof pd.hero.title === "string" ? pd.hero.title : "Case Study"
  const description = typeof pd.hero.description === "string" ? pd.hero.description : undefined
  const image = imgSrc(pd.preview) || imgSrc(pd.beforeAfter?.heroAfter) || imgSrc(pd.beforeAfter?.heroBefore)

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": id,
        url: id,
        name: title,
        ...(description ? { description } : {}),
        ...(image ? { image } : {}),
        ...(pd.hero.link ? { sameAs: [pd.hero.link] } : {}),
        mainEntityOfPage: id,
        isPartOf: { "@id": `${SITE}${locale === "en" ? "/en" : ""}${SITE_SLUGS.projects}#page` },
        author: { "@id": `${SITE}/#issa-migan` },
        publisher: { "@id": `${SITE}#org` },
        inLanguage: locale,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: locale === "en" ? "Home" : "Accueil", item: locale === "en" ? `${SITE}/en` : SITE },
          { "@type": "ListItem", position: 2, name: locale === "en" ? "Projects" : "Projets", item: `${SITE}${locale === "en" ? "/en" : ""}${SITE_SLUGS.projects}` },
          { "@type": "ListItem", position: 3, name: title, item: id },
        ],
      },
    ],
  }
}

const itemList: ItemList = {
  "@type": "ItemList",
  "@id": `${SITE}${SITE_SLUGS.projects}#list`,
  itemListOrder: "Descending",
  numberOfItems: projectsData.length,
  itemListElement: projectsData.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: { "@id": p.url.startsWith("/") ? `${SITE}${p.url}` : p.url },
  })),
}

// 2) Include the ItemList node inside @graph, then reference it from CollectionPage.mainEntity
export const projectsGraph: Graph = {
  "@context": "https://schema.org",
  "@graph": [
    itemList,
    {
      "@type": "CollectionPage",
      "@id": `${SITE}${SITE_SLUGS.projects}#page`,
      url: `${SITE}${SITE_SLUGS.projects}`,
      name: "Projets - Issa MIGAN",
      isPartOf: { "@id": `${SITE}#website` },
      mainEntity: { "@id": `${SITE}${SITE_SLUGS.projects}#list` }, // <-- REFERENCES ABOVE
      mainEntityOfPage: `${SITE}${SITE_SLUGS.projects}`,
        inLanguage: "fr",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE}${SITE_SLUGS.projects}` },
      ],
    },
  ],
}

export const homeGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE}#home`,
      url: SITE,
      name: SITE_CONFIG.title,
      isPartOf: { "@id": `${SITE}#website` },
      mainEntityOfPage: SITE,
      mainEntity: {
        "@type": "ItemList",
        name: "Featured projects",
        itemListElement: projectsData.slice(0, 4).map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@id": p.url.startsWith("/") ? `${SITE}${p.url}` : p.url }, // reference-only
        })),
      },
      inLanguage: "fr",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE }],
    },
  ],
}

export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}#org`,
      name: "Issa MIGAN",
      url: SITE,
      logo: { "@id": `${SITE}#logo` },
      sameAs: [SITE_NAP.profiles.github],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "Hiring",
          email: `mailto:${SITE_NAP.email}`,
          areaServed: "WW",
          availableLanguage: ["fr", "en"],
        },
      ],
    },
    {
      "@type": "Person",
      "@id": `${SITE}/#issa-migan`,
      name: "Issa MIGAN",
      url: SITE,
      jobTitle: "Développeur FullStack Web & Mobile, Réseaux & Cybersécurité",
      image: { "@id": `${SITE}#headshot` },
      worksFor: { "@id": `${SITE}#org` },
      sameAs: [SITE_NAP.profiles.github],
      email: SITE_NAP.email,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}#website`,
      url: SITE,
      name: "Issa MIGAN - Portfolio Développeur FullStack",
      publisher: { "@id": `${SITE}#org` },
      inLanguage: "fr",
    },
    { "@type": "ImageObject", "@id": `${SITE}#headshot`, url: `${SITE}/profile.webp` },
    { "@type": "ImageObject", "@id": `${SITE}#logo`, url: `${SITE}/issa-migan-logo.png` },
  ],
}
