"use client";

import Image from "next/image";
import Link from "next/link";
import { projectHref, projects, type Project } from "@/lib/projects";
import { BASE_PATH } from "@/lib/site";
import ScrollFade from "./ScrollFade";
import { lean } from "./WorkGrid";
import styles from "../about/About.module.css";

export type Client = {
  name: string;
  detail: string;
  link?: string;
  /** Title of the project to open, when it has no Behance link */
  project?: string;
};

function Row({
  name,
  detail,
  project,
}: {
  name: string;
  detail: string;
  project?: Project;
}) {
  return (
    <li className={styles.client}>
      <ScrollFade>
        {project ? (
          <Link
            href={projectHref(project.title)}
            className={styles.clientLink}
            onPointerMove={lean}
          >
            <h3 className={styles.clientName}>{name}</h3>
            <p className={styles.note}>{detail}</p>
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
            <h3 className={styles.clientName}>{name}</h3>
            <p className={styles.note}>{detail}</p>
          </div>
        )}
      </ScrollFade>
    </li>
  );
}

/** Client rows. Each opens the project with the same Behance link or title;
    clients without a project on the site are plain rows. */
export default function ClientList({ clients }: { clients: Client[] }) {
  return (
    <ul>
      {clients.map((client) => (
        <Row
          key={client.name}
          name={client.name}
          detail={client.detail}
          project={projects.find(
            (p) =>
              p.title === client.project ||
              (client.link !== undefined && p.link === client.link),
          )}
        />
      ))}
    </ul>
  );
}

/** The same rows, for a plain list of projects. */
export function ProjectList({ projects: list }: { projects: Project[] }) {
  return (
    <ul>
      {list.map((project) => {
        const [name, job] = project.title.split(" | ");
        return (
          <Row
            key={project.title}
            name={name ?? project.title}
            detail={`${job ?? project.category} · ${project.year}`}
            project={project}
          />
        );
      })}
    </ul>
  );
}
