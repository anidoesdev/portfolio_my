/* The site's public address and the profiles that belong to it. One
   place, so robots.txt, the sitemap, canonical URLs and the JSON-LD can
   never disagree about which domain is the real one. */
export const SITE_URL = "https://anidoes.dev";
export const SITE_NAME = "Anika Jain";

export const PROFILES = [
  "https://github.com/anidoesdev",
  "https://linkedin.com/in/anidoesdev",
  "https://x.com/anidoesdev",
];

/* JSON-LD goes into a <script>; escaping "<" stops any string in it
   from closing that tag early (the Next.js JSON-LD guide's advice). */
export function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
