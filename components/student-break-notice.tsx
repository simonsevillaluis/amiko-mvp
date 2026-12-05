"use client";

import { usePathname } from "next/navigation";
import { createContext, type ReactNode, useCallback, useContext, useEffect, useRef, useState } from "react";
import { AmikoIcon } from "@/components/amiko-icon";
import { STUDENT_BREAK_SIGNAL } from "@/lib/local-progress";
import { breakActivities } from "@/lib/student-mock-data";

const SCREEN_TIME_MS = 20 * 60 * 1000;
const MIN_TIME_BETWEEN_NOTICES_MS = 10 * 60 * 1000;
const screenBreaks = breakActivities.filter(({ icon }) =>
  icon === "water" || icon === "stretch" || icon === "eyes",
);
const breathingBreak = breakActivities.find(({ icon }) => icon === "calm");

type Notice = {
  reason: "screen" | "help";
  suggestion: string;
};

type OpenPause = () => void;
const PauseRegistration = createContext<((openPause: OpenPause | null) => void) | null>(null);

export function useStudentTaskPause(openPause: OpenPause, active: boolean) {
  const register = useContext(PauseRegistration);

  useEffect(() => {
    if (!register || !active) return;
    register(openPause);
    return () => register(null);
  }, [active, openPause, register]);
}

export function StudentBreakArea({ basePath, children }: { basePath: string; children: ReactNode }) {
  const [openPause, setOpenPause] = useState<OpenPause | null>(null);

  const register = useCallback((next: OpenPause | null) => {
    setOpenPause(() => next);
  }, []);

  return (
    <PauseRegistration.Provider value={register}>
      {children}
      <StudentBreakNotice basePath={basePath} openPause={openPause} />
    </PauseRegistration.Provider>
  );
}

function StudentBreakNotice({ basePath, openPause }: { basePath: string; openPause: OpenPause | null }) {
  const pathname = usePathname();
  const [notice, setNotice] = useState<Notice | null>(null);
  const elapsed = useRef(0);
  const nextSuggestion = useRef(0);
  const lastNoticeAt = useRef(-Infinity);
  const canPrompt = pathname !== `${basePath}/amiko` &&
    !pathname.startsWith(`${basePath}/recursos/`);

  useEffect(() => {
    if (!canPrompt) return;

    let visibleSince = document.hidden ? null : performance.now();

    function updateElapsed() {
      const now = performance.now();
      if (visibleSince !== null) elapsed.current += now - visibleSince;
      visibleSince = document.hidden ? null : now;
    }

    function suggest(reason: Notice["reason"]) {
      const now = performance.now();
      if (document.hidden || notice || now - lastNoticeAt.current < MIN_TIME_BETWEEN_NOTICES_MS) return;

      const activity = reason === "help"
        ? breathingBreak
        : screenBreaks[nextSuggestion.current++ % screenBreaks.length];

      elapsed.current = 0;
      lastNoticeAt.current = now;
      setNotice({ reason, suggestion: activity?.label ?? "Respirar" });
    }

    function checkScreenTime() {
      updateElapsed();
      if (elapsed.current >= SCREEN_TIME_MS) suggest("screen");
    }

    const suggestAfterHelp = () => suggest("help");
    const timer = window.setInterval(checkScreenTime, 1000);
    document.addEventListener("visibilitychange", updateElapsed);
    window.addEventListener(STUDENT_BREAK_SIGNAL, suggestAfterHelp);

    return () => {
      updateElapsed();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", updateElapsed);
      window.removeEventListener(STUDENT_BREAK_SIGNAL, suggestAfterHelp);
    };
  }, [canPrompt, notice]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 15000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  if (!canPrompt || !notice) return null;

  return (
    <aside className="fixed inset-x-3 top-20 z-[65] mx-auto flex max-w-[406px] items-start gap-3 rounded-2xl border border-blue-100 bg-white p-3 shadow-card">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amiko-sky text-amiko-blue">
        <AmikoIcon name="calm" className="h-5 w-5" />
      </span>
      <div className="flex-1">
        <div role="status">
          <p className="text-sm font-black text-amiko-ink">¿Hacemos una pausa?</p>
          <p className="mt-1 text-xs font-bold leading-5 text-amiko-muted">
            {notice.reason === "help" ? "Puedes retomar el ejercicio cuando quieras." : "Llevas un rato en pantalla."}
          </p>
          <p className="text-xs font-bold leading-5 text-amiko-navy">{notice.suggestion} un momento.</p>
        </div>
        {openPause && (
          <button
            type="button"
            className="focus-ring mt-1 min-h-11 rounded-xl bg-amiko-sky px-3 text-xs font-black text-amiko-navy"
            onClick={() => {
              setNotice(null);
              openPause();
            }}
          >
            Hacer una pausa
          </button>
        )}
      </div>
      <button
        type="button"
        className="focus-ring flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-amiko-muted"
        aria-label="Cerrar aviso de pausa"
        onClick={() => setNotice(null)}
      >
        <AmikoIcon name="close" className="h-5 w-5" />
      </button>
    </aside>
  );
}
