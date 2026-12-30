"use client"
import Image from "next/image"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { TextSlider } from "./TextSlider"
import { Socials } from "../Socials"
import { Icon } from "../Icon"
import { SITE_SLUGS } from "@/config/siteConfig"
import { H2 } from "@/app/ui/Elements"
import { socialLinks } from "@/app/data/social-links"
import footerPortrait from "@/app/images/moi-footer.webp"
import footerTerminal from "@/app/images/tulcqq.png"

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
    <footer className="relative z-10 min-h-svh overflow-hidden rounded-t-[5rem] bg-black text-white">
      <div className="grid min-h-svh md:grid-cols-[minmax(19rem,0.88fr)_1.12fr]">
        <div className="relative isolate min-h-[23rem] overflow-hidden sm:min-h-[30rem] md:min-h-svh">
          <Image
            src={footerPortrait}
            alt={isEnglish ? "Portrait of Issa Migan" : "Portrait d’Issa Migan"}
            fill
            sizes="(max-width: 767px) 100vw, 44vw"
            className="object-cover object-[center_28%] grayscale"
          />
        </div>

        <div className="flex flex-col justify-between px-6 py-12 sm:px-10 md:min-h-svh md:px-9 md:py-12 lg:px-14 xl:px-16">
          <div className="pt-6 md:pt-8">
            <H2 className="mx-auto max-w-3xl text-center text-[clamp(2.8rem,5vw,5.4rem)] leading-[0.98] font-medium tracking-[-0.065em] text-white">
              {isEnglish ? "Let’s build" : "Construisons"}
              <span className="ml-2 inline-block align-baseline">
                <TextSlider words={words} />
              </span>
              <span className="mt-1 block text-white/45">{isEnglish ? "something together." : "quelque chose ensemble."}</span>
            </H2>

            <div className="mt-12 grid gap-10 sm:grid-cols-2 sm:gap-8 lg:mt-16 lg:gap-12">
              <section className="text-center">
                <h3 className="text-2xl leading-tight font-semibold tracking-tight sm:text-[1.75rem]">{isEnglish ? "Contact me" : "Contactez-moi"}</h3>
                <p className="mt-1 text-sm text-white/55 sm:text-base">{isEnglish ? "Let’s stay connected." : "Restons connectés !"}</p>
                <div className="mt-6 flex flex-col items-center gap-4">
                  <Link href="mailto:miganissa334@gmail.com" className="flex w-fit items-center justify-center gap-3 text-sm text-white/90 transition-colors hover:text-white sm:text-base">
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0"><rect x="3" y="5" width="18" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.7" /><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    <span className="break-all">miganissa334@gmail.com</span>
                  </Link>
                  <Link href="https://wa.me/2290156103458" className="flex w-fit items-center justify-center gap-3 text-sm text-white/90 transition-colors hover:text-white sm:text-base">
                    <Icon name="whatsapp" aria-hidden="true" className="h-5 w-5 shrink-0 text-white" />
                    +229 01 56 10 34 58
                  </Link>
                </div>
              </section>

              <section className="text-center">
                <h3 className="text-2xl leading-tight font-semibold tracking-tight sm:text-[1.75rem]">{isEnglish ? "Follow me" : "Suivez-moi"}</h3>
                <p className="mt-1 text-sm text-white/55 sm:text-base">{isEnglish ? "Find me on social media." : "Sur mes réseaux"}</p>
                <Socials socialLinks={socialLinks} className="mt-6 flex-wrap justify-center gap-2.5" iconClassName="h-10 w-10 bg-white hover:bg-white" iconSize={19} />
              </section>
            </div>

            <div className="mt-12 flex flex-col items-center gap-5 lg:mt-14">
              <nav aria-label={isEnglish ? "Footer navigation" : "Navigation de pied de page"} className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-white/85">
                <Link href={homeHref} className="transition-colors hover:text-white">{isEnglish ? "Home" : "Accueil"}</Link>
                <Link href={projectsHref} className="transition-colors hover:text-white">{isEnglish ? "Projects" : "Projets"}</Link>
                <Link href={aboutHref} className="transition-colors hover:text-white">{isEnglish ? "About" : "À propos"}</Link>
                <Link href={contactHref} className="transition-colors hover:text-white">Contact</Link>
                <a href="/cv/CV_MIGAN_Issa.pdf" download="CV_Issa_Migan.pdf" aria-label={isEnglish ? "Download CV in French (PDF)" : "Télécharger le CV en français (PDF)"} className="transition-colors hover:text-white">
                  {isEnglish ? "CV · French PDF" : "Mon CV · PDF"}
                </a>
              </nav>
              <Link
                href={languageHref}
                aria-label={isEnglish ? "Switch to French" : "Switch to English"}
                className="w-fit rounded-full bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide transition-colors hover:bg-white hover:text-black"
              >
                {isEnglish ? "FR · Français" : "EN · English"}
              </Link>
              <Image
                src={footerTerminal}
                alt={isEnglish ? "Terminal graphic with the tulcqq prompt" : "Illustration de terminal avec l’invite tulcqq"}
                width={1580}
                height={846}
                sizes="(max-width: 767px) 60vw, 320px"
                className="mx-auto mt-2 h-auto w-full max-w-80 object-contain"
              />
            </div>
          </div>

          <H2
            aria-hidden="true"
            style={{ fontSize: "clamp(3rem, 10vw, 9rem)" }}
            className="font-sirage mt-16 whitespace-nowrap text-center leading-[0.78] font-medium tracking-[-0.085em] text-white md:mt-12"
          >
            Issa MIGAN
          </H2>
        </div>
      </div>
    </footer>
  )
}
