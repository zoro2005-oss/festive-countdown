import { ExternalLink } from "lucide-react";
import { getAmazonUrl } from "@/lib/amazon";
import { triggerFirework } from "@/lib/scene";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function AmazonLink({ className, mention = false }: { className?: string; mention?: boolean }) {
  return <div className={cn("amazon-wrap", className)}>
    <Button asChild size="lg" className="amazon-button">
      <a href={getAmazonUrl()} target="_blank" rel="noopener noreferrer" onClick={(event) => triggerFirework(event.clientX / window.innerWidth, event.clientY / window.innerHeight)}>
        Acheter sur Amazon <ExternalLink aria-hidden="true" />
      </a>
    </Button>
    {mention && <p className="amazon-note">Vous serez redirigé vers Amazon.fr. Prix, vendeur et livraison sont à vérifier sur Amazon avant l’achat.</p>}
  </div>;
}
