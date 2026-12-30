import Image from "next/image"
import clsx from "clsx"
import profilePhoto from "../images/profile.webp"
import signature from "../images/signature.png"
import mention from "../images/mention.png"
import { Text, Typography } from "../ui/Elements"
import { AnimatedH2 } from "./ui/AnimatedH2"
import { ImageReveal } from "./ImageReveal"
import { MotionDiv } from "../utils/lazy-ui"

export const AboutSectionV2 = ({ className = "", locale = "fr" }: { className?: string; locale?: "fr" | "en" }) => {
  return (
    <section id="about-issa-migan" className={clsx("border-y border-gray-200 bg-white", className)}>
      <div className="inside-container relative z-2">
        {/* HEADLINE */}
        <AnimatedH2 className="text-center md:text-left">
          <span className="text-slate-500">{locale === "en" ? "About" : "À propos de"}</span>
          <br />
          Issa MIGAN
        </AnimatedH2>
        <Typography as="article" size="lg" className="flow-root space-y-8 text-slate-500">
          <div className="mx-auto mb-8 w-full max-w-64 md:float-left md:mr-10 md:mb-5 md:ml-0 md:w-[38%] md:max-w-none">
            <ImageReveal
              src={profilePhoto}
              alt="Issa MIGAN"
              expand
              className="custom-shadow aspect-[4/4.5] w-full"
            />
            <MotionDiv
              initial={{ opacity: 0, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "0px", amount: 0 }}
            >
              <Text as="h2" size="lg" className="font-medium">
                Issa MIGAN
              </Text>
              <p className="text-sm text-gray-500">
                {locale === "en" ? "Full Stack Web & Mobile · Networking · Cybersecurity · Cotonou, Benin 🇧🇯" : "Développeur FullStack Web & Mobile · Réseaux · Cybersécurité · Cotonou, Bénin 🇧🇯"}
              </p>
            </MotionDiv>
          </div>
            <p className="!mt-0">
              <strong className="font-semibold text-slate-900">{locale === "en" ? "I’ve always enjoyed understanding how things work." : "J’ai toujours aimé comprendre comment les choses fonctionnent."}</strong>
            </p>

            <p>
              {locale === "en" ? "I’m a third-year Computer Networks Administration student at ENEAM-UAC in Cotonou. Alongside my studies, I build full-stack web and mobile products, from the interface to the database." : "Étudiant en 3e année d’Administration des Réseaux Informatiques à l’ENEAM-UAC, à Cotonou, je construis en parallèle des applications web et mobiles complètes, de l’interface à la base de données."}
            </p>

            <p>
              {locale === "en" ? <>During my internship at <strong className="text-slate-900">HoveYii</strong> in June and July 2026, I worked on <strong className="text-slate-900">Lotus Business</strong>, an offline business management app. I integrated mobile money payments and transactional email, and contributed UML diagrams and a six-part growth plan.</> : <>Lors de mon stage chez <strong className="text-slate-900">HoveYii</strong> en juin et juillet 2026, j’ai travaillé sur <strong className="text-slate-900">Lotus Business</strong>, une application mobile de gestion commerciale qui fonctionne hors ligne. J’ai intégré le paiement mobile money et les e-mails transactionnels, puis contribué à la conception UML et à un plan de croissance en six axes.</>}
            </p>

            <p>
              {locale === "en" ? <>I’m also co-founder and CTO of <strong className="text-slate-900">Monitor</strong>, a school management SaaS. I develop its backend with Node.js, Express, Prisma and Supabase, work on the web, desktop and mobile monorepo, and help prepare the product’s legal documents.</> : <>Je suis également cofondateur et CTO de <strong className="text-slate-900">Monitor</strong>, un SaaS de gestion scolaire. Je développe son backend avec Node.js, Express, Prisma et Supabase, travaille sur son monorepo web, desktop et mobile, et contribue aux documents juridiques du produit.</>}
            </p>

            <p>
              {locale === "en" ? <>My projects include <strong className="text-slate-900">Okaz</strong>, a React Native carpooling app, <strong className="text-slate-900">WritedIn</strong> and <strong className="text-slate-900">Mike</strong>, two AI-powered web apps, and <strong className="text-slate-900">Get-Here</strong>, an e-commerce website built for a client.</> : <>Parmi mes projets : <strong className="text-slate-900">Okaz</strong>, une application mobile de covoiturage en React Native, <strong className="text-slate-900">WritedIn</strong> et <strong className="text-slate-900">Mike</strong>, deux applications web qui s’appuient sur l’IA, et <strong className="text-slate-900">Get-Here</strong>, un site e-commerce réalisé pour un client.</>}
            </p>

            <p>
              {locale === "en" ? <>I’m also building my networking and cybersecurity skills through hands-on labs with <strong className="font-semibold text-slate-900">Cisco Packet Tracer</strong>, <strong className="font-semibold text-slate-900">GNS3</strong>, <strong className="font-semibold text-slate-900">Kali Linux</strong>, <strong className="font-semibold text-slate-900">Nmap</strong>, <strong className="font-semibold text-slate-900">Wireshark</strong>, <strong className="font-semibold text-slate-900">Burp Suite</strong>, <strong className="font-semibold text-slate-900">Wazuh</strong> and <strong className="font-semibold text-slate-900">Suricata</strong>, and practice on <strong className="font-semibold text-slate-900">TryHackMe</strong>, <strong className="font-semibold text-slate-900">Hack The Box Academy</strong> and <strong className="font-semibold text-slate-900">PortSwigger Web Security Academy</strong>.</> : <>Je développe aussi mes compétences en réseaux et cybersécurité par la pratique, avec des labs sur <strong className="font-semibold text-slate-900">Cisco Packet Tracer</strong>, <strong className="font-semibold text-slate-900">GNS3</strong>, <strong className="font-semibold text-slate-900">Kali Linux</strong>, <strong className="font-semibold text-slate-900">Nmap</strong>, <strong className="font-semibold text-slate-900">Wireshark</strong>, <strong className="font-semibold text-slate-900">Burp Suite</strong>, <strong className="font-semibold text-slate-900">Wazuh</strong> et <strong className="font-semibold text-slate-900">Suricata</strong>, et je pratique sur <strong className="font-semibold text-slate-900">TryHackMe</strong>, <strong className="font-semibold text-slate-900">Hack The Box Academy</strong> et <strong className="font-semibold text-slate-900">PortSwigger Web Security Academy</strong>.</>}
            </p>

            <div className="clear-both mt-8 flex items-center justify-between gap-8">
              <Image src={mention} alt="Mention manuscrite" className="h-auto w-[48%] max-w-[420px] object-contain" />
              <Image src={signature} alt="Signature d’Issa MIGAN" className="h-auto w-[32%] max-w-[260px] object-contain" />
            </div>
        </Typography>
      </div>
    </section>
  )
}
