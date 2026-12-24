export type Picture = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Full width instead of half on larger screens */
  wide?: boolean;
};

function page(
  file: string,
  width: number,
  height: number,
  alt: string,
  wide = false,
): Picture {
  return { src: `/assets/projects/${file}`, width, height, alt, wide };
}

export type Project = {
  title: string;
  category: string;
  year: string;
  tools: string;
  summary: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  /** Behance page, when there is one */
  link?: string;
  badge: string;
  /** Case study under the summary: [heading, text] */
  story?: [string, string][];
  gallery?: Picture[];
};

export const projects: Project[] = [
  {
    title: "Motion Design for Lakes & Hill Realty",
    category: "Motion",
    year: "2026",
    tools: "After Effects · Premiere Pro",
    summary:
      "Motion language and brand film for a lifestyle real-estate brand.",
    image: "/assets/project-thumbnails/lakes-hill-realty-web.webp",
    imageWidth: 1920,
    imageHeight: 1080,
    link: "https://www.behance.net/gallery/251462951/Motion-Design-for-Lakes-Hill-Realty",
    badge: "Featured",
  },
  {
    title: "PIPE420 | Brand Guidelines",
    category: "Branding",
    year: "2026",
    tools: "Illustrator · Photoshop",
    summary: "Logo system and full brand guidelines for PIPE420 — the Pipe King vape store.",
    image: "/assets/project-thumbnails/pipe420.png",
    imageWidth: 1066,
    imageHeight: 836,
    link: "https://www.behance.net/gallery/246128103/PIPE420-Brand-Guidelines",
    badge: "",
    gallery: [
      page("pipe420/02.webp", 1400, 788, "PIPE420 guidelines: Introduction to the PIPE420 brand"),
      page("pipe420/03.webp", 1400, 788, "PIPE420 guidelines: Contents page"),
      page("pipe420/04.webp", 1400, 788, "PIPE420 guidelines: Chapter 1: Introduction", true),
      page("pipe420/05.webp", 1400, 788, "PIPE420 guidelines: About PIPE420"),
      page("pipe420/06.webp", 1400, 788, "PIPE420 guidelines: Mission"),
      page("pipe420/07.webp", 1400, 788, "PIPE420 guidelines: Vision"),
      page("pipe420/08.webp", 1400, 788, "PIPE420 guidelines: Promise"),
      page("pipe420/09.webp", 1400, 788, "PIPE420 guidelines: Chapter 2: Our Logo", true),
      page("pipe420/10.webp", 1400, 788, "PIPE420 guidelines: Logo in color and in white on dark green"),
      page("pipe420/11.webp", 1400, 788, "PIPE420 guidelines: Logo on black and on white"),
      page("pipe420/12.webp", 1400, 788, "PIPE420 guidelines: Icon on lime and on dark green"),
      page("pipe420/13.webp", 1400, 788, "PIPE420 guidelines: Wordmark on lime, dark green, black and cream"),
      page("pipe420/14.webp", 1400, 788, "PIPE420 guidelines: Clear space around the logo"),
      page("pipe420/15.webp", 1400, 788, "PIPE420 guidelines: Smallest logo sizes for print and screen"),
      page("pipe420/16.webp", 1400, 788, "PIPE420 guidelines: Where to place the logo"),
      page("pipe420/17.webp", 1400, 788, "PIPE420 guidelines: Logo next to partner logos"),
      page("pipe420/18.webp", 1400, 788, "PIPE420 guidelines: Logo mistakes to avoid, 1 to 8"),
      page("pipe420/19.webp", 1400, 788, "PIPE420 guidelines: Logo mistakes to avoid, 9 to 16"),
      page("pipe420/20.webp", 1400, 788, "PIPE420 guidelines: Chapter 3: Color Usage", true),
      page("pipe420/21.webp", 1400, 788, "PIPE420 guidelines: Main colors: Lime Moss and Evergreen Teal"),
      page("pipe420/22.webp", 1400, 788, "PIPE420 guidelines: Second colors: Soft Cream, Soft White and Charcoal Black"),
      page("pipe420/23.webp", 1400, 788, "PIPE420 guidelines: Chapter 4: Typography", true),
      page("pipe420/24.webp", 1400, 788, "PIPE420 guidelines: Outfit typeface in six weights"),
      page("pipe420/25.webp", 1400, 788, "PIPE420 guidelines: Text sizes from main heading to body"),
      page("pipe420/26.webp", 1400, 788, "PIPE420 guidelines: Chapter 5: Photography", true),
      page("pipe420/27.webp", 1400, 788, "PIPE420 guidelines: Four product photos in the brand style", true),
      page("pipe420/28.webp", 1400, 788, "PIPE420 guidelines: Chapter 6: Patterns", true),
      page("pipe420/29.webp", 1400, 788, "PIPE420 guidelines: Two patterns made from the icon", true),
      page("pipe420/30.webp", 1400, 788, "PIPE420 guidelines: Chapter 7: Tone of Voice", true),
      page("pipe420/31.webp", 1400, 788, "PIPE420 guidelines: How the brand speaks", true),
      page("pipe420/32.webp", 1400, 788, "PIPE420 guidelines: Chapter 8: Stationery", true),
      page("pipe420/33.webp", 1400, 788, "PIPE420 guidelines: Shipping boxes with branded tape and patterned paper"),
      page("pipe420/34.webp", 1400, 788, "PIPE420 guidelines: Envelopes and stacked delivery boxes"),
      page("pipe420/35.webp", 1400, 788, "PIPE420 guidelines: Chapter 9: Social Identity", true),
      page("pipe420/36.webp", 1400, 788, "PIPE420 guidelines: Two Instagram posts"),
      page("pipe420/37.webp", 1400, 788, "PIPE420 guidelines: Social media story, website tab and phone app icon"),
    ],
  },
  {
    title: "LamourFits | Tee Designs",
    category: "Graphic",
    year: "2025",
    tools: "Photoshop · Illustrator",
    summary: "Illustrated tee artwork for LamourFits.",
    image: "/assets/project-thumbnails/lamour-fits.jpg",
    imageWidth: 1351,
    imageHeight: 1082,
    link: "https://www.behance.net/gallery/241271361/Graphic-Tee-Designs",
    badge: "",
  },
  {
    title: "NCS Edits | Motion Video Series",
    category: "Motion",
    year: "2025",
    tools: "Premiere Pro · After Effects",
    summary: "Motion video series for Nepal Cosmetic Surgery (NCS), a cosmetic surgery clinic.",
    image: "/assets/project-thumbnails/ncs.webp",
    imageWidth: 1920,
    imageHeight: 1080,
    link: "https://www.behance.net/gallery/240937921/Video-Editing-NCS",
    badge: "",
  },
  {
    title: "HotBox | Buddha Design",
    category: "Graphic",
    year: "2025",
    tools: "Photoshop · Illustrator",
    summary: "Psychedelic Buddha artwork for HotBox.",
    image: "/assets/project-thumbnails/hotbox-web.webp",
    imageWidth: 1920,
    imageHeight: 1522,
    link: "https://www.behance.net/gallery/236697445/HotBox-Buddha-Design",
    badge: "",
  },
  {
    title: "Drool | Social Media Designs",
    category: "Graphic",
    year: "2024",
    tools: "Photoshop · Illustrator",
    summary: "Social content system and templates for Drool — cloud kitchen brand.",
    image: "/assets/project-thumbnails/drool-social-media.webp",
    imageWidth: 1920,
    imageHeight: 2304,
    link: "https://www.behance.net/gallery/218374849/Drool-Social-Media",
    badge: "",
  },
  {
    title: "Plutus Paradox | Clothing Brand",
    category: "Branding",
    year: "2024",
    tools: "Illustrator · Photoshop",
    summary: "Full brand identity for the Plutus Paradox clothing label.",
    image: "/assets/project-thumbnails/plutus-paradox.webp",
    imageWidth: 1920,
    imageHeight: 1080,
    link: "https://www.behance.net/gallery/202694555/PLUTUS-PARADOX",
    badge: "",
  },
  {
    title: "Drool Nepal | Branding",
    category: "Branding",
    year: "2024",
    tools: "Illustrator · Photoshop",
    summary: "Logo and identity system for Drool Nepal — Nepal branch of Drool.",
    image: "/assets/project-thumbnails/drool-branding.png",
    imageWidth: 1920,
    imageHeight: 1081,
    link: "https://www.behance.net/gallery/212833621/Drool-Nepal-Branding",
    badge: "",
  },
  {
    title: "Chimley Orchards | Packaging Design",
    category: "Packaging",
    year: "2024",
    tools: "Illustrator · Photoshop",
    summary: "Premium label and packaging design for Chimley Orchards.",
    image: "/assets/project-thumbnails/apple.webp",
    imageWidth: 4389,
    imageHeight: 3240,
    link: "https://www.behance.net/gallery/212049903/Chimley-Orchards-Packaging-design",
    badge: "",
  },
  {
    title: "SONITE | Tech Logo Design",
    category: "Branding",
    year: "2025",
    tools: "Illustrator · Photoshop",
    summary: "Logo and mark design for the tech brand SONITE.",
    image: "/assets/project-thumbnails/sonite.webp",
    imageWidth: 1920,
    imageHeight: 1080,
    link: "https://www.behance.net/gallery/221230439/SONITE-Tech-Logo-Design",
    badge: "",
  },
  {
    title: "Urban Crust | Branding",
    category: "Branding",
    year: "2023",
    tools: "Illustrator · Photoshop",
    summary: "Brand and identity design for Urban Crust.",
    image: "/assets/project-thumbnails/urban-crust.webp",
    imageWidth: 3840,
    imageHeight: 2160,
    link: "https://www.behance.net/gallery/193035141/urban-crust",
    badge: "",
  },
  {
    title: "Posters Collection | Poster Design",
    category: "Graphic",
    year: "2023",
    tools: "Photoshop · Illustrator",
    summary: "A curated series of typographic and editorial posters.",
    image: "/assets/project-thumbnails/posters.webp",
    imageWidth: 1920,
    imageHeight: 1080,
    link: "https://www.behance.net/gallery/197216091/Posters-collection-Poster-design",
    badge: "",
  },
  {
    title: "Pizza Co. | Social Media Ads Design",
    category: "Graphic",
    year: "2022",
    tools: "Photoshop · Illustrator",
    summary: "Appetizing ad creatives for Pizza Co.'s social feeds.",
    image: "/assets/project-thumbnails/pizza.webp",
    imageWidth: 1080,
    imageHeight: 1080,
    link: "https://www.behance.net/gallery/177895085/Pizza-Social-Media-Ads-Design",
    badge: "",
  },
  {
    title: "Logofolio Vol. 1",
    category: "Branding",
    year: "2023",
    tools: "Illustrator",
    summary: "Volume one of an ongoing logo exploration series.",
    image: "/assets/project-thumbnails/logofolio.jpg",
    imageWidth: 1400,
    imageHeight: 795,
    link: "https://www.behance.net/gallery/189438129/Logofolio-P-001",
    badge: "",
  },
  {
    title: "Plutus Paradox | Tee Design",
    category: "Graphic",
    year: "2023",
    tools: "Photoshop · Illustrator",
    summary: "Tee print artwork for Plutus Paradox.",
    image: "/assets/project-thumbnails/plutus-paradox-logo.jpg",
    imageWidth: 1920,
    imageHeight: 677,
    link: "https://www.behance.net/gallery/190002351/Tee-Design",
    badge: "",
  },
  {
    title: "The Game | Motion Graphic",
    category: "Motion",
    year: "2023",
    tools: "After Effects · Premiere Pro",
    summary: "A bold motion graphic with a playful punch.",
    image: "/assets/project-thumbnails/the-game.png",
    imageWidth: 1011,
    imageHeight: 827,
    link: "https://www.behance.net/gallery/179208269/THE-GAME",
    badge: "",
  },
  {
    title: "Black Friday | Motion Graphic",
    category: "Motion",
    year: "2022",
    tools: "After Effects · Premiere Pro",
    summary: "High-impact promo motion for Black Friday.",
    image: "/assets/project-thumbnails/black-friday.jpg",
    imageWidth: 1920,
    imageHeight: 1080,
    link: "https://www.behance.net/gallery/179028623/Black-Friday",
    badge: "",
  },
  {
    title: "Jawaaf Consulting Academy | Social Media Design",
    category: "Graphic",
    year: "2025",
    tools: "Photoshop · Illustrator",
    summary: "Social design system for Jawaaf Consulting Academy.",
    image: "/assets/project-thumbnails/jawaaf.jpg",
    imageWidth: 1920,
    imageHeight: 1081,
    link: "https://www.behance.net/gallery/240885695/Jawaaf-Consulting-Academy-Social-Media-Design",
    badge: "",
  },
  {
    title: "Sports Posts | Social Media Design",
    category: "Graphic",
    year: "2026",
    tools: "Photoshop",
    summary:
      "Match day, score and quote posts for football, basketball and cricket.",
    image: "/assets/projects/sports-posts/cover.webp",
    imageWidth: 1920,
    imageHeight: 1080,
    badge: "",
    story: [
      ["The project", "A personal set of sports posts. Each one has its own color and its own layout, built around one player. Not made for the players, teams or events."],
      ["Photo credits", "Photos from Wikimedia Commons, edited. Bryan Berlin (Messi, Mbappé, Bellingham, Modrić, Kane), Eric.Jason.Cross (Messi stadium), YantsImages (Ronaldo) and Granada (Neymar): CC BY-SA 4.0, and these posts are shared under the same license. Biso (Yamal): CC BY 4.0. Erik Drost (Curry, LeBron) and Dun.can (Kohli): CC BY 2.0."],
    ],
    gallery: [
      page("sports-posts/01.webp", 1080, 1350, "Sports post: Lionel Messi, one game, one dream"),
      page("sports-posts/02.webp", 1080, 1350, "Sports post: Neymar, match day, Austria v Brazil"),
      page("sports-posts/03.webp", 1080, 1350, "Sports post: Kylian Mbappé, France 3, Sweden 0"),
      page("sports-posts/04.webp", 1080, 1350, "Sports post: Jude Bellingham, “The pressure is no problem.”"),
      page("sports-posts/05.webp", 1080, 1350, "Sports post: Cristiano Ronaldo, full time, Armenia 0, Portugal 5"),
      page("sports-posts/06.webp", 1080, 1350, "Sports post: Lamine Yamal, game on, Bulgaria v Spain"),
      page("sports-posts/07.webp", 1080, 1350, "Sports post: Luka Modrić, “The best things never come easy.”"),
      page("sports-posts/08.webp", 1080, 1350, "Sports post: Harry Kane, England v Ghana"),
      page("sports-posts/09.webp", 1080, 1350, "Sports post: Stephen Curry, one game, one dream"),
      page("sports-posts/10.webp", 1080, 1350, "Sports post: LeBron James, long live the king"),
      page("sports-posts/11.webp", 1080, 1350, "Sports post: Virat Kohli, his day, his hundred"),
    ],
  },
];

export function slugify(title: string): string {
  return title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-+|-+$)/g, "");
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => slugify(project.title) === slug);
}

export function projectHref(title: string): string {
  return `/projects/${slugify(title)}`;
}