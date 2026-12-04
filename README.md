# Portfolio de Nanliebe SAKPANI

Site portfolio bilingue (français et anglais) en HTML, CSS et JavaScript, sans étape de compilation.

## Voir le site sur votre ordinateur

```
python -m http.server 8090
```

Puis ouvrir http://localhost:8090

## Quoi modifier, et où

| Quoi | Fichier |
|---|---|
| Nom, email, WhatsApp, LinkedIn, GitHub, photo | `js/config.js`, en haut du fichier |
| Liste des logiciels affichés | `js/config.js`, partie `tools` |
| Projets : liens, statut, captures, badges, visualiseur | `js/config.js`, partie `projects` |
| Tous les textes en français et en anglais | `js/translations.js`, bloc `fr` puis bloc `en` |
| Textes des projets (problème, solution, résultat) | `js/translations.js`, partie `projects.items` |
| Formulaire de contact (Formspree) | `js/config.js`, ligne `formspreeEndpoint` |
| Réglages anti-spam (délai, liens, limite par jour) | `js/main.js`, bloc `ANTISPAM` |
| Couleurs | `css/styles.css`, variables `:root` |
| Icônes et logos (fichiers SVG) | `assets/icons/` ; le nom d'icône des services, étapes et engagements est le champ `icon` dans `js/translations.js` |
| Titre et description (Google, partages) | `js/translations.js`, partie `meta`, puis `node tools/build-pages.js` |
| Adresse du site, compteur de visites | `js/config.js`, lignes `siteUrl` et `goatcounter` |

### Ajouter un projet

1. Dans `js/config.js`, ajoutez un bloc dans `projects` avec un nouvel `id`, par exemple `"vaccination"`.
2. Dans `js/translations.js`, ajoutez `projects.items.vaccination` dans `fr` et dans `en`, avec les mêmes champs que les autres projets.
3. Placez la capture d'écran dans `assets/img/projects/` (format WebP, environ 800 px de large).

## Visualiseur interactif (« Explorer le projet »)

Le bouton « Explorer le projet » ouvre l'application ou le tableau de bord directement dans le portfolio :
présentation du projet à gauche (environ 40 %), application à droite (environ 60 %), l'une sous l'autre
sur tablette et téléphone. Barre d'outils : disponibilité, Actualiser, Plein écran, Fermer.

Le composant est dans `js/project-viewer.js`. Pour ajouter un tableau de bord, il suffit d'ajouter un bloc
`viewer` au projet dans `js/config.js` :

```
viewer: {
  type: "iframe",        // "iframe", "powerbi" ou "internal"
  url: "https://...",    // adresse affichée dans le visualiseur
  online: true,          // false : la démo est signalée indisponible
  embeddable: true       // false : l'hébergeur interdit l'affichage dans un autre site
}
```

- `iframe` : application web hébergée ailleurs (GitHub Pages, Django, Streamlit...).
- `powerbi` : URL d'intégration sécurisée de Power BI (`https://app.powerbi.com/...`). Aucun jeton ni secret
  dans le code du site. N'utilisez pas « Publier sur le web » pour des données privées.
- `internal` : page hébergée avec le portfolio (chemin relatif, par exemple `demos/mon-outil/`).

L'application est chargée seulement au clic, une seule à la fois, dans un bac à sable (`sandbox`) aux droits
limités. Elle est supprimée à la fermeture. Si l'hébergeur interdit l'affichage dans un autre site, mettez
`embeddable: false` : le visualiseur l'explique et propose « Ouvrir dans un nouvel onglet ». C'est le cas des
applications hébergées sur Streamlit Cloud : l'application paludisme utilise donc sa version web légère publiée
sur GitHub Pages (`/web/`), qui s'ouvre en quelques secondes. Pour une application lente à démarrer, ajoutez
`timeout` (en millisecondes).

## Mettre à jour le CV

Les CV en ligne depuis le 4 décembre 2026 ont été préparés à part : pour les changer, remplacez les deux PDF de
`assets/cv/` en gardant les mêmes noms. La méthode ci-dessous produit l'ancienne mise en page et les écraserait.

