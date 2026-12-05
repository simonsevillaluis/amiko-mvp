"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AmikoIcon } from "@/components/amiko-icon";
import { StudentAvatar } from "@/components/student-portal-icons";
import { saveProgressEvent } from "@/lib/local-progress";
import { supportContacts } from "@/lib/student-mock-data";

const roleImg: Record<string, string> = {
  Madre:   "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Blue%20heart/3D/blue_heart_3d.png",
  Padre:   "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Blue%20heart/3D/blue_heart_3d.png",
  Abuela:  "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Yellow%20heart/3D/yellow_heart_3d.png",
  Abuelo:  "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Yellow%20heart/3D/yellow_heart_3d.png",
  Docente: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Books/3D/books_3d.png",
  Tutor:   "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Graduation%20cap/3D/graduation_cap_3d.png",
};

export default function DemoMiRedPage() {
  const pathname = usePathname();
  const isDemo = pathname.startsWith("/demo/");
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertContact, setAlertContact] = useState("");
  const [alertCount, setAlertCount] = useState(0);
  const hideTimerRef = useRef<number | null>(null);
  const bannerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (alertVisible) {
      bannerRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [alertVisible, alertCount]);

  function notifyAdult(kind: string, contactName?: string) {
    saveProgressEvent("help_requested", "general", undefined, kind);
    setAlertContact(contactName ?? "tu adulto");
    setAlertVisible(true);
    setAlertCount((count) => count + 1);
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = window.setTimeout(() => {
      setAlertVisible(false);
      hideTimerRef.current = null;
    }, 3500);
  }

  return (
    <>
      {/* Header */}
      <section className="mb-5 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amiko-sky text-amiko-green shadow-sm">
          <AmikoIcon name="users" className="h-5 w-5" />
        </div>
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.14em] text-amiko-green">
            Personas de confianza
          </p>
          <h1 className="mt-1 text-2xl font-black text-amiko-ink">Mi Red</h1>
        </div>
      </section>

      {/* Intro */}
      <div className="mb-5 rounded-[22px] bg-gradient-to-br from-amiko-sky to-amiko-mint px-5 py-4 shadow-sm">
        <p className="text-sm font-black leading-6 text-amiko-navy">
          Estas personas están aquí para acompañarte.{" "}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Yellow%20heart/3D/yellow_heart_3d.png" alt="" className="inline h-5 w-5 object-contain align-text-bottom" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.style.display = "none"; }} />
        </p>
      </div>

      {/* Contact cards */}
      <section className="mb-6 space-y-3">
        {supportContacts.map((contact) => (
          <div
            key={contact.id}
            className="flex items-center gap-4 rounded-[22px] border border-slate-100 bg-white p-4 shadow-card"
          >
            <StudentAvatar name={contact.name} className="h-12 w-12 shrink-0 text-xl" />
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-base font-black text-amiko-ink">
                {contact.name}
              </h3>
              <p className="flex items-center gap-1.5 text-sm font-bold text-amiko-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={roleImg[contact.role] ?? "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Person/3D/person_3d.png"}
                  alt=""
                  className="h-4 w-4 object-contain"
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.style.display = "none"; }}
                />
                {contact.role}
              </p>
            </div>
            <button
              type="button"
              onClick={() => notifyAdult(`contact_${contact.id}`, contact.name)}
              className="focus-ring shrink-0 rounded-full bg-amiko-green px-4 py-2 text-sm font-black text-white shadow-sm transition active:scale-95 hover:opacity-90"
            >
              Avisar
            </button>
          </div>
        ))}
      </section>

      {/* Action buttons */}
      <section className="space-y-3">
        <button
          type="button"
          onClick={() => notifyAdult("need_help")}
          className="focus-ring flex w-full items-center gap-4 rounded-[22px] bg-gradient-to-r from-amiko-coral/90 to-orange-400 p-5 text-left shadow-card transition active:scale-[0.98]"
        >
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-white">
            <AmikoIcon name="help" className="h-7 w-7" />
          </span>
          <span>
            <span className="block text-lg font-black text-white">
              Necesito ayuda
            </span>
            <span className="mt-0.5 block text-sm font-bold text-white/80">
              {isDemo
                ? "Guarda tu solicitud en este navegador."
                : "La solicitud se guarda en este dispositivo."}
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => notifyAdult("pause_support")}
          className="focus-ring flex w-full items-center gap-4 rounded-[22px] border-2 border-amiko-green bg-amiko-mint/40 p-5 text-left shadow-card transition active:scale-[0.98]"
        >
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-amiko-green">
            <AmikoIcon name="pause" className="h-7 w-7" />
          </span>
          <span>
            <span className="block text-lg font-black text-amiko-ink">
              Quiero una pausa
            </span>
            <span className="mt-0.5 block text-sm font-bold text-amiko-muted">
              {isDemo
                ? "Guarda tu pedido de pausa en este navegador."
                : "Tu adulto sabrá que necesitas un momento."}
            </span>
          </span>
        </button>
      </section>

      {/* Notification banner */}
      {alertVisible && (
        <div
          ref={bannerRef}
          role="status"
          aria-live="polite"
          className="mt-4 rounded-2xl border border-amiko-green/20 bg-amiko-mint p-4 shadow-card"
        >
          <div className="flex items-center gap-3">
            <AmikoIcon name="check" className="h-6 w-6 shrink-0 text-amiko-green" />
            {isDemo ? (
              <div>
                <p className="text-sm font-black leading-6 text-green-800">
                  Tu solicitud se guardó en este navegador.
                </p>
                <p className="text-xs font-bold leading-5 text-green-800/80">
                  En esta demo no se envía una notificación a {alertContact}.
                </p>
              </div>
            ) : (
              <p className="text-sm font-black leading-6 text-green-800">
                Aviso para {alertContact} simulado en este dispositivo.
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
