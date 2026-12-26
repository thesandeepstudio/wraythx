"use client";

import { useEffect, useState } from "react";
import { EMAIL, WHATSAPP } from "@/lib/site";
import styles from "./MailHelp.module.css";

/** Email links do nothing on a computer without a mail app. When the page is
    still in front a moment after the click, this shows the address to copy. */
export default function MailHelp() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let wait = 0;
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement | null)?.closest?.("a");
      if (!link?.getAttribute("href")?.startsWith("mailto:")) return;
      window.clearTimeout(wait);
      wait = window.setTimeout(() => {
        if (document.hidden || !document.hasFocus()) return;
        setCopied(false);
        setOpen(true);
      }, 1200);
    };
    document.addEventListener("click", onClick);
    return () => {
      window.clearTimeout(wait);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div role="status">
      {open ? (
        <div className={styles.help}>
          <p>
            {copied ? "Paste it in your email." : "No mail app opened?"}
            <strong>{EMAIL}</strong>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              or chat on WhatsApp
            </a>
          </p>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText(EMAIL).then(
                () => setCopied(true),
                () => {}, // blocked: the address is there to select by hand
              );
            }}
          >
            {copied ? "Copied" : "Copy"}
          </button>
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOpen(false)}
          >
            ×
          </button>
        </div>
      ) : null}
    </div>
  );
}
