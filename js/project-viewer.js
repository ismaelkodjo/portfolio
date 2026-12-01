/*
   Visualiseur interactif des projets (bouton « Explorer le projet »)
   ---------------------------------------------------------------
   Composant réutilisable, sans dépendance. Il affiche une application
   ou un tableau de bord dans le portfolio, à côté de sa présentation.

   - Un seul visualiseur ouvert à la fois : l'iframe n'est créée qu'au clic
     et elle est supprimée à la fermeture (rien ne tourne en arrière-plan).
   - Barre d'outils : nom, disponibilité, actualiser, plein écran, fermer.
   - Chargement : indicateur, délai d'attente, bouton Réessayer.
   - Sécurité : iframe en bac à sable (sandbox) avec des droits limités,
     aucun jeton dans le code, aucun contournement des refus d'intégration.

   Les projets se configurent dans js/config.js (bloc viewer de chaque projet).
*/
(function () {
  "use strict";

  // Délai au-delà duquel on prévient le visiteur que le chargement est long
  var TIMEOUT_MS = 20000;

  /* Droits accordés à l'iframe selon le type d'application.
     - allow-scripts : indispensable aux tableaux de bord (graphiques, filtres, sélecteurs).
     - allow-same-origin : l'application garde SON propre domaine (stockage, cookies).
       Comme elle est hébergée sur un autre domaine que le portfolio, elle ne peut
       pas lire ni modifier le portfolio.
     - allow-popups / allow-popups-to-escape-sandbox : ouvrir un lien dans un nouvel onglet.
     - allow-forms / allow-downloads : formulaires et exports (CSV, images).
     Jamais allow-top-navigation : l'application ne peut pas rediriger la page du portfolio. */
  var SANDBOX = {
    iframe: "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads",
    powerbi: "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads",
    // Page hébergée avec le portfolio : même domaine, donc PAS de allow-same-origin
    // (sinon la page pourrait retirer son propre bac à sable).
    internal: "allow-scripts allow-forms allow-popups allow-downloads"
  };

  // Adresses acceptées pour Power BI (URL d'intégration sécurisée de Microsoft)
  var POWERBI_HOSTS = /^https:\/\/(app\.powerbi\.com|app\.powerbigov\.us)\//i;

  function isFullscreenApi() {
    return !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  }
  function currentFullscreen() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  /* Crée un visualiseur dans l'élément mount.
     opts :
       mount       élément qui reçoit la présentation et le visualiseur
       t           fonction de traduction : t("viewer.close")
       esc         fonction qui protège le texte
       icon        fonction qui renvoie une icône SVG
       resolveUrl  fonction qui transforme un chemin relatif (type "internal")
       renderInfo  fonction(project) qui renvoie le HTML de la présentation (colonne de gauche) */
  function create(opts) {
    var mount = opts.mount, t = opts.t, esc = opts.esc, icon = opts.icon;
    var state = { project: null, title: "", frame: null, timer: null, trigger: null, fakeFull: false };

    function $(sel) { return mount.querySelector(sel); }

    function viewerUrl(p) {
      var v = p.viewer;
      if (v.type === "internal") return opts.resolveUrl ? opts.resolveUrl(v.url) : v.url;
      return v.url;
    }

    // Vérifie la configuration avant de charger quoi que ce soit
    function problem(p) {
      var v = p.viewer;
      if (!v || !v.url) return "config";
      if (v.online === false) return "offline";
      if (v.embeddable === false) return "blocked";
      if (v.type === "powerbi" && !POWERBI_HOSTS.test(v.url)) return "config";
      if (v.type !== "internal" && !/^https:\/\//i.test(v.url)) return "config";
      return "";
    }

    function openUrl(p) { return p.demo || (p.viewer && viewerUrl(p)) || "#"; }

    /* Structure du visualiseur */
    function shell(p) {
      var online = !p.viewer || p.viewer.online !== false;
      return '<div class="explorer-info">' + opts.renderInfo(p) + "</div>" +
        '<section class="viewer glass" aria-label="' + esc(t("viewer.region") + " : " + state.title) + '">' +
          '<div class="viewer-bar">' +
            '<div class="viewer-name">' +
              '<span class="viewer-dot ' + (online ? "is-online" : "is-offline") + '" aria-hidden="true"></span>' +
              "<strong>" + esc(state.title) + "</strong>" +
              '<span class="viewer-state">' + esc(t(online ? "viewer.online" : "viewer.offline")) + "</span>" +
            "</div>" +
            '<div class="viewer-tools">' +
              '<button type="button" class="viewer-btn" data-viewer="refresh" aria-label="' + esc(t("viewer.refresh")) + '" title="' + esc(t("viewer.refresh")) + '">' + icon("refresh") + "</button>" +
              '<button type="button" class="viewer-btn" data-viewer="fullscreen" aria-label="' + esc(t("viewer.fullscreen")) + '" title="' + esc(t("viewer.fullscreen")) + '">' + icon("expand") + "</button>" +
              '<button type="button" class="viewer-btn" data-viewer="close" aria-label="' + esc(t("viewer.close")) + '" title="' + esc(t("viewer.close")) + '">' + icon("close") + "</button>" +
            "</div>" +
          "</div>" +
          '<div class="viewer-stage"></div>' +
        "</section>";
    }

    function message(kind, p) {
      var item = (opts.text && opts.text(p)) || {};
      var titles = { blocked: "viewer.blockedTitle", offline: "viewer.offlineTitle", config: "viewer.configTitle", error: "viewer.errorTitle" };
      var texts = { blocked: item.viewerNote || t("viewer.blockedText"), offline: t("viewer.offlineText"), config: t("viewer.configText"), error: t("viewer.errorText") };
      var retry = kind === "error" ? '<button type="button" class="btn btn-dark btn-sm" data-viewer="retry">' + icon("refresh") + "<span>" + esc(t("viewer.retry")) + "</span></button>" : "";
      var link = p.demo ? '<a class="btn btn-light btn-sm" href="' + esc(openUrl(p)) + '" target="_blank" rel="noopener">' + icon("out") + "<span>" + esc(t("viewer.openNewTab")) + "</span></a>" : "";
      return '<div class="viewer-message" role="status">' +
        '<span class="viewer-msg-icon">' + icon(kind === "error" ? "alert" : "info") + "</span>" +
        "<h4>" + esc(t(titles[kind])) + "</h4><p>" + esc(texts[kind]) + "</p>" +
        '<div class="viewer-msg-actions">' + retry + link + "</div></div>";
    }

    function clearTimer() { if (state.timer) { clearTimeout(state.timer); state.timer = null; } }

    // Supprime l'iframe : arrête l'application et libère la mémoire
    function destroyFrame() {
      clearTimer();
      if (state.frame) {
        state.frame.onload = null;
        state.frame.src = "about:blank";
        state.frame.remove();
        state.frame = null;
      }
    }

    function load() {
      var p = state.project, stage = $(".viewer-stage");
      destroyFrame();
      var issue = problem(p);
      if (issue) { stage.innerHTML = message(issue, p); toolsEnabled(false); return; }
      toolsEnabled(true);

      var item = (opts.text && opts.text(p)) || {};
      stage.innerHTML = '<div class="viewer-loader" role="status"><span class="viewer-spinner" aria-hidden="true"></span>' +
        "<span>" + esc(t("viewer.loading")) + "</span>" +
        (item.viewerLoading ? '<small class="viewer-loader-note">' + esc(item.viewerLoading) + "</small>" : "") + "</div>" +
        '<div class="viewer-slow" hidden><p>' + esc(t("viewer.slow")) + "</p>" +
        '<div class="viewer-msg-actions"><button type="button" class="btn btn-dark btn-sm" data-viewer="retry">' + icon("refresh") + "<span>" + esc(t("viewer.retry")) + "</span></button>" +
        '<a class="btn btn-light btn-sm" href="' + esc(openUrl(p)) + '" target="_blank" rel="noopener">' + icon("out") + "<span>" + esc(t("viewer.openNewTab")) + "</span></a>" +
        '<button type="button" class="btn btn-light btn-sm" data-viewer="dismiss">' + esc(t("viewer.dismiss")) + "</button></div></div>";

      var frame = document.createElement("iframe");
      frame.className = "viewer-frame";
      frame.title = t("viewer.frameTitle") + " : " + state.title;
      frame.setAttribute("sandbox", p.viewer.sandbox || SANDBOX[p.viewer.type] || SANDBOX.iframe);
      frame.setAttribute("allow", "fullscreen");
      frame.setAttribute("allowfullscreen", "");
      frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      frame.setAttribute("loading", "eager"); // déjà chargé à la demande : on n'attend pas le défilement
      var url = viewerUrl(p);
      frame.onload = function () {
        // On ignore la page vide de départ : seul le chargement de l'application compte
        if (!state.frame || frame.getAttribute("src") !== url) return;
        clearTimer();
        var loader = $(".viewer-loader"), slow = $(".viewer-slow");
        if (loader) loader.hidden = true;
        if (slow) slow.hidden = true;
        stage.classList.add("is-loaded");
      };
      state.frame = frame;
      frame.setAttribute("src", url); // adresse fixée avant l'insertion : un seul chargement
      stage.appendChild(frame);

      // Après le délai, on garde l'application (elle peut finir de charger)
      // et on propose de réessayer ou de l'ouvrir ailleurs.
      state.timer = setTimeout(function () {
        var slow = $(".viewer-slow"), loader = $(".viewer-loader");
        if (loader) loader.hidden = true;
        if (slow) slow.hidden = false;
      }, p.viewer.timeout || TIMEOUT_MS);
    }

    function toolsEnabled(on) {
      ["refresh", "fullscreen"].forEach(function (k) {
        var b = $('[data-viewer="' + k + '"]');
        if (b) b.disabled = !on;
      });
    }

    /* Plein écran : API du navigateur, ou mode « plein cadre » si elle n'existe pas (iPhone) */
    function toggleFullscreen() {
      var el = $(".viewer");
      if (!el) return;
      if (isFullscreenApi()) {
        if (currentFullscreen()) {
          (document.exitFullscreen || document.webkitExitFullscreen).call(document);
        } else {
          var req = el.requestFullscreen || el.webkitRequestFullscreen;
          var r = req.call(el);
          if (r && r.catch) r.catch(function () { setFakeFull(!state.fakeFull); });
        }
      } else {
        setFakeFull(!state.fakeFull);
      }
    }

    function setFakeFull(on) {
      state.fakeFull = on;
      var el = $(".viewer");
      if (el) el.classList.toggle("is-fullscreen", on);
      document.body.classList.toggle("viewer-full-open", on);
      updateFullscreenButton();
    }

    function updateFullscreenButton() {
      var b = $('[data-viewer="fullscreen"]');
      if (!b) return;
      var on = state.fakeFull || (currentFullscreen() && currentFullscreen() === $(".viewer"));
      var label = t(on ? "viewer.exitFullscreen" : "viewer.fullscreen");
      b.setAttribute("aria-label", label);
      b.title = label;
      b.innerHTML = icon(on ? "shrink" : "expand");
    }

    function open(project, title, trigger) {
      if (state.project && state.project.id === project.id && !mount.hidden) {
        $(".viewer").scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      close(true);
      state.project = project;
      state.title = title;
      state.trigger = trigger || null;
      mount.innerHTML = shell(project);
      mount.hidden = false;
      mount.classList.add("is-open");
      load();
      mount.scrollIntoView({ behavior: "smooth", block: "start" });
      var first = $('[data-viewer="close"]');
      if (first) first.focus({ preventScroll: true });
    }

    function close(silent) {
      if (!state.project) return;
      if (currentFullscreen()) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); }
      if (state.fakeFull) setFakeFull(false);
      destroyFrame();
      mount.innerHTML = "";
      mount.hidden = true;
      mount.classList.remove("is-open");
      var back = state.trigger;
      state.project = null;
      state.trigger = null;
      if (!silent && back && document.body.contains(back)) back.focus();
    }

    mount.addEventListener("click", function (e) {
      var b = e.target.closest("[data-viewer]");
      if (!b) return;
      var action = b.getAttribute("data-viewer");
      if (action === "close") close(false);
      else if (action === "refresh" || action === "retry") load();
      else if (action === "fullscreen") toggleFullscreen();
      else if (action === "dismiss") { var slow = $(".viewer-slow"); if (slow) slow.hidden = true; }
    });

    document.addEventListener("fullscreenchange", updateFullscreenButton);
    document.addEventListener("webkitfullscreenchange", updateFullscreenButton);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && state.fakeFull) setFakeFull(false);
    });

    return {
      open: open,
      close: function () { close(false); },
      isOpen: function () { return !!state.project; }
    };
  }

  window.ProjectViewer = { create: create, SANDBOX: SANDBOX };
})();
