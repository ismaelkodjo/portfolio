/*
   CV en français et en anglais (une page A4 chacun).
   Le contenu se modifie dans CV ci-dessous, puis :
     node tools/cv/build-cv.js
   Ouvrez ensuite tools/cv/cv-fr.html et cv-en.html dans Edge ou Chrome,
   Imprimer > Enregistrer au format PDF, sans en-têtes ni pieds de page,
   et remplacez les fichiers de assets/cv/.
*/
const fs = require("fs");
const path = require("path");

const LINKS = {
  pev: "https://app.powerbi.com/view?r=eyJrIjoiZjI1Y2MxYTgtNmRmMy00MTVhLWE4Y2YtMmZlYTZlZDFlODFiIiwidCI6IjFlODMyYTBmLTdiNWQtNGRmMC1hMjg5LWMyM2Y4YzU4MmIwYSJ9",
  malaria: "https://ismaelkodjo.github.io/surveillance-paludisme/web/",
  maternal: "https://ismaelkodjo.github.io/dashboard-sante-maternelle/"
};

const CV = {
  fr: {
    role: "Analyste de données santé  |  Infirmier d’État de santé publique",
    contact: ["snanliebe@gmail.com  |  +228 91 64 95 46  |  Dapaong, Togo", "linkedin.com/in/nanliebesakpani  |  nanliebe-sakpani.vercel.app"],
    titles: { profile: "Profil", experience: "Expérience professionnelle", projects: "Projets d’analyse de données", projectsNote: "(démonstration, données fictives)", education: "Formation", certifications: "Certifications", skills: "Compétences et langues" },
    profile: "Infirmier d’État de santé publique avec plus de sept ans d’expérience, dont cinq ans comme responsable d’une unité de soins périphérique. Surveillance des maladies, riposte aux épidémies et campagnes de santé ; analyse de données avec Excel, Power BI, Python et R.",
    experience: [
      { org: "Infirmier d’État de santé publique", date: "Oct. 2026 – Aujourd’hui" },
      { org: "Centre hospitalier préfectoral (CHP) de Gando", date: "Nov. 2024 – Nov. 2025", role: "Infirmier d’État", place: "Gando, Togo",
        points: ["Point focal de district pour les maladies tropicales négligées (MTN) et les initiatives à base communautaire", "Prise en charge des patients selon les directives nationales"] },
      { org: "Unité de soins périphérique (USP) de Koumongou", date: "Août 2019 – Nov. 2024", role: "Infirmier d’État, responsable de l’unité", place: "Koumongou, Togo",
        points: ["Gestion de la formation sanitaire", "Recueil et analyse des données de santé",
          ["Surveillance intégrée des maladies et riposte (SIMR), et campagnes de santé publique", [
            "Riposte aux épidémies de méningite, de rougeole, de poliomyélite et de COVID-19",
            "Campagnes de lutte contre le paludisme et les MTN, et activités du Programme élargi de vaccination (PEV)"]]] },
      { org: "Centre médico-social (CMS) de Legbassito", date: "Sept. 2018 – Août 2019", role: "Infirmier d’État", place: "Legbassito, Togo",
        points: ["Soins infirmiers et suivi des patients diabétiques et hypertendus"] }
    ],
    projects: [
      { link: "pev", lead: "Power BI, couverture vaccinale (PEV) :", text: "6 000 enfants, méthode « Atteindre chaque district » ; 30,4 % d’enfants zéro dose lorsque la mère est sans instruction, contre 12,7 % avec un niveau supérieur ; 44 contrôles" },
      { link: "malaria", lead: "Python et Streamlit, surveillance du paludisme :", text: "22 000 consultations, six districts ; anticipation des ruptures d’intrants" },
      { link: "maternal", lead: "Excel, santé maternelle :", text: "4 500 femmes enceintes, export KoboToolbox, 44 contrôles" }
    ],
    education: [
      { school: "Centre de formation et de recherche en santé publique (CFRSP)", year: "2026", degree: "Licence professionnelle en santé publique polyvalente", place: "Lomé, Togo" },
      { school: "École nationale des auxiliaires médicaux (ENAM)", year: "2016", degree: "Licence professionnelle en sciences de la santé, option soins infirmiers", place: "Lomé, Togo" },
      { school: "Lycée de Nassable", year: "2011", degree: "Baccalauréat, mathématiques et sciences de la nature", place: "Dapaong, Togo" }
    ],
    certifications: [{ name: "DHIS2", year: "" }, { name: "KoboToolbox", year: "2024" }, { name: "Vaccinologie", year: "2025" }],
    skills: [
      ["Compétences techniques :", "Excel, Power BI, Python, R, SPSS, Epi Info, KoboToolbox, ODK Collect"],
      ["Domaines :", "surveillance des maladies, vaccination, paludisme et MTN, qualité et nettoyage des données, indicateurs de l’Organisation mondiale de la Santé (OMS)"],
      ["Langues :", "français (langue maternelle), anglais"]
    ]
  },
  en: {
    role: "Health data analyst  |  Public health nurse",
    contact: ["snanliebe@gmail.com  |  +228 91 64 95 46  |  Dapaong, Togo", "linkedin.com/in/nanliebesakpani  |  nanliebe-sakpani.vercel.app"],
    titles: { profile: "Profile", experience: "Professional experience", projects: "Data analysis projects", projectsNote: "(demonstration, fictitious data)", education: "Education", certifications: "Certifications", skills: "Skills and languages" },
    profile: "Public health nurse with more than seven years of experience, including five years as head of a rural health unit. Disease surveillance, outbreak response and health campaigns; data analysis with Excel, Power BI, Python and R.",
    experience: [
      { org: "Public health nurse", date: "Oct 2026 – Present" },
      { org: "Gando Prefectural Hospital (CHP)", date: "Nov 2024 – Nov 2025", role: "Registered nurse", place: "Gando, Togo",
        points: ["District focal point for neglected tropical diseases (NTDs) and community-based initiatives", "Delivered patient care in line with national guidelines"] },
      { org: "Koumongou Rural Health Unit (USP)", date: "Aug 2019 – Nov 2024", role: "Registered nurse, head of unit", place: "Koumongou, Togo",
        points: ["Managed the health facility", "Collected and analyzed health data",
          ["Integrated Disease Surveillance and Response (IDSR) and public health campaigns", [
            "Responded to meningitis, measles, polio and COVID-19 outbreaks",
            "Malaria and NTD campaigns, and Expanded Programme on Immunization (EPI) activities"]]] },
      { org: "Legbassito Health and Social Center (CMS)", date: "Sept 2018 – Aug 2019", role: "Registered nurse", place: "Legbassito, Togo",
        points: ["Nursing care and follow-up of patients with diabetes and high blood pressure"] }
    ],
    projects: [
      { link: "pev", lead: "Power BI, immunization coverage (EPI):", text: "6,000 children, Reaching Every District (RED) approach; 30.4% zero-dose children when the mother has no schooling vs 12.7% with higher education; 44 checks" },
      { link: "malaria", lead: "Python and Streamlit, malaria surveillance:", text: "22,000 consultations, six districts; anticipates supply shortages" },
      { link: "maternal", lead: "Excel, maternal health:", text: "4,500 pregnant women, KoboToolbox export, 44 checks" }
    ],
    education: [
      { school: "Public Health Training and Research Center (CFRSP)", year: "2026", degree: "Professional bachelor’s degree in public health", place: "Lomé, Togo" },
      { school: "National School of Medical Auxiliaries (ENAM)", year: "2016", degree: "Professional bachelor’s degree in health sciences, nursing", place: "Lomé, Togo" },
      { school: "Nassable High School", year: "2011", degree: "High school diploma, mathematics and natural sciences", place: "Dapaong, Togo" }
    ],
    certifications: [{ name: "DHIS2", year: "" }, { name: "KoboToolbox", year: "2024" }, { name: "Vaccinology", year: "2025" }],
    skills: [
      ["Technical skills:", "Excel, Power BI, Python, R, SPSS, Epi Info, KoboToolbox, ODK Collect"],
      ["Areas:", "disease surveillance, immunization, malaria and NTDs, data quality and cleaning, World Health Organization (WHO) indicators"],
      ["Languages:", "French (native), English"]
    ]
  }
};

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const row = (l, r, bold) => `<div class="row${bold ? " b" : ""}"><span>${l}</span><span>${r || ""}</span></div>`;

