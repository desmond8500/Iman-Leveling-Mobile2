# Iman Leveling · Monde V2

La carte animée s’ouvre directement. Touchez un repère ou choisissez une des 14 destinations dans le menu. Le sélecteur horaire permet de changer l’éclairage. Choisissez Centre-ville puis Explorer pour lancer « Un livre oublié ». Déplacez-vous sur la grille avec les flèches ou touchez le sol. Les raccourcis 1 à 5 et les boutons mènent au marché, à la bibliothèque, à la mosquée, au jardin et au basket. Touchez un personnage pour lui parler ou utilisez E à proximité. Échap ramène à la carte.

La quête compte trois étapes. Les deux conversations facultatives sont accessibles à tout moment. L’étape et la position sont enregistrées localement lors des étapes et à la sortie. La progression reste propre au navigateur ou à l’appareil.

Pour contrôler les accès et les obstacles, lancez `node --experimental-strip-types tests/city.mjs` avec Node 22.6 ou ultérieur.

## Web
Node 22, puis `npm install` et `npm run dev`. Construire avec `npm run build`. Netlify publie le dossier dist.

## Mobile
Vérifier l’identifiant com.imanleveling.app avant distribution. Après compilation, initialiser la plateforme souhaitée avec `npx cap add android` ou `npx cap add ios` sur Mac. Utiliser ensuite `npm run mobile:sync`.

La démo autonome dans examples/monde-v2 est indépendante du composant Vue et reprend les mêmes données initiales.

## Intérieurs du centre-ville
Près d’Awa, Fatou ou Moussa, choisissez Entrer ou appuyez sur F. Déplacez-vous avec les flèches ou touchez le sol. Le point d’interrogation, la touche E ou le bouton Activité ouvre une question. Les réussites sont conservées localement, indépendamment de la quête. Retour à la place avec le bouton Place, la sortie en bas ou Échap.

## Ressources et chargement
Les images WebP de src/art sont importées par Vite et nommées par empreinte dans dist. Les PNG originaux de public/assets/world restent disponibles pour la démo autonome. La copie automatique du dossier public est désactivée. Importer les nouvelles ressources depuis src.

La carte démarre sans Phaser. Le centre-ville est préparé après affichage du fond, sauf en mode économie de données détecté. La place et le dernier intérieur restent en mémoire pendant la session.

## Objets
Touchez une étoile ou appuyez sur O pour rejoindre l’objet le plus proche. Choisissez une action dans sa fiche. Fermez avec Échap ou Fermer. Les sept objets ont un suivi local indépendant de la quête et des activités. Un objet utilisé porte une coche. Le lancer au panier reste rejouable.

## Lecture à la bibliothèque
Touchez une étagère, choisissez Livres ou appuyez sur L. Les flèches changent de page et Échap revient aux rayons puis à la salle. La dernière page de chaque ouvrage est conservée sur cet appareil. Le bureau reste réservé au marque-page.

Les cinq livrets de src/books.ts sont embarqués avec la salle. Les passages coraniques et les hadiths sont accompagnés d’un sens approché en français et de références. Pour la relecture éditoriale, consulter [Quran.com](https://quran.com/) et les recueils [al-Bukhari](https://sunnah.com/bukhari) et [Muslim](https://sunnah.com/muslim).
