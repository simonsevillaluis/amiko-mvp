"use client";

import Link from "next/link";
import { PicturePiecesCover } from "@/components/student-picture-pieces";
import { AmikoMark } from "@/components/student-portal-icons";
import { AmikoIcon } from "@/components/amiko-icon";
import { playSound } from "@/lib/sounds";
import { soundSettings } from "@/lib/student-sound-settings";
import { usePathname, useRouter } from "next/navigation";

const tools = [
  {
    title: "Dónde viven los animales",
    description: "Práctica de Ciencias",
    bg: "bg-amber-50/50",
    border: "border-amber-100/60 hover:border-amber-200/80",
    iconBg: "bg-amber-100/80 shadow-sm",
    emojiUrl: "/habitats/emoji_u1f42c.svg",
    route: "habitats",
  },
  {
    title: "Zona de calma",
    description: "Respira un momento",
    bg: "bg-sky-50/50",
    border: "border-sky-100/60 hover:border-sky-200/80",
    iconBg: "bg-sky-100/80 shadow-sm",
    emojiUrl: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Person%20in%20lotus%20position/Default/3D/person_in_lotus_position_3d_default.png",
    route: "calma",
  },
  {
    title: "Dibujar",
    description: "Expresar una idea",
    bg: "bg-purple-50/50",
    border: "border-purple-100/60 hover:border-purple-200/80",
    iconBg: "bg-purple-100/80 shadow-sm",
    emojiUrl: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Artist%20palette/3D/artist_palette_3d.png",
    route: "dibujar",
  },
];

