import type { Metadata } from "next";
import ClickSpark from "../ClickSpark";
import ScrollReveal from "../ScrollReveal";
import ScrollFade from "../components/ScrollFade";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";
import ContactCTA from "../components/ContactCTA";
import CTAButton from "../components/CTAButton";
import { SPARK, EMAIL } from "../../lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Branding, motion graphics, video editing, graphic design, social media, and packaging services by wraythx.",
};

const services = [
  {
    title: "Branding & Identity",
    text: "Logos, guidelines, and full identity systems that make your brand unmistakable.",
    detail: "Logo · Guidelines · Identity",
    price: "Starting at $799",
  },
  {
    title: "Motion Graphics",
    text: "Motion systems, promotions, and animated identities that bring still designs to life.",
    detail: "Motion · Ads · Promo",
    price: "Starting at $599",
  },
  {
    title: "Video Editing",
    text: "Rhythmic, polished edits for music videos and content that hold attention.",
    detail: "Editing · Sync · Polish",
    price: "Starting at $299",
  },
  {
    title: "Graphic Design",
    text: "Tees, posters, and print that carry attitude and communicate clearly.",
    detail: "Poster · Print · Illustration",
    price: "Starting at $199",
  },
  {
    title: "Social Media",
    text: "Weekly content systems, ad creatives, and templates built to convert.",
    detail: "Social · Content · Templates",
    price: "Starting at $399/mo",
  },
  {
    title: "Packaging Design",
    text: "Label and print design that feels premium from shelf to hand.",
    detail: "Label · Print · Packaging",
    price: "Starting at $499",
  },
];

export default function ServicesPage() {
  return (
    <ClickSpark {...SPARK}>
      <main className="min-h-screen bg-white text-zinc-900">
        <SiteNav />
        <section className="relative overflow-hidden bg-white">
          <div className="relative mx-auto max-w-[1280px]">
            <div className="px-6 py-16 md:px-0 md:py-20">
              <div className="flex items-baseline justify-between text-xs uppercase tracking-[0.2em] text-zinc-600">
                <span>Services</span>
                <span>Brand · Visual · Motion</span>
              </div>

              <div className="mt-10 max-w-3xl">
                <h1 className="text-4xl font-semibold uppercase leading-[0.95] tracking-[-0.05em] text-zinc-900 md:text-6xl lg:text-7xl pb-1">
                  Design &amp; motion
                  <br />
                  <span className="text-brand-700 font-display italic normal-case">
                    for modern brands
                  </span>
                </h1>
                <ScrollReveal
                  baseRotation={0}
                  enableBlur
                  blurStrength={6}
                  textClassName="mt-6 text-lg leading-8 text-zinc-600"
                  highlightedWords={["clear", "distinctive", "last"]}
                >
                  A focused set of services for building brands that are clear, distinctive, and made to last.
                </ScrollReveal>
            </div>
          </div>
          </div>
        </section>

        <section id="list" className="mx-auto max-w-[1280px] scroll-mt-32 px-6 pb-24 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ScrollFade key={service.title} className="h-full">
                <div className="group flex h-full flex-col justify-between border border-zinc-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-zinc-300">
                  <div>
                    <p className="text-xs font-normal tabular-nums tracking-[0.2em] text-zinc-600">
                      0{index + 1}
                    </p>
                    <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em] text-zinc-900">
                      {service.title}
                    </h3>
                    <p className="mt-4 text-base leading-7 text-zinc-600">
                      {service.text}
                    </p>
                  </div>
                  <div className="mt-8 border-t border-zinc-200 pt-4">
                    <p className="text-xs uppercase tracking-[0.16em] text-brand-700">
                      {service.detail}
                    </p>
                  </div>
                </div>
              </ScrollFade>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-[1280px] scroll-mt-24 px-6 pb-24 lg:px-8">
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