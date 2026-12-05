"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { StudentButton } from "@/components/student-button";

const cards = {
  brote: "🌱",
  nube: "☁️",
  estrella: "⭐",
  hoja: "🍃",
} as const;
type Figure = keyof typeof cards;
const initialDeck: Figure[] = ["brote", "estrella", "nube", "hoja", "estrella", "hoja", "brote", "nube"];

export function StudentMemoryPairs() {
  const pathname = usePathname();
  const resources = pathname.startsWith("/demo/") ? "/demo/student-portal/recursos" : "/student-portal/recursos";
  const [deck, setDeck] = useState(initialDeck);
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [message, setMessage] = useState("");
  const finished = matched.length === deck.length;

  useEffect(() => {
    if (open.length !== 2) return;
    const timer = window.setTimeout(() => setOpen([]), 1100);
    return () => window.clearTimeout(timer);
  }, [open]);

  function turn(index: number) {
    if (open.length === 2 || open.includes(index) || matched.includes(index)) return;
    const first = open[0];
    if (first === undefined) {
      setOpen([index]);
      setMessage("Busca la otra ficha igual.");
    } else if (deck[first] === deck[index]) {
      setMatched([...matched, first, index]);
      setOpen([]);
      setMessage("Encontraste una pareja.");
    } else {
      setOpen([first, index]);
      setMessage("Son distintas. Recuerda dónde estaban.");
    }
  }

  function restart() {
    const shuffled = [...initialDeck];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setDeck(shuffled);
    setOpen([]);
    setMatched([]);
    setMessage("");
  }

  return (
    <section className="mx-auto max-w-sm space-y-4 pb-20">
      <StudentButton href={resources} variant="tertiary" className="min-h-11 px-4 text-sm">Volver a Recursos</StudentButton>
      <div>
        <h1 className="text-2xl font-black text-amiko-navy">Encuentra las parejas</h1>
        <p className="mt-1 text-sm font-bold text-amiko-muted">Voltea dos fichas y recuerda dónde están los dibujos iguales.</p>
      </div>
      <div className="grid grid-cols-4 gap-2 rounded-3xl bg-[#ede7fb] p-3" role="group" aria-label="Tablero de memoria">
        {deck.map((figure, index) => {
          const isMatched = matched.includes(index);
          const visible = isMatched || open.includes(index);
          return (
            <button
              key={index}
              type="button"
              aria-label={visible ? `Ficha ${index + 1}: ${figure}${isMatched ? ", pareja encontrada" : ""}` : `Ficha ${index + 1}, boca abajo`}
              aria-disabled={isMatched || open.length === 2 || open.includes(index)}
              onClick={() => turn(index)}
              className={`focus-ring grid aspect-[4/5] min-h-12 place-items-center rounded-xl border-2 text-2xl font-black sm:text-3xl ${
                isMatched ? "border-emerald-500 bg-emerald-50" : visible ? "border-violet-400 bg-white" : "border-[#654997] bg-[#654997] text-white hover:bg-[#7757aa]"
              }`}
            >
              <span aria-hidden="true">{visible ? cards[figure] : "◆"}</span>
            </button>
          );
        })}
      </div>
      <p className="text-sm font-bold text-amiko-muted">{matched.length / 2} de {deck.length / 2} parejas</p>
      <p role="status" className="min-h-6 text-sm font-bold text-amiko-navy">
        {finished ? "¡Encontraste todas las parejas!" : message}
      </p>
      {finished && <StudentButton type="button" className="min-h-12 px-4" onClick={restart}>Volver a jugar</StudentButton>}
    </section>
  );
}
