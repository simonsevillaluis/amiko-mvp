import Link from "next/link";
import { AmikoIcon } from "@/components/amiko-icon";
import { StudentPhoneFrame } from "@/components/student-phone-frame";
import { studentPortalTasks } from "@/lib/student-mock-data";

export default function AdultDemoPage() {
  const example = studentPortalTasks.find((task) => task.id === "task-1-v2");

  return (
    <StudentPhoneFrame>
      <header className="border-b border-slate-100 bg-white px-5 py-3">
        <Link
          href="/demo/student-portal"
          className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-bold text-amiko-navy"
        >
          <AmikoIcon name="back" className="h-4 w-4" />
          Volver al modo estudiante
        </Link>
      </header>
      <main className="mx-auto max-w-md space-y-6 px-5 py-7">
        <div className="space-y-2">
          <h1 className="text-2xl font-black text-amiko-navy">Modo adulto</h1>
          <p className="text-sm text-amiko-muted">Demostración con datos de ejemplo.</p>
        </div>
        <section aria-labelledby="example-task" className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
          <h2 id="example-task" className="text-lg font-black text-amiko-navy">{example?.title}</h2>
          <div>
            <h3 className="text-sm font-black">Consigna escolar</h3>
            <p className="mt-1 text-sm text-amiko-muted">Resuelve cinco ejercicios de suma y resta.</p>
          </div>
          <div>
            <h3 className="text-sm font-black">Cómo se verá para el estudiante</h3>
            <p className="mt-1 text-sm text-amiko-muted">
              Empieza con 20 + 71. Escribe la respuesta, revísala y pasa al siguiente ejercicio.
            </p>
          </div>
          {example && (
            <Link
              href={`/demo/student-portal/aventura/${example.id}`}
              className="focus-ring inline-flex min-h-11 items-center rounded-full bg-amiko-mint px-4 text-sm font-black text-amiko-navy transition hover:bg-amiko-sky"
            >
              Probar la tarea guiada
            </Link>
          )}
        </section>
      </main>
    </StudentPhoneFrame>
  );
}
