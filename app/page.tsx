"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ClickSpark from "./ClickSpark";
import ScrollReveal from "./ScrollReveal";
import ScrollFade from "./components/ScrollFade";
import SiteNav from "./components/SiteNav";
import SiteFooter from "./components/SiteFooter";
import ContactCTA from "./components/ContactCTA";
import CTAButton from "./components/CTAButton";
import { projects, featuredProjectTitles, projectHref } from "../lib/projects";
import { BASE_PATH, SPARK, EMAIL } from "../lib/site";

const featuredProjects = featuredProjectTitles
  .map((title) => {
    const found = projects.find((p) => p.title === title);
    if (!found) {
      console.warn(`Featured project not found: ${title}`);
      return null;
    }
    return found;
  })
  .filter((p): p is (typeof projects)[number] => p !== null);

const stats = [
  { value: 4, suffix: "+", label: "Years experience", href: "/about" },
  { value: 18, suffix: "+", label: "Projects delivered", href: "/work" },
  { value: 12, suffix: "+", label: "Happy clients", href: "/about#clients" },
];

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

function AnimatedStat({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = requestAnimationFrame(() => setCount(value));
      return () => cancelAnimationFrame(frame);
    }

    let animationFrame = 0;
    let observer: IntersectionObserver | null = null;

    const runCount = () => {
      const duration = 1400;
      const startTime = performance.now();

      const updateCount = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const easedProgress = 1 - (1 - progress) ** 4;
        setCount(Math.round(easedProgress * value));

        if (progress < 1) {
          animationFrame = requestAnimationFrame(updateCount);
        }
      };

      animationFrame = requestAnimationFrame(updateCount);
    };

    observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer?.disconnect();
          runCount();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(el);

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [value]);

  return (
    <div
      ref={ref}
      role="img"
      aria-label={`${value}${suffix} ${label}`}
      className="rounded-none bg-white p-6 text-center"
    >
      <div aria-hidden="true" className="text-3xl font-semibold text-zinc-900">
        {count}
        {suffix}
      </div>
      <p className="mt-2 text-sm text-zinc-600">{label}</p>
    </div>
  );
}

