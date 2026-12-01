/*
   Fonctionnement du site
   Vous n'avez normalement pas besoin de modifier ce fichier.
   Vos textes sont dans js/translations.js, vos infos dans js/config.js.
*/
(function () {
  "use strict";

  var CONFIG = window.SITE_CONFIG;
  var T = window.TRANSLATIONS;
  var LANGS = ["fr", "en"];
  var STORAGE_KEY = "site-lang";
  var currentLang = "fr";
  var openProjectId = null;
  var started = false;

  // Page française (racine) ou anglaise (dossier en/) : voir tools/build-pages.js
  var PAGE_LANG = document.documentElement.getAttribute("data-page-lang") || "fr";
  var ROOT = document.documentElement.getAttribute("data-root") || "";

  // Chemin d'un fichier du site, valable depuis la page française comme depuis la page anglaise
  function asset(p) {
    return /^(https?:|data:|\/|#)/.test(p) ? p : ROOT + p;
  }

  // Adresse de la page dans une langue donnée
  function pageUrl(lang) {
    return lang === "en" ? ROOT + "en/" : (ROOT || "./");
  }

  /* Petits utilitaires */

  // Lit une clé comme "hero.title" dans la langue en cours
  function t(path) {
    return path.split(".").reduce(function (obj, key) {
      return obj && obj[key] !== undefined ? obj[key] : undefined;
    }, T[currentLang]);
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  // Protège le texte avant de l'insérer dans la page
  function esc(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Icône en couleur (fichier SVG dans assets/icons)
  function colorIcon(name) {
    return '<img src="' + asset("assets/icons/" + name + ".svg") + '" alt="" width="28" height="28" loading="lazy" decoding="async">';
  }

  // Logo d'un outil, ou carré avec ses initiales s'il n'a pas de logo
  function toolMark(x) {
    return x.logo
      ? '<span class="tool-mark has-logo"><img src="' + esc(asset("assets/icons/" + x.logo)) + '" alt="" width="30" height="30" loading="lazy"></span>'
      : '<span class="tool-mark" style="background:' + esc(x.color) + '">' + esc(x.mark) + "</span>";
  }

  function icon(name) {
    return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  }

  function storageGet() { try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; } }
  function storageSet(v) { try { localStorage.setItem(STORAGE_KEY, v); } catch (e) { /* navigation privée */ } }

  /* Langue souhaitée par le visiteur
     1. paramètre ?lang=en dans l'adresse (anciens liens)
     2. choix déjà fait par le visiteur
     3. langue du navigateur, seulement à la première visite de la page française
     Les robots (Google, WhatsApp, LinkedIn...) restent sur la page demandée :
     chaque langue a sa propre adresse et Google doit pouvoir lire les deux. */
  function wantedLang() {
    var param = new URLSearchParams(window.location.search).get("lang");
    if (LANGS.indexOf(param) !== -1) return param;
    var saved = storageGet();
    if (LANGS.indexOf(saved) !== -1) return saved;
    if (/bot|crawl|spider|slurp|google|bing|yandex|facebookexternalhit|whatsapp|linkedin|lighthouse/i.test(navigator.userAgent)) return PAGE_LANG;
    // Un lien direct vers la page anglaise reste en anglais
    if (PAGE_LANG === "en") return "en";
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || "fr";
    return nav.toLowerCase().indexOf("en") === 0 ? "en" : "fr";
  }

  /* Informations personnelles (config.js) */
  function applyConfig() {
    $all("[data-config]").forEach(function (el) { el.textContent = CONFIG[el.dataset.config]; });
    $all("[data-config-src]").forEach(function (el) { el.src = asset(CONFIG[el.dataset.configSrc]); });
    $all("[data-config-srcset]").forEach(function (el) { el.srcset = asset(CONFIG[el.dataset.configSrcset]); });

    var links = {
      email: { href: "mailto:" + CONFIG.email, text: CONFIG.email },
      whatsapp: { href: "https://wa.me/" + CONFIG.whatsapp, text: CONFIG.whatsappDisplay },
      linkedin: { href: CONFIG.linkedin, text: CONFIG.linkedin.replace(/^https?:\/\/(www\.)?/, "") },
      github: { href: CONFIG.github, text: "GitHub" }
    };
    $all("[data-link]").forEach(function (el) {
      var l = links[el.dataset.link];
      if (!l) return;
      el.href = l.href;
      if (!el.hasAttribute("data-icon-only")) el.textContent = l.text;
    });

    // Outils : ligne de l'accueil et grille de la section Outils
    // L'accueil montre les 5 premiers outils qui ont un logo
    $("#hero-tools").innerHTML = CONFIG.tools.filter(function (x) { return x.logo; }).slice(0, 5).map(function (x) {
      return '<li><img src="' + esc(asset("assets/icons/" + x.logo)) + '" alt="" width="20" height="20">' + esc(x.label) + "</li>";
    }).join("");
    $("#tools-list").innerHTML = CONFIG.tools.map(function (x) {
      return '<li class="tool">' + toolMark(x) + "<span>" + esc(x.label) + "</span></li>";
    }).join("");

    $("#year").textContent = new Date().getFullYear();
  }

  /* Textes simples (attributs data-i18n) */
  function applyStaticTexts() {
    $all("[data-i18n]").forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    $all("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
    $all("[data-i18n-placeholder]").forEach(function (el) { el.placeholder = t(el.dataset.i18nPlaceholder); });
    $all("[data-i18n-alt]").forEach(function (el) { el.alt = t(el.dataset.i18nAlt); });
    $all("[data-i18n-list]").forEach(function (el) {
      el.innerHTML = t(el.dataset.i18nList).map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("");
    });
  }

  /* Balises <head> : langue, titre, description, partage */
  function applyMeta() {
    document.documentElement.lang = currentLang;
    document.title = t("meta.title");
    var set = function (sel, val) { var m = $(sel); if (m) m.setAttribute("content", val); };
    set('meta[name="description"]', t("meta.description"));
    set('meta[property="og:title"]', t("meta.title"));
    set('meta[property="og:description"]', t("meta.description"));
    set('meta[property="og:locale"]', currentLang === "fr" ? "fr_FR" : "en_US");
    set('meta[property="og:locale:alternate"]', currentLang === "fr" ? "en_US" : "fr_FR");
  }

  /* Sections construites à partir des traductions */
  function renderStats() {
    $("#about-stats").innerHTML = t("about.stats").map(function (s) {
      return '<li class="glass"><strong>' + esc(s.value) + "</strong><span>" + esc(s.label) + "</span></li>";
    }).join("");
  }

  function renderJourney() {
    $("#journey-experience").innerHTML = t("journey.experience").map(function (x) {
      return '<li class="glass' + (x.current ? " is-current" : "") + '">' +
        '<p class="period">' + esc(x.period) +
          (x.current ? ' <span class="current-tag">' + esc(t("journey.current")) + "</span>" : "") + "</p>" +
        "<h4>" + esc(x.role) + "</h4>" +
        (x.place ? '<p class="place">' + esc(x.place) + "</p>" : "") +
        (x.points && x.points.length
          ? '<ul class="points">' + x.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>"
          : "") +
        "</li>";
    }).join("");
    $("#journey-education").innerHTML = t("journey.education").map(function (x) {
      return '<li class="glass"><span class="year">' + esc(x.period) + "</span><div><h4>" + esc(x.title) +
        '</h4><p class="place">' + esc(x.place) + "</p></div></li>";
    }).join("");
  }

  function renderServices() {
    $("#services-list").innerHTML = t("services.items").map(function (s, i) {
      return '<article class="glass service reveal">' +
        '<span class="tile">' + colorIcon(s.icon) + "</span>" +
        "<h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></article>";
    }).join("");
  }

  // Bouton lien : actif s'il y a une adresse, désactivé sinon
  function linkButton(url, label, iconName, cls) {
    if (url) {
      return '<a class="btn ' + cls + '" href="' + esc(url) + '" target="_blank" rel="noopener">' +
        icon(iconName) + "<span>" + esc(label) + '</span><span class="sr-only"> ' + esc(t("a11y.newTab")) + "</span></a>";
    }
    return '<span class="btn ' + cls + '" role="link" aria-disabled="true" title="' + esc(t("projects.soon")) + '">' +
      icon(iconName) + "<span>" + esc(label) + "</span></span>";
  }

  function mediaHtml(p, text, eager) {
    return p.image
      ? '<img src="' + esc(asset(p.image)) + '" alt="' + esc(t("projects.screenshotAlt") + " : " + text.title) +
        '" width="800" height="500" ' + (eager ? "" : 'loading="lazy" ') + 'decoding="async">'
      : '<div class="media-placeholder">' + icon("image") + "<span>" + esc(t("projects.screenshotSoon")) + "</span></div>";
  }

  // Bouton « Explorer le projet » (seulement si le projet a un bloc viewer dans config.js)
  function exploreButton(p) {
    if (!p.viewer) return "";
    return '<button type="button" class="btn btn-dark btn-sm" data-explore="' + esc(p.id) + '">' +
      icon("explore") + "<span>" + esc(t("viewer.explore")) + "</span></button>";
  }

  function badgesHtml(tools) {
    return '<ul class="chips">' + tools.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
  }

  function renderProjects() {
    $("#projects-list").innerHTML = CONFIG.projects.filter(function (p) { return !p.hidden; }).map(function (p) {
      var text = t("projects.items." + p.id);
      if (!text) return "";
      return '<article class="project reveal">' +
        '<div class="project-media">' + mediaHtml(p, text) +
          '<span class="status status-' + p.status + '">' + esc(t("projects.status." + p.status)) + "</span></div>" +
        '<div class="project-body glass">' +
          '<div class="project-top"><div><h3>' + esc(text.title) + '</h3><p class="project-type">' + esc(text.type) + "</p></div>" +
            '<button type="button" class="round-btn" data-project="' + esc(p.id) + '" aria-label="' +
              esc(t("projects.details") + " : " + text.title) + '">' + icon("out") + "</button></div>" +
          '<p class="project-short">' + esc(text.short) + "</p>" +
          badgesHtml(p.tools) +
          '<div class="project-actions">' +
            exploreButton(p) +
            linkButton(p.demo, t("projects.demo"), "out", (p.viewer ? "btn-light" : "btn-dark") + " btn-sm") +
            linkButton(p.code, t("projects.code"), "code", "btn-light btn-sm") +
          "</div></div></article>";
    }).join("");
  }

  function renderMethod() {
    $("#method-list").innerHTML = t("method.steps").map(function (s, i) {
      return '<li class="glass step reveal">' +
        '<div class="step-top"><span class="tile">' + colorIcon(s.icon) + '</span><span class="step-num">0' + (i + 1) + "</span></div>" +
        "<h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></li>";
    }).join("");
  }

  function renderOffers() {
    $("#offers-list").innerHTML = t("offers.items").map(function (o, i) {
      return '<article class="glass offer reveal">' +
        '<span class="tile">' + colorIcon(o.icon) + "</span>" +
        '<p class="offer-tag">' + esc(o.tag) + "</p>" +
        "<h3>" + esc(o.title) + "</h3><p>" + esc(o.text) + "</p>" +
        '<ul class="offer-points">' + o.points.map(function (pt) {
          return "<li>" + icon("check") + "<span>" + esc(pt) + "</span></li>";
        }).join("") + "</ul></article>";
    }).join("");
  }

  function renderFaq() {
    $("#faq-list").innerHTML = t("faq.items").map(function (x) {
      return '<details class="faq-item glass reveal"><summary><span>' + esc(x.q) + "</span>" + icon("plus") +
        "</summary><p>" + esc(x.a) + "</p></details>";
    }).join("");
  }

  function renderSitePrivacy() {
    var paragraphs = t("sitePrivacy.paragraphs").slice();
    if (CONFIG.goatcounter) paragraphs[0] = t("sitePrivacy.analyticsOn");
    $("#site-privacy-text").innerHTML = paragraphs.map(function (p) {
      return "<p>" + esc(p) + "</p>";
    }).join("");
    var cv = $("#cv-link");
    if (cv && CONFIG.cv) cv.href = asset(CONFIG.cv[currentLang] || CONFIG.cv.fr);
  }

  function renderPrivacy() {
    $("#privacy-list").innerHTML = t("privacy.items").map(function (s) {
      return '<li class="glass reveal"><span class="tile">' + colorIcon(s.icon) + "</span><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></li>";
    }).join("");
  }

  /* Fenêtre de détail : problème, solution, résultat */
  var modal = $("#project-modal");
  var lastFocus = null;

  function fillModal(id) {
    var p = CONFIG.projects.filter(function (x) { return x.id === id; })[0];
    var text = t("projects.items." + id);
    if (!p || !text) return;
    $("#modal-content").innerHTML =
      '<p class="eyebrow">' + esc(text.type) + "</p>" +
      '<h2 id="modal-title">' + esc(text.title) + "</h2>" +
      (p.image ? mediaHtml(p, text, true) : "") +
      '<ol class="psr">' +
        "<li><h3>" + esc(t("projects.problem")) + "</h3><p>" + esc(text.problem) + "</p></li>" +
        "<li><h3>" + esc(t("projects.solution")) + "</h3><p>" + esc(text.solution) + "</p></li>" +
        "<li><h3>" + esc(t("projects.result")) + "</h3><p>" + esc(text.result) + "</p></li>" +
      "</ol>" +
      '<p class="mini-title">' + esc(t("projects.tools")) + "</p>" + badgesHtml(p.tools) +
      '<div class="project-actions">' +
        exploreButton(p) +
        linkButton(p.demo, t("projects.demo"), "out", (p.viewer ? "btn-light" : "btn-dark") + " btn-sm") +
        linkButton(p.code, t("projects.code"), "code", "btn-light btn-sm") +
      "</div>";
  }

  function openModal(id) {
    lastFocus = document.activeElement;
    openProjectId = id;
    fillModal(id);
    if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
    document.body.classList.add("modal-open");
    $(".modal-close", modal).focus();
  }

  function closeModal() {
    if (typeof modal.close === "function") modal.close(); else modal.removeAttribute("open");
  }

  modal.addEventListener("close", function () {
    openProjectId = null;
    document.body.classList.remove("modal-open");
    if (lastFocus) lastFocus.focus();
  });
  /* Fenêtre "Confidentialité du site" */
  var privacyModal = $("#privacy-modal");
  var privacyFocus = null;
  document.addEventListener("click", function (e) {
    if (!e.target.closest("[data-open-privacy]")) return;
    privacyFocus = document.activeElement;
    if (typeof privacyModal.showModal === "function") privacyModal.showModal(); else privacyModal.setAttribute("open", "");
    document.body.classList.add("modal-open");
    $(".modal-close", privacyModal).focus();
  });
  privacyModal.addEventListener("click", function (e) {
    if (e.target === privacyModal || e.target.closest("[data-close]")) {
      if (typeof privacyModal.close === "function") privacyModal.close(); else privacyModal.removeAttribute("open");
    }
  });
  privacyModal.addEventListener("close", function () {
    document.body.classList.remove("modal-open");
    if (privacyFocus) privacyFocus.focus();
  });

  modal.addEventListener("click", function (e) {
    if (e.target === modal || e.target.closest("[data-close]")) closeModal();
  });
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-project]");
    if (btn) openModal(btn.dataset.project);
  });

  /* Visualiseur interactif (js/project-viewer.js)
     La présentation du projet s'affiche à gauche, l'application à droite. */
  var viewer = window.ProjectViewer && $("#project-explorer") ? window.ProjectViewer.create({
    mount: $("#project-explorer"),
    t: t,
    esc: esc,
    icon: icon,
    resolveUrl: asset,
    text: function (p) { return t("projects.items." + p.id); },
    renderInfo: function (p) {
      var text = t("projects.items." + p.id);
      return '<div class="glass explorer-card">' +
        '<p class="eyebrow">' + esc(text.type) + "</p>" +
        "<h3>" + esc(text.title) + "</h3>" +
        '<p class="project-short">' + esc(text.short) + "</p>" +
        '<ol class="psr psr-compact">' +
          "<li><h4>" + esc(t("projects.problem")) + "</h4><p>" + esc(text.problem) + "</p></li>" +
          "<li><h4>" + esc(t("projects.solution")) + "</h4><p>" + esc(text.solution) + "</p></li>" +
          "<li><h4>" + esc(t("projects.result")) + "</h4><p>" + esc(text.result) + "</p></li>" +
        "</ol>" +
        badgesHtml(p.tools) +
        '<div class="project-actions">' +
          linkButton(p.demo, t("projects.demo"), "out", "btn-light btn-sm") +
          linkButton(p.code, t("projects.code"), "code", "btn-light btn-sm") +
        "</div></div>";
    }
  }) : null;

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-explore]");
    if (!btn || !viewer) return;
    var p = CONFIG.projects.filter(function (x) { return x.id === btn.dataset.explore; })[0];
    if (!p) return;
    // Depuis la fenêtre de détail, on la ferme et on revient au bouton de la carte
    var trigger = btn;
    if (modal.open) {
      closeModal();
      trigger = $('#projects-list [data-explore="' + p.id + '"]') || btn;
    }
    viewer.open(p, t("projects.items." + p.id).title, trigger);
  });

  /* Changement de langue */
  function setLang(lang, remember) {
    if (LANGS.indexOf(lang) === -1) lang = "fr";
    currentLang = lang;
    if (remember) storageSet(lang);

    applyMeta();
    applyStaticTexts();
    renderStats();
    renderJourney();
    renderServices();
    renderProjects();
    renderMethod();
    renderPrivacy();
    renderOffers();
    renderFaq();
    renderSitePrivacy();
    if (openProjectId) fillModal(openProjectId);

    $all("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    if (typeof updateThemeButton === "function" && themeBtn) updateThemeButton();
    // Après un changement de langue, les cartes recréées s'affichent directement
    if (started) $all(".reveal").forEach(function (el) { el.classList.add("visible"); });
  }

  // Chaque langue a sa propre page : on y va en gardant la section affichée
  $all("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      var lang = b.dataset.lang;
      storageSet(lang);
      if (lang !== PAGE_LANG) window.location.href = pageUrl(lang) + window.location.hash;
    });
  });

  /* Menu mobile */
  var nav = $("#main-nav");
  var toggle = $(".menu-toggle");

  function setMenu(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", t(open ? "a11y.closeMenu" : "a11y.menu"));
    toggle.querySelector("use").setAttribute("href", open ? "#i-close" : "#i-menu");
  }
  toggle.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); toggle.focus(); }
  });

  /* Lien actif dans le menu */
  if ("IntersectionObserver" in window) {
    var navLinks = $all('.main-nav a[href^="#"]');
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.classList.contains("hero") ? "top" : entry.target.id;
        navLinks.forEach(function (a) {
          var on = a.getAttribute("href") === "#" + id;
          a.classList.toggle("active", on);
          if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    [".hero", "#services", "#projects", "#about", "#journey", "#contact"].forEach(function (s) { var el = $(s); if (el) spy.observe(el); });
  }

  /* Apparition douce au défilement */
  var revealObserver = "IntersectionObserver" in window
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add("visible"); revealObserver.unobserve(entry.target); }
        });
      }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" })
    : null;

  function observeReveal() {
    $all(".reveal:not(.visible)").forEach(function (el) {
      if (!revealObserver) { el.classList.add("visible"); return; }
      var index = Array.prototype.indexOf.call(el.parentElement.children, el);
      el.style.transitionDelay = Math.min(index, 4) * 70 + "ms";
      revealObserver.observe(el);
    });
  }

  /* Formulaire de contact
     Avec Formspree (config.formspreeEndpoint) : envoi direct.
     Sans Formspree : la messagerie du visiteur s'ouvre avec le message prérempli. */
  var form = $("#contact-form");
  var statusEl = $("#form-status");

  function setStatus(msg, type) {
    statusEl.textContent = msg;
    statusEl.className = "form-status" + (type ? " " + type : "");
  }

  /* Anti-spam
     Plusieurs protections invisibles pour les visiteurs :
     1. champ piège caché (_gotcha) : un robot le remplit, un humain ne le voit pas ;
     2. délai minimum : un envoi moins de 4 secondes après l'arrivée sur la page est refusé ;
     3. interaction réelle : il faut avoir tapé au clavier ou touché l'écran dans le formulaire ;
     4. contenu : pas plus de 2 liens, pas de code HTML, pas de lien dans le nom ;
     5. limite d'envoi : 1 message par minute et 5 par jour depuis le même navigateur ;
     6. pas de double envoi du même message.
     Quand un robot est détecté (1, 2 ou 3), on affiche un faux succès pour ne pas l'aider. */
  var ANTISPAM = {
    minSeconds: 4,
    maxLinks: 2,
    minMessageLength: 10,
    waitSeconds: 60,
    maxPerDay: 5
  };
  var SENT_KEY = "contact-sent";
  var pageOpenedAt = Date.now();
  var humanTouched = false;

  ["keydown", "pointerdown", "touchstart", "paste"].forEach(function (type) {
    form.addEventListener(type, function () { humanTouched = true; }, { passive: true });
  });

  function readSent() {
    try { return JSON.parse(localStorage.getItem(SENT_KEY)) || { times: [], last: "" }; }
    catch (e) { return { times: [], last: "" }; }
  }

  function rememberSent(fingerprint) {
    var sent = readSent();
    var dayAgo = Date.now() - 864e5;
    sent.times = sent.times.filter(function (x) { return x > dayAgo; }).concat(Date.now());
    sent.last = fingerprint;
    try { localStorage.setItem(SENT_KEY, JSON.stringify(sent)); } catch (e) { /* navigation privée */ }
  }

  function countLinks(text) {
    return (text.match(/(https?:\/\/|www\.)\S+/gi) || []).length;
  }

  // Renvoie "bot", un message d'erreur à afficher, ou "" si tout va bien
  function spamCheck(data) {
    if (form._gotcha.value) return "bot";
    if ((Date.now() - pageOpenedAt) / 1000 < ANTISPAM.minSeconds) return "bot";
    if (!humanTouched) return "bot";

    if (countLinks(data.message) > ANTISPAM.maxLinks || /<[a-z][\s\S]*>|\[url/i.test(data.message)) return t("contact.form.spamLinks");
    if (countLinks(data.name) > 0 || countLinks(data.organization) > 0) return t("contact.form.spamLinks");

    var sent = readSent();
    var now = Date.now();
    var recent = sent.times.filter(function (x) { return x > now - 864e5; });
    if (recent.length && now - recent[recent.length - 1] < ANTISPAM.waitSeconds * 1000) return t("contact.form.spamWait");
    if (recent.length >= ANTISPAM.maxPerDay) return t("contact.form.spamLimit");
    if (sent.last && sent.last === fingerprintOf(data)) return t("contact.form.spamDuplicate");
    return "";
  }

  function fingerprintOf(data) {
    return (data.email + "|" + data.message).toLowerCase().replace(/\s+/g, " ").slice(0, 300);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      organization: form.organization.value.trim(),
      message: form.message.value.trim()
    };

    var invalid = [];
    if (!data.name) invalid.push(form.name);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) invalid.push(form.email);
    if (data.message.length < ANTISPAM.minMessageLength) invalid.push(form.message);
    [form.name, form.email, form.message].forEach(function (f) { f.setAttribute("aria-invalid", String(invalid.indexOf(f) !== -1)); });
    if (invalid.length) { setStatus(t("contact.form.invalid"), "err"); invalid[0].focus(); return; }

    var spam = spamCheck(data);
    if (spam === "bot") { form.reset(); setStatus(t("contact.form.success"), "ok"); return; }
    if (spam) { setStatus(spam, "err"); return; }
    rememberSent(fingerprintOf(data));

    if (!CONFIG.formspreeEndpoint) {
      var subject = t("contact.form.mailSubject") + (data.organization ? " (" + data.organization + ")" : "");
      var body = data.message + "\n\n" + data.name + (data.organization ? ", " + data.organization : "") + "\n" + data.email;
      setStatus(t("contact.form.mailtoInfo"), "ok");
      window.location.href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      return;
    }

    var btn = form.querySelector('[type="submit"]');
    btn.disabled = true;
    setStatus(t("contact.form.sending"));
    fetch(CONFIG.formspreeEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      // _subject : objet de l'email que vous recevez ; email : permet de répondre directement au visiteur
      body: JSON.stringify(Object.assign({
        _subject: t("contact.form.mailSubject") + " : " + data.name + (data.organization ? " (" + data.organization + ")" : ""),
        _language: currentLang
      }, data))
    })
      .then(function (res) {
        if (!res.ok) throw new Error(res.status);
        form.reset();
        humanTouched = false;
        setStatus(t("contact.form.success"), "ok");
      })
      .catch(function () {
        // L'envoi a échoué : on ne compte pas ce message dans la limite
        var sent = readSent();
        sent.times.pop();
        sent.last = "";
        try { localStorage.setItem(SENT_KEY, JSON.stringify(sent)); } catch (err) { /* rien */ }
        setStatus(t("contact.form.error"), "err");
      })
      .then(function () { btn.disabled = false; });
  });

  /* Thème clair ou sombre
     Le choix du visiteur est gardé dans le navigateur.
     Sans choix, le site suit le réglage de l'appareil. */
  var THEME_KEY = "site-theme";
  var themeBtn = $("#theme-toggle");
  var themeColor = $('meta[name="theme-color"]');

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme, remember) {
    document.documentElement.setAttribute("data-theme", theme);
    if (remember) { try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* navigation privée */ } }
    updateThemeButton();
  }

  function updateThemeButton() {
    var dark = currentTheme() === "dark";
    themeBtn.setAttribute("aria-label", t(dark ? "a11y.toLight" : "a11y.toDark"));
    themeBtn.setAttribute("title", t(dark ? "a11y.toLight" : "a11y.toDark"));
    themeBtn.setAttribute("aria-pressed", String(dark));
    if (themeColor) themeColor.setAttribute("content", dark ? "#282a36" : "#0f5e63");
  }

  themeBtn.addEventListener("click", function () {
    applyTheme(currentTheme() === "dark" ? "light" : "dark", true);
  });

  // Si le visiteur n'a rien choisi, on suit les changements de réglage de l'appareil
  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var onSystemChange = function (e) {
      var saved = null;
      try { saved = localStorage.getItem(THEME_KEY); } catch (err) { /* rien */ }
      if (!saved) applyTheme(e.matches ? "dark" : "light", false);
    };
    if (mq.addEventListener) mq.addEventListener("change", onSystemChange); else if (mq.addListener) mq.addListener(onSystemChange);
  }

  /* Démarrage */
  // Si le visiteur veut l'autre langue, on l'envoie sur la bonne page
  var wanted = wantedLang();
  if (wanted !== PAGE_LANG) {
    storageSet(wanted);
    window.location.replace(pageUrl(wanted) + window.location.hash);
    return;
  }

  // Compteur de visites (seulement s'il est activé dans config.js)
  if (CONFIG.goatcounter) {
    var gc = document.createElement("script");
    gc.async = true;
    gc.src = "https://gc.zgo.at/count.js";
    gc.setAttribute("data-goatcounter", CONFIG.goatcounter);
    document.body.appendChild(gc);
  }

  applyConfig();
  setLang(PAGE_LANG, false);
  observeReveal();
  started = true;
})();
