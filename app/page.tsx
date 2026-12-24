"use client";

import ClickSpark from "./ClickSpark";
import SiteNav from "./components/SiteNav";
import IntroPoster from "./components/IntroPoster";
import { ContactPoster, PosterHero } from "./components/PosterWall";
import ServicesPoster from "./components/ServicesPoster";
import WorkGrid from "./components/WorkGrid";
import { SPARK } from "../lib/site";

export default function Home() {
  return (
    <ClickSpark {...SPARK}>
      <div className="min-h-screen bg-white text-zinc-900">
        <SiteNav />
        <main id="main-content" tabIndex={-1} className="outline-none">
        <PosterHero />
        <IntroPoster />

        <WorkGrid />

        <ServicesPoster />

        <ContactPoster />

        </main>
      </div>
    </ClickSpark>
  );
}