"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { StudentButton } from "@/components/student-button";
import { playSound } from "@/lib/sounds";
import { soundSettings } from "@/lib/student-sound-settings";

const parts = {
  planet: {x: 22, y: 20, label: "Planeta con anillo"},
  moon: {x: 220, y: 20, label: "Luna con cráteres"},
  window: {x: 120, y: 67, label: "Ventana del cohete"},
  hills: {x: 218, y: 132, label: "Montañas violetas"},
} as const;
type Piece = keyof typeof parts;
const size = {w:80,h:60};

const pictureRounds = [
  { missing:"moon", position:"arriba a la derecha", clue:"Mira arriba a la derecha: el recorte continúa el borde redondo de la luna.", options:["hills","moon","window","planet"] },
  { missing:"window", position:"en el centro", clue:"Mira el cuerpo del cohete. Le falta una parte que va en el centro.", options:["planet","hills","moon","window"] },
  { missing:"planet", position:"arriba a la izquierda", clue:"Mira arriba a la izquierda: sigue la línea del anillo naranja.", options:["planet","moon","window","hills"] },
] as const satisfies readonly {missing:Piece;position:string;clue:string;options:readonly Piece[]}[];

function SceneArt() {
  return <>
    <path fill="#182c64" d="M0 0h320v200H0z"/>
    <circle cx="33" cy="112" r="2" fill="#eaf6ff"/><circle cx="109" cy="36" r="2" fill="#eaf6ff"/>
    <circle cx="211" cy="92" r="2" fill="#eaf6ff"/><circle cx="294" cy="112" r="2" fill="#eaf6ff"/>
    <path fill="#b8d3ff" d="m109 110 3 7 7 3-7 3-3 7-3-7-7-3 7-3zm86-88 2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>
    <circle cx="64" cy="55" r="26" fill="#f4aa62"/>
    <path d="M41 62a26 26 0 0 0 45 6" fill="none" stroke="#dd824e" strokeWidth="5" strokeLinecap="round"/>
    <ellipse cx="64" cy="55" rx="48" ry="9" transform="rotate(-18 64 55)" fill="none" stroke="#ffda91" strokeWidth="5"/>
    <circle cx="260" cy="49" r="34" fill="#c5dfff"/>
    <circle cx="247" cy="37" r="8" fill="#8db3ec"/><circle cx="270" cy="56" r="10" fill="#9bbcef"/><circle cx="248" cy="66" r="4" fill="#8db3ec"/>
    <path fill="#ac91ec" d="M0 155 23 130l40 37 35-27 28 29 52-9 31-26 29 24 31-41 51 40v43H0z"/>
    <path fill="#7964c5" d="m0 175 49-18 33 24 50-11 43 12 54-10 46 15 45-15v28H0z"/>
    <path fill="#a7cf60" d="M137 97c-19 11-23 24-22 40l24-11m44-29c19 11 23 24 22 40l-24-11"/>
    <path fill="#e7f1ff" stroke="#6d9fe1" strokeWidth="2" d="M138 133c-8-25-12-67 22-101 34 34 30 76 22 101z"/>
    <path fill="#a7cf60" d="M137 64c4-10 13-23 23-32 10 9 19 22 23 32z"/>
    <circle cx="160" cy="92" r="19" fill="#182c64"/><circle cx="160" cy="92" r="14" fill="#78cbe4"/>
    <path d="M152 91q0-8 8-9" fill="none" stroke="#dcf7ff" strokeWidth="3" strokeLinecap="round"/>
    <path fill="#ffb761" d="M147 135h26c0 19-9 31-13 35-4-4-13-16-13-35z"/>
    <path fill="#fff0ad" d="M154 137h12c-1 8-3 13-6 17-3-4-5-9-6-17z"/>
  </>;
}

function PieceArt({name}: {name:Piece}) {
  const {x,y}=parts[name];
  return <svg viewBox={`${x} ${y} ${size.w} ${size.h}`} className="block w-full rounded-lg" aria-hidden="true" focusable="false"><SceneArt /></svg>;
}

