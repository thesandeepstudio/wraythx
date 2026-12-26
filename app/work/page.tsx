import type { Metadata } from "next";
import ClickSpark from "../ClickSpark";
import SiteNav from "../components/SiteNav";
import WorkFilters from "../components/WorkFilters";
import { ContactPoster } from "../components/PosterWall";
import styles from "../components/WorkGrid.module.css";
import page from "../about/About.module.css";
import { projects } from "@/lib/projects";
import { SPARK } from "../../lib/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected projects by wraythx: social media posts, menus, posters, branding, packaging, clothing and motion design.",
};

export default function WorkPage() {
  return (
    <ClickSpark {...SPARK}>
      <div className="min-h-screen bg-white text-zinc-900">
        <SiteNav />
        <main id="main-content" tabIndex={-1} className="outline-none">
        <section className={`${page.section} ${page.top} ${styles.intro}`}>
          <h1>Selected Work</h1>
          <p>2022 — Present</p>
          <p className={`${page.note} ${styles.lead}`}>
            Social media, menus, posters, branding, packaging and motion —{" "}
            {projects.length} projects from 2022 to present.
          </p>
        </section>

        <section className={`${styles.work} ${styles.list}`}>
          <h2 className="sr-only">Projects</h2>
          <WorkFilters projects={projects} />
        </section>

        <ContactPoster />

        </main>
      </div>
    </ClickSpark>
  );
}
