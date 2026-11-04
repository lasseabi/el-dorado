"use client";
// Lasse Hammann · A source-based investigation, without time pressure.
import Link from "next/link";
import type { PointerEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { BookOpen, Check, ChevronUp, ChevronDown, Compass, Fingerprint, GripVertical, LockKeyhole, RotateCcw, X } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Masthead } from "@/components/journal";
import { journalEntries } from "@/lib/journal-data";
import { events, initialOrder, questions, turningPoints, findings } from "@/lib/case-data";
type GameState={step:number;order:string[];solved:boolean;question:number;choice:number|null;completed:number[]};
const fresh=():GameState=>({step:0,order:[...initialOrder],solved:false,question:0,choice:null,completed:[]});
const stepNames=["Die Reise ordnen","Beweise verbinden","Den Wendepunkt finden"];
export function CaseGame(){
  const [state,setState]=useState<GameState>(fresh),[ready,setReady]=useState(false),[message,setMessage]=useState("");
  const [source,setSource]=useState<number|null>(null),[resetOpen,setResetOpen]=useState(false);
  const heading=useRef<HTMLHeadingElement>(null);
  const {step,order,solved,question,choice,completed}=state;
  useEffect(()=>{try{const s=JSON.parse(localStorage.getItem("eldorado-case-v1")||"null");if(s&&Number.isInteger(s.step)&&s.step>=0&&s.step<=3&&Array.isArray(s.order)&&s.order.length===5&&new Set(s.order).size===5&&s.order.every((id:string)=>events.some(e=>e.id===id))&&Number.isInteger(s.question)&&s.question>=0&&s.question<3&&typeof s.solved==="boolean"&&(s.choice===null||Number.isInteger(s.choice)&&s.choice>=0&&s.choice<3)&&Array.isArray(s.completed)&&s.completed.every((n:number)=>[0,1,2].includes(n)))setState(s);}catch{}setReady(true);},[]);
  useEffect(()=>{if(ready)try{localStorage.setItem("eldorado-case-v1",JSON.stringify(state));}catch{}},[state,ready]);
  useEffect(()=>{heading.current?.focus({preventScroll:true});},[step,question]);
  function update(p:Partial<GameState>){setState(s=>({...s,...p}));setMessage("");}
  function move(id:string,index:number){if(solved)return;const next=order.filter(x=>x!==id);next.splice(index,0,id);update({order:next});}
  const drag = useRef<{pointer:number; startY:number} | null>(null);
  const [destination,setDestination] = useState<string | null>(null);

  function startDrag(event:PointerEvent<HTMLLIElement>){
    if(solved || !event.isPrimary || event.button !== 0 || (event.target as Element).closest("button")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {pointer:event.pointerId, startY:event.clientY};
  }

  function trackDrag(event:PointerEvent<HTMLLIElement>, finish=false){
    const gesture = drag.current;
    if(!gesture || gesture.pointer !== event.pointerId) return;
    const row = event.currentTarget;
    const offset = event.clientY - gesture.startY;
    const rows = Array.from(row.parentElement!.children);
    const target = rows.findIndex(item => {
      const bounds = item.getBoundingClientRect();
      const shift = item === row ? parseFloat(row.style.getPropertyValue("--drag-offset")) || 0 : 0;
      return event.clientY >= bounds.top - shift - 5 && event.clientY <= bounds.bottom - shift + 5;
    });
    if(finish){
      if(Math.abs(offset) >= 5 && target >= 0 && rows[target] !== row) move(row.dataset.event!,target);
      clearDrag(row);
    } else if(Math.abs(offset) >= 5){
      row.style.setProperty("--drag-offset",offset+"px");
      row.classList.add("dragging");
      setDestination(rows[target] === row ? null : order[target] ?? null);
    }
  }

  function clearDrag(row:HTMLLIElement){
    drag.current = null;
    row.style.removeProperty("--drag-offset");
    row.classList.remove("dragging");
    setDestination(null);
  }
  function check(){
    if(step===0){if(order.every((id,i)=>id===events[i].id)){update({solved:true,completed:[...new Set([...completed,0])]});setMessage("Die Reihenfolge stimmt. Die Reise lässt sich jetzt nachvollziehen.");}else setMessage("Noch nicht ganz. Achte auf Ursache und Folge: Was muss bereits geschehen sein, damit das nächste Ereignis möglich wird? Die Textauszüge helfen dir dabei.");}
    if(step===1){if(choice===questions[question].correct){update({solved:true,...(question===2?{completed:[...new Set([...completed,1])]}:{})});setMessage(questions[question].note);}else setMessage("Diese Stelle belegt die Aussage nicht unmittelbar. Achte darauf, was tatsächlich beobachtet oder ausdrücklich nicht bestätigt wird.");}
    if(step===2){if(choice===1){update({solved:true,completed:[...new Set([...completed,2])]});setMessage("Genau. In Aparia wird aus der Goldsuche ausdrücklich die Suche nach einem Weg nach Hause. Hunger und Strömung erklären diese Wendung.");}else if(choice!==null)setMessage(turningPoints[choice].hint);}
  }
  function next(){if(step===1&&question<2)update({question:question+1,choice:null,solved:false});else update({step:step+1,choice:null,solved:false});}
  const sourceEntry=source?journalEntries[source-1]:null;
  return <main className="app-shell case-shell"><Masthead/><div className="case-top"><Link className="back-link" href="/"><Compass size={16}/> Zur Expeditionskarte</Link><span>Dein Fortschritt bleibt in diesem Browser gespeichert.</span></div>
    <header className="case-heading"><div><p className="eyebrow">DIE SPURENSUCHE</p><h1>Die Akte El Dorado<span>.</span></h1><p>Warum wurde aus der Suche nach Gold eine Suche nach einem Weg nach Hause?</p></div><Fingerprint size={70} strokeWidth={.8} aria-hidden="true"/></header>
    <div className="case-layout"><section className="investigation"><div className="case-steps" aria-label="Fortschritt">{stepNames.map((name,i)=><div className={step===i?"current":completed.includes(i)?"done":""} key={name} aria-current={step===i?"step":undefined}><span>{completed.includes(i)?<Check size={15}/>:String(i+1).padStart(2,"0")}</span><strong>{name}</strong></div>)}</div>
      <div className="task-surface" aria-busy={!ready}>
      {step<3?<><div className="task-meta"><span className="eyebrow">AUFGABE {step+1} / 3</span>{step===1&&<span>Beleg {question+1} von 3</span>}<span>Ohne Zeitdruck</span></div>
        <h2 ref={heading} tabIndex={-1}>{stepNames[step]}</h2>
        {step===0&&<><p className="task-intro">Fünf undatierte Spuren, eine Reise. Ordne sie anhand ihrer Ursachen und Folgen. Ziehe die Zettel oder nutze die Hoch-/Runter-Tasten. Die Quellen werden nach der Lösung aufgedeckt.</p><ol className="event-list">{order.map((id,index)=>{const e=events.find(item=>item.id===id)!;return <li key={id} data-event={id} onPointerDown={startDrag} onPointerMove={event=>trackDrag(event)} onPointerUp={event=>trackDrag(event,true)} onLostPointerCapture={event=>clearDrag(event.currentTarget)} className={solved?"verified":destination===id?"drop-target":""}><GripVertical size={17} className="grip"/><span className="event-position">{String(index+1).padStart(2,"0")}</span><div><strong>{e.label}</strong><p>{e.detail}</p><button className="source-link" onClick={()=>setSource(e.page)}><BookOpen size={13}/> {solved ? `Quelle: Blatt ${e.page}` : "Textspur lesen"}</button></div><div className="reorder-controls"><button aria-label={`${e.label} nach oben`} disabled={index===0||solved} onClick={()=>move(id,index-1)}><ChevronUp size={17}/></button><button aria-label={`${e.label} nach unten`} disabled={index===4||solved} onClick={()=>move(id,index+1)}><ChevronDown size={17}/></button></div></li>;})}</ol></>}
        {step===1&&<><p className="task-intro">Welche Textstelle belegt diese Aussage am besten? Wähle einen Beleg. Die Zitate stammen aus Mateos fiktivem Tagebuch.</p><div className="claim"><span>DIE AUSSAGE</span><h3>{questions[question].claim}</h3></div><fieldset className="evidence-options"><legend className="sr-only">Passenden Beleg auswählen</legend>{questions[question].choices.map((c,i)=><label key={`${question}-${i}`} className={`${choice===i?"chosen":""} ${solved&&choice===i?"verified":""}`}><input type="radio" name="evidence" checked={choice===i} disabled={solved} onChange={()=>update({choice:i})}/><span><span className="evidence-label">BELEG {String.fromCharCode(65+i)}{solved && ` · BLATT ${c.page}`}</span><q>{c.text}</q></span></label>)}</fieldset><button className="source-link" onClick={()=>setSource(questions[question].choices[choice??0].page)}><BookOpen size={14}/> {choice===null?"Ersten Beleg":"Gewählten Beleg"} im Zusammenhang lesen</button></>}
        {step===2&&<><p className="task-intro">Mehrere Einträge zeigen Veränderung. Welcher benennt am deutlichsten, dass die Heimkehr die Suche nach El Dorado ersetzt?</p><fieldset className="evidence-options"><legend className="sr-only">Wendepunkt auswählen</legend>{turningPoints.map((t,i)=><label key={t.page} className={`${choice===i?"chosen":""} ${solved&&choice===i?"verified":""}`}><input type="radio" name="turning-point" checked={choice===i} disabled={solved} onChange={()=>update({choice:i})}/><span><span className="evidence-label">SPUR {String.fromCharCode(65+i)}{solved && ` · BLATT ${t.page}`}</span><q>{t.quote.text}</q></span></label>)}</fieldset><button className="source-link" onClick={()=>setSource(turningPoints[choice??0].page)}><BookOpen size={14}/> Im Tagebuch nachlesen</button></>}
        <div className={`task-feedback ${solved?"success":""}`} role="status" aria-live="polite">{message&&<><span>{solved?<Check size={19}/>:<Compass size={19}/>}</span><p>{message}</p></>}</div><div className="task-actions"><span>{solved?"Beweis gesichert.":"Du kannst jederzeit im Tagebuch nachsehen."}</span>{solved?<button className="button primary" onClick={next}>{step===2?"Untersuchung abschließen":step===1&&question<2?"Nächster Beleg":"Nächste Aufgabe"}</button>:<button className="button primary" disabled={!ready||(step>0&&choice===null)} onClick={check}>{step===0?"Reihenfolge prüfen":"Beleg prüfen"}</button>}</div>
      </>:<div className="case-complete"><span className="completion-seal"><Check size={33}/></span><p className="eyebrow">AKTE ABGESCHLOSSEN</p><h2 ref={heading} tabIndex={-1}>Kein Gold.<br/><em>Aber eine Erkenntnis.</em></h2><p>Du hast die Reise rekonstruiert, Behauptungen geprüft und ihren Wendepunkt gefunden.</p><blockquote>„{journalEntries[11].content.split("\n\n").find(p=>p.startsWith("Zwischen dem,"))}“<cite>Mateo de Ávila · Blatt 12</cite></blockquote><Link className="button primary" href="/journal/12">Den letzten Eintrag lesen</Link><button className="button reset-button" onClick={()=>setResetOpen(true)}><RotateCcw size={15}/> Noch einmal untersuchen</button></div>}
      </div></section>
      <aside className="evidence-notebook"><div className="notebook-heading"><Fingerprint size={23}/><h2>Dein Untersuchungsblatt</h2></div><div className="progress-label"><span>{completed.length} von 3 Spuren gesichert</span><span>{Math.round(completed.length/3*100)}%</span></div><Progress value={completed.length/3*100} className="case-progress" aria-label="Gesicherte Spuren"/>{findings.map((f,i)=><div className={`finding ${completed.includes(i)?"unlocked":""}`} key={f.title}><div className="finding-number">{completed.includes(i)?<Check size={15}/>:<LockKeyhole size={15}/>}<span>SPUR {String(i+1).padStart(2,"0")}</span></div>{completed.includes(i)?<><h3>{f.title}</h3><p>{f.text}</p><blockquote>„{f.quote.text}“</blockquote><button className="source-link" onClick={()=>setSource(f.quote.page)}>Beleg auf Blatt {f.quote.page} lesen</button></>:<p>{["Rekonstruiere die Reihenfolge.","Verbinde Aussagen mit Belegen.","Finde die Veränderung des Ziels."][i]}</p>}</div>)}<p className="source-caveat">Du untersuchst eine fiktive Erzählung. Eine Aussage im Tagebuch ist kein unabhängig geprüfter historischer Beweis.</p><button className="restart-link" onClick={()=>setResetOpen(true)}><RotateCcw size={13}/> Untersuchung zurücksetzen</button></aside></div>
    <Dialog open={source!==null} onOpenChange={open=>{if(!open)setSource(null);}}><DialogContent className="source-dialog" showCloseButton={false}><DialogClose className="dialog-close" aria-label="Tagebuch schließen"><X size={20}/></DialogClose><DialogTitle>{solved || step===3 ? sourceEntry?.title : "Undatierter Tagebuchauszug"}</DialogTitle><DialogDescription>{solved || step===3 ? "Originaltext · Quelle zur gelösten Aufgabe" : "Lies auf Zusammenhänge, nicht auf Nummern. Datum und Blattnummer werden nach der Lösung aufgedeckt."}</DialogDescription><div key={source} className="source-scroll" tabIndex={0} role="region" aria-label="Tagebuchtext, scrollbar">{sourceEntry?.content.split("\n\n").map((p,i)=><p key={i}>{p}</p>)}</div><DialogClose className="button primary">Zurück zur Untersuchung</DialogClose></DialogContent></Dialog>
    <Dialog open={resetOpen} onOpenChange={setResetOpen}><DialogContent className="reset-dialog" showCloseButton={false}><DialogTitle>Untersuchung neu beginnen?</DialogTitle><DialogDescription>Deine gesicherten Spuren und Antworten werden zurückgesetzt. Dein Lesefortschritt bleibt erhalten.</DialogDescription><div className="reset-actions"><DialogClose className="button light-secondary">Fortsetzen</DialogClose><button className="button primary" onClick={()=>{setState(fresh());setMessage("");setResetOpen(false);}}>Neu beginnen</button></div></DialogContent></Dialog>
  </main>;
}
