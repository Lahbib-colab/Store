# Lahbib.AI Store

Vitrine de mes applications iOS, Android, macOS, Windows et web.
Adresse une fois GitHub Pages activé : https://lahbib-colab.github.io/Store/

## Ajouter ou modifier une app

Tout se passe dans `apps.json`. Chaque app contient :

- `id` : identifiant unique, sans espace ni accent
- `name`, `tag`, `desc`, `cat`, `news` : textes de la fiche
- `icon` : image carrée, à déposer dans `icons/`
- `shots` : captures d'écran, à déposer dans `shots/`, avec `src`, `title`, `text`, et la taille `w` et `h`
- `col` : couleur de la fiche ; `feat` : `true` pour la mettre à la une
- `web` : adresse de la web app
- `links` : `ios`, `android`, `mac` ou `win`, avec `url`, `ver` et `req`

Avec `repo` et `file` (par exemple `"Lahbib-colab/bud-premium"` et `".dmg"`), le store affiche tout seul la dernière version publiée dans GitHub Releases.
