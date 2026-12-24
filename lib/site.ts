export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// The one main address, also for the GitHub Pages copy (which has a base path).
export const SITE_URL = "https://wraythx.vercel.app";

export const EMAIL = "thesandeep2080@gmail.com";

export function mailto(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return `mailto:${EMAIL}${query ? `?${query}` : ""}`;
}

export const SPARK = {
  sparkColor: "#059669",
  sparkSize: 8,
  sparkRadius: 12,
  sparkCount: 4,
  duration: 260,
  easing: "ease-out",
  extraScale: 1,
} as const;
