import type { Metadata } from "next";
import ClickSpark from "../ClickSpark";
import ScrollReveal from "../ScrollReveal";
import ScrollFade from "../components/ScrollFade";
import SiteNav from "../components/SiteNav";
import { ContactPoster } from "../components/PosterWall";
import { Tile } from "../components/WorkGrid";
import poster from "../components/PosterWall.module.css";
import page from "../about/About.module.css";
import { projects, slugify } from "@/lib/projects";
import { services } from "@/lib/services";
import Link from "next/link";
import { ArrowRight } from "../components/Arrows";
import { mailto, SPARK } from "../../lib/site";
import styles from "./Services.module.css";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Social media design, menus and print, branding, packaging, motion and clothing design by wraythx, Kathmandu.",
};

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

const steps = [
  {
    title: "You write to me",
    text: "Tell me about your business, what you need and when you need it. I reply within 48 hours.",
  },
  {
    title: "I show you a first idea",
    text: "You see the direction early, before I finish everything.",
  },
  {
    title: "We make it better",
    text: "You tell me what works and what to change.",
  },
  {
    title: "You get the files",
    text: "Final files, ready for print, social media or web.",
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
          <p className={`${page.facts} ${page.note}`}>Social · Print · Brand · Motion</p>
          <ScrollReveal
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
                    className="fill"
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

        <section id="how-i-work" className={page.section}>
          <ScrollFade>
            <h2>How I work</h2>
          </ScrollFade>
          <ol className={styles.steps}>
            {steps.map((step, index) => (
              <li key={step.title} className={page.line}>
                <ScrollFade className={styles.package}>
                  <p aria-hidden="true">{index + 1}</p>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </ScrollFade>
              </li>
            ))}
          </ol>
        </section>

        <section id="list" className={styles.list}>
          <ul>
            {services.map((service) => {
              const example = projects.find((p) => p.title === service.example);
              return (
                <li
                  key={service.title}
                  id={slugify(service.title)}
                  className={`${page.line} ${styles.service}`}
                >
                  <div className={styles.text}>
                    <ScrollFade>
                      <h2>{service.title}</h2>
                      <p>{service.detail}</p>
                      <p>{service.text}</p>
                      <Link href={`/work?type=${slugify(service.work)}`}>
                        See the work <ArrowRight />
                      </Link>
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