import { createFileRoute } from "@tanstack/react-router";
import { images } from "@/data/images";
import { products } from "@/data/products";
import { MinuitPage } from "@/components/MinuitPage";

export const Route = createFileRoute("/")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Minuit Pile — Les essentiels du réveillon, heure par heure" },
      { name: "description", content: "Huit essentiels pour préparer votre soirée du 31 décembre avec méthode, les comparer puis vérifier l’offre sur Amazon.fr." },
      { property: "og:title", content: "Minuit Pile — Ta nuit du 31 commence ici" },
      { property: "og:description", content: "Ta soirée du 31, heure par heure. Huit essentiels, zéro fausse urgence." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:image", content: images.og },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Minuit Pile — Ta nuit du 31 commence ici" },
      { name: "twitter:description", content: "Huit essentiels du réveillon à comparer, sans fausse urgence." },
      { name: "twitter:image", content: images.og },
      { name: "theme-color", content: "#050816" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", name: "Sélection Nouvel An Minuit Pile", numberOfItems: products.length, itemListElement: products.map((product, index) => ({ "@type": "ListItem", position: index + 1, name: product.nom, description: product.description })) }) }],
  }),
  component: MinuitPage,
});
