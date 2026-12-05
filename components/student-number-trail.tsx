"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { AmikoMark } from "@/components/student-portal-icons";
import { StudentButton } from "@/components/student-button";

const stations = [
  { x: 23, y: 78 },
  { x: 72, y: 68 },
  { x: 39, y: 48 },
  { x: 78, y: 33 },
  { x: 19, y: 23 },
  { x: 54, y: 15 },
];

export function StudentNumberTrail() {
  const pathname = usePathname();
  const resources = pathname.startsWith("/demo/") ? "/demo/student-portal/recursos" : "/student-portal/recursos";
  const [visited, setVisited] = useState(0);
  const [retry, setRetry] = useState(false);
  const finished = visited === stations.length;
  const position = stations[visited - 1] ?? { x: 11, y: 93 };

  function visit(index: number) {
    if (index !== visited) {
      setRetry(true);
      return;
    }
    setRetry(false);
    setVisited(visited + 1);
  }

  return (
    <section className="mx-auto max-w-sm space-y-4 pb-20">
      <StudentButton href={resources} variant="tertiary" className="min-h-11 px-4 text-sm">Volver a Recursos</StudentButton>
      <div>
        <h1 className="text-2xl font-black text-amiko-navy">Ruta espacial</h1>
        <p className="mt-1 text-sm font-bold text-amiko-muted">Toca los números del 1 al 6 en orden.</p>
      </div>

      <div className="relative isolate aspect-[4/3] overflow-hidden rounded-3xl bg-[#101f40] bg-[radial-gradient(ellipse_at_top_right,#284b73,transparent_65%)]">
        <div aria-hidden="true" className="absolute -right-9 -top-9 size-36 rounded-full border border-cyan-200/25 bg-cyan-200/10" />
        <div aria-hidden="true" className="absolute -bottom-12 -left-7 size-32 rounded-full border border-indigo-200/20 bg-indigo-300/10" />
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full">
          <g fill="#bde9fc" opacity=".65">
            <circle cx="11" cy="44" r=".6" /><circle cx="58" cy="36" r=".5" />
            <circle cx="91" cy="56" r=".8" /><circle cx="41" cy="64" r=".6" />
            <circle cx="36" cy="10" r=".6" /><circle cx="88" cy="15" r=".6" />
            <circle cx="67" cy="88" r=".7" /><circle cx="48" cy="86" r=".5" />
          </g>
          {visited > 1 && (
            <polyline
              points={stations.slice(0, visited).map(({ x, y }) => `${x},${y}`).join(" ")}
              fill="none"
              stroke="#a7f3d0"
              strokeWidth="1.2"
              strokeDasharray="1.4 2"
              strokeLinecap="round"
            />
          )}
        </svg>

        {stations.map(({ x, y }, index) => {
          const done = index < visited;
          return (
            <button
              key={index}
              type="button"
              aria-label={done ? `Número ${index + 1}, completado` : `Número ${index + 1}`}
              disabled={done}
              onClick={() => visit(index)}
              style={{ left: `${x}%`, top: `${y}%` }}
              className={`absolute grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border text-xl font-black tabular-nums focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:size-14 ${
                done ? "border-emerald-200/70 bg-[#b8ebcf] text-[#153b37]" : "border-sky-100/55 bg-[#36577d] text-white hover:bg-[#466d99]"
              }`}
            >
              {index + 1}
            </button>
          );
        })}

        <div
          aria-hidden="true"
          style={{ left: `${position.x}%`, top: `${position.y}%` }}
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[125%] rounded-full bg-white p-0.5 shadow-md motion-safe:transition-[left,top] motion-safe:duration-300"
        >
          <AmikoMark className="size-7 sm:size-8" />
        </div>
      </div>

      <p role="status" className="min-h-6 text-sm font-bold text-amiko-navy">
        {finished ? "¡Llegaste con Amiko!" : retry ? `Busca el número ${visited + 1}.` : `${visited} de 6 números encontrados`}
      </p>
      {finished && (
        <StudentButton type="button" className="min-h-12 w-full px-4" onClick={() => setVisited(0)}>
          Volver a jugar
        </StudentButton>
      )}
    </section>
  );
}
