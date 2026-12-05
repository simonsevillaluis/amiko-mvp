import { AdultDashboard } from "@/components/adult-dashboard";
import { childStudent, studentPortalTasks } from "@/lib/student-mock-data";

export default function AdultDemoPage() {
  const student = {
    id: childStudent.id,
    name: childStudent.name,
    school_grade: childStudent.grade,
  };

  return (
    <AdultDashboard
      demoMode
      currentStudent={student}
      students={[student]}
      adaptTaskHref="/demo/student-portal/amiko"
      demoTasks={studentPortalTasks}
      weekSummary={[
        { value: "0", label: "Tareas acompañadas", tone: "text-amiko-green" },
        { value: "0", label: "Pasos completados", tone: "text-amiko-blue" },
        { value: "0", label: "Veces pidió ayuda", tone: "text-amiko-navy" },
        { value: "0", label: "Pausas registradas", tone: "text-amiko-coral" },
      ]}
      quickActions={[
        {
          title: "Bienestar",
          description: "Explora pausas y ejercicios de calma.",
          href: "/demo/student-portal/recursos/calma",
          icon: "calm",
          tone: "bg-amiko-cream text-amiko-coral",
        },
        {
          title: "Revisar red de apoyo",
          description: "Mira quiénes pueden acompañar al estudiante.",
          href: "/demo/student-portal/mi-red",
          icon: "users",
          tone: "bg-amiko-mint text-green-800",
        },
      ]}
    />
  );
}
