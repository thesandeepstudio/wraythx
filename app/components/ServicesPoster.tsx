"use client";

import Link from "next/link";
import { slugify } from "@/lib/projects";
import { services } from "@/lib/services";
import { ArrowRight } from "./Arrows";
import { Poster } from "./PosterWall";
import ScrollFade from "./ScrollFade";
import styles from "./PosterWall.module.css";

/** Services list with short descriptions. */
export default function ServicesPoster() {
  return (
    <Poster id="services" theme={styles.services}>
      <ScrollFade className={styles.servicesHead}>
        <h2>
          Design &amp; motion <span>for modern brands</span>
        </h2>
        <p className={styles.serviceText}>
          Social posts, menus, branding, packaging and motion, all from one
          designer.
        </p>
      </ScrollFade>
      <ul>
        {services.map((service) => (
          <li key={service.title} className={styles.service}>
            <Link href={`/services#${slugify(service.title)}`}>
              <ScrollFade className={styles.serviceRow}>
                <h3>
                  <span>{service.title}</span> <ArrowRight />
                </h3>
                <p className={styles.serviceText}>{service.text}</p>
              </ScrollFade>
            </Link>
          </li>
        ))}
      </ul>
    </Poster>
  );
}