Les CV PDF (`assets/cv/`) sont générés à partir des textes du site (parcours, profil, projets).
Après une modification dans `js/translations.js` ou `js/config.js` :

```
node tools/cv/build-cv.js
```

Ouvrez ensuite `tools/cv/cv-fr.html` et `tools/cv/cv-en.html` dans Chrome ou Edge, faites Imprimer, choisissez « Enregistrer au format PDF », sans en-têtes ni pieds de page, et remplacez les fichiers de `assets/cv/`. Supprimez ensuite les deux pages HTML.

## Recevoir les messages du formulaire (Formspree)

Sans réglage, le bouton « Envoyer » ouvre la messagerie du visiteur. Pour recevoir les messages directement :

1. Créez un compte gratuit sur https://formspree.io avec l'adresse où vous voulez recevoir les messages.
2. Créez un formulaire (« New form »). Formspree vous donne une adresse du type `https://formspree.io/f/abcdwxyz`.
3. Collez cette adresse dans `js/config.js`, ligne `formspreeEndpoint`.
4. Dans les réglages du formulaire sur Formspree, ajoutez l'adresse de votre site en ligne dans la liste des domaines autorisés et laissez le filtre anti-spam activé.
5. Envoyez-vous un message de test depuis le site en ligne : Formspree demande de confirmer le premier envoi par email.

## Page anglaise, Google et aperçu des partages

Le site a deux adresses : la page française à la racine et la page anglaise dans `en/`.
La page anglaise est générée à partir de `index.html`. Après toute modification de `index.html`,
du titre ou de la description (`meta` dans `js/translations.js`) ou de `siteUrl` dans `js/config.js`, lancez :

```
node tools/build-pages.js
```

Ce script met à jour le bloc SEO de `index.html` (titre, description, versions linguistiques, aperçu de partage,
données structurées pour Google), recrée `en/index.html`, `sitemap.xml` et `robots.txt`.
Ne modifiez jamais `en/index.html` à la main : vos changements seraient effacés.

Une fois le site en ligne :

1. Ajoutez-le à Google Search Console (https://search.google.com/search-console), propriété de type « Préfixe d'URL »
   avec l'adresse du site, et validez avec la méthode « Balise HTML » ou « Fichier HTML ».
2. Dans Search Console, menu Sitemaps, envoyez `sitemap.xml`.
3. Sur Vercel, `robots.txt` et `sitemap.xml` sont servis à la racine du site et pris en compte par Google.
4. Pour vérifier l'aperçu des partages : https://www.linkedin.com/post-inspector/ (LinkedIn) et
   https://developers.facebook.com/tools/debug/ (Facebook et WhatsApp).

## Compteur de visites (facultatif)

GoatCounter compte les visites sans cookie et sans enregistrer de donnée permettant d'identifier les visiteurs.
Créez un compte gratuit sur https://www.goatcounter.com, puis collez l'adresse de comptage
(par exemple `https://nanliebe.goatcounter.com/count`) dans `js/config.js`, ligne `goatcounter`.
La note « Confidentialité du site » s'adapte toute seule.

## Mise en ligne sur Vercel

Le site est hébergé sur Vercel à partir du dépôt GitHub `ismaelkodjo/portfolio`.
Chaque envoi (`git push`) sur la branche `main` met le site à jour automatiquement.

Première mise en ligne :

1. Connectez-vous sur https://vercel.com avec votre compte GitHub.
2. « Add New » puis « Project », choisissez le dépôt `portfolio` et cliquez « Import ».
3. Nom du projet : `nanliebe-sakpani` (le site sera à l'adresse https://nanliebe-sakpani.vercel.app).
   « Framework Preset » : Other. Ne remplissez ni commande de build ni dossier de sortie.
4. Cliquez « Deploy ».

Si Vercel donne une autre adresse, mettez-la dans `js/config.js` (ligne `siteUrl`), lancez
`node tools/build-pages.js`, puis envoyez la modification sur GitHub.

Le fichier `vercel.json` règle la mise en cache des images et polices et ajoute quelques en-têtes de sécurité.
