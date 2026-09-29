# Minuit Pile — page unique de sélection Nouvel An

## Objectif
Créer une page française premium et festive qui organise huit essentiels du réveillon par moment, facilite la comparaison, puis redirige chaque achat vers Amazon.fr sans panier ni collecte de données.

## Expérience
- Installer une scène Three.js fixe : ciel étoilé, feux d’artifice irréguliers, boule à facettes interactive et mini-explosion au clic d’achat.
- Composer la page en grandes cartes de verre : accueil avec compte à rebours, frise horaire, grille bento filtrable, pack phare, méthode, transparence, FAQ, rappel final et pied de page.
- Ajouter une navigation latérale sur ordinateur, une barre basse sur mobile et un compteur compact fixe.
- Permettre de sélectionner jusqu’à trois produits et de les comparer dans une fenêtre accessible au clavier.
- Centraliser les huit produits, toutes les photos distantes et l’unique lien Amazon dans les fichiers demandés.

## Direction visuelle
- Nuit bleue profonde, argent, bleu électrique et cyan glacé, sans or ni jaune.
- Typographie large et contemporaine, contrastes élevés, surfaces translucides et lueurs discrètes.
- Photos génériques gratuites provenant uniquement d’Unsplash/Pexels, avec chargement progressif et remplacement visuel en cas d’échec.

## Qualité et lancement
- Limiter les particules et la résolution sur mobile, arrêter l’animation hors écran et proposer une version statique si les animations sont réduites.
- Rendre les contenus produits directement dans la page pour le référencement.
- Ajouter les métadonnées françaises, partage social, favicon, canonical et données structurées ItemList.
- Vérifier le rendu et les interactions sur ordinateur et mobile, ainsi que l’absence d’erreurs.

## Détails techniques
- Conserver TanStack Start/React/Vite/Tailwind déjà configuré, compatible avec un déploiement Vercel.
- Utiliser Three.js via React Three Fiber, sans GSAP, Framer Motion ni autre bibliothèque d’animation.
- Utiliser uniquement des transitions CSS simples et IntersectionObserver pour les apparitions au défilement.
- Garder `AFFILIATE_TAG` vide par défaut et n’afficher la déclaration partenaire que lorsqu’il est renseigné.
