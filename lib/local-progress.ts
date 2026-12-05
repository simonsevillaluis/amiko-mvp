export const STUDENT_BREAK_SIGNAL = "amiko:student-break-signal";

const MATH_DRAFTS_KEY = "amiko_demo_math_drafts";
type MathDraft = { exerciseId: string; answer: string };

function getMathDrafts(): Record<string, MathDraft> {
  try {
    const stored: unknown = JSON.parse(window.localStorage.getItem(MATH_DRAFTS_KEY) ?? "{}");
    return stored && typeof stored === "object" && !Array.isArray(stored)
      ? stored as Record<string, MathDraft>
      : {};
  } catch {
    return {};
  }
}

export function getMathDraft(taskId: string, exerciseId: string): string {
  const draft = getMathDrafts()[taskId];
  return draft?.exerciseId === exerciseId && typeof draft.answer === "string" ? draft.answer : "";
}

export function saveMathDraft(taskId: string, exerciseId: string, answer: string): void {
  const drafts = getMathDrafts();
  if (answer) drafts[taskId] = { exerciseId, answer };
  else if (drafts[taskId]?.exerciseId === exerciseId) delete drafts[taskId];
  else return;

  try {
    window.localStorage.setItem(MATH_DRAFTS_KEY, JSON.stringify(drafts));
  } catch {
    // The current answer still works when browser storage is unavailable.
  }
}

export type ProgressEventType =
  | "step_completed"
  | "help_requested"
  | "frustration_reported"
  | "task_paused"
  | "task_completed"
  | "calming_breathing"
  | "calming_break"
  | "emotion_checkin";

export type LocalProgressEvent = {
  id: string;
  taskId: string;
  stepNumber?: number;
  eventType: ProgressEventType;
  notes?: string;
  timestamp: string;
};

function getKeys() {
  const isDemo = typeof window !== "undefined" && window.location.pathname.startsWith("/demo");
  return {
    storageKey: isDemo ? "amiko_demo_progress_events" : "amiko_progress_events",
    checkinKey: isDemo ? "amiko_demo_last_checkin" : "amiko_last_checkin",
  };
}

function generateId(): string {
  return `evt_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function saveProgressEvent(
  eventType: ProgressEventType,
  taskId: string,
  stepNumber?: number,
  notes?: string,
): LocalProgressEvent {
  const event: LocalProgressEvent = {
    id: generateId(),
    taskId,
    stepNumber,
    eventType,
    notes,
    timestamp: new Date().toISOString(),
  };

  const events = getProgressEvents();
  events.push(event);

  if (typeof window !== "undefined") {
    localStorage.setItem(getKeys().storageKey, JSON.stringify(events));
    if (eventType === "frustration_reported") {
      window.dispatchEvent(new Event(STUDENT_BREAK_SIGNAL));
    }
  }

  return event;
}

export function getProgressEvents(): LocalProgressEvent[] {
  if (typeof window === "undefined") return [];

  try {
    const stored = localStorage.getItem(getKeys().storageKey);
    return stored ? (JSON.parse(stored) as LocalProgressEvent[]) : [];
  } catch {
    return [];
  }
}

// Returns a zero-based index, or stepCount when all steps are complete.
export function getFirstPendingTaskStep(taskId: string, stepCount: number): number {
  const completedSteps = new Set<number>();
  for (const event of getProgressEvents()) {
    if (event.taskId !== taskId) continue;
    if (event.eventType === "task_completed") return stepCount;
    if (event.eventType === "step_completed" && event.stepNumber !== undefined) {
      completedSteps.add(event.stepNumber);
    }
  }

  for (let index = 0; index < stepCount; index++) {
    if (!completedSteps.has(index + 1)) return index;
  }

  return stepCount;
}

export function clearProgressEvents(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(getKeys().storageKey);
    if (window.location.pathname.startsWith("/demo/")) localStorage.removeItem(MATH_DRAFTS_KEY);
  }
}

export function resetTaskProgress(taskId: string): void {
  if (typeof window === "undefined") return;
  if (window.location.pathname.startsWith("/demo/")) {
    const draft = getMathDrafts()[taskId];
    if (draft) saveMathDraft(taskId, draft.exerciseId, "");
  }
  const events = getProgressEvents().filter((e) => e.taskId !== taskId);
  localStorage.setItem(getKeys().storageKey, JSON.stringify(events));
}

export function getAggregatedMetrics() {
  const events = getProgressEvents();

  return {
    stepsCompleted: events.filter((e) => e.eventType === "step_completed").length,
    helpRequested: events.filter((e) => e.eventType === "help_requested").length,
    frustrationReported: events.filter((e) => e.eventType === "frustration_reported").length,
    tasksCompleted: events.filter((e) => e.eventType === "task_completed").length,
    tasksPaused: events.filter((e) => e.eventType === "task_paused").length,
    calmingUsed:
      events.filter((e) => e.eventType === "calming_breathing").length +
      events.filter((e) => e.eventType === "calming_break").length,
    totalEvents: events.length,
  };
}

export function shouldShowCheckin(): boolean {
  if (typeof window === "undefined") return false;

  try {
    const lastCheckin = localStorage.getItem(getKeys().checkinKey);
    if (!lastCheckin) return true;

    const last = new Date(lastCheckin);
    const now = new Date();
    const hoursDiff = (now.getTime() - last.getTime()) / (1000 * 60 * 60);

    return hoursDiff >= 6;
  } catch {
    return true;
  }
}

export function markCheckinDone(): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(getKeys().checkinKey, new Date().toISOString());
  }
}

export function getRecentEvents(limit = 10): LocalProgressEvent[] {
  const events = getProgressEvents();
  return events.slice(-limit).reverse();
}

export function getEventLabel(eventType: ProgressEventType): string {
  const labels: Record<ProgressEventType, string> = {
    step_completed: "Paso completado",
    help_requested: "Pidió ayuda",
    frustration_reported: "Se frustró",
    task_paused: "Pausó la tarea",
    task_completed: "Terminó la tarea",
    calming_breathing: "Usó respiración",
    calming_break: "Tomó un descanso",
    emotion_checkin: "Check-in emocional",
  };
  return labels[eventType];
}
