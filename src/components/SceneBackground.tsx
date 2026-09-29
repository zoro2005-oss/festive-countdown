import { useEffect, useRef } from "react";
import { mountScene } from "@/lib/scene";
export function SceneBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    return mountScene(canvas, { reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches, mobile: window.matchMedia("(max-width: 767px)").matches });
  }, []);
  return <canvas ref={ref} className="scene-canvas" aria-hidden="true" />;
}
