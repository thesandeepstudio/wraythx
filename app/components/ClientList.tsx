"use client";

import Image from "next/image";
import Link from "next/link";
import { projectHref, projects } from "@/lib/projects";
import { BASE_PATH } from "@/lib/site";
import ScrollFade from "./ScrollFade";
import { lean } from "./WorkGrid";
import styles from "../about/About.module.css";

export type Client = { name: string; detail: string; link?: string };

/** Client rows. Each opens the project with the same Behance link; clients
    without a project on the site are plain rows. */
export default function ClientList({ clients }: { clients: Client[] }) {
  return (
    <ul>
      {clients.map((client) => {
        const project = projects.find((p) => p.link === client.link);
        return (
          <li key={client.name} className={styles.client}>
            <ScrollFade>
              {project ? (
                <Link
                  href={projectHref(project.title)}
                  className={styles.clientLink}
                  onPointerMove={lean}
                >
                  <h3 className={styles.clientName}>{client.name}</h3>
                  <p className={styles.note}>{client.detail}</p>
                  {project.image ? (
                    <Image
                      src={`${BASE_PATH}${project.image}`}
                      alt=""
                      width={250}
                      height={188}
                      className={styles.thumb}
                    />
                  ) : null}
                </Link>
              ) : (
                <div className={styles.clientLink}>
                  <h3 className={styles.clientName}>{client.name}</h3>
                  <p className={styles.note}>{client.detail}</p>
                </div>
              )}
            </ScrollFade>
          </li>
        );
      })}
    </ul>
  );
}
