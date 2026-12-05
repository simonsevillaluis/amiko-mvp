"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { StudentButton } from "@/components/student-button";

const animals = {
  dolphin: { name: "Delfín", asset: "1f42c", habitat: "sea" },
  camel: { name: "Camello", asset: "1f42a", habitat: "desert" },
  bear: { name: "Oso polar", asset: "1f43b_200d_2744_fe0f", habitat: "arctic" },
} as const;

const habitats = {
  desert: { name: "Desierto", asset: "1f3dc", background: "bg-amber-50" },
  arctic: { name: "Hielo del Ártico", asset: "1f9ca", background: "bg-indigo-50" },
  sea: { name: "Mar", asset: "1f30a", background: "bg-sky-50" },
} as const;

type Animal = keyof typeof animals;
type Habitat = keyof typeof habitats;
const animalIds = Object.keys(animals) as Animal[];
const habitatIds = Object.keys(habitats) as Habitat[];

function Picture({ asset }: { asset: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img alt="" src={`/habitats/emoji_u${asset}.svg`} className="mx-auto h-14 w-14 object-contain" />;
}

export function StudentAnimalHabitats() {
  const pathname = usePathname();
  const resources = pathname.startsWith("/demo/") ? "/demo/student-portal/recursos" : "/student-portal/recursos";
  const [selected, setSelected] = useState<Animal | null>(null);
  const [placements, setPlacements] = useState<Partial<Record<Habitat, Animal>>>({});
  const [confirmed, setConfirmed] = useState<Habitat[]>([]);
  const [retry, setRetry] = useState(false);
  const [firstScore, setFirstScore] = useState<number | null>(null);
  const finished = confirmed.length === habitatIds.length;
  const ready = habitatIds.every((habitat) => placements[habitat]);

  function place(habitat: Habitat) {
    if (!selected || confirmed.includes(habitat)) return;
    const next = { ...placements };
    const oldHabitat = habitatIds.find((key) => next[key] === selected);
    if (oldHabitat) delete next[oldHabitat];
    next[habitat] = selected;
    setPlacements(next);
    setSelected(null);
    setRetry(false);
  }

  function check() {
    if (!ready) return;
    const correct = habitatIds.filter((key) => {
      const animal = placements[key];
      return animal && animals[animal].habitat === key;
    });
    if (firstScore === null) setFirstScore(correct.length);
    setConfirmed(correct);
    setRetry(correct.length < habitatIds.length);
  }

  function restart() {
    setSelected(null);
    setPlacements({});
    setConfirmed([]);
    setRetry(false);
    setFirstScore(null);
  }

  return (
    <section className="mx-auto max-w-sm space-y-4 pb-20">
      <StudentButton href={resources} variant="tertiary" className="min-h-11 px-4 text-sm">Volver a Recursos</StudentButton>
      <div>
        <p className="text-sm font-bold text-amiko-muted">Práctica de Ciencias</p>
        <h1 className="mt-1 text-2xl font-black text-amiko-navy">Dónde viven los animales</h1>
        <p className="mt-2 text-sm font-bold text-amiko-muted">Toca un animal y después el lugar donde vive.</p>
      </div>

      <div role="group" aria-label="Animales" className="grid grid-cols-3 gap-2">
        {animalIds.map((id) => {
          const animal = animals[id];
          const placed = habitatIds.some((key) => placements[key] === id);
          const locked = confirmed.includes(animal.habitat);
          return (
            <button key={id} type="button" disabled={locked} aria-pressed={selected === id}
              className={`focus-ring flex min-h-24 flex-col items-center justify-center gap-1 rounded-2xl border-2 px-1 py-2 text-sm font-black text-amiko-ink ${selected === id ? "border-amiko-blue bg-amiko-sky" : "border-slate-200 bg-white"}`}
              onClick={() => setSelected(selected === id ? null : id)}>
              <Picture asset={animal.asset} />
              {animal.name}
              {placed && <span className="text-[11px] font-bold text-amiko-muted">{locked ? "Correcto" : "Ubicado"}</span>}
            </button>
          );
        })}
      </div>

      <div role="group" aria-label="Hábitats" className="grid grid-cols-3 items-stretch gap-2">
        {habitatIds.map((id) => {
          const habitat = habitats[id];
          const assigned = placements[id];
          const correct = confirmed.includes(id);
          return (
            <button key={id} type="button" disabled={correct || !selected}
              aria-label={assigned ? `${habitat.name}: ${animals[assigned].name}${correct ? ", correcto" : ""}` : habitat.name}
              className={`focus-ring flex min-h-28 flex-col items-center justify-center gap-1 rounded-2xl border-2 px-1 py-2 text-sm font-black leading-tight text-amiko-ink ${habitat.background} ${correct ? "border-emerald-600" : selected ? "border-amiko-blue" : "border-slate-200"}`}
              onClick={() => place(id)}>
              <Picture asset={habitat.asset} />
              {habitat.name}
              {assigned && <span className="rounded-md bg-white px-1 py-0.5 text-[11px] font-bold text-amiko-navy">{animals[assigned].name}</span>}
            </button>
          );
        })}
      </div>

      <p role="status" className="min-h-6 text-sm font-bold text-amiko-navy">
        {finished ? "¡Encontraste el hogar de los tres animales!"
          : selected ? `Seleccionaste ${animals[selected].name}. Ahora toca un lugar.`
          : retry ? `${confirmed.length} de 3 correctos. Puedes mover los que faltan.`
          : "Coloca los tres animales y comprueba tus respuestas."}
      </p>

      {finished ? (
        <div className="space-y-3 rounded-2xl bg-amiko-mint p-4">
          <p className="text-sm font-bold text-amiko-navy">Primer intento: {firstScore} de 3 correctos.</p>
          <StudentButton type="button" className="min-h-11 px-4" onClick={restart}>Volver a practicar</StudentButton>
        </div>
      ) : (
        <StudentButton type="button" disabled={!ready} className="min-h-12 w-full px-4" onClick={check}>
          Comprobar respuestas
        </StudentButton>
      )}
    </section>
  );
}
