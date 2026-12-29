"use client"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { TextSlider } from "./TextSlider"
import { Socials } from "../Socials"
import { SITE_NAP, SITE_SLUGS } from "@/config/siteConfig"
import { H2 } from "@/app/ui/Elements"
import { socialLinks } from "@/app/data/social-links"

const words: [string, string, string, string] = ["build", "create", "code", "ship"]

export const FooterV2: React.FC = () => {
  const pathname = usePathname()
  const isEnglish = pathname === "/en" || pathname.startsWith("/en/")
  const localPath = isEnglish ? (pathname.slice(3) || "/") : pathname
  const languageHref = isEnglish ? localPath : `/en${pathname === "/" ? "" : pathname}`
  const homeHref = isEnglish ? "/en" : SITE_SLUGS.home
  const projectsHref = isEnglish ? "/en/projects" : SITE_SLUGS.projects
  const aboutHref = isEnglish ? "/en#about-issa-migan" : SITE_SLUGS.about
  const contactHref = isEnglish ? "/en#contact" : SITE_SLUGS.contact
  return (
    <footer className="relative overflow-hidden bg-black">
      <div className="xs:pb-32 mx-auto flex w-full max-w-6xl flex-col gap-12 px-5.5 pt-12 pb-24 text-white sm:pb-40 md:gap-16 md:px-11 md:pt-16 lg:pb-54">
        <div className="flex flex-col gap-8 md:gap-12">
          <H2 className="text-4xl leading-10 text-white sm:text-5xl sm:leading-12 md:text-6xl md:leading-14">
            {isEnglish ? "Let’s build" : "Construisons"}
            <span className="block sm:inline-block sm:ml-2">
              <TextSlider words={words} height={50} mobileHeight={41} />
            </span>
            <br />
            <span className="text-gray-500">{isEnglish ? "something together." : "quelque chose ensemble."}</span>
          </H2>
          <ul className="flex flex-col justify-between gap-5.5 border-b border-gray-500 pb-6 text-sm md:flex-row md:items-center md:gap-8">
            <li className="flex flex-col gap-1 md:gap-2">
              <span className="text-gray-500">Email</span>
              <Link href="mailto:miganissa334@gmail.com" className="w-fit text-sm transition-colors duration-200 hover:text-gray-300">
                miganissa334@gmail.com
              </Link>
            </li>
            <li className="flex flex-col gap-1 md:gap-2">
              <span className="text-gray-500">WhatsApp</span>
              <Link href="https://wa.me/2290156103458" className="w-fit text-sm transition-colors duration-200 hover:text-gray-300">
                +229 01 56 10 34 58
              </Link>
            </li>
            <li className="flex flex-col gap-2">
              <span className="text-gray-500">{isEnglish ? "Socials" : "Réseaux"}</span>
              <Socials socialLinks={socialLinks} />
            </li>
          </ul>

          <div className="footer-links flex flex-wrap items-center gap-4">
            <Link href={homeHref} className="text-sm transition-colors duration-200 hover:text-gray-300">
              {isEnglish ? "Home" : "Accueil"}
            </Link>
            <Link href={projectsHref} className="text-sm transition-colors duration-200 hover:text-gray-300">
              {isEnglish ? "Projects" : "Projets"}
            </Link>
            <Link href={aboutHref} className="text-sm transition-colors duration-200 hover:text-gray-300">
              {isEnglish ? "About" : "À propos"}
            </Link>
            <Link href={contactHref} className="text-sm transition-colors duration-200 hover:text-gray-300">
              Contact
            </Link>
            <a
              href="/cv/CV_MIGAN_Issa.pdf"
              download="CV_Issa_Migan.pdf"
              className="text-sm transition-colors duration-200 hover:text-gray-300"
              aria-label={isEnglish ? "Download CV in French (PDF)" : "Télécharger le CV en français (PDF)"}
            >
              {isEnglish ? "CV · French PDF" : "Mon CV · PDF"}
            </a>
            <Link
              href={languageHref}
              aria-label={isEnglish ? "Switch to French" : "Switch to English"}
              className="ml-auto rounded-full border border-white/25 px-3 py-1.5 text-xs font-semibold tracking-wide text-white transition-colors hover:border-white/60"
            >
              {isEnglish ? "FR · Français" : "EN · English"}
            </Link>
          </div>
        </div>
        <div className="flex flex-col-reverse justify-between gap-2 text-xs text-nowrap md:flex-row">
          <div className="flex items-center gap-5.5 max-sm:flex-wrap">
            <h3>
              <span className="text-[#b8b8b8]">{isEnglish ? "Based in " : "Basé à "}</span> Cotonou, Bénin 🇧🇯
            </h3>
          </div>
          <span className="text-[#b8b8b8]">© 2026 Issa MIGAN</span>
        </div>
        <h2 className="large-brand-text absolute -bottom-16 left-0 flex w-full items-center justify-center whitespace-nowrap text-white md:text-[180px] lg:text-[240px]">
          Issa MIGAN
        </h2>
      </div>
    </footer>
  )
}
