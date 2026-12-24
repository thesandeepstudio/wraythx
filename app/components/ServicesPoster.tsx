"use client";

import { Poster } from "./PosterWall";
import ScrollFade from "./ScrollFade";
import styles from "./PosterWall.module.css";

const services = [
  {
    title: "Branding & Identity",
    text: "Logos, guidelines, and full identity systems that make your brand unmistakable.",
  },
  {
    title: "Motion Graphics",
    text: "Motion systems, promotions, and animated identities that bring still designs to life.",
  },
  {
    title: "Video Editing",
    text: "Rhythmic, polished edits for music videos and content that hold attention.",
  },
  {
    title: "Graphic Design",
    text: "Tees, posters, and print that carry attitude and communicate clearly.",
  },
  {
    title: "Social Media",
    text: "Weekly content systems, ad creatives, and templates built to convert.",
  },
  {
    title: "Packaging Design",
    text: "Label and print design that feels premium from shelf to hand.",
  },
];

/** Services list with short descriptions. */
export default function ServicesPoster() {
  return (
    <Poster id="services" theme={styles.services}>
      <ScrollFade className={styles.servicesHead}>
        <h2>
          Design &amp; motion <span>for modern brands</span>
        </h2>
        <p className={styles.serviceText}>
          Identity systems, motion, and content — everything your brand needs
          to feel unmistakable.
        </p>
      </ScrollFade>
      <ul>
        {services.map((service) => (
          <li key={service.title} className={styles.service}>
            <ScrollFade className={styles.serviceRow}>
              <h3>{service.title}</h3>
              <p className={styles.serviceText}>{service.text}</p>
            </ScrollFade>
          </li>
        ))}
      </ul>
    </Poster>
  );
}
