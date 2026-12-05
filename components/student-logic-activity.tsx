"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { StudentButton } from "@/components/student-button";
import { pictureRounds, StudentPicturePieces } from "@/components/student-picture-pieces";

const symbols = {
  estrella: { mark: "★", color: "text-amber-700" },
  luna: { mark: "☾", color: "text-indigo-700" },
  sol: { mark: "☀", color: "text-orange-700" },
  nube: { mark: "☁", color: "text-sky-700" },
  rombo: { mark: "◆", color: "text-violet-700" },
  círculo: { mark: "●", color: "text-emerald-700" },
} as const;

type SymbolName = keyof typeof symbols;
type Round = {
  sequence: SymbolName[];
  options: SymbolName[];
  answer: SymbolName;
  hint: string;
};

const patterns: Round[] = [
  { sequence: ["estrella", "luna", "estrella", "luna"], options: ["luna", "estrella"], answer: "estrella", hint: "Se repite este grupo: estrella, luna." },
  { sequence: ["sol", "sol", "nube", "sol", "sol"], options: ["nube", "sol"], answer: "nube", hint: "Se repite este grupo: sol, sol, nube." },
  { sequence: ["rombo", "círculo", "estrella", "rombo", "círculo"], options: ["rombo", "círculo", "estrella"], answer: "estrella", hint: "Se repite este grupo: rombo, círculo, estrella." },
];

const memory: Round[] = [
  { sequence: ["luna", "sol"], options: ["sol", "luna"], answer: "luna", hint: "Vuelve a mirar la primera figura." },
  { sequence: ["nube", "estrella", "rombo"], options: ["nube", "rombo", "estrella"], answer: "nube", hint: "Vuelve a mirar la primera figura." },
  { sequence: ["círculo", "rombo", "luna", "sol"], options: ["luna", "círculo", "sol"], answer: "círculo", hint: "Vuelve a mirar la primera figura." },
];


const oddOneOut: Round[] = [
  { sequence: ["luna", "luna", "sol"], options: ["luna", "sol"], answer: "sol", hint: "Hay dos lunas y un solo sol." },
  { sequence: ["rombo", "nube", "rombo", "estrella", "nube"], options: ["estrella", "rombo", "nube"], answer: "estrella", hint: "El rombo y la nube aparecen dos veces." },
  { sequence: ["círculo", "luna", "sol", "círculo", "sol"], options: ["sol", "círculo", "luna"], answer: "luna", hint: "Busca la figura que no se repite." },
];

const count: Round[] = [
  { sequence: ["sol", "nube", "sol"], options: ["nube", "sol"], answer: "sol", hint: "Cuenta dos soles y una nube." },
  { sequence: ["nube", "luna", "luna", "nube", "luna"], options: ["luna", "nube"], answer: "luna", hint: "Hay tres lunas y dos nubes." },
  { sequence: ["rombo", "estrella", "círculo", "rombo", "estrella", "rombo"], options: ["círculo", "estrella", "rombo"], answer: "rombo", hint: "Cuenta los tres rombos." },
];

const activities = {
  patterns: { title: "Sigue el patrón", question: "¿Qué figura sigue?", rounds: patterns },
  memory: { title: "Memoria visual", question: "¿Cuál viste primero?", rounds: memory },
  odd: { title: "Encuentra la diferente", question: "¿Qué figura aparece una sola vez?", rounds: oddOneOut },
  count: { title: "Cuenta y compara", question: "¿Qué figura aparece más veces?", rounds: count },
};

type ActivityKind = keyof typeof activities;
const activityOrder: ActivityKind[] = ["patterns", "odd", "count"];
type LogicEntry = {kind:ActivityKind;round:Round} | {kind:"picture";index:number};
const mixedRounds = patterns.flatMap<LogicEntry>((_, index) => [
  ...(index === 0 ? [{kind:"picture" as const,index}] : []),
  ...activityOrder.map((kind) => ({ kind, round: activities[kind].rounds[index] })),
  ...(index > 0 && index < pictureRounds.length ? [{kind:"picture" as const,index}] : []),
]);

function Figure({ name }: { name: SymbolName }) {
  const { mark, color } = symbols[name];
  return (
    <span className="flex flex-col items-center gap-1 capitalize">
      <span aria-hidden="true" className={`text-3xl leading-none ${color}`}>{mark}</span>
      <span className="text-xs font-bold">{name}</span>
    </span>
  );
}

