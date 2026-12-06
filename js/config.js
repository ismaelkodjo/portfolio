/*
   Vos informations, vos liens et vos projets
   Ce fichier contient tout ce qui ne dépend PAS de la langue :
   coordonnées, liens, outils, images et liens des projets.
   Les textes (titres, descriptions) sont dans js/translations.js.
*/

window.SITE_CONFIG = {
  /* Adresse du site en ligne (avec / à la fin).
     Utilisée pour Google, le sitemap et l'aperçu des partages.
     Après l'avoir changée, lancez : node tools/build-pages.js */
  siteUrl: "https://nanliebe-sakpani.vercel.app/",

  /* Compteur de visites GoatCounter (gratuit, sans cookie).
     Créez un compte sur https://www.goatcounter.com puis collez ici
     l'adresse de comptage, par exemple "https://nanliebe.goatcounter.com/count".
     Laisser "" pour ne rien compter. */
  goatcounter: "",

  /* Identité */
  name: "Nanliebe SAKPANI",
  photo: "assets/img/photo.webp",        // photo de l'accueil
  photoFallback: "assets/img/photo.jpg", // pour les anciens navigateurs

  /* Coordonnées */
  email: "snanliebe@gmail.com",
  whatsapp: "22891649546",               // format international, sans + ni espaces
  whatsappDisplay: "+228 91 64 95 46",
  linkedin: "https://www.linkedin.com/in/nanliebesakpani",
  github: "https://github.com/ismaelkodjo",

  /* CV à télécharger (un fichier PDF par langue) */
  cv: {
    fr: "assets/cv/CV-Nanliebe-SAKPANI-FR.pdf",
    en: "assets/cv/CV-Nanliebe-SAKPANI-EN.pdf"
  },

  /* Formulaire de contact
     1. Créez un formulaire gratuit sur https://formspree.io
     2. Collez ici son adresse, par exemple "https://formspree.io/f/abcdwxyz"
     Tant que ce champ est vide, le bouton ouvre la messagerie du visiteur. */
  formspreeEndpoint: "",

  /* Outils (section "Les logiciels que j'utilise")
     label : nom affiché
     logo  : fichier du logo dans assets/icons (laisser "" s'il n'y en a pas)
     mark et color : lettres et couleur du carré affiché quand il n'y a pas de logo */
  tools: [
    { label: "Excel",       logo: "excel.svg",   mark: "X",   color: "#1d6f42" },
    { label: "Power BI",    logo: "powerbi.svg", mark: "BI",  color: "#c99a06" },
    { label: "Python",      logo: "python.svg",  mark: "Py",  color: "#3672a4" },
    { label: "R",           logo: "r.svg",       mark: "R",   color: "#2165b6" },
    { label: "KoboToolbox", logo: "kobotoolbox.png", mark: "K",   color: "#2f4858" },
    { label: "ODK Collect", logo: "odk.png", mark: "ODK", color: "#1b6b8f" },
    { label: "Epi Info",    logo: "epiinfo.png", mark: "Epi", color: "#5a4a9c" },
    { label: "SPSS",        logo: "spss.svg",    mark: "S",   color: "#b23a48" }
  ],

  /* Projets
     L'ordre ici est l'ordre d'affichage.
     - id     : doit correspondre à "projects.items.<id>" dans translations.js
     - status : "live" (en ligne), "soon" (bientôt en ligne) ou "progress" (en cours)
     - hidden : true pour masquer un projet sans effacer ses textes
     - image  : capture d'écran (laisser "" pour un emplacement vide)
     - code   : lien GitHub (laisser "" et le bouton sera désactivé)
     - demo   : lien de la démo (laisser "" et le bouton sera désactivé)
     - tools  : badges affichés sur la carte
     - viewer : visualisation interactive dans le portfolio (bouton « Explorer le projet »).
                Sans bloc viewer, le bouton n'apparaît pas.
         type       : "iframe"   application web hébergée ailleurs (Streamlit, GitHub Pages, Django...)
                      "powerbi"  rapport Power BI : URL d'intégration sécurisée uniquement
                                 (jamais de jeton ni de secret ici ; pas de « Publier sur le web »
                                 pour des données privées)
                      "internal" page hébergée avec ce portfolio (chemin relatif, ex. "demos/outil/")
         url        : adresse à afficher dans le visualiseur
         online     : false pour signaler la démo comme indisponible (rien n'est chargé)
         embeddable : false si l'hébergeur interdit l'affichage dans un autre site :
                      le visualiseur explique pourquoi et propose « Ouvrir dans un nouvel onglet »
         sandbox    : (facultatif) remplace les droits par défaut de l'iframe, voir js/project-viewer.js
         timeout    : (facultatif) délai en millisecondes avant le message « chargement long » (20 s par défaut) */
  projects: [
    {
      id: "maternal",
      status: "live",
      image: "assets/img/projects/sante-maternelle.webp",
      code: "https://github.com/ismaelkodjo/dashboard-sante-maternelle",
      demo: "https://ismaelkodjo.github.io/dashboard-sante-maternelle/",
      viewer: {
        type: "iframe",
        url: "https://ismaelkodjo.github.io/dashboard-sante-maternelle/",
        online: true,
        embeddable: true
      },
      tools: ["Excel", "Python", "KoboToolbox"]
    },
    {
      id: "malaria",
      status: "live",
      image: "assets/img/projects/paludisme.webp",
      code: "https://github.com/ismaelkodjo/surveillance-paludisme",
      demo: "https://ismaelkodjo.github.io/surveillance-paludisme/web/",
      viewer: {
        type: "iframe",
        // Version web légère (agrégats et Chart.js), mêmes chiffres que l'application Streamlit
        url: "https://ismaelkodjo.github.io/surveillance-paludisme/web/",
        online: true,
        embeddable: true
      },
      tools: ["Python", "Streamlit", "Plotly"]
    },
    {
      id: "pev",
      status: "live",
      image: "assets/img/projects/pev.webp",
      code: "https://github.com/ismaelkodjo/dashboard-vaccination-pev",
      demo: "https://app.powerbi.com/view?r=eyJrIjoiZjI1Y2MxYTgtNmRmMy00MTVhLWE4Y2YtMmZlYTZlZDFlODFiIiwidCI6IjFlODMyYTBmLTdiNWQtNGRmMC1hMjg5LWMyM2Y4YzU4MmIwYSJ9",
      viewer: {
        // Rapport Power BI publié sur le web (données fictives uniquement)
        type: "powerbi",
        url: "https://app.powerbi.com/view?r=eyJrIjoiZjI1Y2MxYTgtNmRmMy00MTVhLWE4Y2YtMmZlYTZlZDFlODFiIiwidCI6IjFlODMyYTBmLTdiNWQtNGRmMC1hMjg5LWMyM2Y4YzU4MmIwYSJ9",
        online: true,
        embeddable: true
      },
      tools: ["Power BI", "DAX", "Power Query", "Python", "KoboToolbox"]
    },
    {
      id: "opendata",
      hidden: true, // projet masqué pour l'instant : mettre false pour le réafficher
      status: "progress",
      image: "",
      code: "",
      demo: "",
      tools: ["R", "Python", "OMS", "DHS"]
    },
    {
      id: "report",
      status: "progress",
      image: "",
      code: "",
      demo: "",
      tools: ["Python", "R"]
    }
  ]
};
