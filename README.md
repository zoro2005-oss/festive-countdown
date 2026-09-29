# Festive Countdown

Tu es un développeur front-end senior et designer UI/UX. Crée un site sélection "Nouvel An" sur UNE SEULE PAGE, complet, prêt à lancer, avec un rendu premium et une ambiance de nuit du 31 décembre en 3D. Le site présente et compare des produits, mais ne vend rien : chaque bouton d'achat envoie directement sur Amazon.fr.

## Concept
- Nom du site : "Minuit Pile" (tu peux proposer mieux)
- Positionnement : "Ta soirée du 31, heure par heure. Huit essentiels, zéro fausse urgence."
- Le site présente et compare, Amazon vend et encaisse. Aucun paiement, aucune donnée bancaire, aucun formulaire personnel sur le site.
- Langue : français. Ton : festif, complice, rassurant. "Achetez avec méthode, pas sous pression".

## Stack
- React + Vite + Tailwind CSS
- three.js pour TOUTES les animations visuelles
- INTERDIT : GSAP, ScrollTrigger, Framer Motion, ou toute autre librairie d'animation
- Autorisé en plus de three.js : simples transitions CSS (hover, accordéon FAQ, modale du comparateur) et un petit IntersectionObserver pour faire apparaître les sections au scroll
- Aucun backend, aucun panier
- Déployable sur Vercel

## Achat : redirection directe vers Amazon (important)
- PAS de panier, PAS de mini-panier, PAS de checkout.
- Crée un fichier src/lib/amazon.js avec UNE constante :
  export const AMAZON_URL = "https://www.amazon.fr/s?k=nouvel+ans&__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=1MLZZ7XGKEWB1&sprefix=nouvel+ans%2Caps%2C219&ref=nb_sb_noss_2"
