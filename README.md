# Iman Leveling · Monde V2

La carte animée s’ouvre directement. Touchez un repère ou choisissez une des 14 destinations dans le menu. Le sélecteur horaire permet de changer l’éclairage. Choisissez Centre-ville puis Explorer pour lancer « Un livre oublié ». Utilisez les flèches pour suivre les chemins ou les touches 1, 2, 3 pour rejoindre le marché, la bibliothèque et la mosquée. Sur écran tactile, touchez les lieux ou les boutons. Retour à la carte avec Échap. Quitter la scène réinitialise la quête.

## Web
Node 22, puis `npm install` et `npm run dev`. Construire avec `npm run build`. Netlify publie le dossier dist.

## Mobile
Vérifier l’identifiant com.imanleveling.app avant distribution. Après compilation, initialiser la plateforme souhaitée avec `npx cap add android` ou `npx cap add ios` sur Mac. Utiliser ensuite `npm run mobile:sync`.

La démo autonome dans examples/monde-v2 est indépendante du composant Vue et reprend les mêmes données initiales.