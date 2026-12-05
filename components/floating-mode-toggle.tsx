"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

interface Props {
  mode: "adult" | "student";
  demoMode?: boolean;
}

export function FloatingModeToggle({ mode, demoMode = false }: Props) {
  const [studentName, setStudentName] = useState<string | null>(null);
  const [ready, setReady] = useState(mode !== "adult" || demoMode);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (mode !== "adult" || demoMode) return;

    const supabase = createClient();
    async function load() {
      const { data } = await supabase
        .from("student_profiles")
        .select("name")
        .order("created_at", { ascending: true })
        .limit(1)
        .maybeSingle();
      setStudentName(data?.name ?? null);
      setReady(true);
    }
    load().catch(() => setReady(true));
  }, [mode, demoMode]);

  if (!ready) return null;

  const isAdult = mode === "adult";
  const adultPath = demoMode ? "/demo/adulto" : "/dashboard";
  const href = isAdult ? "/demo/student-portal" : adultPath;
  const label = isAdult
    ? studentName ? `Entrar: ${studentName}` : "Modo estudiante"
    : "Modo adulto";
  const fallbackEmoji = isAdult ? "🎒" : "👤";
  const iconSrc = isAdult
    ? "https://img.icons8.com/3d-fluency/94/student.png"
    : "https://img.icons8.com/3d-fluency/94/user-male.png";

  return (
    <div className="relative flex min-w-0 items-center">
      {/* Glow ring behind button */}
      <div
        className={`absolute -inset-1 rounded-full blur-sm animate-pulse ${
          isAdult ? "bg-amiko-blue/50" : "bg-amiko-green/50"
        }`}
      />
      <Link
        href={href}
        className={`pointer-events-auto relative flex min-h-11 min-w-0 items-center gap-2 rounded-full px-3 sm:px-4 text-sm font-black text-white transition-all duration-200 active:scale-95 hover:brightness-105 ${
          isAdult
            ? "bg-amiko-blue shadow-[0_4px_18px_rgba(37,99,235,0.55)]"
            : "bg-amiko-green shadow-[0_4px_18px_rgba(34,197,94,0.55)]"
        }`}
      >
        {imgFailed ? (
          <span className="animate-bounce text-lg" style={{ animationDuration: "1.8s" }}>
            {fallbackEmoji}
          </span>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={iconSrc}
            alt=""
            width={24}
            height={24}
            className="h-6 w-6 shrink-0 object-contain animate-bounce"
            style={{ animationDuration: "1.8s" }}
            onError={() => setImgFailed(true)}
          />
        )}
        <span className="min-w-0 max-w-[152px] truncate">{label}</span>
      </Link>
    </div>
  );
}
