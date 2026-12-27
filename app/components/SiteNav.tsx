"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { EMAIL, START_PROJECT, WHATSAPP } from "@/lib/site";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
];

// Same hover for every header link: a flat block in the poster green, no movement.
const hoverBlock =
  "px-3 py-2 transition-colors duration-150 hover:bg-[#17c37b] hover:text-[#04231a]";

export default function SiteNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [startShown, setStartShown] = useState(false);

  // The first screen of the homepage and the contact part have their own button
  // in the bottom right corner, so the phone button hides while they are there.
  useEffect(() => {
    const inCorner = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) inCorner.add(target);
          else inCorner.delete(target);
        }
        setStartShown(inCorner.size === 0);
      },
      { rootMargin: "-85% 0px 0px 0px" },
    );
    const posters = document.querySelectorAll("#hero, #contact");
    posters.forEach((poster) => observer.observe(poster));
    // A page without them: show it at once.
    const frame = posters.length
      ? 0
      : requestAnimationFrame(() => setStartShown(true));
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Turned sideways the menu button is gone, so the page must scroll again.
    const wide = window.matchMedia("(min-width: 768px)");
    const close = () => setMenuOpen(false);
    wide.addEventListener("change", close);
    window.addEventListener("popstate", close);
    return () => {
      document.body.style.overflow = original;
      wide.removeEventListener("change", close);
      window.removeEventListener("popstate", close);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const menu = document.getElementById("mobile-menu");
      if (!menu) return;
      const items = Array.from(
        menu.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ).filter((el) => el.offsetParent !== null);
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    pathname === href ||
    (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <>
    <header className="sticky top-0 z-50 flex w-full items-center justify-between border-b border-zinc-200 bg-white px-6 py-3 md:py-2 lg:px-[max(2rem,calc(50%-608px))]">

      <Link
        href="/"
        className={`-mx-3 max-md:flex max-md:min-h-[44px] max-md:items-center text-lg font-semibold leading-5 tracking-[-0.04em] text-zinc-900 ${hoverBlock}`}
      >
        wraythx
      </Link>

      <nav
        className="hidden items-center gap-2 text-sm font-medium text-zinc-700 md:flex"
        aria-label="Main navigation"
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive(link.href) ? "page" : undefined}
            className={`${hoverBlock} ${
              isActive(link.href)
                ? "text-brand-700 underline decoration-brand-700 decoration-2 underline-offset-8 hover:no-underline"
                : ""
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <a
        href={START_PROJECT}
        className="fill flex min-h-[36px] items-center bg-[#04231a] px-4 text-sm font-semibold tracking-[-0.02em] text-white max-md:hidden"
      >
        Start a project
      </a>

      <button
        type="button"
        ref={menuButtonRef}
        onClick={() => setMenuOpen((open) => !open)}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        className="flex min-h-[44px] min-w-[44px] flex-col items-end justify-center gap-1.5 p-2 md:hidden"
      >
        <span
          aria-hidden="true"
          className={`h-0.5 bg-zinc-900 transition-all duration-300 ${menuOpen ? "w-6 translate-y-[4px] rotate-45" : "w-6"}`}
        />
        <span
          aria-hidden="true"
          className={`h-0.5 bg-zinc-900 transition-all duration-300 ${menuOpen ? "w-6 -translate-y-[4px] -rotate-45" : "w-4"}`}
        />
      </button>

      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`absolute left-0 right-0 top-full z-40 transition-[max-height,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          menuOpen
            ? "max-h-[calc(100dvh-69px)] translate-y-0 overflow-y-auto opacity-100"
            : "pointer-events-none invisible max-h-0 -translate-y-2 overflow-hidden opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="flex flex-col overscroll-contain border-b border-zinc-200 bg-white px-6 py-6"
        >
          {navLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              aria-current={isActive(link.href) ? "page" : undefined}
              style={{ transitionDelay: menuOpen ? `${80 + index * 60}ms` : "0ms" }}
              className={`py-4 text-2xl font-semibold tracking-[-0.03em] transition duration-500 ${
                menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              } ${
                isActive(link.href)
                  ? "text-brand-700 underline decoration-brand-700 decoration-2 underline-offset-8"
                  : "text-zinc-900"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={`mailto:${EMAIL}`}
            onClick={() => setMenuOpen(false)}
            className="mt-2 pt-4 text-sm font-medium text-zinc-600"
          >
            {EMAIL}
          </a>
          <div className="mt-4 flex gap-6 border-t border-zinc-100 pt-4 text-sm font-medium text-zinc-900">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              WhatsApp
            </a>
            <a
              href="https://www.behance.net/daboistudio"
              target="_blank"
              rel="noopener noreferrer me"
              onClick={() => setMenuOpen(false)}
            >
              Behance
            </a>
            <a
              href="https://www.instagram.com/wraythx/"
              target="_blank"
              rel="noopener noreferrer me"
              onClick={() => setMenuOpen(false)}
            >
              Instagram
            </a>
          </div>
        </nav>
      </div>
      <div aria-hidden="true" className="scroll-line" />
    </header>
    {/* Phones: the same button, in the bottom right corner */}
    <a
      href={START_PROJECT}
      className={`fill fixed right-6 bottom-[max(24px,env(safe-area-inset-bottom))] z-40 flex min-h-[48px] items-center bg-[#04231a] px-5 text-[15px] font-semibold tracking-[-0.02em] text-white shadow-[0_6px_20px_rgb(4_35_26/0.25)] md:hidden print:hidden ${
        startShown ? "" : "invisible"
      }`}
    >
      Start a project
    </a>
    </>
  );
}