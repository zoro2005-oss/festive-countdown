import { Check, Plus, X } from "lucide-react";
import { images } from "@/data/images";
import { AmazonLink } from "./AmazonLink";
import { SmartImage } from "./SmartImage";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type Product = { id: string; nom: string; prix: string; moment: string; description: string; points: string[]; specs: Record<string,string>; size: string; image: string };
export function ProductCard({ product, selected, onCompare }: { product: Product; selected: boolean; onCompare: () => void }) {
  const src = images.produits[product.image as keyof typeof images.produits];
  return <article className={cn("glass product-card reveal", product.size === "large" && "product-large")}>
    <SmartImage src={src} alt={`${product.nom}, sélection Nouvel An`} />
    <div className="product-copy">
      <span className="eyebrow">{product.moment === "minuit" ? "Minuit" : product.moment}</span>
      <h3>{product.nom}</h3><p>{product.description}</p><span className="product-price">{product.prix}</span>
      <ul>{product.points.map((point) => <li key={point}><Check aria-hidden="true" />{point}</li>)}</ul>
      <div className="product-actions"><AmazonLink /><Button variant="outline" onClick={onCompare} aria-pressed={selected}>{selected ? <X /> : <Plus />}{selected ? "Retirer" : "Comparer"}</Button></div>
    </div>
  </article>;
}
