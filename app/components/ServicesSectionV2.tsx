import clsx from "clsx"
import { Icon } from "./Icon"
import { Text } from "../ui/Elements"
import { AnimatedH2 } from "./ui/AnimatedH2"
import type { Variants } from "motion"
import { MotionUl, MotionLi } from "../utils/lazy-ui"

const tech = [
  { name: "React", src: "react" },
  { name: "React Native", src: "react" },
  { name: "TypeScript", src: "typescript" },
  { name: "Node.js", src: "express" },
  { name: "PostgreSQL", src: "postgresql" },
  { name: "Next.js", src: "next" },
  { name: "Python", src: "python" },
  { name: "MongoDB", src: "mongodb" },
  { name: "Figma", src: "figma" },
  { name: "Motion", src: "motion" },
]

const services = [
  { name: "Développement Web FullStack", src: "magic-wand" },
  { name: "Apps Mobile React Native", src: "paint-bucket" },
  { name: "Backend Node.js / Express", src: "web" },
  { name: "Base de données PostgreSQL", src: "world" },
  { name: "Intégration API & IA", src: "planet" },
  { name: "UI/UX & Animations", src: "cube" },
]

const container: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
}

const container2 = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.5,
    },
  },
}
const element = {
  hidden: {
    opacity: 0,
    x: -40,
    filter: "blur(4px)",
  },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
  },
}

const element2: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.5,
    filter: "blur(4px)",
  },
  visible: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.2,
      type: "spring",
      stiffness: 100,
      damping: 10,
    },
  },
}
export const ServicesSectionV2: React.FC = ({ className = "", locale = "fr" }: { className?: string; locale?: "fr" | "en" }) => {
  return (
    <section id="technologies" className={clsx("inside-container relative z-2 items-start justify-center md:flex-row md:items-center", className)}>
      {/*  LEFT COLUMN  */}
      <div className="flex h-full flex-col gap-16 max-md:w-full md:[flex:2_0_0px]">
        <AnimatedH2>
          {locale === "en" ? "Stack &" : "Stack &"}&nbsp;
          <br />
          <span className="text-slate-500">{locale === "en" ? "Services" : "Services"}</span>
        </AnimatedH2>

        {/* Tech Stack */}
        <div className="w-full">
          <Text size="base" className="mb-8">
            {locale === "en" ? "My tech stack" : "Ma stack technique"}
          </Text>

          <MotionUl
            className="grid grid-cols-5 gap-8 max-[420px]:justify-items-center md:justify-items-center"
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "0px", amount: 0 }}
          >
            {tech.map(({ name, src }) => (
              <MotionLi key={name} variants={element}>
                <div className="group relative">
                  <input placeholder={name} type="checkbox" className="peer hidden" id={name} />

                  <label
                    htmlFor={name}
                    className="button-shadow flex h-13 w-13 items-center justify-center rounded-xl border border-gray-200 bg-white peer-checked:translate-y-0.5 peer-checked:shadow-none hover:translate-y-0.5"
                  >
                    <Icon name={src} width={30} height={30} className="object-contain" />
                  </label>
                  {/* optional tooltip */}
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 rounded-full bg-black px-2 py-1 text-xs text-white opacity-0 transition delay-100 duration-300 group-hover:opacity-100 peer-checked:opacity-100">
                    {name}
                  </span>
                </div>
              </MotionLi>
            ))}
          </MotionUl>
        </div>
      </div>

      {/*  RIGHT COLUMN  */}
      <MotionUl
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.8 }}
        variants={container2}
        className="grid [flex:1_0_0px] grid-cols-2 gap-8 md:grid-cols-1"
      >
        {services.map(({ name, src }) => (
          <MotionLi key={name} variants={element2} className="flex items-center gap-3">
            <span className="button-shadow flex aspect-square h-10 w-10 items-center justify-center rounded-full bg-black">
              <Icon name={src} width={25} height={30} className="object-contain invert" />
            </span>
            <Text as="span" size="sm">
              {locale === "en" ? ({ "Développement Web FullStack": "Full Stack Web Development", "Apps Mobile React Native": "React Native Mobile Apps", "Backend Node.js / Express": "Node.js / Express Backends", "Base de données PostgreSQL": "PostgreSQL Databases", "Intégration API & IA": "API & AI Integrations", "UI/UX & Animations": "UI/UX & Animation" } as Record<string, string>)[name] : name}
            </Text>
          </MotionLi>
        ))}
      </MotionUl>
    </section>
  )
}
