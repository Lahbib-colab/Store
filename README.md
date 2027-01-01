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

## Boutique (fermée pour l'instant)

Aperçu avec des prix d'exemple : https://lahbib-colab.github.io/Store/?boutique=apercu

Dans `apps.json`, pour chaque app :

- `price` : prix TTC, par exemple `14.99` ; `0` pour une app gratuite
- `plan` : `unique`, `mois` ou `an`
- `sale` : `true` pour une app en vente (plus de téléchargement gratuit sur le store)
- `buy` : lien de paiement PayPal, créé dans « Liens et boutons de paiement » ; `trial` : lien d'essai, facultatif

Dans `shop.json` : tes informations de vendeur, l'hébergeur, le prestataire de paiement, puis `open` à `true`.
La boutique reste fermée tant qu'une information obligatoire manque.

Avant d'ouvrir :

- Héberger le site ailleurs que sur GitHub Pages, qui interdit les sites de vente.
- Retirer les fichiers des apps payantes des dépôts et des releases publics.
- Faire relire les conditions de vente.
- Ne jamais mettre de clé secrète de paiement dans ce dépôt.

## Paiement Stripe (test)

Ouvrir le site avec `?paiement=test` : les fiches utilisent les liens Stripe du bac à sable (`stripe-test.json`). Sans ce paramètre, rien ne change. Ne jamais mettre de clé secrète dans ce dépôt.
