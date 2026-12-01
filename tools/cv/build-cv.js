/*
   Génère le CV (une page HTML par langue) à partir des textes du site.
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

const LABELS = {
  fr: {
    profile: "Profil", experience: "Expérience professionnelle", education: "Formation",
    skills: "Compétences", tools: "Outils", domains: "Domaines", projects: "Projets (données fictives)",
    languages: "Langues",
    domainList: ["Surveillance intégrée des maladies", "Programme élargi de vaccination", "Paludisme et maladies tropicales négligées", "Qualité et nettoyage des données", "Indicateurs de santé (OMS)"]
  },
  en: {
    profile: "Profile", experience: "Work experience", education: "Education",
    skills: "Skills", tools: "Tools", domains: "Areas", projects: "Projects (fictitious data)",
    languages: "Languages",
    domainList: ["Integrated disease surveillance", "Expanded Programme on Immunization", "Malaria and neglected tropical diseases", "Data quality and cleaning", "Health indicators (WHO)"]
  }
};

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const photo = "file:///" + path.join(root, "assets", "img", "photo.jpg").replace(/\\/g, "/");

function build(lang) {
  const t = T[lang], L = LABELS[lang];
  const exp = t.journey.experience.map((x) => `
      <div class="item">
        <p class="period">${esc(x.period)}</p>
        <h4>${esc(x.role)}</h4>
        ${x.place ? `<p class="place">${esc(x.place)}</p>` : ""}
        ${x.points && x.points.length ? `<ul>${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
      </div>`).join("");
  const edu = t.journey.education.map((x) => `
      <div class="item">
        <p class="period">${esc(x.period)}</p>
        <h4>${esc(x.title)}</h4>
        <p class="place">${esc(x.place)}</p>
      </div>`).join("");
  const projects = C.projects.filter((p) => !p.hidden && p.status !== "progress").map((p) => {
    const it = t.projects.items[p.id];
    const link = p.demo || p.code;
    return `<div class="item"><h4>${esc(it.title)} <span>${esc(it.type)}</span></h4><p>${esc(it.short.replace(/ \((données fictives|fictitious data)\)/, ""))}</p>${link ? `<p class="link">${esc(link.replace(/^https?:\/\//, ""))}</p>` : ""}</div>`;
  }).join("");

  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><title>CV ${esc(C.name)}</title>
<style>
  @page { size: A4; margin: 11mm 13mm 10mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: "Segoe UI", Arial, sans-serif; font-size: 9.1pt; line-height: 1.38; color: #1c2a33; }
  header { display: flex; gap: 18px; align-items: center; padding-bottom: 12px; border-bottom: 2px solid #0f5e63; }
  header img { width: 82px; height: 98px; object-fit: cover; object-position: 50% 0; border-radius: 10px; }
  h1 { margin: 0; font-size: 20pt; color: #0b3a3e; letter-spacing: -.01em; }
  .role { margin: 2px 0 6px; font-size: 12.5pt; font-weight: 600; color: #157077; }
  .contact { margin: 0; font-size: 8.8pt; color: #4d5d66; }
  .cols { display: grid; grid-template-columns: 1fr 2.1fr; gap: 18px; margin-top: 11px; }
  h3 { margin: 0 0 6px; font-size: 9pt; text-transform: uppercase; letter-spacing: .08em; color: #157077; border-bottom: 1px solid #dde6e8; padding-bottom: 3px; }
  section { margin-bottom: 10px; }
  .item { margin-bottom: 7px; break-inside: avoid; }
  .period { margin: 0; font-size: 8.4pt; font-weight: 600; color: #157077; }
  h4 { margin: 0; font-size: 10pt; color: #0b3a3e; }
  h4 span { font-weight: 400; color: #4d5d66; font-size: 8.8pt; }
  .place { margin: 0; color: #4d5d66; font-size: 8.8pt; }
  ul { margin: 3px 0 0; padding-left: 14px; }
  li { margin: 1px 0; }
  p { margin: 2px 0; }
  .chips { display: flex; flex-wrap: wrap; gap: 4px; }
  .chips span { border: 1px solid #bfe0df; background: #eff7f7; color: #0f5e63; border-radius: 10px; padding: 1px 7px; font-size: 8.4pt; font-weight: 600; }
  .side ul { padding-left: 14px; }
  .link { color: #157077; font-size: 8.4pt; }
</style></head>
<body>
  <header>
    <img src="${photo}" alt="">
    <div>
      <h1>${esc(C.name)}</h1>
      <p class="role">${esc(t.hero.role)}</p>
      <p class="contact">${esc(C.email)} | WhatsApp ${esc(C.whatsappDisplay)} | ${esc(C.linkedin.replace(/^https?:\/\/(www\.)?/, ""))} | ${esc(t.contact.location)}</p>
    </div>
  </header>
  <div class="cols">
    <div class="side">
      <section><h3>${L.tools}</h3><div class="chips">${C.tools.map((x) => `<span>${esc(x.label)}</span>`).join("")}</div></section>
      <section><h3>${L.domains}</h3><ul>${L.domainList.map((d) => `<li>${esc(d)}</li>`).join("")}</ul></section>
      <section><h3>${L.education}</h3>${edu}</section>
      <section><h3>${L.languages}</h3><p>${t.about.languages.map(esc).join(", ")}</p></section>
    </div>
    <div>
      <section><h3>${L.profile}</h3><p>${esc(t.about.p1)}</p><p>${esc(t.about.p2)}</p></section>
      <section><h3>${L.experience}</h3>${exp}</section>
      <section><h3>${L.projects}</h3>${projects}</section>
    </div>
  </div>
</body></html>`;
}

for (const lang of ["fr", "en"]) {
  const out = path.join(__dirname, `cv-${lang}.html`);
  fs.writeFileSync(out, build(lang), "utf8");
  console.log("écrit", out);
}
