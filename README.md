# NAPO – site et cartes

> **Version en ligne (3 déc. 2026)** : ce dépôt reprend à l'identique les fichiers publiés sur lenapo.fr chez IONOS (tous à la racine, 5 langues : fr, en, it, es, co via `i18n-*.js` et les pages `*-en/-it/-es/-co.html`). Le dossier `menus/` garde les sources des cartes PDF ; son script `build.js` écrit encore dans l'ancien dossier `assets/`, à adapter avant usage.

Site du restaurant corse NAPO (4-6 rue Pierre Demours, 75017 Paris) et ses cartes en PDF.

- `index.html` : le site (Tailwind via CDN, JavaScript sans dépendance).
- `mentions-legales.html` : mentions légales.
- `menus/carte.json` : **la seule source des cartes**. Plats, descriptions, prix, menus dégustation, textes du chevalet.
- `menus/build.js` : génère les PDF dans `assets/cartes/` et `assets/carte.js` (lu par le site).
- `menus/src/` : gabarit des PDF (fond, polices, styles, QR code).

## Modifier un plat ou un prix

1. Modifier `menus/carte.json`.
2. Lancer `node menus/build.js` (il faut Node et Playwright avec Chromium).
3. Publier : le site et les PDF sont à jour ensemble.

Le QR code des chevalets de carte pointe vers `https://lenapo.fr/menu/`. Celui du chevalet d'avis (`napo-chevalet-avis.pdf`, à poser dans les salles) pointe vers la fiche Google du restaurant.

Polices des cartes : Cinzel et Cormorant Garamond (licence SIL OFL 1.1).

## Activer le paiement des bons cadeaux (Stripe Payment Links)

1. Créer un compte Stripe au nom du restaurant (stripe.com), et le faire valider.
2. Dans Stripe, menu « Payment Links », créer un lien « Bon cadeau NAPO » où le client saisit lui-même le montant.
3. Coller ce lien dans `paiement.js` (champ `bonCadeau`) et publier.

Seuls les liens qui commencent par `https://buy.stripe.com/` sont acceptés. Tant que le lien est vide, le site annonce que le lien de paiement arrive avec la confirmation.
