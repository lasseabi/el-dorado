"use client";
// Lasse Hammann · El Dorado — explorer & reading experience.
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BookOpen, Compass, MapPin, ChevronLeft, ChevronRight, Check, Fingerprint, LockKeyhole } from "lucide-react";
import { journalEntries, mapHotspots, type JournalEntry } from "@/lib/journal-data";
import { ExpeditionMap } from "@/components/expedition-map";
const titles = ["Der Aufbruch", "Geschichten im Regen", "Das wandernde Versprechen", "Gold oder Brot", "Die Trennung", "Der Hunger", "Ein Weg nach Hause", "Weiter nach Osten", "Keine leeren Länder", "Beobachtung oder Legende?", "Das Meer ist nah", "Was bleibt"];
export const shortTitle = (id: number) => titles[id - 1];
function useCaseComplete() {
  const [complete,setComplete] = useState<boolean|null>(null);
  useEffect(()=>{
    function refresh(){
      try {
        const state = JSON.parse(localStorage.getItem("eldorado-case-v1") || "null");
        setComplete(state?.step===3 && Array.isArray(state.completed) && [0,1,2].every(n=>state.completed.includes(n)));
      } catch {setComplete(false);}
    }
    refresh();
    window.addEventListener("storage",refresh);
    return ()=>window.removeEventListener("storage",refresh);
  },[]);
  return complete;
}
export function Masthead() {
  return <header className="masthead"><Link href="/" className="brand" aria-label="El Dorado – zur Expeditionskarte"><Compass size={27} strokeWidth={1.3}/><span>EL DORADO<small>EIN EXPEDITIONSTAGEBUCH</small></span></Link><span className="masthead-note">Die Suche. Die Zweifel. Der große Strom.</span><span className="edition">1541 <span>—</span> 1542</span></header>;
}
function useVisited() {
  const [visited, setVisited] = useState<number[]>([]);
  useEffect(() => { try {const value = JSON.parse(localStorage.getItem("eldorado-read") || "[]"); if (Array.isArray(value)) setVisited(value.filter(n => Number.isInteger(n) && n >= 1 && n <= 12));} catch {} }, []);
  return visited;
}
export function JournalCover() {
  const caseComplete = useCaseComplete();
  const [selected, setSelected] = useState(0);
  const [selectedPage, setSelectedPage] = useState(1);
  const visited = useVisited();
  const entry = journalEntries[selectedPage - 1];
  function selectStation(index:number) {
    setSelected(index);
    setSelectedPage(mapHotspots[index].journalPage);
  }
  function selectPage(id:number) {
    setSelectedPage(id);
    setSelected(current=>mapHotspots[current]?.journalPage===id?current:mapHotspots.findIndex(p=>p.journalPage===id));
  }
  return <main className="app-shell"><Masthead/>
    <section className="cover-intro"><div><p className="eyebrow">AUF DER SUCHE NACH</p><h1>El Dorado<span>.</span></h1></div><div className="intro-copy"><p>Eine Reise ins Ungewisse.<br/><em>Zwölf Blätter, die alles verändern.</em></p><span>Aufzeichnungen des Mateo de Ávila · Mit der Expedition des Gonzalo Pizarro</span></div></section>
    <section className="expedition-workspace" aria-label="Die Expedition erkunden">
      <div className="map-column"><div className="section-bar"><span><Compass size={17}/> DIE EXPEDITION</span><span>Quito — Marajó · 1541–1542</span></div><ExpeditionMap selected={selected} onSelect={selectStation} visited={visited}/><div className="map-caption"><span><MapPin size={15}/> 13 Kartenstationen · Die Originalkarte</span><span>Ziehen zum Erkunden · Scrollen zum Zoomen</span></div></div>
      <aside className="station-panel">
        <div className="station-heading"><span className="eyebrow">BLATT {String(entry.id).padStart(2,"0")} / 12</span><span className="station-controls"><button aria-label="Vorheriges Blatt" disabled={entry.id === 1} onClick={()=>selectPage(entry.id-1)}><ChevronLeft size={19}/></button><button aria-label="Nächstes Blatt" disabled={entry.id === 12} onClick={()=>selectPage(entry.id+1)}><ChevronRight size={19}/></button></span></div>
        <h2>{entry.title.split(": ").slice(1).join(": ")}</h2>
        <p className="station-date">{entry.title.split(":")[0]}</p>
        {entry.id===12&&!caseComplete?<><blockquote><LockKeyhole size={15}/> Der letzte Eintrag wird nach erfolgreichem Abschluss der Akte El Dorado freigeschaltet.</blockquote><Link className="button primary" href="/akte"><Fingerprint size={17}/> Akte untersuchen</Link></>:<><blockquote>„{entry.content.split("\n\n")[0]}“</blockquote><Link className="button primary" href={`/journal/${entry.id}`}><BookOpen size={17}/> Blatt {String(entry.id).padStart(2,"0")} öffnen</Link></>}
        {selected<0&&<small>{entry.id===12?"Dieser Eintrag nennt keinen genauen Ort auf der Karte.":"Dieser Eintrag beschreibt einen Reiseabschnitt ohne eigenen markierten Ort auf der Originalkarte."}</small>}
        {mapHotspots.filter(p=>p.journalPage===entry.id).length>1&&<small>Mehrere Orte dieses Flussabschnitts gehören zum selben Tagebucheintrag.</small>}
        <div className="station-list" aria-label="Alle Tagebuchblätter">{journalEntries.map(e=><button key={e.id} onClick={()=>selectPage(e.id)} aria-pressed={entry.id===e.id} className={entry.id===e.id?"selected":""}><span className="station-number">{String(e.id).padStart(2,"0")}</span><span>{shortTitle(e.id)}{e.id===12&&!caseComplete?" (gesperrt)":""}</span>{e.id===12&&!caseComplete?<LockKeyhole size={14}/>:visited.includes(e.id)&&<Check size={14} aria-label="Tagebuchblatt geöffnet"/>}</button>)}</div>
      </aside>
    </section>
    <section className="cover-bottom"><Link href="/akte" className="case-invite"><Fingerprint size={37} strokeWidth={1.2}/><div><span className="eyebrow">DEINE SPURENSUCHE</span><h2>Die Akte El Dorado</h2><p>Rekonstruiere die Reise. Prüfe die Beweise.</p><span className="case-link">Akte öffnen →</span></div><ul className="case-trail" aria-label="Drei Aufgaben"><li>Reise ordnen</li><li>Quellen prüfen</li><li>Wendepunkt finden</li></ul></Link></section>
    <footer className="site-foot"><span>Ein Schulprojekt · Historisch inspirierte Fiktion</span><span>Mateo ist eine fiktive Figur. Seine Einträge sind keine historischen Originalquellen.</span></footer>
  </main>;
}
// Lasse Hammann · Original paragraphs remain untouched.
export function JournalPage({entry}:{entry:JournalEntry}) {
  const caseComplete = useCaseComplete();
  const heading=useRef<HTMLHeadingElement>(null);
  const [large,setLarge]=useState(false);
  useEffect(()=>{if(entry.id===12&&caseComplete!==true)return;try{const raw=JSON.parse(localStorage.getItem("eldorado-read")||"[]");const previous=Array.isArray(raw)?raw:[];localStorage.setItem("eldorado-read",JSON.stringify([...new Set([...previous,entry.id])]));}catch{}heading.current?.focus({preventScroll:true});},[entry.id,caseComplete]);
  if(entry.id===12&&caseComplete!==true)return <main className="app-shell"><Masthead/><article className="journal-sheet"><div className="entry-heading"><p className="eyebrow">BLATT 12</p><h1>{caseComplete===null?"Fortschritt wird geprüft":"Der letzte Eintrag ist gesperrt."}</h1></div>{caseComplete===false&&<><p>Schließe zuerst die Akte El Dorado erfolgreich ab.</p><Link className="button primary" href="/akte">Akte untersuchen</Link></>}<Link className="back-link" href="/">Zur Expeditionskarte</Link></article></main>;
  return <main className="app-shell"><Masthead/><div className="reader-layout"><aside className="reader-index"><Link href="/" className="back-link"><Compass size={17}/> Zur Expeditionskarte</Link><p className="eyebrow">DIE ZWÖLF BLÄTTER</p><nav aria-label="Tagebucheinträge">{journalEntries.map(e=><Link href={e.id===12&&!caseComplete?"/akte":`/journal/${e.id}`} key={e.id} aria-current={e.id===entry.id?"page":undefined}><span>{String(e.id).padStart(2,"0")}</span>{shortTitle(e.id)}{e.id===12&&!caseComplete?" (gesperrt)":""}</Link>)}</nav><Link href="/akte" className="reader-case"><Fingerprint size={20}/> Die Akte El Dorado</Link></aside><div className="reader-main"><div className="reader-tools"><span>BLATT {String(entry.id).padStart(2,"0")} <span>/ 12</span></span><button className="text-size" aria-pressed={large} onClick={()=>setLarge(!large)}>Aa <span>{large?"Normalschrift":"Größere Schrift"}</span></button></div><article key={entry.id} className={`journal-sheet ${large?"large-text":""}`}><header className="sheet-header"><span>MATEO DE ÁVILA</span><span>1541–1542</span></header><div className="entry-heading"><p className="eyebrow">AUFZEICHNUNG {String(entry.id).padStart(2,"0")}</p><h1 ref={heading} tabIndex={-1}>{entry.title}</h1><p className="entry-date">{entry.date}</p></div><div className="entry-content">{entry.content.split("\n\n").map((p,i)=><p key={i}>{p}</p>)}</div><div className="folio">{String(entry.id).padStart(2,"0")} <span>—</span> XII</div></article><nav className="page-navigation" aria-label="Im Tagebuch blättern"><div>{entry.id>1&&<Link className="button secondary" href={`/journal/${entry.id-1}`}>Vorheriges Blatt</Link>}</div><Link href="/" aria-label="Zurück zur Expeditionskarte"><Compass size={21}/> Karte</Link><div>{entry.id<12&&(entry.id!==11||caseComplete)?<Link className="button primary" href={`/journal/${entry.id+1}`}>Nächstes Blatt</Link>:<Link className="button primary" href="/akte">Akte untersuchen</Link>}</div></nav></div><aside className="reader-note"><span className="eyebrow">ZUM TAGEBUCH</span><p>Fray Mateo de Ávila ist ein fiktiver Erzähler. Seine Geschichte orientiert sich an der Expedition von Pizarro und Orellana.</p><span className="note-rule"/><p>Lies zwischen Hoffnung und Zweifel – und prüfe anschließend die Spuren in der Akte.</p></aside></div></main>;
}
