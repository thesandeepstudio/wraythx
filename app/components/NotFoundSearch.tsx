"use client";

import { useState } from "react";
import Link from "next/link";
import { projectHref, projects } from "@/lib/projects";
import page from "../about/About.module.css";
import styles from "./NotFound.module.css";

export default function NotFoundSearch() {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const hits = term
    ? projects
        .filter((p) => `${p.title} ${p.category}`.toLowerCase().includes(term))
        .slice(0, 5)
    : [];

  return (
    <div className={styles.search}>
      <label htmlFor="not-found-search">Search projects</label>
      <input
        id="not-found-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Try motion, branding…"
      />
      <ul aria-live="polite">
        {hits.map((hit) => (
          <li key={hit.title}>
            <Link href={projectHref(hit.title)} className={styles.hit}>
              <h2>{hit.title.split(" | ")[0]}</h2>
              <p className={page.note}>{hit.category}</p>
            </Link>
          </li>
        ))}
        {term && hits.length === 0 ? (
          <li className={`${styles.hit} ${page.note}`}>
            Nothing found — try another word.
          </li>
        ) : null}
      </ul>
    </div>
  );
}
