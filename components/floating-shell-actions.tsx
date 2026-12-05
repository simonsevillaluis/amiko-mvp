import { FeedbackFab } from "@/components/feedback-fab";
import { FloatingModeToggle } from "@/components/floating-mode-toggle";

export function FloatingShellActions({
  mode,
  demoMode,
  showModeToggle = true,
}: {
  mode: "adult" | "student";
  demoMode: boolean;
  showModeToggle?: boolean;
}) {
  return (
    <div className="pointer-events-none fixed inset-x-3 bottom-20 z-[45] flex items-center justify-end gap-2 sm:inset-x-4">
      <FeedbackFab />
      {showModeToggle && <FloatingModeToggle mode={mode} demoMode={demoMode} />}
    </div>
  );
}