export default function Home() {
  return (
    <ClickSpark {...SPARK}>
      <main className="min-h-screen bg-white text-zinc-900">
        <SiteNav />
        <section className="relative overflow-hidden bg-white">
          <div className="relative mx-auto max-w-[1280px]">
            <div className="grid min-h-[70vh] min-h-[70svh] items-center gap-8 px-6 py-16 md:px-0 lg:grid-cols-[1fr_1.2fr_1fr] lg:py-20">
              <div className="hidden lg:flex lg:items-center lg:justify-start">
                <p
                  className="hero-in max-w-[180px] text-sm uppercase leading-[1.7] tracking-[0.06em] text-zinc-700 transition duration-300 hover:-translate-y-0.5 hover:text-zinc-900"
                  style={{ animationDelay: "0.05s" }}
                >
                  BRANDING
                  <br />
                  MOTION
                  <br />
                  EDITING
                </p>
              </div>

              <div className="flex flex-col items-center justify-center text-center">
                <div
                  className="hero-in-fade h-[170px] w-[155px] overflow-hidden border border-zinc-200 grayscale transition duration-500 hover:scale-[1.02] hover:grayscale-0"
                  style={{ animationDelay: "0.15s" }}
                >
                  <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(160deg,_#059669_0%,_#065f46_55%,_#022c22_100%)]">
                    <span className="select-none text-4xl font-semibold italic tracking-[-0.04em] text-white">
                      S.
                    </span>
                  </div>
                </div>

                <h1
                  className="hero-in mt-7 text-4xl font-medium uppercase tracking-[-0.02em] transition duration-300 hover:-translate-y-0.5 md:text-5xl"
                  style={{ animationDelay: "0.25s" }}
                >
                  Wraythx
                </h1>
                <p
                  className="hero-in mt-1 font-display text-2xl font-light italic tracking-[-0.04em] text-zinc-900 transition duration-300 hover:-translate-y-0.5 md:text-3xl"
                  style={{ animationDelay: "0.35s" }}
                >
                  Sandeep. C
                </p>
                <p
                  className="hero-in mt-1 text-base font-medium uppercase tracking-[0.14em] text-brand-700 transition duration-300 hover:-translate-y-0.5 hover:text-brand-500 md:text-lg"
                  style={{ animationDelay: "0.45s" }}
                >
                  Visual Designer
                </p>
              </div>

              <div className="hidden lg:flex lg:items-center lg:justify-end">
                <p
                  className="hero-in max-w-[180px] text-right text-sm uppercase leading-[1.7] tracking-[0.06em] text-zinc-700 transition duration-300 hover:-translate-y-0.5 hover:text-zinc-900"
                  style={{ animationDelay: "0.55s" }}
                >
                  GRAPHIC
                  <br />
                  SOCIAL
                  <br />
                  PACKAGING
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-[1280px] px-6 py-8 lg:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {stats.map((stat) => (
                <ScrollFade key={stat.label}>
                  <Link
                    href={stat.href}
                    aria-label={`${stat.label} — see proof`}
                    className="block bg-white transition duration-300 hover:-translate-y-0.5"
                  >
                    <AnimatedStat
                      value={stat.value}
                      suffix={stat.suffix}
                      label={stat.label}
                    />
                  </Link>
                </ScrollFade>
              ))}
            </div>
          </div>
        </section>

        <section
          id="about"
          className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-20 md:py-28 lg:px-8"
        >
          <div className="mx-auto max-w-3xl text-center">
            <ScrollReveal
              baseRotation={0}
              enableBlur
              blurStrength={6}
              containerClassName="text-center"
              textClassName="text-xl font-medium uppercase leading-[1.35] tracking-[-0.03em] text-zinc-900 md:text-2xl"
              highlightedWords={[
                "bold",
                "expressive",
                "distinctive",
                "last",
              ]}
            >
              I&apos;m a graphic and visual designer focused on turning bold
              ideas into thoughtful, expressive experiences. I shape
              identities, digital interfaces, and visual systems that feel
              clear, distinctive, and made to last.
            </ScrollReveal>
          </div>
        </section>

        <section id="work" className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-20 lg:px-8">
          <ScrollFade className="mb-12 flex items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl font-semibold tracking-[-0.04em] text-zinc-900 md:text-4xl">
                Recent projects
              </h2>
            </div>
            <Link
              href="/work"
              className="shrink-0 text-sm font-medium text-zinc-900 transition duration-300 hover:-translate-y-0.5 hover:text-brand-700"
            >
              View all work
            </Link>
          </ScrollFade>

          <div className="grid gap-6 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <ScrollFade key={project.title} className="block">
                <Link
                  href={projectHref(project.title)}
                  className="group block"
                >
                  <div className="overflow-hidden border border-zinc-200 bg-zinc-100">
                    {project.image ? (
                      <Image
                        src={`${BASE_PATH}${project.image}`}
                        alt={project.title}
                        width={project.imageWidth ?? 800}
                        height={project.imageHeight ?? 600}
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="block h-auto w-full grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                      />
                    ) : null}
                  </div>
                  <p className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-brand-700">
                    {project.category}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-[-0.04em] text-zinc-900">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-500">{project.tools}</p>
                </Link>
              </ScrollFade>
            ))}
          </div>
        </section>

        <section id="services" className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-20 md:py-28 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
            <ScrollFade>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-600">
                Services
              </p>
              <h2 className="mt-6 text-4xl font-semibold tracking-[-0.04em] text-zinc-900 md:text-5xl">
                Design &amp; motion for modern brands
              </h2>
              <p className="mt-6 max-w-sm text-base leading-7 text-zinc-600">
                Identity systems, motion, and content — everything your brand
                needs to feel unmistakable.
              </p>
            </ScrollFade>

            <div className="divide-y divide-zinc-200 border-y border-zinc-200">
              {services.map((service, index) => (
                <ScrollFade key={service.title}>
                  <div className="group grid gap-1 py-8 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:pl-4 md:grid-cols-[auto_1fr_1.5fr] md:gap-10">
                    <span className="text-xs font-medium uppercase tracking-[0.2em] text-brand-700">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-xl font-semibold tracking-[-0.02em] text-zinc-900 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-brand-700 md:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-base leading-7 text-zinc-600 md:mt-0">
                      {service.text}
                    </p>
                  </div>
                </ScrollFade>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="mx-auto max-w-[1280px] scroll-mt-24 px-6 pb-24 lg:px-8"
        >
          <ContactCTA
            title={
              <>
                Let&apos;s make
                <br />
                <span className="text-brand-700 font-display italic normal-case">
                  something lasting.
                </span>
              </>
            }
            actions={
                <CTAButton href={`mailto:${EMAIL}`} ariaLabel="Email wraythx">{EMAIL}</CTAButton>
            }
            note={
              <>
                <p className="text-sm text-zinc-600">
                  Kathmandu, Nepal · NPT (UTC+5:45) · replies within 48h
                </p>
                <p className="mt-4 text-sm text-zinc-600">
                  Prefer DMs?{" "}
                  <a
                    href="https://www.instagram.com/wraythx/"
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 transition hover:decoration-brand-600 hover:text-brand-700"
                  >
                    Instagram @wraythx
                  </a>{" "}
                  — or copy the email above into your app.
                </p>
              </>
            }
          />
        </section>

        <SiteFooter />
      </main>
    </ClickSpark>
  );
}