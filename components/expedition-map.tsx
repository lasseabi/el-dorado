"use client";
// Lasse Hammann · One coordinate system for map, touch gestures and hotspots.
import { useEffect, useRef, useState } from "react";
import { Plus, Minus, Maximize, Scan } from "lucide-react";
import { mapHotspots } from "@/lib/journal-data";
export function ExpeditionMap({selected,onSelect,visited,lastUnlocked}:{selected:number;onSelect:(n:number)=>void;visited:number[];lastUnlocked:boolean}) {
  const box=useRef<HTMLDivElement>(null),surface=useRef<HTMLDivElement>(null);
  const view=useRef({s:1,x:0,y:0});
  const [zoom,setZoom]=useState(1),[error,setError]=useState("");
  const [maxZoom,setMaxZoom]=useState(5),[scale,setScale]=useState({km:800,width:130});
  const pointers=useRef(new Map<number,{x:number;y:number}>());
  const dragged=useRef(false),previousSelection=useRef(selected);
  const dragStart=useRef({x:0,y:0});
  function apply(s:number,x:number,y:number) {
    const b=box.current;if(!b)return;
    // Lasse Hammann · Never enlarge raster beyond its native CSS-pixel resolution.
    const width=Math.min(1536,b.clientWidth);
    const maximum=Math.max(1,1536/width);setMaxZoom(maximum);s=Math.max(1,Math.min(maximum,s));
    const limitX=Math.max(0,(width*s-b.clientWidth)/2),limitY=Math.max(0,(width*590/1536*s-b.clientHeight)/2);
    const v={s,x:Math.max(-limitX,Math.min(limitX,x)),y:Math.max(-limitY,Math.min(limitY,y))};view.current=v;
    if(surface.current){surface.current.style.transform=`translate(${v.x}px,${v.y}px) scale(${v.s})`;surface.current.style.setProperty("--inverse-zoom",String(1/v.s));}setZoom(s);
    // Original printed scale: 800 km spans approximately 281 source pixels.
    const pxPerKm=(281/800)*(width/1536)*s;
    const km=[25,50,100,200,400,800,1200,1600,2400].filter(n=>n*pxPerKm<=140).pop()??25;
    setScale({km,width:km*pxPerKm});
  }
  function zoomAt(next:number,cx?:number,cy?:number) {
    const b=box.current;if(!b)return;const r=b.getBoundingClientRect(),v=view.current;
    const px=(cx??r.left+r.width/2)-r.left-r.width/2,py=(cy??r.top+r.height/2)-r.top-r.height/2,s=Math.max(1,Math.min(Math.max(1,1536/b.clientWidth),next)),ratio=s/v.s;
    apply(s,px-(px-v.x)*ratio,py-(py-v.y)*ratio);
  }
  useEffect(()=>{const b=box.current;if(!b)return;const wheel=(e:WheelEvent)=>{e.preventDefault();zoomAt(view.current.s*Math.exp(-e.deltaY*.0015),e.clientX,e.clientY);};b.addEventListener("wheel",wheel,{passive:false});const observer=new ResizeObserver(()=>apply(view.current.s,view.current.x,view.current.y));observer.observe(b);return()=>{b.removeEventListener("wheel",wheel);observer.disconnect();};},[]);
  useEffect(()=>{if(previousSelection.current===selected)return;previousSelection.current=selected;if(selected<0)return;const b=box.current;if(!b)return;const p=mapHotspots[selected],s=Math.min(Math.max(2,view.current.s),Math.max(1,1536/b.clientWidth));apply(s,(.5-p.x/100)*b.clientWidth*s,(.5-p.y*707/590/100)*b.clientWidth*590/1536*s);},[selected]);
  function geometry(){const pts=[...pointers.current.values()];return {x:pts.reduce((a,p)=>a+p.x,0)/pts.length,y:pts.reduce((a,p)=>a+p.y,0)/pts.length,d:pts.length===2?Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y):0};}
  return <div className="map-frame"><div ref={box} className="map-viewport" tabIndex={0} role="region" aria-label="Interaktive Expeditionskarte. Plus und Minus zum Zoomen, Pfeiltasten zum Verschieben, 0 für Gesamtansicht."
    onKeyDown={e=>{if(e.target!==e.currentTarget)return;const v=view.current;if(["+","=","-","0","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key))e.preventDefault();if(e.key==="+"||e.key==="=")zoomAt(v.s*1.3);if(e.key==="-")zoomAt(v.s/1.3);if(e.key==="0")apply(1,0,0);if(e.key==="ArrowLeft")apply(v.s,v.x+60,v.y);if(e.key==="ArrowRight")apply(v.s,v.x-60,v.y);if(e.key==="ArrowUp")apply(v.s,v.x,v.y+60);if(e.key==="ArrowDown")apply(v.s,v.x,v.y-60);}}
    onPointerDown={e=>{if(e.button!==0)return;dragged.current=false;dragStart.current={x:e.clientX,y:e.clientY};pointers.current.set(e.pointerId,{x:e.clientX,y:e.clientY});((e.target as HTMLElement).closest("button")??e.currentTarget).setPointerCapture(e.pointerId);}}
    onPointerMove={e=>{if(!pointers.current.has(e.pointerId))return;const before=geometry();if(pointers.current.size>1||Math.hypot(e.clientX-dragStart.current.x,e.clientY-dragStart.current.y)>5)dragged.current=true;pointers.current.set(e.pointerId,{x:e.clientX,y:e.clientY});const after=geometry();if(before.d&&after.d)zoomAt(view.current.s*after.d/before.d,before.x,before.y);const v=view.current;apply(v.s,v.x+after.x-before.x,v.y+after.y-before.y);}}
    onPointerUp={e=>pointers.current.delete(e.pointerId)} onPointerCancel={e=>pointers.current.delete(e.pointerId)} onLostPointerCapture={e=>pointers.current.delete(e.pointerId)}>
      <div ref={surface} className="map-surface"><img src={(process.env.NEXT_PUBLIC_BASE_PATH || "/el-dorado") + "/assets/expedition-map.png"} width={1536} height={707} alt="Originalkarte der Expedition mit der Route von Quito bis Marajó." draggable={false} fetchPriority="high"/>{mapHotspots.map((p,i)=><button className={`map-hotspot ${i===selected?"active":""} ${visited.includes(p.journalPage)?"visited":""}`} key={p.id} style={{left:`${p.x}%`,top:`${p.y*707/590}%`}} aria-label={`Kartenpunkt ${p.journalPage} – Tagebuchblatt ${p.journalPage}${p.journalPage===12&&!lastUnlocked?" (gesperrt)":""}`} aria-pressed={selected===i} onClick={e=>{if(e.detail===0||!dragged.current)onSelect(i);}}><span/>{i===selected&&<span className="marker-label">Blatt {String(p.journalPage).padStart(2,"0")}{p.journalPage===12&&!lastUnlocked?" (gesperrt)":""}</span>}</button>)}</div>
    </div><span className="map-badge">EXPEDITION 1541–1542</span><div className="map-toolbar" aria-label="Kartenwerkzeuge"><button aria-label="Vergrößern" disabled={zoom>=maxZoom-.001} title={zoom>=maxZoom-.001?"Originalauflösung erreicht":"Vergrößern"} onClick={()=>zoomAt(view.current.s*1.35)}><Plus size={20}/></button><output aria-live="polite">{Math.round(zoom*100)}%</output><button aria-label="Verkleinern" disabled={zoom<=1} onClick={()=>zoomAt(view.current.s/1.35)}><Minus size={20}/></button><span/><button aria-label="Gesamtansicht" onClick={()=>apply(1,0,0)}><Scan size={20}/></button><button aria-label="Karte im Vollbild" onClick={async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await box.current?.parentElement?.requestFullscreen();}catch{setError("Vollbild wird von diesem Browser nicht unterstützt.");}}}><Maximize size={19}/></button></div><div className="live-scale" aria-label={`Kartenmaßstab: Balken entspricht ungefähr ${scale.km} Kilometern`}><div className="scale-label"><span>0</span><span>ca. {scale.km} km</span></div><div className="scale-bar" style={{width:scale.width}}/><small>Maßstab der Originalkarte</small></div><span className="north-indicator" aria-label="Norden oben">N<br/>↑</span>{zoom>=maxZoom-.001&&<span className="resolution-note">Originalauflösung</span>}{error&&<p role="status" className="map-error">{error}</p>}</div>;
}

