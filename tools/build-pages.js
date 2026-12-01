/*
   Prépare le site pour Google et les partages.
   Usage : node tools/build-pages.js

   Ce script :
   1. remplit le bloc SEO de index.html (page française) : titre, description,
      adresse canonique, versions linguistiques (hreflang), aperçu de partage,
      données structurées pour Google ;
   2. crée en/index.html, la page anglaise, à partir de index.html ;
   3. écrit sitemap.xml et robots.txt.

   Relancez-le après avoir modifié index.html, le titre ou la description
   (js/translations.js, partie meta) ou l'adresse du site (js/config.js, siteUrl).
*/
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
global.window = {};
require(path.join(root, "js", "config.js"));
require(path.join(root, "js", "translations.js"));
const C = window.SITE_CONFIG;
const T = window.TRANSLATIONS;

const SITE = C.siteUrl.replace(/\/?$/, "/");
const URLS = { fr: SITE, en: SITE + "en/" };
const OG_IMAGE = SITE + "assets/img/og-image.jpg";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// Sujets maîtrisés, pour les données structurées
const KNOWS = {
  fr: ["Analyse de données de santé", "Tableaux de bord", "Surveillance épidémiologique", "Programme élargi de vaccination", "Collecte de données KoboToolbox"],
  en: ["Health data analysis", "Dashboards", "Disease surveillance", "Expanded Programme on Immunization", "KoboToolbox data collection"]
};

function seoBlock(lang) {
  const t = T[lang];
  const other = lang === "fr" ? "en" : "fr";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: C.name,
    jobTitle: t.hero.role,
    description: t.meta.description,
    url: URLS[lang],
    image: SITE + "assets/img/photo.jpg",
    email: "mailto:" + C.email,
    address: { "@type": "PostalAddress", addressLocality: "Dapaong", addressRegion: "Savanes", addressCountry: "TG" },
    sameAs: [C.linkedin, C.github],
    knowsAbout: KNOWS[lang].concat(C.tools.map((x) => x.label)),
    knowsLanguage: ["fr", "en"]
  };
  return [
    `  <!-- SEO:START : bloc généré par tools/build-pages.js (titre, description, partage, Google). Ne pas modifier à la main. -->`,
    `  <title>${esc(t.meta.title)}</title>`,
    `  <meta name="description" content="${esc(t.meta.description)}">`,
    `  <link rel="canonical" href="${URLS[lang]}">`,
    `  <link rel="alternate" hreflang="fr" href="${URLS.fr}">`,
    `  <link rel="alternate" hreflang="en" href="${URLS.en}">`,
    `  <link rel="alternate" hreflang="x-default" href="${URLS.fr}">`,
    `  <meta property="og:type" content="website">`,
    `  <meta property="og:site_name" content="${esc(C.name)}">`,
    `  <meta property="og:url" content="${URLS[lang]}">`,
    `  <meta property="og:title" content="${esc(t.meta.title)}">`,
    `  <meta property="og:description" content="${esc(t.meta.description)}">`,
    `  <meta property="og:image" content="${OG_IMAGE}">`,
    `  <meta property="og:image:type" content="image/jpeg">`,
    `  <meta property="og:image:width" content="1200">`,
    `  <meta property="og:image:height" content="630">`,
    `  <meta property="og:image:alt" content="${esc(C.name + ", " + t.hero.role)}">`,
    `  <meta property="og:locale" content="${lang === "fr" ? "fr_FR" : "en_US"}">`,
    `  <meta property="og:locale:alternate" content="${other === "fr" ? "fr_FR" : "en_US"}">`,
    `  <meta name="twitter:card" content="summary_large_image">`,
    `  <meta name="twitter:title" content="${esc(t.meta.title)}">`,
    `  <meta name="twitter:description" content="${esc(t.meta.description)}">`,
    `  <meta name="twitter:image" content="${OG_IMAGE}">`,
    `  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
    `  <!-- SEO:END -->`
  ].join("\n");
}

function withSeo(html, lang) {
  const re = /  <!-- SEO:START[\s\S]*?<!-- SEO:END -->/;
  if (!re.test(html)) throw new Error("Repères SEO:START / SEO:END introuvables dans index.html");
  return html.replace(re, () => seoBlock(lang));
}

// 1. Page française
const indexPath = path.join(root, "index.html");
let fr = fs.readFileSync(indexPath, "utf8");
fr = withSeo(fr, "fr")
  .replace(/<html[^>]*>/, '<html lang="fr" data-page-lang="fr" data-root="">');
fs.writeFileSync(indexPath, fr, "utf8");

// 2. Page anglaise : même page, textes en anglais et chemins remontés d'un dossier
let en = withSeo(fr, "en")
  .replace(/<html[^>]*>/, '<html lang="en" data-page-lang="en" data-root="../">')
  .replace(/(\s(?:src|href|srcset)=")(?!https?:|data:|#|mailto:|\/|\.\.\/)([^"]+")/g, "$1../$2")
  .replace("  <!-- SEO:START", "  <!-- Page anglaise générée par tools/build-pages.js à partir de index.html : ne pas la modifier à la main. -->\n  <!-- SEO:START");
fs.mkdirSync(path.join(root, "en"), { recursive: true });
fs.writeFileSync(path.join(root, "en", "index.html"), en, "utf8");

// 3. sitemap.xml et robots.txt
const today = new Date().toISOString().slice(0, 10);
const alt = `
    <xhtml:link rel="alternate" hreflang="fr" href="${URLS.fr}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${URLS.en}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${URLS.fr}"/>`;
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${URLS.fr}</loc>
    <lastmod>${today}</lastmod>${alt}
  </url>
  <url>
    <loc>${URLS.en}</loc>
    <lastmod>${today}</lastmod>${alt}
  </url>
</urlset>
`;
fs.writeFileSync(path.join(root, "sitemap.xml"), sitemap, "utf8");
fs.writeFileSync(path.join(root, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`, "utf8");

console.log("index.html, en/index.html, sitemap.xml et robots.txt mis à jour pour", SITE);
