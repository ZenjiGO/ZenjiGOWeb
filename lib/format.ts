export function buildPhone(countryCode: string, localNumber: string): string {
  const code = (countryCode || "+255").trim();
  let local = String(localNumber || "").replace(/[^\d]/g, "");
  if (local.startsWith("0")) local = local.slice(1);
  return code + local;
}

export function formatMoney(amount: unknown): string {
  const n = Number(amount);
  if (amount == null || amount === "" || Number.isNaN(n)) return "—";
  return "TZS " + Math.round(n).toLocaleString("en-TZ");
}

export function formatDate(iso: unknown): string {
  if (!iso || typeof iso !== "string") return "—";
  const d = !/[zZ]|[+-]\d\d:?\d\d$/.test(iso)
    ? new Date(iso.replace(" ", "T") + "Z")
    : new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
