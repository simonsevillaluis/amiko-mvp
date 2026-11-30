export function getGeminiModel() {
  return process.env.GEMINI_MODEL?.trim() || "gemini-3.1-flash-lite";
}