export default function DemoRecursosPage() {
  const router = useRouter();
  const pathname = usePathname();
  const isDemo = pathname.startsWith("/demo/");
  const basePath = isDemo
    ? "/demo/student-portal"
    : "/student-portal";

  return (
    <>
      {/* Header */}
      <section className="mb-5 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amiko-sky text-amiko-green shadow-sm">
          <AmikoIcon name="resources" className="h-5 w-5" />
        </div>
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.14em] text-amiko-green">
            Herramientas
          </p>
          <h1 className="mt-1 text-2xl font-black text-amiko-ink">Recursos</h1>
        </div>
      </section>

      {/* Intro card */}
      <div className="mb-5 rounded-[22px] bg-gradient-to-br from-amiko-sky to-amiko-mint px-5 py-4 shadow-sm">
        <p className="text-sm font-black leading-6 text-amiko-navy">
          Usa estas herramientas cuando necesites retomar con calma. 🌱
        </p>
      </div>

      <section aria-label="Juegos" className="mb-4 grid grid-cols-2 gap-3">
        <Link href={basePath + "/recursos/retos"} className="focus-ring block overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm hover:border-amiko-green">
          <div aria-hidden="true" className="relative flex aspect-[4/3] items-center justify-center gap-1 overflow-hidden bg-[#e4f4dd] px-2">
            <span className="absolute -bottom-10 -right-10 size-28 rounded-full border border-[#a9d6a9]" />
            <span className="absolute -left-8 -top-10 size-24 rounded-full bg-[#f6ffe9]" />
            <span className="relative grid size-9 -translate-y-2 -rotate-12 place-items-center rounded-xl bg-white text-[#328057] shadow-sm sm:size-11">
              <span className="size-3 rounded-full bg-current sm:size-4" />
            </span>
            <span className="relative grid size-9 translate-y-2 rotate-6 place-items-center rounded-xl bg-[#b8e1c4] text-[#275d60] shadow-sm sm:size-11">
              <span className="size-3 rotate-45 rounded-[2px] bg-current sm:size-4" />
            </span>
            <span className="relative grid size-9 -translate-y-1 rotate-12 place-items-center rounded-xl bg-[#275d60] text-lg font-black text-white shadow-sm sm:size-11">?</span>
          </div>
          <div className="p-3 sm:p-4">
            <h2 className="text-sm font-black text-amiko-ink">Retos de lógica</h2>
            <p className="mt-1 text-xs font-bold leading-4 text-amiko-muted">Patrones, memoria y conteo</p>
          </div>
        </Link>

        <Link href={basePath + "/recursos/ruta-espacial"} className="focus-ring block overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm hover:border-amiko-green">
          <div aria-hidden="true" className="relative aspect-[4/3] overflow-hidden bg-[#101f40] bg-[radial-gradient(ellipse_at_top_right,#375476,transparent_70%)]">
            <span className="absolute -right-6 -top-8 size-24 rounded-full border border-sky-100/30 bg-sky-200/10" />
            <span className="absolute left-[16%] top-[65%] size-1 rounded-full bg-sky-200" />
            <span className="absolute left-[43%] top-[23%] size-1 rounded-full bg-sky-100" />
            <span className="absolute right-[15%] top-[62%] size-1 rounded-full bg-sky-200" />
            <span className="absolute left-[25%] top-[56%] h-px w-[52%] -rotate-[27deg] border-t border-dashed border-emerald-100" />
            <span className="absolute left-[19%] top-[55%] grid size-8 place-items-center rounded-lg bg-[#b8ebcf] text-sm font-black text-[#153b37]">1</span>
            <span className="absolute right-[22%] top-[37%] grid size-8 place-items-center rounded-lg border border-sky-200/55 bg-[#36577d] text-sm font-black text-white">2</span>
            <AmikoMark className="absolute left-[20%] top-[22%] size-8 rounded-full bg-white sm:size-9" />
          </div>
          <div className="p-3 sm:p-4">
            <h2 className="text-sm font-black text-amiko-ink">Ruta espacial</h2>
            <p className="mt-1 text-xs font-bold leading-4 text-amiko-muted">Guía a Amiko del 1 al 6</p>
          </div>
        </Link>
        <Link href={basePath + "/recursos/parejas"} className="focus-ring block overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm hover:border-amiko-green">
          <div aria-hidden="true" className="relative flex aspect-[4/3] items-center justify-center gap-1 overflow-hidden bg-[#ede7fb]">
            <span className="grid size-10 -rotate-12 place-items-center rounded-xl bg-[#654997] text-white sm:size-12">◆</span>
            <span className="grid size-12 translate-y-1 rotate-12 place-items-center rounded-xl bg-white text-2xl shadow-sm sm:size-14">🌱</span>
          </div>
          <div className="p-3 sm:p-4">
            <h2 className="text-sm font-black text-amiko-ink">Encuentra las parejas</h2>
            <p className="mt-1 text-xs font-bold leading-4 text-amiko-muted">Voltea las fichas y busca las iguales</p>
          </div>
        </Link>
        <Link href={basePath + "/recursos/piezas"} className="focus-ring block overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm hover:border-amiko-green">
          <PicturePiecesCover />
          <div className="p-3 sm:p-4">
            <h2 className="text-sm font-black text-amiko-ink">Piezas visuales</h2>
            <p className="mt-1 text-xs font-bold leading-4 text-amiko-muted">Elige la pieza que completa la imagen</p>
          </div>
        </Link>
      </section>

      {/* Tool grid */}
      <section className="mb-7 grid grid-cols-2 gap-3">
        {tools.map((tool) => (
          <button
            key={tool.title}
            type="button"
            onClick={() => {
              if (soundSettings.canPlay()) playSound("tap");
              router.push(`${basePath}/recursos/${tool.route}`);
            }}
            className={`focus-ring flex min-h-36 flex-col items-start justify-between rounded-[22px] border-2 ${tool.border} ${tool.bg} p-4 text-left shadow-sm transition active:scale-95`}
          >
            <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${tool.iconBg} bg-white/70 p-1`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={tool.emojiUrl} alt="" className="h-10 w-10 object-contain" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.style.display = "none"; }} />
            </span>
            <span>
              <span className="block text-sm font-black text-amiko-ink">
                {tool.title}
              </span>
              <span className="mt-0.5 block text-xs font-bold leading-5 text-amiko-muted">
                {tool.description}
              </span>
            </span>
          </button>
        ))}
      </section>

    </>
  );
}