- TOUS les boutons d'achat du site utilisent ce lien : cartes produits, étapes de la soirée, comparateur, hero, bandeau final, footer.
- Chaque lien s'ouvre dans un nouvel onglet : target="_blank" rel="noopener noreferrer".
- Libellé des boutons : "Acheter sur Amazon" avec une petite icône flèche vers l'extérieur.
- Au clic, déclenche une petite explosion de particules three.js (mini feu d'artifice) sans bloquer la redirection.
- Sous les boutons principaux, une mention claire : "Vous serez redirigé vers Amazon.fr. Prix, vendeur et livraison sont à vérifier sur Amazon avant l'achat."
- Pas de prix affichés sur le site (ils changent souvent).
- Prévois une constante AFFILIATE_TAG vide dans amazon.js. Si elle est remplie, ajoute &tag=... au lien, et affiche alors la mention "En tant que Partenaire Amazon, je réalise un bénéfice sur les achats remplissant les conditions requises."

## Design : nuit du 31 (bleu nuit, argent, bleu glacé)
- Fond bleu nuit profond (#050816) avec un dégradé vers indigo (#0b1035) en bas de page
- Couleur principale : bleu électrique (#3b82f6)
- Couleur secondaire : argent (#cbd5e1)
- Accent : bleu glacé / cyan clair (#7dd3fc) pour les compteurs, badges et lueurs
- Touches de blanc pur pour les étincelles et les titres
- Dégradés autorisés : bleu électrique vers cyan glacé, argent vers blanc
- Aucune couleur or, jaune ou champagne
- Toutes les couleurs définies comme variables CSS / tokens Tailwind (primary, secondary, accent, bg)
- Style "verre dépoli" (glassmorphism) pour les cartes : fond translucide, flou d'arrière-plan, bordure fine argentée, lueur bleue au hover
- Titres avec une police display moderne et large, texte sans-serif propre
- Mobile-first, contrastes de texte suffisants

## Disposition (différente d'un site classique)
- Canvas three.js FIXE en arrière-plan de toute la page (ciel étoilé + feux d'artifice), le contenu défile par-dessus
- Sur desktop : navigation verticale fixe à gauche (points cliquables avec noms des sections) et un compte à rebours compact fixe en haut à droite
- Sur mobile : barre de navigation basse (bottom bar) avec 4 icônes
- Sections en cartes larges arrondies (coins très arrondis), espacées, pas de bandes pleine largeur classiques

## Structure : une seule page avec ancres
1. Hero : grand titre ("Ta nuit du 31 commence ici"), gros compte à rebours en temps réel jusqu'au 31 décembre à minuit, 2 boutons (Acheter sur Amazon / Voir ma soirée), compteurs (8 essentiels, 4 moments, 0 fausse urgence)
2. Ta soirée heure par heure : frise verticale ou horizontale en 4 moments, chacun avec ses produits recommandés :
   - 20h Accueil & déco
   - 22h Tenue & ambiance
   - 23h Table & boissons
   - Minuit Cadeaux & feux d'artifice
   Chaque moment est une carte avec titre, description courte, 2 produits et un bouton "Acheter sur Amazon"
3. Sélection en grille bento : 8 produits en cartes de tailles variées (2 grandes, 6 petites), chacune avec image, nom, 3 points forts, bouton "Acheter sur Amazon" et bouton "Comparer". Filtres par moment de la soirée + recherche.
4. Pack phare "Soirée complète" : grande carte mise en avant avec 3 produits réunis
5. Comparateur : jusqu'à 3 produits côte à côte dans une modale, caractéristiques alignées, bouton "Acheter sur Amazon"
6. Comment on choisit : 3 étapes (Partez de l'usage / Comparez les points forts / Vérifiez sur Amazon)
7. Transparence : "Vous décidez ici. Vous achetez sur Amazon."
8. FAQ en accordéon (les prix sont-ils affichés ? les liens sont-ils affiliés ? puis-je comparer ? mes données sont-elles collectées ?)
9. Bandeau final plein écran : "Il reste peu de temps avant minuit" avec compte à rebours (sans fausse urgence : simple rappel de la date) et bouton "Acheter sur Amazon"
10. Footer : "Site indépendant. Amazon et les marques citées appartiennent à leurs propriétaires respectifs." + crédit photos

## Images (via liens vers des sites d'images)
- N'utilise PAS d'images générées ni de fichiers locaux. Toutes les images viennent de liens directs vers des sites d'images gratuits : Unsplash (https://images.unsplash.com/photo-XXXX?auto=format&fit=crop&w=1200&q=80), Pexels (https://images.pexels.com/photos/ID/pexels-photo-ID.jpeg?auto=compress&cs=tinysrgb&w=1200) ou Pixabay.
- N'utilise que des liens réels dont tu es sûr qu'ils existent. N'invente jamais d'identifiants d'images.
- Regroupe TOUS les liens dans un seul fichier src/data/images.js (un objet par usage : hero, moments, produits, phare, og) pour que je puisse remplacer un lien facilement.
- Pour les produits, choisis des photos génériques de la catégorie (ex: guirlande lumineuse, coupes de boisson, boîte cadeau). Ne copie pas les images des fiches Amazon.
- Crée un composant <SmartImage> : lazy loading, fondu au chargement en CSS, ratio fixe (pas de saut de mise en page), image de secours (dégradé bleu nuit avec icône) si le lien est cassé, texte alt en français.
- Ajoute des balises preconnect vers les domaines d'images utilisés.
- Ajoute un petit texte de crédit photos dans le footer (Photos : Unsplash / Pexels).

## Animations three.js (obligatoires)
- Fond global : ciel étoilé avec étoiles scintillantes et feux d'artifice en particules (bleu électrique, cyan glacé, argent, blanc) qui explosent à intervalles irréguliers
- Hero : au-dessus du fond, un objet 3D central (boule à facettes argentée qui tourne lentement) réactif à la souris
- Effet au scroll : la caméra avance doucement dans le ciel et l'intensité des feux d'artifice augmente à mesure qu'on approche de la section "Minuit"
- Mini feu d'artifice au clic sur "Acheter sur Amazon"
- Performances : version allégée sur mobile (moins de particules, pixelRatio limité à 2), pause quand l'onglet n'est pas visible, gestion du resize
- Respect de prefers-reduced-motion (ciel statique avec étoiles fixes)
- Nettoyage propre : dispose() des géométries, matériaux et renderer, annulation de requestAnimationFrame dans le cleanup de useEffect

## SEO et partage (à ne pas oublier)
- Les noms, descriptions et caractéristiques des produits doivent être présents dans le HTML rendu (pas uniquement injectés tardivement), pour que Google et les aperçus les voient
- title, meta description, canonical, lang="fr", theme-color (#050816)
- Balises Open Graph et Twitter complètes AVEC og:image (utilise le lien de l'image du hero)
- Favicon (emoji ou SVG inline)
- Données structurées JSON-LD de type ItemList pour la sélection
- Accessibilité de base : contrastes, focus visible, alt, navigation clavier sur la modale, l'accordéon et la navigation latérale

## Données
- 8 produits réalistes répartis sur les 4 moments de la soirée, fichier src/data/products.js avec : id, nom, moment, description courte, 3 points forts, caractéristiques comparables (mêmes clés pour tous), taille de carte bento (grande ou petite), image (clé vers images.js)
- Pas de champ ASIN ni de lien par produit : l'achat passe toujours par AMAZON_URL

## Structure du code
/src/components, /src/data (products.js, images.js), /src/hooks, /src/lib (amazon.js, scene.js pour three.js)

## Livrable
Donne-moi TOUS les fichiers complets, prêts à copier-coller (package.json, vite.config, tailwind config, index.html, composants, data), puis les commandes pour installer, lancer et déployer sur Vercel. Pas d'explications inutiles, du code complet uniquement.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a35f5ab6-eb50-4203-b9d6-745d7f6d84c0).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