export function StudentLogicActivity({ kind }: { kind: ActivityKind | "mixed" }) {
  const pathname = usePathname();
  const resources = pathname.startsWith("/demo/") ? "/demo/student-portal/recursos" : "/student-portal/recursos";
  const matchedActivity = kind === "mixed" ? null : activities[kind];
  const title = matchedActivity?.title ?? "Retos de lógica";
  const rounds: LogicEntry[] = kind === "mixed"
    ? mixedRounds
    : activities[kind].rounds.map((round) => ({ kind, round }));
  const [roundIndex, setRoundIndex] = useState(0);
  const [recall, setRecall] = useState(false);
  const [feedback, setFeedback] = useState<"correct" | "retry" | null>(null);
  const [showHint, setShowHint] = useState(false);
  const current = rounds[roundIndex];
  const round = current && current.kind !== "picture" ? current.round : undefined;
  const isMemory = current?.kind === "memory";
  const question = current && current.kind !== "picture" ? activities[current.kind].question : "";

  function goToRound(index: number) {
    setRoundIndex(index);
    setRecall(false);
    setFeedback(null);
    setShowHint(false);
  }

  return (
    <section className="mx-auto max-w-sm space-y-5 pb-20">
      <StudentButton href={resources} variant="tertiary" className="min-h-11 px-4 text-sm">
        Volver a Recursos
      </StudentButton>
      <h1 className="text-2xl font-black text-amiko-navy">{title}</h1>
      {current?.kind === "picture" ? (
        <div className="space-y-3 rounded-[22px] border border-slate-100 bg-white p-4 shadow-card">
          <p className="text-sm font-bold text-amiko-muted">Reto {roundIndex + 1} de {rounds.length}</p>
          <StudentPicturePieces key={roundIndex} index={current.index} onNext={() => goToRound(roundIndex + 1)} last={roundIndex === rounds.length - 1} />
        </div>
      ) : round ? (
        <div className="space-y-5 rounded-[22px] border border-slate-100 bg-white p-4 shadow-card">
          <p className="text-sm font-bold text-amiko-muted">Reto {roundIndex + 1} de {rounds.length}</p>
          <h2 className="text-lg font-black text-amiko-ink">
            {isMemory && !recall ? "Mira la primera figura." : question}
          </h2>
          {(!isMemory || !recall) && (
            <ol aria-label="Figuras en orden" className="flex flex-wrap justify-center gap-2 rounded-2xl bg-amiko-sky p-3">
              {round.sequence.map((name, index) => <li key={index}><Figure name={name} /></li>)}
              {current?.kind === "patterns" && <li aria-label="Figura faltante" className="grid place-items-center px-2 text-2xl font-black">?</li>}
            </ol>
          )}
          {isMemory && !recall ? (
            <StudentButton type="button" className="min-h-12 w-full px-4" onClick={() => setRecall(true)}>
              Ya miré
            </StudentButton>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3">
                {round.options.map((name) => (
                  <StudentButton key={name} type="button" variant="tertiary" className="min-h-16 px-2" disabled={feedback === "correct"}
                    onClick={() => setFeedback(name === round.answer ? "correct" : "retry")}>
                    <Figure name={name} />
                  </StudentButton>
                ))}
              </div>
              <p role="status" className="min-h-6 text-sm font-bold text-amiko-navy">
                {feedback === "correct" ? "¡Bien, encontraste la figura!" : feedback === "retry" ? "Prueba otra figura. Puedes revisar la pista." : ""}
              </p>
              {feedback === "correct" ? (
                <StudentButton type="button" className="min-h-12 w-full px-4" onClick={() => goToRound(roundIndex + 1)}>
                  {roundIndex === rounds.length - 1 ? "Terminar" : "Siguiente reto"}
                </StudentButton>
              ) : (
                <StudentButton type="button" variant="tertiary" className="min-h-11 px-4"
                  onClick={() => {
                    if (isMemory) {
                      setRecall(false);
                      setFeedback(null);
                    } else {
                      setShowHint(true);
                    }
                  }}>
                  {isMemory ? "Volver a mirar" : "Ver pista"}
                </StudentButton>
              )}
              {showHint && feedback !== "correct" && <p role="status" className="text-sm font-bold text-amiko-muted">{round.hint}</p>}
            </>
          )}
        </div>
      ) : (
        <div className="space-y-4 rounded-[22px] bg-amiko-mint p-5">
          <p role="status" className="font-black">¡Completaste todos los retos!</p>
          <StudentButton type="button" className="min-h-11 px-4" onClick={() => goToRound(0)}>Volver a jugar</StudentButton>
        </div>
      )}
    </section>
  );
}
