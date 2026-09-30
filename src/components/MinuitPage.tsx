import { useEffect, useMemo, useState } from "react";
import { ArrowDown, CheckCircle2, Eye, Search, ShieldCheck, Sparkles } from "lucide-react";
import { AFFILIATE_TAG } from "@/lib/amazon";
import { images } from "@/data/images";
import { moments, products } from "@/data/products";
import { SceneBackground } from "./SceneBackground";
import { Countdown } from "./Countdown";
import { AmazonLink } from "./AmazonLink";
import { SmartImage } from "./SmartImage";
import { ProductCard } from "./ProductCard";
import { CompareDialog } from "./CompareDialog";
import { Navigation } from "./Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const filters = [{id:"all",label:"Tout"}, ...moments.map((m) => ({id:m.id,label:m.heure}))];
const faq = [
  ["Les prix sont-ils affichés ?", "Oui, à titre indicatif. Les prix changent souvent : vérifiez toujours le prix, le vendeur et la livraison directement sur Amazon.fr."],
  ["Les liens sont-ils affiliés ?", AFFILIATE_TAG ? "Oui. En tant que Partenaire Amazon, je réalise un bénéfice sur les achats remplissant les conditions requises." : "Non, le tag d’affiliation n’est pas activé actuellement."],
  ["Puis-je comparer les produits ?", "Oui. Ajoutez jusqu’à trois essentiels au comparateur pour lire leurs caractéristiques sur une même ligne."],
  ["Mes données sont-elles collectées ?", "Non. Minuit Pile ne demande aucun compte, aucune donnée bancaire et aucun formulaire personnel."],
];
export function MinuitPage() {
  const [filter,setFilter]=useState("all"), [query,setQuery]=useState(""), [selected,setSelected]=useState<string[]>([]), [compareOpen,setCompareOpen]=useState(false);
  const visible=useMemo(()=>products.filter((p)=>(filter==="all"||p.moment===filter)&&`${p.nom} ${p.description} ${p.points.join(" ")}`.toLowerCase().includes(query.toLowerCase())),[filter,query]);
  useEffect(()=>{const observer=new IntersectionObserver((entries)=>entries.forEach((e)=>{if(e.isIntersecting)e.target.classList.add("is-visible")}),{threshold:.12});document.querySelectorAll(".reveal").forEach((e)=>observer.observe(e));return()=>observer.disconnect()},[visible]);
  const toggle=(id:string)=>setSelected((current)=>current.includes(id)?current.filter((x)=>x!==id):current.length<3?[...current,id]:current);
  return <div className="site-shell"><SceneBackground/><Navigation/><div className="fixed-count"><span>31 décembre</span><Countdown compact/></div>
    <main>
      <section id="accueil" className="hero section-card">
        <div className="hero-photo"><SmartImage src={images.hero} alt="Feux d’artifice au-dessus de la ville la nuit du Nouvel An" /></div>
        <div className="hero-shade"/><div className="hero-content"><p className="eyebrow">Votre sélection du réveillon</p><h1>Ta nuit du 31<br/><em>commence ici.</em></h1><p className="lead">Ta soirée du 31, heure par heure. Huit essentiels, zéro fausse urgence.</p><Countdown/><div className="hero-actions"><AmazonLink mention/><Button asChild variant="outline" size="lg"><a href="#soiree">Voir ma soirée <ArrowDown/></a></Button></div><div className="stat-row"><span><b>8</b> essentiels</span><span><b>4</b> moments</span><span><b>0</b> fausse urgence</span></div></div>
      </section>

      <section id="soiree" className="section-card glass section-pad reveal"><header className="section-heading"><p className="eyebrow">Le bon tempo</p><h2>Ta soirée, heure par heure</h2><p>Une préparation simple, dans l’ordre où la nuit se déroule.</p></header><div className="timeline">{moments.map((moment,index)=><article key={moment.id} className="moment-card"><div className="moment-image"><SmartImage src={images.moments[moment.id as keyof typeof images.moments]} alt={`${moment.titre} pendant le réveillon`} /></div><span className="moment-number">0{index+1}</span><strong>{moment.heure}</strong><h3>{moment.titre}</h3><p>{moment.description}</p><div className="moment-products">{moment.products.map((id)=><span key={id}>{products.find((p)=>p.id===id)?.nom}</span>)}</div><AmazonLink/></article>)}</div></section>

      <section id="selection" className="section-card glass section-pad reveal"><header className="section-heading split-heading"><div><p className="eyebrow">Les huit essentiels</p><h2>La sélection, sans bruit.</h2></div><p>Comparez l’usage, l’installation et l’ambiance. Vérifiez ensuite l’offre du jour sur Amazon.</p></header><div className="filter-row"><div className="filter-tabs" role="group" aria-label="Filtrer par moment">{filters.map((f)=><Button key={f.id} variant={filter===f.id?"default":"outline"} size="sm" onClick={()=>setFilter(f.id)}>{f.label}</Button>)}</div><label className="search"><Search/><span className="sr-only">Rechercher un essentiel</span><Input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Rechercher…"/></label></div><div className="bento-grid">{visible.map((p)=><ProductCard key={p.id} product={p} selected={selected.includes(p.id)} onCompare={()=>toggle(p.id)}/>)}</div>{visible.length===0&&<p className="empty">Aucun essentiel ne correspond à cette recherche.</p>}</section>

      <section className="section-card featured reveal"><SmartImage src={images.phare} alt="Sélection de cadeaux et accessoires pour une soirée complète"/><div className="featured-overlay"/><div className="featured-copy"><p className="eyebrow">Le pack phare</p><h2>Soirée complète</h2><p>Une base équilibrée : lumière, toast et étincelles. Trois choix cohérents, sans remplir un panier inutile.</p><div className="pack-list"><span>Guirlande LED</span><span>Set de coupes</span><span>Cierges magiques</span></div><AmazonLink mention/></div></section>

      <section id="methode" className="section-card glass section-pad reveal"><header className="section-heading"><p className="eyebrow">Achetez avec méthode</p><h2>Trois vérifications. Pas de pression.</h2></header><div className="method-grid">{[[Eye,"Partez de l’usage","Décorer, servir ou animer : commencez par le moment réel."],[Sparkles,"Comparez les points forts","Choisissez ce qui apporte le plus à votre soirée."],[ShieldCheck,"Vérifiez sur Amazon","Contrôlez prix, vendeur, avis et date de livraison."]].map(([Icon,title,text],i)=>{const I=Icon as typeof Eye;return <article key={String(title)}><span>0{i+1}</span><I/><h3>{String(title)}</h3><p>{String(text)}</p></article>})}</div></section>

      <section className="section-card transparency reveal"><div><CheckCircle2/><p className="eyebrow">Transparence</p><h2>Vous décidez ici.<br/>Vous achetez sur Amazon.</h2></div><p>Minuit Pile présente et compare. Aucun paiement, aucune donnée bancaire, aucun compte. La disponibilité et les conditions d’achat restent celles d’Amazon.fr.</p></section>

      <section id="faq" className="section-card glass faq section-pad reveal"><header className="section-heading"><p className="eyebrow">Avant de choisir</p><h2>Questions fréquentes</h2></header><Accordion type="single" collapsible>{faq.map(([q,a],i)=><AccordionItem value={`q-${i}`} key={q}><AccordionTrigger>{q}</AccordionTrigger><AccordionContent>{a}</AccordionContent></AccordionItem>)}</Accordion></section>

      <section className="section-card final-cta reveal"><div><p className="eyebrow">Rendez-vous le 31 décembre</p><h2>Il reste du temps<br/>avant minuit.</h2><p>Un rappel de date, rien de plus. Préparez ce qui compte à votre rythme.</p></div><Countdown/><AmazonLink mention/></section>
    </main>
    <footer><a href="#accueil" className="footer-brand">Minuit Pile</a><p>Site indépendant. Amazon et les marques citées appartiennent à leurs propriétaires respectifs.</p><p>Photos : Unsplash / Pexels.</p><AmazonLink/>{AFFILIATE_TAG&&<p>En tant que Partenaire Amazon, je réalise un bénéfice sur les achats remplissant les conditions requises.</p>}</footer>
    {selected.length>0&&<Button className="compare-float" onClick={()=>setCompareOpen(true)}>Comparer <span>{selected.length}/3</span></Button>}<CompareDialog ids={selected} open={compareOpen} onOpenChange={setCompareOpen}/>
  </div>;
}
