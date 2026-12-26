import type { Metadata } from "next";
import Link from "next/link";
import ClickSpark from "./ClickSpark";
import SiteNav from "./components/SiteNav";
import { ContactPoster } from "./components/PosterWall";
import NotFoundSearch from "./components/NotFoundSearch";
import page from "./about/About.module.css";
import grid from "./components/WorkGrid.module.css";
import styles from "./components/NotFound.module.css";
import { SPARK } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "This page isn't in the wraythx portfolio — browse selected work or start a project.",
  alternates: { canonical: null },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <ClickSpark {...SPARK}>
      <div className="min-h-screen bg-white text-zinc-900">
        <SiteNav />
        <main id="main-content" tabIndex={-1} className="outline-none">
          <section className={`${page.section} ${page.top}`}>
            <h1>Page not found</h1>
            <p>404</p>
            <p className={`${page.note} ${grid.lead}`}>
              This page isn&apos;t in the portfolio — but the work is. Browse
              selected projects or start something new.
            </p>
            <div className={styles.actions}>
              <Link href="/work" className={`fill ${grid.all}`}>
                View work
              </Link>
              <Link href="/services" className={`fill ${grid.all}`}>
                Services
              </Link>
            </div>
            <NotFoundSearch />
          </section>
          <ContactPoster />
        </main>
      </div>
    </ClickSpark>
  );
}
