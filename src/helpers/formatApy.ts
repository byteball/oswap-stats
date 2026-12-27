export function formatApy(value: number, fullPrecision = false): string {
  if (!Number.isFinite(value)) return "—";
  const absValue = Math.abs(value);
  if (absValue === 0 || (absValue >= 1e-4 && absValue < 1e6))
    return value.toLocaleString(undefined, { maximumFractionDigits: 18 }) + "%";

  return value.toLocaleString("en", {
    notation: "scientific",
    maximumFractionDigits: fullPrecision ? 18 : 2,
  }).toLowerCase() + "%";
}
