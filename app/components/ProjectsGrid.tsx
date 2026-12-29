"use client"
import { AnimatedCard, HeroOffset } from "./ProjectCard/AnimatedCard"
import lotusbusinessPreview from "@/app/images/lotusbusiness.webp"
import getHerePreview from "@/app/images/get-here.webp"
import mikePreview from "@/app/images/mike.webp"
import monitorPreview from "@/app/images/monitor.webp"
import clsx from "clsx"
import { useOffset } from "../hooks/useOffset"
import { useIsMobile } from "../hooks/useMediaQuery"
import { useRef, useEffect } from "react"
import { useScroll, useSpring } from "motion/react"
import { useUI } from "@react-zero-ui/core"

const ids = ["monitor", "lotusbusiness", "get-here", "mike"]

export function ProjectsGrid({ className, locale = "fr" }: { className?: string; locale?: "fr" | "en" }) {
  const ref = useRef<HTMLDivElement>(null)
  const rawOffsets = useOffset(ids)
  const isMobile = useIsMobile()
  const isSmallScreen = useIsMobile(576)
  const responsiveScale = isMobile ? 0.28 : 0.8
  const [, setReveal] = useUI<"true" | "false">("reveal", "false")

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: isMobile ? ["start 90%", "start 25%"] : ["start 100%", "start 25%"],
  })
  const stiffness = isMobile ? 120 : 220
  const damping = isMobile ? 50 : 90

  const progress = useSpring(scrollYProgress, { stiffness, damping })

  const OFFSET_TUNING: Record<string, Partial<HeroOffset>> = {
    monitor:       { rot: -3, s: responsiveScale, dx: isMobile ? -245 : -45, dy: isMobile ? -130 : -20 },
    lotusbusiness: { rot: 5,  s: responsiveScale, dx: isMobile ? -245 : -45, dy: isMobile ? -130 : -25 },
    "get-here":    { rot: 9,  s: responsiveScale, dx: isMobile ? -240 : -30, dy: isMobile ? -120 : -40 },
    mike:          { rot: -5, s: responsiveScale, dx: isMobile ? -250 : -60, dy: isMobile ? -130 : -40 },
  }

  const offsets = Object.fromEntries(
    ids.map((id) => {
      const base = rawOffsets[id] ?? { x: 0, y: 0 }
      const t = OFFSET_TUNING[id]
      return [
        id,
        {
          x: (base.x ?? 0) + t.dx!,
          y: (base.y ?? 0) + t.dy!,
          rot: t.rot!,
          s: t.s ?? 1,
        },
      ]
    })
  )

  const triggerProgress = isMobile ? (isSmallScreen ? 0.15 : 0.2) : 0.5
  useEffect(() => {
    const unsubscribe = progress.on("change", (latest) => {
      if (latest >= triggerProgress) {
        setReveal("true")
      } else {
        setReveal("false")
      }
    })
    return unsubscribe
  }, [progress, setReveal, triggerProgress])

  return (
    <section id="projects-grid" className={clsx("relative scroll-mt-36", className)} ref={ref}>
      <div className="relative z-4 grid grid-cols-1 grid-rows-1 gap-4 md:grid-cols-2 md:grid-rows-2">
        <AnimatedCard
          key="monitor"
          src={monitorPreview}
          alt="Monitor — plateforme de gestion scolaire"
          offset={offsets["monitor"]}
          gridId="monitor"
          href={locale === "en" ? "/en/projects/monitor" : undefined}
          color="#202c42"
          type={locale === "en" ? "SaaS · School management" : "SaaS · Gestion scolaire"}
          progress={progress}
          dataText={locale === "en" ? "View project" : "Voir le projet"}
        />
        <AnimatedCard
          key="lotusbusiness"
          src={lotusbusinessPreview}
          alt="Lotus Business Preview"
          offset={offsets["lotusbusiness"]}
          gridId="lotusbusiness"
          href={locale === "en" ? "/en/projects/lotusbusiness" : undefined}
          color="#024EFC"
          type={locale === "en" ? "Mobile app · Business management" : "App mobile · Gestion commerciale"}
          progress={progress}
          dataText={locale === "en" ? "View project" : "Voir le projet"}
        />
        <AnimatedCard
          key="get-here"
          src={getHerePreview}
          alt="Get-Here — site e-commerce"
          offset={offsets["get-here"]}
          gridId="get-here"
          href={locale === "en" ? "/en/projects/get-here" : undefined}
          color="#1a1a1a"
          type={locale === "en" ? "Website · E-commerce" : "Site · E-commerce"}
          progress={progress}
          dataText={locale === "en" ? "View project" : "Voir le projet"}
        />
        <AnimatedCard
          key="mike"
          src={mikePreview}
          alt="Mike Preview"
          offset={offsets["mike"]}
          gridId="mike"
          href={locale === "en" ? "/en/projects/mike" : undefined}
          color="#4a1a8c"
          type={locale === "en" ? "Web app · AI analysis" : "Web app · Analyse IA"}
          progress={progress}
          dataText={locale === "en" ? "View project" : "Voir le projet"}
        />
      </div>
    </section>
  )
}
