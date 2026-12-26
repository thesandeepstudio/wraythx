export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// The one main address, also for the GitHub Pages copy (which has a base path).
export const SITE_URL = "https://wraythx.vercel.app";

export const EMAIL = "wraythxx@gmail.com";

export function mailto(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  // mail apps show "+" as a plus sign, so spaces must be %20
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${EMAIL}${query ? `?${query}` : ""}`;
}

export const START_PROJECT = mailto(
  "New project",
  "Hi Sandeep,\n\nMy business:\nWhat I need:\nWhen I need it:\n",
);

// Country code first (977 = Nepal), digits only.
export const WHATSAPP = `https://wa.me/9779813314870?text=${encodeURIComponent(
  "Hi Sandeep, I saw your website. I need help with: ",
)}`;

export const SPARK = {
  sparkColor: "#059669",
  sparkSize: 8,
  sparkRadius: 12,
  sparkCount: 4,
  duration: 260,
  easing: "ease-out",
  extraScale: 1,
} as const;
