# Mini-blog de voyage — version ultra-simple (GitHub seul)

Pas de NAS à configurer, pas de Docker, pas de serveur à maintenir. Le site
vit sur GitHub et se reconstruit tout seul à chaque nouvel article. Vous
publiez depuis le smartphone, vos proches ouvrent une adresse web.

## Mise en place (une seule fois, ~15 min, depuis un PC)

1. Créez un compte sur https://github.com si vous n'en avez pas.
2. Créez un dépôt : bouton **+** → New repository → nom `voyages` →
   **Public** (obligatoire pour GitHub Pages gratuit) → Create.
3. Sur la page du dépôt : **Add file → Upload files**. Glissez-déposez le
   CONTENU de ce dossier (le dossier `.github`, `layouts`, `content`, et le
   fichier `hugo.toml`) → **Commit changes**.
   Si un avertissement parle de fichier caché, ignorez-le : le dossier
   `.github` est essentiel (c'est lui qui reconstruit le site).
4. **Settings → Pages → Source : GitHub Actions** (menu déroulant) → Sauvez.
5. Ouvrez `hugo.toml` (clic dessus → icône crayon en haut à droite) et
   remplacez la ligne baseURL par votre adresse réelle :
   `baseURL = "https://VOTRE-PSEUDO.github.io/voyages/"` → **Commit changes**.
6. Attendez 2 minutes, puis ouvrez `https://votrepseudo.github.io/voyages/`.
   L'article d'exemple « Japon » doit s'afficher : le blog est en ligne.

## Publier depuis le smartphone (au Mexique)

Tout se fait dans le navigateur (ou l'app GitHub mobile), en 3 gestes :

**1. Créez l'article** : sur votre dépôt → `content` → `posts` →
**Add file → Create new file**. Dans le champ du nom, tapez le chemin
complet : `2026-12-oaxaca/index.md` (les dossiers se créent tout seuls).
Collez le modèle et validez (bouton **Commit changes**) :

```markdown
---
title: "Oaxaca, première semaine"
date: 2026-12-10
---

Deux jours à Mexico, puis le bus pour Oaxaca. Marchés, mezcal et moles…
```

**2. Ajoutez les photos** : naviguez dans votre nouveau dossier
`content/posts/2026-12-oaxaca/` → **Add file → Upload files** → choisissez
les photos de la galerie (renommez-les simplement : `playa.jpg`…) →
**Commit changes**.

**3. Reliez les photos au texte** : revenez sur `index.md` → crayon →
ajoutez la photo de couverture et vos images dans le texte :

```markdown
---
title: "Oaxaca, première semaine"
date: 2026-12-10
cover: playa.jpg
---

Deux jours à Mexico, puis le bus pour Oaxaca…

![La plage de Puerto Escondido](playa.jpg)
```

Le site se met à jour tout seul en 1-2 minutes après chaque commit.

## Conseils

- **Photos** : envoyez-les réduites (~1920 px, 400-800 Ko). La 4G suffit :
  quelques Mo par article. Des noms simples, sans espaces ni accents
  (`playa.jpg`, pas `Plage Puerto 2 (1).jpg`).
- **Titre du dossier** : `AAAA-MM-lieu`, ce qui classe les articles par
  date automatiquement.
- **Brouillon** : si vous ne voulez pas encore publier, mettez
  `draft: true` dans l'en-tête (la page entre les deux `---`) : l'article
  n'apparaîtra pas tant que vous ne retirerez pas cette ligne.
- **Privé/public** : le site est visible par quiconque a l'adresse.
  Partagez-la uniquement avec vos proches ; pour du confidentiel, gardez
  les photos sur votre téléphone ou votre NAS.

## Sauvegarde

Le dépôt GitHub EST votre archive (textes + photos). Pensez de temps en
temps à le télécharger (bouton **Code → Download ZIP**) et à le ranger sur
votre NAS : vous aurez ainsi une copie locale de tout votre blog.