function points(list) {
  return "<ul>" + list.map((p) => Array.isArray(p)
    ? `<li>${esc(p[0])}<ul class="sub">${p[1].map((s) => `<li>${esc(s)}</li>`).join("")}</ul></li>`
    : `<li>${esc(p)}</li>`).join("") + "</ul>";
}

function build(lang) {
  const c = CV[lang], T = c.titles;
  const exp = c.experience.map((e) => `<div class="entry">${row(esc(e.org), esc(e.date), true)}${e.role ? row(esc(e.role), esc(e.place)) : ""}${e.points ? points(e.points) : ""}</div>`).join("");
  const proj = "<ul>" + c.projects.map((p) => `<li><a href="${LINKS[p.link]}"><b>${esc(p.lead)}</b></a> ${esc(p.text)}</li>`).join("") + "</ul>";
  const edu = c.education.map((e) => `<div class="entry">${row(esc(e.school), esc(e.year), true)}${row(esc(e.degree), esc(e.place))}</div>`).join("");
  const cert = `<p class="certs">${c.certifications.map((x) => `<b>${esc(x.name)}</b>${x.year ? " (" + esc(x.year) + ")" : ""}`).join("  |  ")}</p>`;
  const skills = "<ul>" + c.skills.map((s) => `<li><b>${esc(s[0])}</b> ${esc(s[1])}</li>`).join("") + "</ul>";
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><title>CV Nanliebe SAKPANI</title>
<style>
  @font-face { font-family: "EBG"; font-weight: 400; src: url("fonts/eb-garamond-latin-400.woff2") format("woff2"); }
  @font-face { font-family: "EBG"; font-weight: 700; src: url("fonts/eb-garamond-latin-700.woff2") format("woff2"); }
  @page { size: A4; margin: 13mm 14mm 9mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: "EBG", Garamond, serif; font-size: 11.5pt; line-height: 14.6pt; color: #000; }
  h1 { margin: 0 0 2pt; font-size: 24pt; line-height: 27pt; font-weight: 700; }
  .role { margin: 0; font-weight: 700; white-space: pre; }
  .contact { margin: 0; white-space: pre; }
  h2 { margin: 7.5pt 0 4.5pt; padding-bottom: 1.5pt; border-bottom: 1.3pt solid #000; font-size: 12pt; font-weight: 700; text-transform: uppercase; }
  h2 span { text-transform: none; }
  p { margin: 0; }
  .entry { margin-bottom: 5pt; }
  .certs { white-space: pre; }
  .row { display: flex; justify-content: space-between; gap: 12pt; }
  .row span:last-child { white-space: nowrap; }
  .b { font-weight: 700; }
  ul { margin: 0; padding-left: 18pt; list-style: disc; }
  ul.sub { padding-left: 18pt; list-style: circle; }
  a { color: inherit; text-decoration: none; }
</style></head>
<body>
  <h1>Nanliebe SAKPANI</h1>
  <p class="role">${esc(c.role)}</p>
  ${c.contact.map((l) => `<p class="contact">${esc(l)}</p>`).join("")}
  <h2>${T.profile}</h2><p>${esc(c.profile)}</p>
  <h2>${T.experience}</h2>${exp}
  <h2>${T.projects} <span>${T.projectsNote}</span></h2>${proj}
  <h2>${T.education}</h2>${edu}
  <h2>${T.certifications}</h2>${cert}
  <h2>${T.skills}</h2>${skills}
</body></html>`;
}

for (const lang of ["fr", "en"]) {
  const out = path.join(__dirname, `cv-${lang}.html`);
  fs.writeFileSync(out, build(lang), "utf8");
  console.log("écrit", out);
}