function StudentPicturePieces({index,onNext,last}: {index:number;onNext:()=>void;last:boolean}) {
  const data=pictureRounds[index];
  const missing=parts[data.missing];
  const hintId=useId();
  const title=useRef<HTMLHeadingElement>(null);
  const next=useRef<HTMLButtonElement>(null);
  const [answer,setAnswer]=useState<Piece|null>(null);
  const [hint,setHint]=useState(false);
  const right=answer===data.missing;

  useEffect(() => {title.current?.focus();},[]);
  useEffect(() => {if(right) next.current?.focus();},[right]);

  return <>
    <h2 ref={title} tabIndex={-1} className="text-lg font-black text-amiko-ink">¿Qué pieza falta?</h2>
    <p className="text-sm font-bold text-amiko-muted">Mira el hueco. Toca la pieza que encaja.</p>
    <svg viewBox="0 0 320 200" className="block w-full rounded-2xl" role="img"
      aria-label={right ? "Ilustración del cohete completa" : `Cohete en el espacio. Falta una pieza ${data.position}.`}>
      <SceneArt />
      {!right && <>
        <rect x={missing.x} y={missing.y} width={size.w} height={size.h} rx="7" fill="#f8fbff" stroke="#88a7d0" strokeWidth="3" strokeDasharray="6 4"/>
        <text x={missing.x+40} y={missing.y+39} textAnchor="middle" fill="#173263" fontSize="28" fontWeight="800" aria-hidden="true">?</text>
      </>}
    </svg>
    <div className="grid grid-cols-2 gap-2" role="group" aria-label="Piezas para elegir">
      {data.options.map((piece) => (
        <button key={piece} type="button" aria-label={parts[piece].label} disabled={right}
          onClick={() => {
            setAnswer(piece);
            if (piece === data.missing && soundSettings.canPlay()) playSound("confirm");
          }}
          className={`focus-ring relative min-h-12 rounded-xl border-2 p-1 transition-colors ${answer===piece ? right ? "border-emerald-700 bg-emerald-50" : "border-amber-700 bg-amber-50" : "border-slate-200 bg-white hover:border-amiko-blue"}`}>
          <PieceArt name={piece}/>
          {answer===piece && <span aria-hidden="true" className={`absolute right-2 top-2 rounded-full px-1.5 text-sm font-black ${right ? "bg-emerald-800 text-white" : "bg-amber-100 text-amber-950"}`}>{right ? "✓" : "↻"}</span>}
        </button>
      ))}
    </div>
    <p role="status" aria-live="polite" className="min-h-6 text-sm font-bold text-amiko-navy">
      {right ? "¡Encaja! Completaste la imagen." : answer ? "Esa pieza no encaja. Prueba otra." : ""}
    </p>
    {right ? <button ref={next} type="button" onClick={onNext} className="focus-ring min-h-12 w-full rounded-[20px] bg-amiko-blue px-4 font-black text-white">{last ? "Terminar" : "Siguiente reto"}</button> : <>
      <StudentButton type="button" variant="tertiary" aria-expanded={hint} aria-controls={hintId} className="min-h-11 px-4" onClick={() => setHint(!hint)}>{hint ? "Ocultar pista" : "Ver pista"}</StudentButton>
      <p hidden={!hint} id={hintId} className="text-sm font-bold text-amiko-muted">{data.clue}</p>
    </>}
  </>;
}

export function StudentPictureGame() {
  const pathname = usePathname();
  const resources = pathname.startsWith("/demo/") ? "/demo/student-portal/recursos" : "/student-portal/recursos";
  const [index, setIndex] = useState(0);

  return (
    <section className="mx-auto max-w-sm space-y-4 pb-20">
      <StudentButton href={resources} variant="tertiary" className="min-h-11 px-4 text-sm">Volver a Recursos</StudentButton>
      <h1 className="text-2xl font-black text-amiko-navy">Piezas visuales</h1>
      {index < pictureRounds.length ? (
        <div className="space-y-3 rounded-[22px] border border-slate-100 bg-white p-4 shadow-card">
          <p className="text-sm font-bold text-amiko-muted">Reto {index + 1} de {pictureRounds.length}</p>
          <StudentPicturePieces key={index} index={index} last={index + 1 === pictureRounds.length} onNext={() => setIndex(index + 1)} />
        </div>
      ) : (
        <div className="space-y-4 rounded-[22px] bg-amiko-mint p-5">
          <p role="status" className="font-black">¡Completaste las tres imágenes!</p>
          <StudentButton type="button" className="min-h-11 px-4" onClick={() => setIndex(0)}>Volver a jugar</StudentButton>
        </div>
      )}
    </section>
  );
}

export function PicturePiecesCover() {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" className="block aspect-[4/3] w-full">
      <SceneArt />
      <rect x="120" y="67" width="80" height="60" rx="7" fill="#f8fbff" stroke="#88a7d0" strokeWidth="3" strokeDasharray="6 4" />
      <text x="160" y="106" textAnchor="middle" fill="#173263" fontSize="28" fontWeight="800">?</text>
    </svg>
  );
}
