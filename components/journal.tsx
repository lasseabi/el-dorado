"use client";
// Lasse Hammann · El Dorado — explorer & reading experience.
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BookOpen, Compass, MapPin, ChevronLeft, ChevronRight, Check, Fingerprint } from "lucide-react";
import { journalEntries, mapHotspots, type JournalEntry } from "@/lib/journal-data";
import { ExpeditionMap } from "@/components/expedition-map";
const titles = ["Der Aufbruch", "Geschichten im Regen", "Das wandernde Versprechen", "Gold oder Brot", "Die Trennung", "Der Hunger", "Ein Weg nach Hause", "Weiter nach Osten", "Keine leeren Länder", "Beobachtung oder Legende?", "Das Meer ist nah", "Was bleibt"];
export const shortTitle = (id: number) => titles[id - 1];
export function Masthead() {
  return <header className="masthead"><Link href="/" className="brand" aria-label="El Dorado – zur Expeditionskarte"><Compass size={27} strokeWidth={1.3}/><span>EL DORADO<small>EIN EXPEDITIONSTAGEBUCH</small></span></Link><span className="masthead-note">Die Suche. Die Zweifel. Der große Strom.</span><span className="edition">1541 <span>—</span> 1542</span></header>;
}
function useVisited() {
  const [visited, setVisited] = useState<number[]>([]);
  useEffect(() => { try {const value = JSON.parse(localStorage.getItem("eldorado-read") || "[]"); if (Array.isArray(value)) setVisited(value.filter(n => Number.isInteger(n) && n >= 1 && n <= 12));} catch {} }, []);
  return visited;
}
export function JournalCover() {
  const [selected, setSelected] = useState(0);
  const visited = useVisited();
  const point = mapHotspots[selected], entry = journalEntries[point.journalPage - 1];
  return <main className="app-shell"><Masthead/>
    <section className="cover-intro"><div><p className="eyebrow">AUF DER SUCHE NACH</p><h1>El Dorado<span>.</span></h1></div><div className="intro-copy"><p>Eine Reise ins Ungewisse.<br/><em>Zwölf Blätter, die alles verändern.</em></p><span>Aufzeichnungen des Mateo de Ávila · Mit der Expedition des Gonzalo Pizarro</span></div></section>
    <section className="expedition-workspace" aria-label="Die Expedition erkunden">
      <div className="map-column"><div className="section-bar"><span><Compass size={17}/> DIE EXPEDITION</span><span>Quito — Marajó · 1541–1542</span></div><ExpeditionMap selected={selected} onSelect={setSelected} visited={visited}/><div className="map-caption"><span><MapPin size={15}/> 13 Stationen · Die Originalkarte</span><span>Ziehen zum Erkunden · Scrollen zum Zoomen</span></div></div>
      <aside className="station-panel"><div className="station-heading"><span className="eyebrow">STATION {String(selected + 1).padStart(2,"0")} / 13</span><span className="station-controls"><button aria-label="Vorherige Station" disabled={selected === 0} onClick={()=>setSelected(selected-1)}><ChevronLeft size={19}/></button><button aria-label="Nächste Station" disabled={selected === 12} onClick={()=>setSelected(selected+1)}><ChevronRight size={19}/></button></span></div><h2>{point.label.replace(/\s\d.*$/, "")}</h2><p className="station-date">{entry.title.split(":")[0]}</p><blockquote>„{entry.content.split("\n\n")[0]}“</blockquote><Link className="button primary" href={`/journal/${entry.id}`}><BookOpen size={17}/> Blatt {String(entry.id).padStart(2,"0")} öffnen</Link>{mapHotspots.filter(p => p.journalPage === entry.id).length > 1 && <small>Dieser Eintrag beschreibt mehrere Stationen dieses Flussabschnitts.</small>}<div className="station-list" aria-label="Alle Kartenstationen">{mapHotspots.map((p,i)=><button key={p.id} onClick={()=>setSelected(i)} aria-pressed={selected===i} className={selected===i?"selected":""}><span className="station-number">{String(i+1).padStart(2,"0")}</span><span>{p.label}</span>{visited.includes(p.journalPage)&&<Check size={14} aria-label="Tagebuchblatt geöffnet"/>}</button>)}</div></aside>
    </section>
    <section className="cover-bottom"><Link href="/akte" className="case-invite"><Fingerprint size={37} strokeWidth={1.2}/><div><span className="eyebrow">DEINE SPURENSUCHE</span><h2>Die Akte El Dorado</h2><p>Rekonstruiere die Reise. Prüfe die Beweise.</p><span className="case-link">Akte öffnen →</span></div><ul className="case-trail" aria-label="Drei Aufgaben"><li>Reise ordnen</li><li>Quellen prüfen</li><li>Wendepunkt finden</li></ul></Link></section>
    <footer className="site-foot"><span>Ein Schulprojekt · Historisch inspirierte Fiktion</span><span>Mateo ist eine fiktive Figur. Seine Einträge sind keine historischen Originalquellen.</span></footer>
  </main>;
}
// Lasse Hammann · Original paragraphs remain untouched.
export function JournalPage({entry}:{entry:JournalEntry}) {
  const heading=useRef<HTMLHeadingElement>(null);
  const [large,setLarge]=useState(false);
  useEffect(()=>{try{const raw=JSON.parse(localStorage.getItem("eldorado-read")||"[]");const previous=Array.isArray(raw)?raw:[];localStorage.setItem("eldorado-read",JSON.stringify([...new Set([...previous,entry.id])]));}catch{}heading.current?.focus({preventScroll:true});},[entry.id]);
  return <main className="app-shell"><Masthead/><div className="reader-layout"><aside className="reader-index"><Link href="/" className="back-link"><Compass size={17}/> Zur Expeditionskarte</Link><p className="eyebrow">DIE ZWÖLF BLÄTTER</p><nav aria-label="Tagebucheinträge">{journalEntries.map(e=><Link href={`/journal/${e.id}`} key={e.id} aria-current={e.id===entry.id?"page":undefined}><span>{String(e.id).padStart(2,"0")}</span>{shortTitle(e.id)}</Link>)}</nav><Link href="/akte" className="reader-case"><Fingerprint size={20}/> Die Akte El Dorado</Link></aside><div className="reader-main"><div className="reader-tools"><span>BLATT {String(entry.id).padStart(2,"0")} <span>/ 12</span></span><button className="text-size" aria-pressed={large} onClick={()=>setLarge(!large)}>Aa <span>{large?"Normalschrift":"Größere Schrift"}</span></button></div><article key={entry.id} className={`journal-sheet ${large?"large-text":""}`}><header className="sheet-header"><span>MATEO DE ÁVILA</span><span>1541–1542</span></header><div className="entry-heading"><p className="eyebrow">AUFZEICHNUNG {String(entry.id).padStart(2,"0")}</p><h1 ref={heading} tabIndex={-1}>{entry.title}</h1><p className="entry-date">{entry.date}</p></div><div className="entry-content">{entry.content.split("\n\n").map((p,i)=><p key={i}>{p}</p>)}</div><div className="folio">{String(entry.id).padStart(2,"0")} <span>—</span> XII</div></article><nav className="page-navigation" aria-label="Im Tagebuch blättern"><div>{entry.id>1&&<Link className="button secondary" href={`/journal/${entry.id-1}`}>Vorheriges Blatt</Link>}</div><Link href="/" aria-label="Zurück zur Expeditionskarte"><Compass size={21}/> Karte</Link><div>{entry.id<12?<Link className="button primary" href={`/journal/${entry.id+1}`}>Nächstes Blatt</Link>:<Link className="button primary" href="/akte">Akte untersuchen</Link>}</div></nav></div><aside className="reader-note"><span className="eyebrow">ZUM TAGEBUCH</span><p>Fray Mateo de Ávila ist ein fiktiver Erzähler. Seine Geschichte orientiert sich an der Expedition von Pizarro und Orellana.</p><span className="note-rule"/><p>Lies zwischen Hoffnung und Zweifel – und prüfe anschließend die Spuren in der Akte.</p></aside></div></main>;
}
