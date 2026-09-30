import { products } from "@/data/products";
import { AmazonLink } from "./AmazonLink";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export function CompareDialog({ ids, open, onOpenChange }: { ids: string[]; open: boolean; onOpenChange: (open: boolean) => void }) {
  const chosen = products.filter((p) => ids.includes(p.id));
  const keys = chosen[0] ? Object.keys(chosen[0].specs) : [];
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent className="compare-dialog">
    <DialogHeader><DialogTitle>Comparaison claire</DialogTitle><DialogDescription>Jusqu’à trois essentiels, alignés critère par critère.</DialogDescription></DialogHeader>
    <div className="compare-scroll"><table><thead><tr><th>Critère</th>{chosen.map((p) => <th key={p.id}>{p.nom}</th>)}</tr></thead><tbody>
      {keys.map((key) => <tr key={key}><th>{key}</th>{chosen.map((p) => <td key={p.id}>{p.specs[key as keyof typeof p.specs]}</td>)}</tr>)}
      <tr><th>Prix indicatif</th>{chosen.map((p) => <td key={p.id}>{p.prix}</td>)}</tr>
      <tr><th>Achat</th>{chosen.map((p) => <td key={p.id}><AmazonLink /></td>)}</tr>
    </tbody></table></div>
  </DialogContent></Dialog>;
}
