import { apiToInput } from "./format-date";

// API tarihi "12-10-2026" -> "12 Ekim 2026"
export function formatDate(date: string): string {
  return new Date(apiToInput(date)).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
