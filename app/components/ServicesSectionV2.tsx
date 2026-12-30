"use client"

import { useState } from "react"
import Image from "next/image"
import clsx from "clsx"
import { Icon } from "./Icon"
import { Text } from "../ui/Elements"
import { AnimatedH2 } from "./ui/AnimatedH2"
import type { Variants } from "motion"
import { MotionUl, MotionLi } from "../utils/lazy-ui"

type Skill = { name: string; icon?: string; logoSrc?: string; logoMark?: string }
type SkillGroup = { name: string; skills: Skill[] }
const SkillIcon: React.FC<{ skill: Skill }> = ({ skill }) => {
  if (skill.logoMark) {
    return <span className="px-0.5 text-[9px] leading-none font-bold tracking-tight text-slate-800">{skill.logoMark}</span>
  }

  if (skill.logoSrc) {
    return <Image src={skill.logoSrc} alt={skill.name} width={36} height={36} unoptimized className="h-9 w-9 object-contain" />
  }

  return <Icon name={skill.icon ?? "web"} width={30} height={30} className="object-contain" />
}

// Keep the existing project SVG sprite for bundled logos and use brand SVG assets for the added tools.
const simpleIcon = (slug: string) => `https://cdn.simpleicons.org/${slug}`

const skillGroups: SkillGroup[] = [
  {
    name: "Développement",
    skills: [
      { name: "React", icon: "react" },
      { name: "React Native", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", logoSrc: simpleIcon("javascript") },
      { name: "Next.js", icon: "next" },
      { name: "Node.js", logoSrc: simpleIcon("nodedotjs") },
      { name: "Express", icon: "express" },
      { name: "Python", icon: "python" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Expo", logoSrc: simpleIcon("expo") },
      { name: "Flutter", logoSrc: simpleIcon("flutter") },
      { name: "HTML", logoSrc: simpleIcon("html5") },
      { name: "CSS", logoSrc: simpleIcon("css") },
      { name: "C / C++", logoSrc: simpleIcon("cplusplus") },
      { name: "Supabase", logoSrc: simpleIcon("supabase") },
      { name: "Prisma", logoSrc: simpleIcon("prisma") },
      { name: "Git", logoSrc: simpleIcon("git") },
      { name: "GitHub", logoSrc: simpleIcon("github") },
      { name: "UML", logoSrc: simpleIcon("uml") },
    ],
  },
  {
    name: "Réseaux",
    skills: [
      { name: "Cisco Packet Tracer", logoSrc: "https://upload.wikimedia.org/wikipedia/fr/d/dc/Cisco_Packet_Tracer_Icon.png" },
      { name: "GNS3", logoSrc: "https://cdn.jsdelivr.net/gh/GNS3/gns3-server@master/gns3server/static/web-ui/assets/icons/png/128x128.png" },
      { name: "Docker", logoSrc: simpleIcon("docker") },
      { name: "Oracle", logoSrc: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/oracle.svg" },
      { name: "VirtualBox", logoSrc: simpleIcon("virtualbox") },
      { name: "VPS", logoSrc: "https://api.iconify.design/mdi/server.svg?color=%230f172a&width=64&height=64" },
    ],
  },
  {
    name: "Cybersécurité",
    skills: [
      { name: "Kali Linux", logoSrc: simpleIcon("kalilinux") },
      { name: "Nmap", logoSrc: "https://cdn.jsdelivr.net/gh/PapirusDevelopmentTeam/papirus-icon-theme@master/Papirus/64x64/apps/nmap.svg" },
      { name: "Wireshark", logoSrc: simpleIcon("wireshark") },
      { name: "Burp Suite", logoSrc: simpleIcon("burpsuite") },
      { name: "Wazuh", logoSrc: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/wazuh.svg" },
      { name: "Suricata", logoSrc: "https://suricata.io/wp-content/uploads/2023/09/Logo-Suricata-vert-R.png" },
      { name: "TryHackMe", logoSrc: simpleIcon("tryhackme") },
      { name: "Hack The Box Academy", logoSrc: simpleIcon("hackthebox") },
      { name: "PortSwigger", logoSrc: simpleIcon("portswigger") },
      { name: "CyberDefenders", logoSrc: simpleIcon("cyberdefenders") },
      { name: "Malware-Traffic-Analysis", logoSrc: "https://www.malware-traffic-analysis.net/site-logo.jpg" },
      { name: "OverTheWire", logoSrc: "https://overthewire.org/img/domokitten.png" },
      { name: "CyLab Security Academy", logoSrc: "https://cylabacademy.org/img/logos/cylab_shield.svg" },
    ],
  },
  {
    name: "Tools",
    skills: [
      { name: "VS Code", logoSrc: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/vscode.svg" },
      { name: "Antigravity", logoSrc: "https://antigravity.google/assets/image/antigravity-logo.png" },
      { name: "Kiro", logoSrc: "https://kiro.dev/icon.svg" },
      { name: "Devin", logoSrc: "https://devin.ai/favicon.svg" },
      { name: "Claude", logoSrc: simpleIcon("claude") },
      { name: "Gemini", logoSrc: simpleIcon("googlegemini") },
      { name: "ChatGPT", logoSrc: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg" },
      { name: "Grok", logoSrc: "https://grok.com/images/favicon.svg" },
      { name: "Mistral", logoSrc: simpleIcon("mistralai") },
      { name: "Qwen", logoSrc: simpleIcon("qwen") },
      { name: "DeepSeek", logoSrc: simpleIcon("deepseek") },
      { name: "Hacker AI", logoSrc: "https://hackerai.sh/assets/logo-icon-BapBCS3o.png" },
      { name: "PentestGPT", logoSrc: "/logos/pentestgpt.svg" },
      { name: "WormGPT", logoSrc: "https://wormgpt.co/hero-logo.png" },
      { name: "DarkGPT", logoSrc: "https://dark-gpt.ai/dark-gpt/images/app-icon.webp" },
      { name: "Dolphin LLM", logoSrc: "https://dphn.ai/favicon/favicon.svg" },
      { name: "Ollama", logoSrc: simpleIcon("ollama") },
      { name: "PentAGI", logoSrc: "https://cdn.jsdelivr.net/gh/vxcontrol/pentagi@master/frontend/public/favicon/web-app-manifest-192x192.png" },
      { name: "OpenManus", logoSrc: "https://cdn.jsdelivr.net/gh/FoundationAgents/OpenManus@main/assets/logo.jpg" },
    ],
  },
]

const services = [
  { name: "Applications web full-stack", src: "magic-wand" },
  { name: "Applications mobiles · React Native & Flutter", src: "paint-bucket" },
  { name: "Backends & API · Node.js / Express", src: "web" },
  { name: "Bases de données · PostgreSQL / Supabase", src: "world" },
  { name: "Réseaux · configuration & simulation", src: "planet" },
  { name: "Cybersécurité · labs réseau et web", src: "cube" },
]

const serviceTranslations: Record<string, string> = {
  "Applications web full-stack": "Full-stack web applications",
  "Applications mobiles · React Native & Flutter": "Mobile apps · React Native & Flutter",
  "Backends & API · Node.js / Express": "Backends & APIs · Node.js / Express",
  "Bases de données · PostgreSQL / Supabase": "Databases · PostgreSQL / Supabase",
  "Réseaux · configuration & simulation": "Networking · configuration & simulation",
  "Cybersécurité · labs réseau et web": "Cybersecurity · network and web labs",
}

const groupTranslations: Record<string, string> = {
  Développement: "Development",
  Réseaux: "Networking",
  Cybersécurité: "Cybersecurity",
  Tools: "Tools",
}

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
export const ServicesSectionV2: React.FC<{ className?: string; locale?: "fr" | "en" }> = ({ className = "", locale = "fr" }) => {
  const [activeGroupIndex, setActiveGroupIndex] = useState(0)
  const activeGroup = skillGroups[activeGroupIndex]

  return (
    <section id="technologies" className={clsx("inside-container relative z-2 items-center", className)}>
      <AnimatedH2 className="w-full text-center md:hidden">
        Stack & <span className="text-slate-500">Services</span>
      </AnimatedH2>

      <div className="hidden w-full items-start gap-16 md:flex">
        <div className="flex min-w-0 flex-[2_0_0px] flex-col gap-16">
          <AnimatedH2 className="text-left">Stack &amp;<br /><span className="text-slate-500">Services</span></AnimatedH2>
          <MotionUl
            className="grid w-full grid-cols-4 gap-x-4 gap-y-5 lg:grid-cols-5"
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "0px", amount: 0 }}
          >
            {skillGroups.flatMap((group) => [
              <MotionLi key={`group-${group.name}`} variants={element} className="col-span-full pt-5 first:pt-0">
                <Text size="base" className="font-medium text-slate-900">{locale === "en" ? groupTranslations[group.name] : group.name}</Text>
              </MotionLi>,
              ...group.skills.map((skill) => (
                <MotionLi key={`${group.name}-${skill.name}`} variants={element} className="flex min-w-0 flex-col items-center gap-2 text-center">
                  <div className="button-shadow flex h-13 w-13 items-center justify-center rounded-xl border border-gray-200 bg-white transition hover:translate-y-0.5" title={skill.name} aria-label={skill.name}>
                    <SkillIcon skill={skill} />
                  </div>
                  <span className="text-[11px] leading-tight text-slate-600">{skill.name}</span>
                </MotionLi>
              )),
            ])}
          </MotionUl>
        </div>

        <MotionUl
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.8 }}
          variants={container2}
          className="grid min-w-0 flex-1 grid-cols-1 gap-8"
        >
          {services.map(({ name, src }) => (
            <MotionLi key={name} variants={element2} className="flex items-center gap-3">
              <span className="button-shadow flex aspect-square h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black">
                <Icon name={src} width={25} height={30} className="object-contain invert" />
              </span>
              <Text as="span" size="sm">{locale === "en" ? serviceTranslations[name] : name}</Text>
            </MotionLi>
          ))}
        </MotionUl>
      </div>

      <div className="flex w-full flex-col gap-8 md:hidden">
          <div role="tablist" aria-label={locale === "en" ? "Technology categories" : "Catégories de technologies"} className="grid grid-cols-4 gap-1.5 sm:gap-2">
          {skillGroups.map((group, index) => (
            <button
              key={group.name}
              id={`skill-tab-${index}`}
              role="tab"
              aria-selected={activeGroupIndex === index}
              aria-controls="skill-panel"
              onClick={() => setActiveGroupIndex(index)}
              className={clsx(
                "min-w-0 rounded-full px-1 py-2.5 text-[10px] leading-tight font-medium transition-colors sm:px-2 sm:text-[11px]",
                activeGroupIndex === index ? "bg-black text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              )}
            >
              {locale === "en" ? groupTranslations[group.name] : group.name}
            </button>
          ))}
        </div>

        <MotionUl
          key={activeGroup.name}
          id="skill-panel"
          role="tabpanel"
          aria-labelledby={`skill-tab-${activeGroupIndex}`}
          className="grid grid-cols-3 gap-x-2 gap-y-5"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          {activeGroup.skills.map((skill) => (
            <MotionLi key={skill.name} variants={element} className="flex min-w-0 flex-col items-center gap-2 text-center">
              <div className="button-shadow flex h-13 w-13 items-center justify-center rounded-xl border border-gray-200 bg-white" title={skill.name} aria-label={skill.name}>
                <SkillIcon skill={skill} />
              </div>
              <span className="text-[11px] leading-tight text-slate-600">{skill.name}</span>
            </MotionLi>
          ))}
        </MotionUl>

        <MotionUl
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={container2}
          className="grid grid-cols-2 gap-3 pt-2"
        >
          {services.map(({ name, src }) => (
            <MotionLi key={name} variants={element2} className="flex min-w-0 flex-col items-center gap-2 rounded-2xl bg-slate-50 px-2 py-4 text-center">
              <span className="button-shadow flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black">
                <Icon name={src} width={23} height={26} className="object-contain invert" />
              </span>
              <Text as="span" size="sm" className="text-xs leading-tight">{locale === "en" ? serviceTranslations[name] : name}</Text>
            </MotionLi>
          ))}
        </MotionUl>
      </div>
    </section>
  )
}
