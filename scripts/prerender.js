import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * GitHub Pages has no SPA fallback: a path without a file returns 404 (and 404.html redirects with JavaScript).
 * So every route gets its own dist/<route>/index.html, a copy of the built app with that route's <head> tags.
 * GitHub Pages serves /route/ directly (and redirects /route to it), so canonical URLs end in a slash.
 */

const SITE = "https://marush.eu";

/* Per-route <head> tags, for crawlers and link previews that don't run JavaScript */
const pages = {
  "/": {
    type: "website",
    title: "The Marush | Marie Anna Mahdalová",
    ogTitle: "The Marush: artist, advocate, information scientist",
    description:
      "Organized chaos, on purpose. Drawings, workshops and honest conversations about humans, tech and feelings.",
    image: "/home/opening.jpg",
    imageWidth: 2048,
    imageHeight: 1403,
    imageAlt:
      "Digital drawing by Marush: patterned curtains drawn back to reveal hand-drawn flowers growing on a rainbow.",
  },
  "/gallery/": {
    title: "Gallery | The Marush",
    description:
      "A walk through my history in art, from childhood drawings to fineliner, sketchbooks, paint and whiteboards. Plus a few photos of the Marush, unframed.",
    image: "/art/history/the-colour-coming-in/roots-out.jpg",
    imageWidth: 1374,
    imageHeight: 1600,
    imageAlt:
      "Roots Out by Marush, a sketchbook spread: a rainbow zigzag grid beside 'Stop shrinking to fit in places you have outgrown', with a plant breaking out of its pot.",
  },
  "/projects/head-in-the-clouds/": {
    title: "Head in the clouds, plan in hand | Marush",
    description: "Three personality tests, one honest reflection: how I think, create and work with people.",
    image: "/head-in-the-clouds/stay-bubbly-card.jpg",
    imageAlt: "Hand-drawn blue fish with yellow fins and bubbles, by Marush",
  },
};

/* Every page of the site. Keep in sync with the menu items and PAGE_LOADERS in src/app.ts */
const routes = [
  "/",
  "/about/",
  "/projects/",
  "/projects/eu-careers/",
  "/projects/head-in-the-clouds/",
  "/projects/good-enough/",
  "/projects/cybersecurity/",
  "/projects/ijf26/",
  "/projects/ai-view/",
  "/projects/ai-view/gemini/",
  "/projects/ai-view/claude/",
  "/projects/ai-view/grok/",
  "/projects/feminism/",
  "/projects/podcast/",
  "/gallery/",
  "/testimonials/",
  "/study/",
  "/study/semester1/",
  "/study/semester2/",
  "/study/semester3/",
  "/study/semester4/",
  "/study/semester5/",
  "/contact/",
  "/donate/",
  "/privacy/",
];

/* Old URLs that were once live: a small page that sends visitors (and search engines) to the new address */
const redirects = {
  "/feminism/": "/projects/feminism/",
};

const dist = "dist";
const template = readFileSync(join(dist, "index.html"), "utf8");

const escapeAttr = (value) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function headTags(route, page) {
  const tags = [`<link rel="canonical" href="${SITE}${route}" />`];
  if (!page) return tags;
  return [
    ...tags,
    `<meta name="description" content="${escapeAttr(page.description)}" />`,
    `<meta property="og:type" content="${page.type ?? "article"}" />`,
    `<meta property="og:url" content="${SITE}${route}" />`,
    `<meta property="og:title" content="${escapeAttr(page.ogTitle ?? page.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(page.description)}" />`,
    `<meta property="og:image" content="${SITE}${page.image}" />`,
    ...(page.imageWidth
      ? [
          `<meta property="og:image:width" content="${page.imageWidth}" />`,
          `<meta property="og:image:height" content="${page.imageHeight}" />`,
        ]
      : []),
    `<meta property="og:image:alt" content="${escapeAttr(page.imageAlt)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
  ];
}

function render(route) {
  const page = pages[route];
  let html = template;
  if (page) html = html.replace(/<title>.*?<\/title>/, `<title>${escapeAttr(page.title)}</title>`);
  return html.replace("</head>", `    ${headTags(route, page).join("\n    ")}\n  </head>`);
}

function write(route, html) {
  const dir = join(dist, route);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), html);
  console.log(`prerender: ${join(dir, "index.html")}`);
}

/* The template was read into memory above, so overwriting dist/index.html (route "/") is safe in any order */
for (const route of routes) write(route, render(route));

for (const [from, to] of Object.entries(redirects)) {
  write(
    from,
    `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Moved</title>
    <link rel="canonical" href="${SITE}${to}" />
    <meta name="robots" content="noindex" />
    <meta http-equiv="refresh" content="0; url=${to}" />
    <script>location.replace(${JSON.stringify(to)} + location.search + location.hash);</script>
  </head>
  <body>
    <p>This page has moved to <a href="${to}">${SITE}${to}</a>.</p>
  </body>
</html>
`,
  );
}

writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((route) => `  <url><loc>${SITE}${route}</loc></url>`).join("\n")}
</urlset>
`,
);
console.log(`prerender: ${join(dist, "sitemap.xml")} (${routes.length} URLs)`);

writeFileSync(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`prerender: ${join(dist, "robots.txt")}`);
