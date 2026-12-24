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
    "Selected projects by wraythx — branding, motion graphics, video editing, graphic design, and social media work.",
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
            Branding, motion graphics, video editing and graphic design —{" "}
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
