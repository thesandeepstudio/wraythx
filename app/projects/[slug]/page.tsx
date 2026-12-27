import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import ClickSpark from "@/app/ClickSpark";
import SiteNav from "@/app/components/SiteNav";
import { ContactPoster } from "@/app/components/PosterWall";
import { Cover, NextProject, Reveal } from "@/app/components/WorkGrid";
import PostGrid from "@/app/components/PostGrid";
import VideoRow from "@/app/components/VideoRow";
import LoopVideo from "@/app/components/LoopVideo";
import ScrollFade from "@/app/components/ScrollFade";
import ScrollReveal from "@/app/ScrollReveal";
import poster from "@/app/components/PosterWall.module.css";
import page from "@/app/about/About.module.css";
import { ArrowLeft } from "@/app/components/Arrows";
import {
  projects,
  getProjectBySlug,
  slugify,
  projectHref,
} from "@/lib/projects";
import { SITE_URL, SPARK } from "@/lib/site";
import styles from "./Project.module.css";

const siteUrl = SITE_URL;

export const dynamic = "force-static";

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: slugify(project.title) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `${siteUrl}${projectHref(project.title)}`,
      type: "website",
      images: project.image
        ? [
            {
              url: `${siteUrl}${project.image}`,
              alt: project.title,
            },
          ]
        : undefined,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const index = projects.findIndex(
    (p) => slugify(p.title) === slugify(project.title),
  );
  const next = projects[(index + 1) % projects.length] ?? projects[0];
  if (!next) notFound();
  const [name, job] = project.title.split(" | ");
  const shown = Boolean(project.gallery || project.videos);
  const tall = (project.imageHeight ?? 0) >= (project.imageWidth ?? 1);

  return (
    <ClickSpark {...SPARK}>
      <div className="min-h-screen bg-white text-zinc-900">
        <SiteNav />
        <main id="main-content" tabIndex={-1} className="outline-none">
        <section className={`${page.section} ${page.top} ${styles.head}`}>
          <Link href="/work" className={styles.back}>
            <ArrowLeft /> Back to work
          </Link>
          <h1>{name}</h1>
          <p>{job ?? project.category}</p>
          <dl className={`${page.facts} ${page.note} ${styles.facts}`}>
            <div>
              <dt>Category</dt>
              <dd>{project.category}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt>Tools</dt>
              <dd>{project.tools}</dd>
            </div>
          </dl>
        </section>

        <section
          className={`${page.section} ${styles.body} ${tall ? styles.tall : ""} ${shown ? styles.joined : ""}`}
        >
          <div className={styles.words}>
            <ScrollReveal
              textClassName={poster.bio}
            >
              {project.summary}
            </ScrollReveal>
            {project.intro ? (
              <ScrollFade className={styles.intro}>
                <p>{project.intro}</p>
              </ScrollFade>
            ) : null}
            {project.story ? (
              <ScrollFade>
                <dl className={styles.story}>
                  {project.story.map(([heading, text]) => (
                    <div key={heading}>
                      <dt>{heading}</dt>
                      <dd>{text}</dd>
                    </div>
                  ))}
                </dl>
              </ScrollFade>
            ) : null}
            {!project.link || (shown && !project.story) ? null : (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.behance}
              >
                Full project on Behance ↗
              </a>
            )}
          </div>
          <Cover
            project={project}
            sizes={tall ? "(max-width: 767px) 100vw, 50vw" : "100vw"}
            alt={project.title}
            eager
          />
        </section>

        {project.gallery && project.posts ? (
          <section className={page.section}>
            <PostGrid pictures={project.gallery} />
            {project.videos ? <VideoRow videos={project.videos} /> : null}
          </section>
        ) : shown ? (
          <section className={`${page.section} ${styles.gallery}`}>
            {project.gallery?.map((picture) => (
              <div
                key={picture.src}
                className={picture.wide ? styles.wide : undefined}
              >
                {picture.loop ? (
                  <LoopVideo picture={picture} />
                ) : (
                  <Reveal
                    picture={picture}
                    sizes={
                      picture.wide ? "100vw" : "(max-width: 767px) 100vw, 50vw"
                    }
                  />
                )}
              </div>
            ))}
            {project.videos ? (
              <div className={styles.wide}>
                <VideoRow videos={project.videos} />
              </div>
            ) : null}
          </section>
        ) : null}

        {project.productImages ? (
          <section className={page.section}>
            <h2 className={styles.part}>Website product images</h2>
            <PostGrid pictures={project.productImages} />
          </section>
        ) : null}

        <section className={page.section}>
          <div className={page.line}>
            <NextProject project={next} />
          </div>
        </section>

        <ContactPoster />
        </main>
      </div>
    </ClickSpark>
  );
}