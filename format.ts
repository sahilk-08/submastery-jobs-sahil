/** "2026-12-15" -> "15 Dec". Empty string when the date is missing. */
export function formatPosted(date: string): string {
  if (!date) return "";
  const parsed = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

/** Which colour class a role type uses. */
export function familyClass(family: string): string {
  switch (family) {
    case "Production":
      return "fam-production";
    case "Quality":
      return "fam-quality";
    case "Maintenance":
      return "fam-maintenance";
    case "Supply chain":
      return "fam-supply";
    default:
      return "fam-production";
  }
}
