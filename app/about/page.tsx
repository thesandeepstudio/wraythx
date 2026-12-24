import type { Metadata } from "next";
import ClickSpark from "../ClickSpark";
import ScrollReveal from "../ScrollReveal";
import ScrollFade from "../components/ScrollFade";
import SiteNav from "../components/SiteNav";
import ClientList, { type Client } from "../components/ClientList";
import { ContactPoster } from "../components/PosterWall";
import poster from "../components/PosterWall.module.css";
import { SPARK } from "../../lib/site";
import styles from "./About.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Sandeep. C — a graphic and visual designer shaping brand identities, motion graphics, and visual systems from Nepal.",
};

const focusAreas = [
  "Branding & Visual Identity",
  "Motion Graphics & Video",
  "Social Media Design",
  "Creative Direction",
];

const experience = [
  {
    period: "2025 — Present",
    role: "Graphic, Motion & Visual Designer",
    place: "wraythx · Freelance (Lead)",
    note: "Leading branding, motion, and visual design — creative direction and full visual systems for startups, fashion brands, events, and ecommerce.",
  },
  {
    period: "2024 — 2025",
    role: "Graphic & Motion Designer",
    place: "Kopila Dynamic Marketing Agency",
    note: "Full-time — marketing visuals, motion graphics, and campaign assets for regional + international brands.",
  },
  {
    period: "2023 — 2024",
    role: "Freelance Graphic & Motion Designer",
    place: "wraythx · Freelance (Early)",
    note: "Branding, social media, and motion design for startups, events, and ecommerce.",
  },
  {
    period: "2022 — 2023",
    role: "Graphic Designer",
    place: "Plutus Paradox",
    note: "Print-ready apparel graphics and marketing materials, in-store and online campaigns for a clothing brand.",
  },
];

const selectedClients: Client[] = [
  { name: "Plutus Paradox", detail: "Branding + printable graphics · clothing brand", link: "https://www.behance.net/gallery/202694555/PLUTUS-PARADOX" },
  { name: "LamourFits", detail: "Branding, socials, promo visuals · clothing brand", link: "https://www.behance.net/gallery/241271361/Graphic-Tee-Designs" },
  { name: "HotBox", detail: "Graphic design + social assets · clothing brand", link: "https://www.behance.net/gallery/236697445/HotBox-Buddha-Design" },
  { name: "PIPE420 — Pipe King", detail: "Logo system, guidelines, promo · vape store", link: "https://www.behance.net/gallery/246128103/PIPE420-Brand-Guidelines" },
  { name: "Drool", detail: "Social content system · cloud kitchen", link: "https://www.behance.net/gallery/218374849/Drool-Social-Media" },
  { name: "Drool Nepal", detail: "Logo, identity + social visuals · cloud kitchen — Nepal branch", link: "https://www.behance.net/gallery/212833621/Drool-Nepal-Branding" },
  {
    name: "Lakes & Hill Realty",
    detail: "Motion language + brand film · real estate",
    link: "https://www.behance.net/gallery/251462951/Motion-Design-for-Lakes-Hill-Realty",
  },
  {
    name: "Chimley Orchards",
    detail: "Premium label + packaging · orchards",
    link: "https://www.behance.net/gallery/212049903/Chimley-Orchards-Packaging-design",
  },
  {
    name: "Jawaaf Consulting Academy",
    detail: "Social design system · education",
    link: "https://www.behance.net/gallery/240885695/Jawaaf-Consulting-Academy-Social-Media-Design",
  },
  {
    name: "Stellar Music & Events",
    detail: "Event branding, motion graphics, promos",
  },
  {
    name: "Nepal Cosmetic Surgery",
    detail: "Motion videos + social posts · clinic — see NCS Edits",
    link: "https://www.behance.net/gallery/240937921/Video-Editing-NCS",
  },
  {
    name: "Tato Na Charo",
    detail: "Thumbnails, logo, motion graphics · comedy channel",
    project: "Tato Na Charo | Channel Branding",
  },
  {
    name: "Khicha Studio",
    detail: "Character designs · illustration · animation",
  },
];

const tools = [
  "Photoshop",
  "Illustrator",
  "After Effects",
  "Premiere Pro",
  "Blender",
  "Figma",
  "Clo 3D",
];

export default function AboutPage() {
  return (
    <ClickSpark {...SPARK}>
      <div className="min-h-screen bg-white text-zinc-900">
        <SiteNav />
        <main id="main-content" tabIndex={-1} className="outline-none">
        <section className={`${styles.section} ${styles.top}`}>
          <h1>Wraythx</h1>
          <p>Graphic, Motion &amp; Visual Designer</p>
          <div className={`${styles.facts} ${styles.note}`}>
            <p>Sandeep. C</p>
            <p>Based in Kathmandu, Nepal — working worldwide</p>
            <p>Est. 2022</p>
          </div>
          <ScrollReveal
            baseRotation={0}
            blurStrength={6}
            textClassName={poster.bio}
            highlightedWords={["bold", "expressive", "distinctive", "last"]}
          >
            I&apos;m a graphic and visual designer focused on turning bold ideas into thoughtful, expressive experiences. I shape identities, motion graphics, and visual systems that feel clear, distinctive, and made to last.
          </ScrollReveal>
        </section>

        <section className={`${styles.section} ${styles.split}`}>
          <div>
            <ScrollFade>
              <h2>Focus areas</h2>
            </ScrollFade>
            <ul>
              {focusAreas.map((area) => (
                <li key={area} className={styles.line}>
                  <ScrollFade>
                    <h3>{area}</h3>
                  </ScrollFade>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <ScrollFade>
              <h2>Tools</h2>
            </ScrollFade>
            <ScrollFade>
              <ul className={styles.tools}>
                {tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
              <p className={styles.note}>
                Clo 3D — 3D garment mockups and apparel visualization for
                fashion clients.
              </p>
              <p className={styles.note}>
                Also: HTML · CSS · JavaScript · React — handy for Figma-to-web
                handoffs.
              </p>
            </ScrollFade>
          </div>
        </section>

        <section className={styles.section}>
          <ScrollFade>
            <h2>Experience</h2>
          </ScrollFade>
          <ul>
            {experience.map((item) => (
              <li key={item.period} className={styles.line}>
                <ScrollFade className={styles.job}>
                  <p className={styles.note}>{item.period}</p>
                  <div>
                    <h3>{item.role}</h3>
                    <p className={`${styles.note} ${styles.place}`}>
                      {item.place}
                    </p>
                  </div>
                  <p className={styles.note}>{item.note}</p>
                </ScrollFade>
              </li>
            ))}
          </ul>
          <p className={styles.note}>Last updated September 2026</p>
        </section>

        <section id="clients" className={styles.section}>
          <ScrollFade>
            <h2>Selected clients &amp; projects</h2>
          </ScrollFade>
          <ClientList clients={selectedClients} />
        </section>

        <ContactPoster />

        </main>
      </div>
    </ClickSpark>
  );
}