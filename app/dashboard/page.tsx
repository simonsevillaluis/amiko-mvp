import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AmikoIcon, type AmikoIconName } from "@/components/amiko-icon";
import { AppShell } from "@/components/app-shell";
import { type TaskStatus } from "@/components/task-card";
import { getOrSyncProfile } from "@/lib/supabase/profile";
import { createClient } from "@/lib/supabase/server";
import { getStudentProfiles } from "@/lib/supabase/students";
import { AdultDashboard } from "@/components/adult-dashboard";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams?: Promise<{ studentId?: string }>;
}) {
  const supabase = await createClient();
  const resolvedSearchParams = await searchParams;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const [profile, students] = await Promise.all([
    getOrSyncProfile(user.id),
    getStudentProfiles(),
  ]);

  const metaFullName =
    (user.user_metadata?.full_name as string | undefined) ??
    (user.user_metadata?.name as string | undefined);
  const adultName =
    profile?.full_name?.trim()?.split(" ")[0] ||
    metaFullName?.trim()?.split(" ")[0] ||
    "Adulto";

  if (students.length === 0) {
    return (
      <AppShell>
        <section className="mb-6">
          <p className="text-3xl font-black leading-tight text-amiko-ink">Hola, {adultName}.</p>
          <p className="mt-2 text-lg font-bold leading-7 text-amiko-muted">
            Te damos la bienvenida a AMIKO.
          </p>
        </section>

        <div className="mb-8 flex flex-col items-center justify-center rounded-[32px] border border-amiko-blue/15 bg-amiko-sky px-6 py-8 text-center shadow-soft">
          <div className="relative mb-5 flex justify-center">
            <Image
              src="/amiko-character/amiko-character-photo.svg"
              alt="Mascota de AMIKO dandote la bienvenida"
              width={140}
              height={140}
              className="object-contain transition-transform duration-300 hover:scale-105"
              priority
            />
          </div>

          <h2 className="text-2xl font-black leading-tight text-amiko-navy">
            Primero creemos el perfil del estudiante
          </h2>
          <p className="mt-3 max-w-[280px] text-base font-bold leading-6 text-amiko-muted">
            Despues de registrarlo, AMIKO usara su nombre en el dashboard, tareas y avances.
          </p>

          <Link
            href="/register/student"
            className="focus-ring mt-6 flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-amiko-green px-6 text-lg font-black text-white shadow-card transition hover:opacity-90"
          >
            <AmikoIcon name="sparkles" className="h-5 w-5" />
            Crear perfil de estudiante
          </Link>
        </div>

        <section>
          <div className="mb-3">
            <h2 className="text-xl font-black text-amiko-ink">Mientras tanto</h2>
            <p className="mt-1 text-sm font-bold text-amiko-muted">
              Puedes revisar recursos de bienestar para acompañar con calma.
            </p>
          </div>
          <Link
            href="/bienestar"
            className="focus-ring flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-card transition hover:-translate-y-0.5"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amiko-cream text-amiko-coral">
              <AmikoIcon name="calm" className="h-6 w-6" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-black text-amiko-ink">Bienestar</span>
              <span className="mt-1 block text-sm font-bold leading-5 text-amiko-muted">
                Respira, baja la carga y vuelve con calma.
              </span>
            </span>
            <AmikoIcon name="chevron" className="h-5 w-5 shrink-0 text-slate-400" />
          </Link>
        </section>
      </AppShell>
    );
  }

  const currentStudent =
    students.find((student) => student.id === resolvedSearchParams?.studentId) ?? students[0];
  const studentId = currentStudent.id;
  const adaptTaskHref = `/adapt-task?studentId=${studentId}`;

  const now = new Date();
  const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();

  const [
    { count: completedTasksCount },
    { count: stepsCompletedCount },
    { count: helpRequestedCount },
    { count: frustrationReportedCount },
    { data: dbTasks },
    { data: progressEvents },
    { count: recentHelpCount },
  ] = await Promise.all([
    supabase
      .from("tasks")
      .select("id", { count: "exact", head: true })
      .eq("student_id", studentId)
      .eq("status", "completed"),
    supabase
      .from("progress_events")
      .select("id", { count: "exact", head: true })
      .eq("student_id", studentId)
      .eq("event_type", "step_completed"),
    supabase
      .from("progress_events")
      .select("id", { count: "exact", head: true })
      .eq("student_id", studentId)
      .eq("event_type", "help_requested"),
    supabase
      .from("progress_events")
      .select("id", { count: "exact", head: true })
      .eq("student_id", studentId)
      .eq("event_type", "frustration_reported"),
    supabase
      .from("tasks")
      .select(`
        id,
        title,
        subject,
        original_text,
        status,
        updated_at,
        adapted_tasks (
          simple_summary,
          steps,
          difficulty_level
        )
      `)
      .eq("student_id", studentId)
      .order("updated_at", { ascending: false })
      .limit(3),
    supabase
      .from("progress_events")
      .select("task_id, step_number, event_type")
      .eq("student_id", studentId)
      .eq("event_type", "step_completed"),
    supabase
      .from("progress_events")
      .select("id", { count: "exact", head: true })
      .eq("student_id", studentId)
      .eq("event_type", "help_requested")
      .gte("created_at", yesterday),
  ]);

  const tasks = dbTasks?.map((task) => {
    const adaptation = task.adapted_tasks?.[0];
    const stepsArray = Array.isArray(adaptation?.steps) ? adaptation.steps : [];
    const totalSteps = stepsArray.length;
    const completedSteps = progressEvents
      ? new Set(
          progressEvents
            .filter((event) => event.task_id === task.id)
            .map((event) => event.step_number),
        ).size
      : 0;

    return {
      id: task.id,
      title: task.title,
      subject: task.subject || undefined,
      original_text: task.original_text,
      status: task.status as TaskStatus,
      updated_at: task.updated_at,
      completed_steps: completedSteps,
      total_steps: totalSteps,
      simple_summary: adaptation?.simple_summary || undefined,
      difficulty_level: adaptation?.difficulty_level || undefined,
    };
  }) || [];

  const weekSummary = [
    { value: String(completedTasksCount || 0), label: "Tareas acompañadas", tone: "text-amiko-green" },
    { value: String(stepsCompletedCount || 0), label: "Pasos completados", tone: "text-amiko-blue" },
    { value: String(helpRequestedCount || 0), label: "Veces pidió ayuda", tone: "text-amiko-navy" },
    { value: String(frustrationReportedCount || 0), label: "Pausas registradas", tone: "text-amiko-coral" },
  ];

  const quickActions: Array<{
    title: string;
    description: string;
    href: string;
    icon: AmikoIconName;
    tone: string;
  }> = [
    {
      title: `Registrar como fue con ${currentStudent.name}`,
      description: "Guarda lo que funciono y lo que costo hoy.",
      href: "/mi-dia",
      icon: "journal",
      tone: "bg-amiko-sky text-amiko-blue",
    },
    {
      title: "Bienestar",
      description: "Respira, baja la carga y vuelve con calma.",
      href: "/bienestar",
      icon: "calm",
      tone: "bg-amiko-cream text-amiko-coral",
    },
    {
      title: "Revisar red de apoyo",
      description: `Mira quiénes pueden acompañar a ${currentStudent.name}.`,
      href: "/comunidad",
      icon: "users",
      tone: "bg-amiko-mint text-green-800",
    },
  ];

  return (
    <AdultDashboard
      adultName={adultName}
      currentStudent={currentStudent}
      students={students}
      adaptTaskHref={adaptTaskHref}
      tasks={tasks}
      recentHelpCount={recentHelpCount}
      weekSummary={weekSummary}
      quickActions={quickActions}
    />
  );
}
