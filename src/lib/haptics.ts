/** Tiny wrapper over the Vibration API. Silently does nothing where it is unsupported. */
let enabled = true;
export const setHapticsEnabled = (v: boolean) => { enabled = v; };
export function haptic(kind: "select" | "success" | "heavy" = "select") {
  if (!enabled || typeof navigator === "undefined" || !("vibrate" in navigator)) return;
  try {
    navigator.vibrate(kind === "select" ? 8 : kind === "success" ? [12, 40, 18] : 28);
  } catch { /* ignore */ }
}
