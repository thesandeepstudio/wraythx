export type Service = {
  title: string;
  text: string;
  detail: string;
  /** Title of the project shown beside it */
  example: string;
  /** Kind of work to open on the Work page */
  work: string;
};

export const services: Service[] = [
  {
    title: "Social Media",
    text: "Posts, stories and ads in one clear style, for cafes, shops, events and brands.",
    detail: "Posts · Stories · Ads",
    example: "Jaya Durga Jewellers | Social Media Campaign",
    work: "Social Media",
  },
  {
    title: "Print & Menus",
    text: "Menus, posters and catalogues that are easy to read and ready for print.",
    detail: "Menu · Poster · Catalogue",
    example: "Mantra | Menu Design",
    work: "Print & Menus",
  },
  {
    title: "Branding & Identity",
    text: "Logos, guidelines, and full identity systems that make your brand easy to recognise.",
    detail: "Logo · Guidelines · Identity",
    example: "PIPE420 | Brand Guidelines",
    work: "Branding",
  },
  {
    title: "Packaging Design",
    text: "Label and print design that feels premium from shelf to hand.",
    detail: "Label · Print · Packaging",
    example: "MilanTails | Packaging & Product Images",
    work: "Packaging",
  },
  {
    title: "Motion & Video",
    text: "Motion graphics, promos and polished edits that hold attention.",
    detail: "Motion · Ads · Editing",
    example: "NCS Edits | Motion Video Series",
    work: "Motion",
  },
  {
    title: "Clothing Design",
    text: "Tees and prints with attitude, shown on clean garment mockups.",
    detail: "Tee · Print · Mockup",
    example: "HotBox | Buddha Design",
    work: "Clothing",
  },
];
