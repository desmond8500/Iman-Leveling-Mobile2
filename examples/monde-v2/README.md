# Iman Leveling • Carte du monde
Ouvrir apercu.html directement dans un navigateur. Cet aperçu HTML indépendant utilise les mêmes coordonnées que le composant. Les numéros correspondent à l’ordre du tableau JSON.

## Vue 3 + Vite + TypeScript
Copier public/assets/world et tous les fichiers de src dans les dossiers correspondants du projet. Exemple pour Phaser 3 (npm install phaser@3 si nécessaire). Activer resolveJsonModule et les types vite/client. Dans une page plein écran sans marge, importer le composant et utiliser par exemple

    <WorldMap @select="id => console.log(id)" />

Remplacer le journal par la sélection d’une destination ou le lancement d’une scène. Le menu permet également de sélectionner une zone sur petit écran. Le centre-ville est présélectionné. Chaque ligne contient identifiant, nom, x et y en pixels depuis le haut gauche du PNG 1774 × 887. Pour conserver les repères, garder le cadrage original. 

## Capacitor
Dans un projet déjà configuré avec webDir dist, lancer npm run build puis npx cap sync. Vérifier les marges sur appareil et les 14 destinations en paysage. Le PNG est embarqué localement.

## V2 • Ambiances
Le fond a été redessiné sans les acteurs. Les 4 ambiances utilisent un même PNG avec teintes et halos Canvas 2D. Phaser gère les repères transparents superposés. Le menu sélectionne la période. Pause fige les mouvements. Le fichier HTML autonome embarque une copie du script et des coordonnées à actualiser si les sources changent.

Atlas transparent 1254 × 1254, grille de 627 px. Dans l’ordre de lecture, garçon, passante, taxi et pirogue. Illustrations recréées, une pose par sprite. Déplacements de démonstration et jet de fontaine procédural. Les autres passants, cyclistes, animaux et le train de la V1 restent à recréer. Pas de collisions ni de scènes de destination.
