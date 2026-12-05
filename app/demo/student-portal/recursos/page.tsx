"use client";

import { AmikoIcon } from "@/components/amiko-icon";
import { playSound } from "@/lib/sounds";
import { soundSettings } from "@/lib/student-sound-settings";
import { usePathname, useRouter } from "next/navigation";

const tools = [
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
    title: "Sigue el patrón",
    description: "Elige la figura que sigue",
    bg: "bg-emerald-50/50",
    border: "border-emerald-100/60 hover:border-emerald-200/80",
    iconBg: "bg-emerald-100/80 shadow-sm",
    emojiUrl: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Glowing%20star/3D/glowing_star_3d.png",
    route: "patrones",
  },
  {
    title: "Memoria visual",
    description: "Mira y recuerda una figura",
    bg: "bg-orange-50/50",
    border: "border-orange-100/60 hover:border-orange-200/80",
    iconBg: "bg-orange-100/80 shadow-sm",
    emojiUrl: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Brain/3D/brain_3d.png",
    route: "memoria",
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
  {
    title: "Encuentra la diferente",
    description: "Busca la figura que no se repite",
    bg: "bg-pink-50/50",
    border: "border-pink-100/60 hover:border-pink-200/80",
    iconBg: "bg-pink-100/80 shadow-sm",
    emojiUrl: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Magnifying%20glass%20tilted%20left/3D/magnifying_glass_tilted_left_3d.png",
    route: "diferente",
  },
  {
    title: "Cuenta y compara",
    description: "Elige la figura que aparece más",
    bg: "bg-teal-50/50",
    border: "border-teal-100/60 hover:border-teal-200/80",
    iconBg: "bg-teal-100/80 shadow-sm",
    emojiUrl: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Abacus/3D/abacus_3d.png",
    route: "contar",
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
              <img src={tool.emojiUrl} alt={tool.title} className="h-10 w-10 object-contain" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.style.display = "none"; }} />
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
