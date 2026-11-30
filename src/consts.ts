export const SITE_TITLE = "lonssu";
export const SITE_DESCRIPTION =
  "First-year BSIT student at NU Clark. Photographer, Cyclist, Programmer.";
export const SITE_DESCRIPTION_FIL =
  "First-year BSIT student sa NU Clark. Litratista, Siklista, Programmer.";
export const SITE_URL =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://lonssu.github.io");
export const SITE_AVATAR = `${SITE_URL.replace(/\/$/, "")}/favicon.png`;

export const PORTRAIT: { light: string; dark?: string } | undefined = {
  light: "/portrait-light.webp",
  dark: "/portrait-dark.webp",
};

export const LINKS: { label: string; labelFil?: string; href: string }[] = [
  { label: "GitHub", href: "https://github.com/lonssu" },
  { label: "Instagram", href: "https://www.instagram.com/lonssuu" },
];
