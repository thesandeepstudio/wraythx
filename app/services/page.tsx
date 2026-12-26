import type { Metadata } from "next";
import ClickSpark from "../ClickSpark";
import ScrollReveal from "../ScrollReveal";
import ScrollFade from "../components/ScrollFade";
import SiteNav from "../components/SiteNav";
import { ContactPoster } from "../components/PosterWall";
import { Tile } from "../components/WorkGrid";
import poster from "../components/PosterWall.module.css";
import page from "../about/About.module.css";
import { projects } from "@/lib/projects";
import { mailto, SPARK } from "../../lib/site";
import styles from "./Services.module.css";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Branding, motion graphics, video editing, graphic design, social media, and packaging services by wraythx.",
};

const services = [
  {
    title: "Branding & Identity",
    text: "Logos, guidelines, and full identity systems that make your brand unmistakable.",
    detail: "Logo · Guidelines · Identity",
    example: "PIPE420 | Brand Guidelines",
  },
  {
    title: "Motion Graphics",
    text: "Motion systems, promotions, and animated identities that bring still designs to life.",
    detail: "Motion · Ads · Promo",
    example: "Motion Design for Lakes & Hill Realty",
  },
  {
    title: "Video Editing",
    text: "Rhythmic, polished edits for music videos and content that hold attention.",
    detail: "Editing · Sync · Polish",
    example: "NCS Edits | Motion Video Series",
  },
  {
    title: "Graphic Design",
    text: "Tees, posters, and print that carry attitude and communicate clearly.",
    detail: "Poster · Print · Illustration",
    example: "Posters Collection | Poster Design",
  },
  {
    title: "Social Media",
    text: "Weekly content systems, ad creatives, and templates built to convert.",
    detail: "Social · Content · Templates",
    example: "Drool | Social Media Designs",
  },
  {
    title: "Packaging Design",
    text: "Label and print design that feels premium from shelf to hand.",
    detail: "Label · Print · Packaging",
    example: "Chimley Orchards | Packaging Design",
  },
];

const packages = [
  {
    title: "Menu design",
    who: "Cafes, restaurants and hotels",
    text: "Your full menu, with a file for print and a version guests can read on a phone.",
  },
  {
    title: "10 social posts",
    who: "Cafes, shops and brands",
    text: "Ten posts in one clear style, sized for Instagram and Facebook.",
  },
  {
    title: "Logo design",
    who: "New businesses",
    text: "A logo with its colors and fonts, in files for print and web.",
  },
];

export default function ServicesPage() {
  return (
    <ClickSpark {...SPARK}>
      <div className="min-h-screen bg-white text-zinc-900">
        <SiteNav />
        <main id="main-content" tabIndex={-1} className="outline-none">
        <section className={`${page.section} ${page.top}`}>
          <h1>
            Design &amp; motion <span>for modern brands</span>
          </h1>
          <p className={`${page.facts} ${page.note}`}>Brand · Visual · Motion</p>
          <ScrollReveal
            baseRotation={0}
            blurStrength={6}
            textClassName={poster.bio}
            highlightedWords={["clear", "distinctive", "last"]}
          >
            A focused set of services for building brands that are clear, distinctive, and made to last.
          </ScrollReveal>
        </section>

        <section id="packages" className={page.section}>
          <ScrollFade>
            <h2>Simple packages</h2>
          </ScrollFade>
          <ul className={styles.packages}>
            {packages.map((item) => (
              <li key={item.title} className={page.line}>
                <ScrollFade className={styles.package}>
                  <h3>{item.title}</h3>
                  <p>{item.who}</p>
                  <p>{item.text}</p>
                  <a
                    href={mailto(
                      `Price for: ${item.title}`,
                      `Hi Sandeep,\n\nI would like a price for: ${item.title}\nMy business:\nWhen I need it:\n`,
                    )}
                    aria-label={`Ask for a price: ${item.title}`}
                  >
                    Ask for a price
                  </a>
                </ScrollFade>
              </li>
            ))}
          </ul>
        </section>

        <section id="list" className={styles.list}>
          <ul>
            {services.map((service) => {
              const example = projects.find((p) => p.title === service.example);
              return (
                <li
                  key={service.title}
                  className={`${page.line} ${styles.service}`}
                >
                  <div className={styles.text}>
                    <ScrollFade>
                      <h2>{service.title}</h2>
                      <p>{service.detail}</p>
                      <p>{service.text}</p>
                    </ScrollFade>
                  </div>
                  {example ? <Tile project={example} /> : null}
                </li>
              );
            })}
          </ul>
        </section>

        <ContactPoster />

        </main>
      </div>
    </ClickSpark>
  );
}