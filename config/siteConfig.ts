export const DOMAIN_URL = "https://issa-migan.dev"

export const SITE_CONFIG = {
  title: "Issa MIGAN - Développeur FullStack, Réseaux & Cybersécurité",
  description: "Portfolio d'Issa MIGAN, développeur FullStack Web & Mobile et étudiant en réseaux et cybersécurité à Cotonou, Bénin.",
  url: DOMAIN_URL ?? "http://localhost:3000",
  siteName: "Issa MIGAN",
  keywords: ["Issa MIGAN", "Développeur FullStack", "React", "React Native", "Node.js", "Cotonou", "Bénin", "Web Developer", "Mobile Developer"],
  ogImage: "/assets/bg-home-poster-optimized.webp",
  logo: "/issa-migan-logo.png",
} as const

export const SITE_NAP = {
  name: "Issa MIGAN",
  googleBusinessType: "LocalBusiness" as const,
  contact: "Issa MIGAN",
  contactTitle: "Développeur FullStack",
  email: "miganissa334@gmail.com",
  phone: "+2290156103458",
  formattedPhone: "+229 01 56 10 34 58",
  addressLink: "https://www.google.com/maps/search/?api=1&query=Cotonou+Benin",
  street: "Cotonou",
  city: "Cotonou",
  state: "Littoral",
  zipCode: "229",
  openingHours: [{ days: "Lun - Sam", hours: "8h - 20h" }] as const,
  googleReviewLink: "",
  profiles: {
    facebook: "https://www.facebook.com/profile.php?id=61584308804677",
    linkedIn: "https://www.linkedin.com/in/issa-migan-520051362",
    yelp: "",
    pinterest: "",
    gbp: "",
    github: "https://github.com/Issa-Mgn",
    x: "",
    whatsapp: "https://wa.me/2290156103458",
    instagram: "https://www.instagram.com/issamigan",
  } as const,
  logo: "/issa-migan-logo.png",
  favicon: "/favicon.ico",
  images: [],
} as const

export const SITE_SLUGS = {
  home: "/",
  projects: "/projects",
  contact: "/#contact",
  about: "/#about-issa-migan",
  projectLinks: {
    monitor: "/projects/monitor",
    lotusbusiness: "/projects/lotusbusiness",
    writedin: "/projects/writedin",
    "get-here": "/projects/get-here",
    mike: "/projects/mike",
    okaz: "/projects/okaz",
    portfoliov1: "/projects/portfoliov1",
    getcommand: "/projects/getcommand",
    lefocus: "/projects/lefocus",
    generatemycv: "/projects/generatemycv",
    educme: "/projects/educme",
    connect: "/projects/connect",
    shopeat: "/projects/shopeat",
    vitiligocommunity: "/projects/vitiligocommunity",
    bodybloom: "/projects/bodybloom",
    docfusion: "/projects/docfusion",
    youandme: "/projects/youandme",
    todolist: "/projects/todolist",
    emilien: "/projects/emilien",
    marketplace: "/projects/marketplace",
    iglive: "/projects/iglive",
    // legacy slugs kept for backward compat
    iao: "/projects/iron-and-oak",
    automedics: "/projects/automedics",
    bespoke: "/projects/bespoke",
  },
} as const

export const externalLinks = {
  github: "https://github.com/Issa-Mgn",
  zeroIconSprite: "https://github.com/react-zero-ui/icon-sprite",
  zeroCore: "https://github.com/react-zero-ui/core",
  // project live links
  monitor: "https://www.monitor.sarl",
  monitorDesktop: "https://www.monitor.sarl/telechargements",
  monitorPlayStore: "https://play.google.com/store/apps/details?id=com.litxx.monitorplus&pli=1",
  monitorAkowePlayStore: "https://play.google.com/store/apps/details?id=com.monitor.akowe",
  lotusbusiness: "https://lotusbusinesses.com",
  writedin: "https://writedin.netlify.app",
  "get-here": "https://get-here.netlify.app",
  mike: "https://quepensemike.netlify.app",
  okaz: "https://github.com/Issa-Mgn",
  portfoliov1: "https://issa.is-a.dev/",
  getcommand: "https://getcommand.netlify.app",
  lefocus: "https://lefocus.netlify.app",
  generatemycv: "https://generate-my-cv.netlify.app",
  educme: "https://educ-me.netlify.app",
  connect: "https://github.com/Issa-Mgn",
  shopeat: "https://shop-eat.netlify.app",
  vitiligocommunity: "https://vitiligocommunity.netlify.app",
  bodybloom: "https://github.com/Issa-Mgn",
  docfusion: "https://github.com/Issa-Mgn",
  youandme: "https://github.com/Issa-Mgn",
  todolist: "https://github.com/Issa-Mgn",
  emilien: "https://github.com/Issa-Mgn",
  marketplace: "https://github.com/Issa-Mgn",
  iglive: "https://github.com/Issa-Mgn",
} as const

const flattenSlugs = (obj: Record<string, string | Record<string, string>>): string[] => {
  return Object.values(obj).flatMap((value) => (typeof value === "string" ? [value] : flattenSlugs(value)))
}

export const ALL_PAGES: string[] = Object.values(SITE_SLUGS).flatMap((value) => (typeof value === "string" ? [value] : flattenSlugs(value)))
