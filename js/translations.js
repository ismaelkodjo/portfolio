/*
   Tous les textes du site, en français et en anglais.
   - Chaque texte existe en deux versions : "fr" et "en".
   - Gardez la même structure dans les deux langues (mêmes clés).
   - Pour modifier un texte, changez simplement la phrase entre guillemets.
   - Le HTML appelle ces textes avec data-i18n="section.cle".
*/

window.TRANSLATIONS = {
  /* Français (langue par défaut) */
  fr: {
    meta: {
      title: "Nanliebe SAKPANI | Analyste de données santé",
      description:
        "Analyste de données santé à Dapaong (Togo) : tableaux de bord, suivi des stocks, collecte et rapports automatisés pour centres de santé, cliniques et ONG."
    },

    a11y: {
      skip: "Aller au contenu",
      menu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      lang: "Choisir la langue",
      toDark: "Passer en mode sombre",
      toLight: "Passer en mode clair",
      whatsapp: "Écrire sur WhatsApp",
      close: "Fermer",
      newTab: "(nouvel onglet)"
    },

    nav: {
      home: "Accueil",
      services: "Services",
      projects: "Projets",
      about: "À propos",
      journey: "Parcours",
      contact: "Contact",
      cta: "Me contacter",
      role: "Analyste de données santé"
    },

    hero: {
      hello: "Bonjour, je suis",
      role: "Analyste de données santé",
      title: "Je transforme les données de votre centre de santé en décisions claires.",
      subtitle:
        "Analyse de données, tableaux de bord et outils sur mesure pour centres de santé, cliniques et programmes de santé.",
      ctaProjects: "Voir mes projets",
      ctaContact: "Me contacter",
      cv: "Télécharger mon CV",
      toolsLabel: "Mes outils de travail",
      facts: [
        { value: "2016", label: "Infirmier sur le terrain" },
        { value: "3", label: "Tableaux de bord en ligne" },
        { value: "FR / EN", label: "Missions en français et en anglais" }
      ],
      photoAlt: "Portrait de Nanliebe SAKPANI",
      sinceValue: "2016",
      sinceLabel: "Dans la santé depuis",
      demoLabel: "Projets en ligne",
      demoValue: "3 démos"
    },

    about: {
      eyebrow: "À propos",
      title: "Je connais le terrain des centres de santé",
      p1: "Infirmier diplômé d'État depuis 2016, j'ai dirigé pendant cinq ans l'unité de soins périphérique de Koumongou, dans la région des Savanes. J'y gérais aussi la collecte des données, la surveillance des maladies et les campagnes de vaccination.",
      p2: "Après une licence professionnelle en santé publique, je me consacre à l'analyse de données pour les centres de santé, les ONG et les programmes de santé. Je connais la tenue des registres et les rapports demandés par le district, et mes outils partent de là.",
      stats: [
        { value: "2016", label: "Début de carrière" },
        { value: "5 ans", label: "Responsable d'une USP" },
        { value: "3", label: "Démos en ligne" }
      ],
      languagesTitle: "Langues parlées",
      languages: ["Français", "Anglais"],
      linkedin: "Mon profil LinkedIn"
    },

    /* Section Parcours : ajoutez ou retirez des blocs { } pour modifier la liste.
       current: true affiche l'étiquette "Poste actuel". */
    journey: {
      eyebrow: "Parcours",
      title: "Mon parcours",
      experienceTitle: "Expérience professionnelle",
      educationTitle: "Formation",
      certificationsTitle: "Certifications",
      // year peut rester vide
      certifications: [
        { title: "DHIS2", year: "" },
        { title: "KoboToolbox", year: "2024" },
        { title: "Vaccinologie", year: "2025" }
      ],
      current: "Poste actuel",
      experience: [
        {
          period: "Depuis octobre 2026",
          role: "Infirmier d'État de santé publique",
          place: "",
          current: true,
          points: []
        },
        {
          period: "Novembre 2024 à novembre 2025",
          role: "Infirmier d'État",
          place: "Centre hospitalier préfectoral de Gando",
          points: [
            "Point focal du district pour les maladies tropicales négligées",
            "Point focal du district pour les initiatives à base communautaire",
            "Organisation et réalisation des soins selon les directives nationales"
          ]
        },
        {
          period: "Août 2019 à novembre 2024",
          role: "Infirmier d'État, responsable de l'unité",
          place: "Unité de soins périphérique de Koumongou",
          points: [
            "Gestion de la formation sanitaire dans son ensemble",
            "Recueil et analyse des données, surveillance intégrée des maladies",
            "Riposte aux épidémies de méningite, rougeole, poliomyélite et COVID-19",
            "Campagnes contre le paludisme et les maladies tropicales négligées, vaccination (PEV)"
          ]
        },
        {
          period: "Septembre 2018 à août 2019",
          role: "Infirmier d'État",
          place: "Centre médico-social de Legbassito",
          points: [
            "Soins et administration des traitements",
            "Suivi des patients diabétiques et hypertendus"
          ]
        }
      ],
      education: [
        {
          period: "2026",
          title: "Licence professionnelle en santé publique polyvalente",
          place: "Centre de formation et de recherche en santé publique, Lomé"
        },
        {
          period: "2016",
          title: "Licence professionnelle en sciences de la santé, option soins infirmiers",
          place: "École nationale des auxiliaires médicaux, Lomé"
        },
        {
          period: "2011",
          title: "Baccalauréat en mathématiques et sciences de la nature",
          place: "Lycée de Nassable, Dapaong"
        }
      ]
    },

    services: {
      eyebrow: "Ce que je fais",
      title: "Services",
      items: [
        {
          icon: "dashboard",
          title: "Tableaux de bord de suivi",
          text: "Je regroupe la fréquentation, les consultations et les pathologies du mois dans un tableau que toute l'équipe peut lire."
        },
        {
          icon: "pill",
          title: "Stocks de médicaments",
          text: "Je mets en place le suivi des entrées et des sorties, avec une alerte avant la rupture et les quantités à commander."
        },
        {
          icon: "form",
          title: "Collecte de données",
          text: "Je prépare des formulaires KoboToolbox et des fiches de saisie que les agents remplissent sur place, même sans réseau."
        },
        {
          icon: "report",
          title: "Rapports automatisés",
          text: "Vos rapports mensuels et trimestriels sortent en quelques clics, dans le format que demande le district."
        },
        {
          icon: "training",
          title: "Analyse et formation",
          text: "J'analyse vos données de santé et je forme votre équipe pour qu'elle utilise ses outils seule."
        }
      ]
    },

    tools: {
      eyebrow: "Outils",
      title: "Les logiciels que j'utilise"
    },

    projects: {
      eyebrow: "Projets",
      title: "Réalisations",
      all: "Tout voir sur GitHub",
      note: "Projets de démonstration réalisés avec des données fictives ou publiques. Aucune donnée de patient n'est utilisée.",
      status: { live: "En ligne", soon: "Bientôt en ligne", progress: "En cours" },
      code: "Voir le code",
      demo: "Voir la démo",
      details: "Détails du projet",
      soon: "Lien bientôt disponible",
      screenshotSoon: "Capture à venir",
      screenshotAlt: "Capture d'écran du projet",
      problem: "Problème",
      solution: "Solution",
      result: "Résultat",
      tools: "Outils utilisés",
      items: {
        maternal: {
          title: "Santé maternelle",
          type: "Tableau de bord Excel",
          short:
            "Un classeur Excel construit à partir d'un export KoboToolbox, qui suit 4 500 femmes enceintes de la première CPN à l'accouchement (données fictives).",
          problem:
            "Les données de CPN et d'accouchement sont saisies sur tablette, mais l'export brut contient des doublons, des districts mal orthographiés et des valeurs impossibles. Les compiler à la main prend des heures.",
          solution:
            "Le nettoyage est fait en Python et chaque correction est notée dans un journal. Les données propres alimentent un classeur Excel avec 11 indicateurs, filtrables par district, année et tranche d'âge.",
          result:
            "L'équipe de district travaille avec un seul fichier Excel, sans installer Python. Les indicateurs sont colorés selon les cibles internationales, et 44 contrôles confirment que les chiffres sont justes."
        },
        malaria: {
          title: "Surveillance du paludisme",
          type: "Application web Python",
          short:
            "Une application Streamlit qui suit 22 000 consultations pour fièvre dans six districts, à partir d'un export KoboToolbox (données fictives).",
          problem:
            "Les consultations pour fièvre arrivent de 36 structures. Sans outil, il est difficile de voir à temps une hausse des cas ou une rupture de TDR.",
          solution:
            "Après nettoyage, l'application présente les indicateurs de surveillance, un seuil épidémique par semaine, le lien entre la pluie et les cas, et le suivi des stocks de TDR et d'ACT.",
          result:
            "L'équipe cadre de district ouvre l'application dans un navigateur, repère les semaines anormales et voit venir les ruptures d'intrants."
        },
        pev: {
          title: "Couverture vaccinale (PEV)",
          type: "Tableau de bord Power BI",
          short:
            "Un tableau de bord Power BI sur la couverture vaccinale et l'équité, construit à partir d'une enquête KoboToolbox auprès de 6 000 enfants de 0 à 23 mois (données fictives).",
          problem:
            "L'export brut de KoboToolbox contient des doublons, des noms de districts écrits de 24 façons, des âges et des distances impossibles. Il est difficile de voir quels districts décrochent et quels enfants restent sans vaccin.",
          solution:
            "Les données sont nettoyées en Python, avec un journal de chaque correction. Power Query construit un modèle en étoile et 30 mesures DAX suivent les définitions de l'OMS : couverture par antigène, enfants zéro dose, taux d'abandon et classification RED/REC.",
          result:
            "Le rapport montre que 23,1 % des enfants de 12 à 23 mois n'ont reçu aucune dose de Penta1 et que trois districts sur six sont prioritaires. La part d'enfants zéro dose passe de 12,7 % à 30,4 % selon le niveau d'instruction de la mère. Le rapport est publié en ligne sur Power BI, et 44 contrôles confirment chaque chiffre."
        },
        opendata: {
          title: "Données ouvertes de santé",
          type: "Analyse en R ou Python",
          short:
            "Analyse d'indicateurs de santé publics (OMS, enquêtes DHS) pour le Togo et les pays voisins.",
          problem:
            "Les données de l'OMS et des enquêtes DHS sont riches mais dispersées, et rarement utilisées au niveau local.",
          solution:
            "Un projet reproductible en R ou Python qui importe et nettoie les données, compare les pays et les années, puis présente des graphiques commentés.",
          result:
            "J'en tirerai une analyse documentée, réutilisable pour un plaidoyer ou un rapport de programme."
        },
        report: {
          title: "Rapport mensuel en un clic",
          type: "Automatisation en Python ou R",
          short:
            "Un script qui produit le rapport d'activité mensuel d'un centre de santé directement à partir de ses données.",
          problem:
            "Chaque fin de mois, le rapport est refait à la main. On recopie les chiffres, on refait la mise en page, on vérifie. Cela prend du temps et les erreurs passent.",
          solution:
            "Un modèle de rapport Word ou PDF rempli automatiquement en Python ou R, avec les tableaux et graphiques du mois.",
          result:
            "Le rapport sera prêt en quelques minutes, toujours dans le même format, et l'équipe gardera son temps pour lire les chiffres."
        }
      }
    },

    /* Visualiseur interactif (bouton « Explorer le projet ») */
    viewer: {
      explore: "Explorer le projet",
      region: "Visualisation interactive",
      frameTitle: "Démonstration interactive",
      online: "En ligne",
      offline: "Indisponible",
      refresh: "Actualiser",
      fullscreen: "Plein écran",
      exitFullscreen: "Quitter le plein écran",
      close: "Fermer le visualiseur",
      loading: "Chargement du tableau de bord...",
      slow: "Le chargement prend plus de temps que prévu. Vous pouvez réessayer ou ouvrir la démo dans un nouvel onglet.",
      retry: "Réessayer",
      dismiss: "Masquer ce message",
      openNewTab: "Ouvrir dans un nouvel onglet",
      blockedTitle: "Cette application ne peut pas s'afficher ici",
      blockedText: "Son hébergeur interdit l'affichage à l'intérieur d'un autre site. Vous pouvez l'ouvrir dans un nouvel onglet.",
      offlineTitle: "Démo momentanément indisponible",
      offlineText: "Cette démonstration n'est pas accessible pour le moment. Revenez un peu plus tard.",
      configTitle: "Démo non configurée",
      configText: "L'adresse de cette démonstration est manquante ou n'est pas autorisée.",
      errorTitle: "La démo n'a pas pu être chargée",
      errorText: "Vérifiez votre connexion puis réessayez."
    },

    method: {
      eyebrow: "Ma méthode",
      title: "Comment se passe une mission",
      steps: [
        {
          icon: "chat",
          title: "Comprendre vos besoins",
          text: "On parle de vos activités, de vos indicateurs et des outils que vous utilisez déjà."
        },
        {
          icon: "clean",
          title: "Préparer les données",
          text: "Je rassemble les fichiers, je corrige les doublons et les erreurs de saisie."
        },
        {
          icon: "build",
          title: "Construire la solution",
          text: "Je construis l'outil avec vous et je le teste sur vos vraies données."
        },
        {
          icon: "training",
          title: "Former et accompagner",
          text: "Je forme votre équipe, je laisse un guide et je reste disponible après la livraison."
        }
      ]
    },

    privacy: {
      eyebrow: "Confidentialité",
      title: "Protection des données de santé",
      intro:
        "Infirmier de métier, je suis tenu au secret professionnel. J'applique la même règle aux données que vous me confiez.",
      items: [
        {
          icon: "lock",
          title: "Confidentialité",
          text: "Vos données vous appartiennent. Je ne les transmets à personne et je ne m'en sers pour aucun autre projet."
        },
        {
          icon: "mask",
          title: "Anonymisation",
          text: "Je travaille de préférence sur des données sans nom ni identifiant, et je peux vous aider à les retirer."
        },
        {
          icon: "key",
          title: "Accès limité",
          text: "Seules les personnes qui en ont besoin y accèdent. Je supprime mes copies à la fin de la mission."
        }
      ],
      footnote:
        "Les règles précises, comme un accord de confidentialité ou les procédures de votre structure, sont fixées ensemble avant de commencer."
    },

    contact: {
      eyebrow: "Contact",
      title: "Vous avez un projet ? Écrivez-moi.",
      intro: "Présentez-moi votre structure et votre besoin. Je vous réponds rapidement pour fixer un premier échange.",
      location: "Dapaong, Togo",
      form: {
        name: "Votre nom",
        email: "Votre email",
        organization: "Votre organisation (facultatif)",
        message: "Votre message",
        submit: "Envoyer le message",
        sending: "Envoi en cours...",
        success: "Merci, votre message est bien parti. Je vous réponds rapidement.",
        error: "L'envoi n'a pas fonctionné. Vous pouvez m'écrire directement par email.",
        mailtoInfo: "Votre messagerie va s'ouvrir avec le message déjà rempli.",
        invalid: "Merci de remplir votre nom, un email valide et un message d'au moins 10 caractères.",
        spamLinks: "Votre message contient trop de liens ou du code. Merci de le reformuler en texte simple.",
        spamWait: "Votre message vient d'être envoyé. Merci de patienter une minute avant d'en envoyer un autre.",
        spamLimit: "Vous avez atteint la limite de messages pour aujourd'hui. Vous pouvez m'écrire directement par email.",
        spamDuplicate: "Ce message a déjà été envoyé.",
        mailSubject: "Demande de mission"
      }
    },

    /* Section "Travailler ensemble" : les trois types de missions */
    offers: {
      eyebrow: "Travailler ensemble",
      title: "Trois formules de mission",
      intro:
        "Chaque mission commence par un premier échange gratuit pour comprendre votre besoin. Je vous envoie ensuite un devis détaillé.",
      items: [
        {
          icon: "form",
          tag: "Pour faire le point",
          title: "Diagnostic de vos données",
          text: "J'examine vos registres, vos fichiers et vos rapports, puis je vous remets une note sur ce qui fonctionne et ce qui bloque.",
          points: ["Revue de vos outils de collecte", "Contrôle de la qualité des données", "Recommandations classées par priorité"]
        },
        {
          icon: "dashboard",
          tag: "Pour suivre vos activités",
          title: "Outil sur mesure",
          text: "Je construis le tableau de bord, le suivi des stocks ou le rapport automatisé dont votre équipe se sert chaque semaine.",
          points: ["Outil testé sur vos propres données", "Guide d'utilisation", "Ajustements après la livraison"]
        },
        {
          icon: "training",
          tag: "Pour rendre l'équipe autonome",
          title: "Formation et accompagnement",
          text: "Je forme votre personnel à Excel, Power BI, KoboToolbox ou à l'analyse de ses propres données.",
          points: ["Séances adaptées au niveau de chacun", "Exercices sur vos données", "Suivi à distance après la formation"]
        }
      ],
      note: "Je travaille surtout à distance. Un déplacement sur place se discute selon la mission.",
      cta: "Demander un devis"
    },

    /* Questions fréquentes : ajoutez ou retirez des blocs { q, a } */
    faq: {
      eyebrow: "Questions fréquentes",
      title: "Vos questions",
      items: [
        {
          q: "Travaillez-vous à distance ?",
          a: "Oui. La plupart des missions se font à distance, par email, WhatsApp et visioconférence. Un déplacement peut se discuter selon le lieu et la mission."
        },
        {
          q: "Quels logiciels faut-il avoir ?",
          a: "Le plus souvent, Excel suffit. Si l'outil utilise Power BI ou une application web, je vous explique ce qu'il faut installer et je privilégie les solutions gratuites."
        },
        {
          q: "Faut-il une bonne connexion Internet ?",
          a: "Non. Les formulaires KoboToolbox fonctionnent hors connexion et un tableau de bord Excel s'utilise sans Internet. La connexion sert surtout à envoyer les données."
        },
        {
          q: "Pouvez-vous reprendre nos outils existants ?",
          a: "Oui. Je peux améliorer un fichier Excel ou un formulaire que vous utilisez déjà, plutôt que de tout recommencer."
        },
        {
          q: "Comment protégez-vous nos données ?",
          a: "Je travaille de préférence sur des données sans nom ni identifiant, je limite les accès et je supprime mes copies à la fin de la mission. Un accord de confidentialité peut être signé avant de commencer."
        },
        {
          q: "Combien coûte une mission et combien de temps faut-il ?",
          a: "Cela dépend du travail demandé et de l'état de vos données. Après un premier échange gratuit, je vous envoie un devis qui précise le prix et le délai."
        }
      ]
    },

    /* Fenêtre "Confidentialité du site" (lien dans le pied de page) */
    sitePrivacy: {
      // Remplace la première phrase si le compteur GoatCounter est activé dans config.js
      analyticsOn: "Ce site compte les visites avec GoatCounter, sans cookie et sans enregistrer d'information permettant de vous identifier. Il n'utilise aucun cookie publicitaire.",
      link: "Confidentialité du site",
      title: "Confidentialité du site",
      paragraphs: [
        "Ce site n'utilise ni cookie publicitaire ni outil de mesure d'audience.",
        "Votre navigateur garde seulement trois réglages sur votre appareil : la langue choisie, le mode clair ou sombre, et l'heure de vos derniers envois du formulaire, pour limiter le spam. Ces informations ne me sont pas transmises.",
        "Les informations du formulaire (nom, email, organisation et message) servent uniquement à vous répondre. Elles me parviennent par email, éventuellement via le service Formspree, et ne sont ni vendues ni partagées.",
        "Pour faire supprimer un message que vous m'avez envoyé, écrivez-moi à l'adresse indiquée dans la section Contact."
      ]
    },

    footer: {
      rights: "Tous droits réservés.",
      langNote: "Site en français et en anglais :",
      top: "Haut de page"
    }
  },

  /* English */
  en: {
    meta: {
      title: "Nanliebe SAKPANI | Health data analyst",
      description:
        "Health data analyst in Dapaong, Togo: dashboards, medicine stock tracking, data collection and automated reports for health centers, clinics and NGOs."
    },

    a11y: {
      skip: "Skip to content",
      menu: "Open menu",
      closeMenu: "Close menu",
      lang: "Choose language",
      toDark: "Switch to dark mode",
      toLight: "Switch to light mode",
      whatsapp: "Message me on WhatsApp",
      close: "Close",
      newTab: "(new tab)"
    },

    nav: {
      home: "Home",
      services: "Services",
      projects: "Projects",
      about: "About",
      journey: "Background",
      contact: "Contact",
      cta: "Contact me",
      role: "Health data analyst"
    },

    hero: {
      hello: "Hello, I'm",
      role: "Health data analyst",
      title: "I turn your health center's data into clear decisions.",
      subtitle: "Data analysis, dashboards and custom tools for health centers, clinics and health programs.",
      ctaProjects: "View my projects",
      ctaContact: "Contact me",
      cv: "Download my CV",
      toolsLabel: "Tools I work with",
      facts: [
        { value: "2016", label: "Nurse in the field" },
        { value: "3", label: "Live dashboards" },
        { value: "FR / EN", label: "Projects in French and English" }
      ],
      photoAlt: "Portrait of Nanliebe SAKPANI",
      sinceValue: "2016",
      sinceLabel: "In healthcare since",
      demoLabel: "Live projects",
      demoValue: "3 demos"
    },

    about: {
      eyebrow: "About",
      title: "I know how health centers really work",
      p1: "I've been a registered nurse since 2016 and spent five years running the Koumongou rural health unit in the Savanes region of Togo, where I also handled data collection, disease surveillance and vaccination campaigns.",
      p2: "After a professional degree in public health, I now work on data analysis for health centers, NGOs and health programs. I know how registers are kept and which reports the district expects, and that's where my tools start.",
      stats: [
        { value: "2016", label: "Started in healthcare" },
        { value: "5 yrs", label: "Running a health unit" },
        { value: "3", label: "Live demos" }
      ],
      languagesTitle: "Languages",
      languages: ["French", "English"],
      linkedin: "My LinkedIn profile"
    },

    journey: {
      eyebrow: "Background",
      title: "My background",
      experienceTitle: "Work experience",
      educationTitle: "Education",
      certificationsTitle: "Certifications",
      certifications: [
        { title: "DHIS2", year: "" },
        { title: "KoboToolbox", year: "2024" },
        { title: "Vaccinology", year: "2025" }
      ],
      current: "Current role",
      experience: [
        {
          period: "Since October 2026",
          role: "Public health nurse",
          place: "",
          current: true,
          points: []
        },
        {
          period: "November 2024 to November 2025",
          role: "Registered nurse",
          place: "Gando district hospital",
          points: [
            "District focal point for neglected tropical diseases",
            "District focal point for community-based initiatives",
            "Planned and delivered care in line with national guidelines"
          ]
        },
        {
          period: "August 2019 to November 2024",
          role: "Registered nurse, head of unit",
          place: "Koumongou rural health unit",
          points: [
            "Ran the health facility day to day",
            "Collected and analyzed data, integrated disease surveillance",
            "Responded to meningitis, measles, polio and COVID-19 outbreaks",
            "Malaria and neglected tropical disease campaigns, routine immunization"
          ]
        },
        {
          period: "September 2018 to August 2019",
          role: "Registered nurse",
          place: "Legbassito health and social center",
          points: [
            "Patient care and medication administration",
            "Follow-up of patients with diabetes and high blood pressure"
          ]
        }
      ],
      education: [
        {
          period: "2026",
          title: "Professional bachelor's degree in public health",
          place: "Public Health Training and Research Center, Lomé"
        },
        {
          period: "2016",
          title: "Professional bachelor's degree in health sciences, nursing",
          place: "National School of Medical Auxiliaries, Lomé"
        },
        {
          period: "2011",
          title: "High school diploma, mathematics and natural sciences",
          place: "Nassable High School, Dapaong"
        }
      ]
    },

    services: {
      eyebrow: "What I do",
      title: "Services",
      items: [
        {
          icon: "dashboard",
          title: "Monitoring dashboards",
          text: "I bring the month's attendance, consultations and conditions together in one table the whole team can read."
        },
        {
          icon: "pill",
          title: "Medicine stock",
          text: "I set up tracking of what comes in and goes out, with a warning before a stock-out and the quantities to order."
        },
        {
          icon: "form",
          title: "Data collection",
          text: "I prepare KoboToolbox forms and data entry sheets that health workers fill in on site, even without a network."
        },
        {
          icon: "report",
          title: "Automated reports",
          text: "Your monthly and quarterly reports come out in a few clicks, in the format your district asks for."
        },
        {
          icon: "training",
          title: "Analysis and training",
          text: "I analyze your health data and train your staff so they can run their tools on their own."
        }
      ]
    },

    tools: {
      eyebrow: "Tools",
      title: "Software I use"
    },

    projects: {
      eyebrow: "Projects",
      title: "Selected work",
      all: "See everything on GitHub",
      note: "Demo projects built with fictitious or public data. No patient data is used.",
      status: { live: "Live", soon: "Coming soon", progress: "In progress" },
      code: "View code",
      demo: "View demo",
      details: "Project details",
      soon: "Link coming soon",
      screenshotSoon: "Screenshot coming soon",
      screenshotAlt: "Project screenshot",
      problem: "Problem",
      solution: "Solution",
      result: "Result",
      tools: "Tools used",
      items: {
        maternal: {
          title: "Maternal health",
          type: "Excel dashboard",
          short:
            "An Excel workbook built from a KoboToolbox export, following 4,500 pregnant women from their first antenatal visit to delivery (fictitious data).",
          problem:
            "Antenatal and delivery data is entered on tablets, but the raw export is full of duplicates, misspelled districts and impossible values. Compiling it by hand takes hours.",
          solution:
            "The data is cleaned in Python, with every correction written to a log. The clean data feeds an Excel workbook with 11 indicators that can be filtered by district, year and age group.",
          result:
            "The district team works from a single Excel file and doesn't need Python. Indicators are color-coded against international targets, and 44 checks confirm the figures are right."
        },
        malaria: {
          title: "Malaria surveillance",
          type: "Python web app",
          short:
            "A Streamlit app tracking 22,000 fever consultations across six districts, built from a KoboToolbox export (fictitious data).",
          problem:
            "Fever consultations come in from 36 facilities. Without a proper tool, it's hard to catch a rise in cases or an RDT shortage in time.",
          solution:
            "Once the data is cleaned, the app shows surveillance indicators, a weekly epidemic threshold, how rainfall relates to cases, and RDT and ACT stock levels.",
          result:
            "The district health team opens the app in a browser, spots unusual weeks and sees supply shortages coming."
        },
        pev: {
          title: "Immunization coverage (EPI)",
          type: "Power BI dashboard",
          short:
            "A Power BI dashboard on immunization coverage and equity, built from a KoboToolbox survey of 6,000 children aged 0 to 23 months (fictitious data).",
          problem:
            "The raw KoboToolbox export contains duplicates, district names spelled 24 different ways, and impossible ages and distances. It's hard to see which districts are falling behind and which children are being missed.",
          solution:
            "The data is cleaned in Python with a log of every correction. Power Query builds a star schema, and 30 DAX measures follow WHO definitions: coverage by antigen, zero-dose children, dropout rates and the RED/REC classification.",
          result:
            "The report shows that 23.1% of children aged 12 to 23 months never received a first dose of Penta, and that three of the six districts are priorities. The share of zero-dose children ranges from 12.7% to 30.4% depending on the mother's education. The report is published online with Power BI, and 44 checks confirm every figure."
        },
        opendata: {
          title: "Public health open data",
          type: "Analysis in R or Python",
          short: "An analysis of public health indicators (WHO, DHS surveys) for Togo and neighboring countries.",
          problem: "WHO and DHS data is rich but scattered, and rarely used at the local level.",
          solution:
            "A reproducible R or Python project that imports and cleans the data, compares countries and years, and presents annotated charts.",
          result: "It will produce a documented analysis that can feed advocacy work or a program report."
        },
        report: {
          title: "One-click monthly report",
          type: "Automation in Python or R",
          short: "A script that builds a health center's monthly activity report straight from its data.",
          problem:
            "Every month, the report is rebuilt by hand. Figures get copied over, the layout redone, everything checked again. It's slow, and mistakes slip through.",
          solution:
            "A Word or PDF report template filled in automatically with Python or R, including the month's tables and charts.",
          result: "The report will be ready in minutes, always in the same format, leaving the team time to read the numbers."
        }
      }
    },

    viewer: {
      explore: "Explore the project",
      region: "Interactive viewer",
      frameTitle: "Interactive demo",
      online: "Online",
      offline: "Unavailable",
      refresh: "Reload",
      fullscreen: "Full screen",
      exitFullscreen: "Exit full screen",
      close: "Close the viewer",
      loading: "Loading the dashboard...",
      slow: "Loading is taking longer than expected. You can try again or open the demo in a new tab.",
      retry: "Try again",
      dismiss: "Hide this message",
      openNewTab: "Open in a new tab",
      blockedTitle: "This app can't be displayed here",
      blockedText: "Its host doesn't allow it to be shown inside another website. You can open it in a new tab.",
      offlineTitle: "Demo temporarily unavailable",
      offlineText: "This demo can't be reached right now. Please check back a little later.",
      configTitle: "Demo not set up",
      configText: "The address of this demo is missing or not allowed.",
      errorTitle: "The demo couldn't be loaded",
      errorText: "Check your connection and try again."
    },

    method: {
      eyebrow: "How I work",
      title: "What a project looks like",
      steps: [
        {
          icon: "chat",
          title: "Understand your needs",
          text: "We talk about your activities, your indicators and the tools you already use."
        },
        {
          icon: "clean",
          title: "Prepare the data",
          text: "I bring the files together and fix duplicates and data entry errors."
        },
        {
          icon: "build",
          title: "Build the solution",
          text: "I build the tool with you and test it on your real data."
        },
        {
          icon: "training",
          title: "Train and support",
          text: "I train your team, leave a user guide and stay available after delivery."
        }
      ]
    },

    privacy: {
      eyebrow: "Data privacy",
      title: "How I protect health data",
      intro: "As a nurse, I'm bound by professional confidentiality. I hold the data you share with me to the same rule.",
      items: [
        {
          icon: "lock",
          title: "Confidentiality",
          text: "Your data belongs to you. I don't pass it on to anyone or use it for any other project."
        },
        {
          icon: "mask",
          title: "Anonymization",
          text: "I prefer to work with data that has no names or IDs, and I can help you remove them."
        },
        {
          icon: "key",
          title: "Limited access",
          text: "Only the people who need the data can see it. I delete my copies when the project ends."
        }
      ],
      footnote:
        "Specific terms, such as a confidentiality agreement or your organization's own procedures, are agreed before we start."
    },

    contact: {
      eyebrow: "Contact",
      title: "Have a project in mind? Get in touch.",
      intro: "Tell me about your organization and what you need. I'll get back to you quickly to set up a first call.",
      location: "Dapaong, Togo",
      form: {
        name: "Your name",
        email: "Your email",
        organization: "Your organization (optional)",
        message: "Your message",
        submit: "Send message",
        sending: "Sending...",
        success: "Thanks, your message has been sent. I'll get back to you soon.",
        error: "The message couldn't be sent. You can email me directly instead.",
        mailtoInfo: "Your email app will open with the message filled in.",
        invalid: "Please enter your name, a valid email and a message of at least 10 characters.",
        spamLinks: "Your message contains too many links or some code. Please rewrite it as plain text.",
        spamWait: "Your message has just been sent. Please wait a minute before sending another one.",
        spamLimit: "You've reached today's message limit. You can email me directly instead.",
        spamDuplicate: "This message has already been sent.",
        mailSubject: "Project inquiry"
      }
    },

    offers: {
      eyebrow: "Working together",
      title: "Three kinds of projects",
      intro:
        "Every project starts with a free first conversation to understand what you need. I then send you a detailed quote.",
      items: [
        {
          icon: "form",
          tag: "To take stock",
          title: "Data review",
          text: "I go through your registers, files and reports, then give you a short note on what works and what's holding you back.",
          points: ["Review of your data collection tools", "Data quality check", "Recommendations ranked by priority"]
        },
        {
          icon: "dashboard",
          tag: "To track your activities",
          title: "Custom tool",
          text: "I build the dashboard, stock tracker or automated report your team uses every week.",
          points: ["Tested on your own data", "User guide", "Adjustments after delivery"]
        },
        {
          icon: "training",
          tag: "To make your team independent",
          title: "Training and support",
          text: "I train your staff on Excel, Power BI, KoboToolbox or on analyzing their own data.",
          points: ["Sessions matched to each person's level", "Exercises on your data", "Remote follow-up after training"]
        }
      ],
      note: "I mostly work remotely. On-site visits can be discussed depending on the project.",
      cta: "Ask for a quote"
    },

    faq: {
      eyebrow: "FAQ",
      title: "Your questions",
      items: [
        {
          q: "Do you work remotely?",
          a: "Yes. Most projects are done remotely, by email, WhatsApp and video calls. On-site visits can be discussed depending on the location and the project."
        },
        {
          q: "What software do we need?",
          a: "Usually Excel is enough. If the tool uses Power BI or a web app, I'll explain what to install, and I favor free options."
        },
        {
          q: "Do we need a good internet connection?",
          a: "No. KoboToolbox forms work offline and an Excel dashboard runs without internet. A connection is mainly needed to send the data."
        },
        {
          q: "Can you build on the tools we already use?",
          a: "Yes. I can improve an Excel file or a form you already use rather than starting from scratch."
        },
        {
          q: "How do you protect our data?",
          a: "I prefer to work with data that has no names or IDs, I limit access, and I delete my copies when the project ends. A confidentiality agreement can be signed before we start."
        },
        {
          q: "How much does a project cost, and how long does it take?",
          a: "It depends on the work involved and the state of your data. After a free first conversation, I send you a quote with the price and the timeline."
        }
      ]
    },

    sitePrivacy: {
      analyticsOn: "This site counts visits with GoatCounter, without cookies and without storing anything that could identify you. It uses no advertising cookies.",
      link: "Site privacy",
      title: "Site privacy",
      paragraphs: [
        "This site uses no advertising cookies and no audience tracking tools.",
        "Your browser only keeps three settings on your device: your chosen language, light or dark mode, and the time of your last form submissions, to limit spam. This information is never sent to me.",
        "The details you enter in the form (name, email, organization and message) are only used to reply to you. They reach me by email, possibly through the Formspree service, and are never sold or shared.",
        "To have a message you sent me deleted, write to me at the address shown in the Contact section."
      ]
    },

    footer: {
      rights: "All rights reserved.",
      langNote: "This site is available in:",
      top: "Back to top"
    }
  }
};
