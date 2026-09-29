import { useEffect, useState } from "react";

function getTarget(now: Date) {
  const year = now.getMonth() === 11 && now.getDate() === 31 ? now.getFullYear() + 1 : now.getFullYear();
  return new Date(year, 11, 31, 24, 0, 0);
}
function parts() {
  const diff = Math.max(0, getTarget(new Date()).getTime() - Date.now());
  return { jours: Math.floor(diff / 86400000), heures: Math.floor(diff / 3600000) % 24, minutes: Math.floor(diff / 60000) % 60, secondes: Math.floor(diff / 1000) % 60 };
}
export function Countdown({ compact = false }: { compact?: boolean }) {
  const [time, setTime] = useState({ jours: 0, heures: 0, minutes: 0, secondes: 0 });
  useEffect(() => { setTime(parts()); const id = window.setInterval(() => setTime(parts()), 1000); return () => window.clearInterval(id); }, []);
  return <div className={compact ? "countdown compact" : "countdown"} aria-label={`${time.jours} jours, ${time.heures} heures, ${time.minutes} minutes et ${time.secondes} secondes avant le Nouvel An`}>
    {Object.entries(time).map(([label, value]) => <div className="count-unit" key={label}><strong>{String(value).padStart(2, "0")}</strong><span>{compact ? (label[0] ?? "").toUpperCase() : label}</span></div>)}
  </div>;
}
