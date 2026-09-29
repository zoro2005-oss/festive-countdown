import { ImageOff } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function SmartImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <div className={cn("image-shell", className)}>
      {failed ? <div className="image-fallback"><ImageOff aria-hidden="true" /><span>Image indisponible</span></div> : (
        <img src={src} alt={alt} loading="lazy" onLoad={() => setLoaded(true)} onError={() => setFailed(true)} className={cn("smart-image", loaded && "is-loaded")} />
      )}
    </div>
  );
}
