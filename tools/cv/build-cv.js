/*
   Génère le CV (une page HTML par langue) à partir des textes du site.
   Mise en page classique sur une colonne, lisible par les logiciels de recrutement :
   nom, coordonnées, puis Expérience, Projets, Formation et Autres.
   Usage : node tools/cv/build-cv.js
   Ensuite, imprimez chaque page en PDF (voir README).
*/
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..", "..");
global.window = {};
require(path.join(root, "js", "config.js"));
require(path.join(root, "js", "translations.js"));
const C = window.SITE_CONFIG;
const T = window.TRANSLATIONS;

// Ville de chaque lieu de travail (affichée à droite)
const CITY = {
  "Centre hospitalier préfectoral de Gando": "Gando, Togo",
  "Gando district hospital": "Gando, Togo",
  "Unité de soins périphérique de Koumongou": "Koumongou, Togo",
  "Koumongou rural health unit": "Koumongou, Togo",
  "Centre médico-social de Legbassito": "Legbassito, Togo",
  "Legbassito health and social center": "Legbassito, Togo"
};

const LABELS = {
  fr: {
    experience: "Expérience professionnelle",
    projects: "Projets de démonstration (données fictives)",
    education: "Formation",
    other: "Autres",
    tools: "Compétences techniques",
    domains: "Domaines",
    languages: "Langues",
    portfolio: "Portfolio",
    current: "Poste actuel",
    domainList: "surveillance intégrée des maladies, PEV, paludisme et MTN, qualité et nettoyage des données, indicateurs de santé (OMS)",
    langList: "français (langue maternelle), anglais"
  },
  en: {
    experience: "Experience",
    projects: "Demo projects (fictitious data)",
    education: "Education",
    other: "Other",
    tools: "Technical skills",
    domains: "Areas",
    languages: "Languages",
    portfolio: "Portfolio",
    current: "Current role",
    domainList: "integrated disease surveillance, immunization (EPI), malaria and NTDs, data quality and cleaning, health indicators (WHO)",
    langList: "French (native), English"
  }
};

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const noFictive = (s) => s.replace(/ \((données fictives|fictitious data)\)/, "");

// Ligne à deux colonnes : texte à gauche, texte à droite
const row = (left, right, cls) => `<div class="row ${cls || ""}"><span>${left}</span><span>${right || ""}</span></div>`;

function build(lang) {
  const t = T[lang], L = LABELS[lang];
  const site = C.siteUrl ? C.siteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "") + (lang === "en" ? "/en" : "") : "";

  const exp = t.journey.experience.map((x) => `
    <div class="entry">
      ${row(`<b>${esc(x.place || x.role)}</b>`, `<b>${esc(x.period)}</b>`)}
      ${row(x.place ? esc(x.role) : (x.current ? `<i>${esc(L.current)}</i>` : ""), esc(CITY[x.place] || ""))}
      ${x.points && x.points.length ? `<ul>${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
    </div>`).join("");

  const projects = C.projects.filter((p) => !p.hidden && p.status !== "progress").map((p) => {
    const it = t.projects.items[p.id];
    const link = (p.demo || p.code || "").replace(/^https?:\/\//, "").replace(/\/$/, "");
    return `
    <div class="entry">
      ${row(`<b>${esc(it.title)}</b>, ${esc(it.type)}`, esc(p.tools.slice(0, 3).join(", ")))}
      <ul>
        <li>${esc(noFictive(it.short))}</li>
        <li>${esc(it.result)}</li>
        ${link ? `<li class="link">${esc(link)}</li>` : ""}
      </ul>
    </div>`;
  }).join("");

  const edu = t.journey.education.map((x) => {
    const i = x.place.lastIndexOf(", ");
    const school = i > 0 ? x.place.slice(0, i) : x.place;
    const city = i > 0 ? x.place.slice(i + 2) + ", Togo" : "";
    return `
    <div class="entry">
      ${row(`<b>${esc(school)}</b>`, `<b>${esc(x.period)}</b>`)}
      ${row(esc(x.title), esc(city))}
    </div>`;
  }).join("");

  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><title>CV ${esc(C.name)}</title>
<style>
  @page { size: A4; margin: 10mm 14mm 9mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Garamond, "EB Garamond", Georgia, "Times New Roman", serif; font-size: 10.5pt; line-height: 1.22; color: #111; }
  h1 { margin: 0; font-size: 22pt; font-weight: 700; letter-spacing: .01em; }
  .contact { margin: 2px 0 0; font-size: 10.5pt; }
  .contact span { white-space: nowrap; }
  .role { margin: 1px 0 0; font-size: 12pt; }
  h2 { margin: 9px 0 4px; padding-bottom: 2px; border-bottom: 1px solid #111; font-size: 11.5pt; font-weight: 700; text-transform: uppercase; letter-spacing: .02em; }
  .entry { margin-bottom: 5px; break-inside: avoid; }
  .row { display: flex; justify-content: space-between; gap: 16px; }
  .row span:last-child { text-align: right; white-space: nowrap; }
  ul { margin: 2px 0 0; padding-left: 22px; }
  li { margin: 0; }
  .link { list-style: none; margin-left: -2px; color: #333; font-size: 10pt; }
  .other li { margin-bottom: 1px; }
</style></head>
<body>
  <h1>${esc(C.name)}</h1>
  <p class="role">${esc(t.hero.role)}</p>
  <p class="contact">${[esc(C.email), esc(C.whatsappDisplay), esc(C.linkedin.replace(/^https?:\/\/(www\.)?/, "")), esc(t.contact.location)].concat(site ? [`${L.portfolio} : ${esc(site)}`] : []).map((x) => `<span>${x}</span>`).join(" | ")}</p>

  <h2>${L.experience}</h2>${exp}

  <h2>${L.projects}</h2>${projects}

  <h2>${L.education}</h2>${edu}

  <h2>${L.other}</h2>
  <ul class="other">
    <li><b>${L.tools} :</b> ${esc(C.tools.map((x) => x.label).join(", "))}</li>
    <li><b>${L.domains} :</b> ${esc(L.domainList)}</li>
    <li><b>${L.languages} :</b> ${esc(L.langList)}</li>
  </ul>
</body></html>`;
}

for (const lang of ["fr", "en"]) {
  let html = build(lang);
  // En anglais, pas d'espace avant les deux-points
  if (lang === "en") html = html.replace(/ :<\/b>/g, ":</b>").replace(/ : /g, ": ");
  const out = path.join(__dirname, `cv-${lang}.html`);
  fs.writeFileSync(out, html, "utf8");
  console.log("écrit", out);
}
