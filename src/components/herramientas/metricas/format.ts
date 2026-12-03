import type { MetricFormat } from "@/lib/sektor-api/queries";

const numberFormat = new Intl.NumberFormat("es-VE", { maximumFractionDigits: 0 });
const currencyFormat = new Intl.NumberFormat("es-VE", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export const formatMetric = (value: number, format: MetricFormat | string) => {
  switch (format) {
    case "percent": {
      const pct = value * 100;
      return `${pct.toLocaleString("es-VE", {
        maximumFractionDigits: pct > 0 && pct < 1 ? 2 : 1,
      })} %`;
    }
    case "duration": {
      const minutes = Math.floor(value / 60);
      const seconds = Math.round(value % 60);
      return minutes ? `${minutes} min ${seconds} s` : `${seconds} s`;
    }
    case "currency":
      return currencyFormat.format(value);
    default:
      return numberFormat.format(value);
  }
};

const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

/** "2026-05" -> "may"; "2026-05-07" -> "7"; a bare year ("2025") stays. */
export const shortPeriod = (period: string) => {
  const [, month, day] = period.split("-");
  if (day) return String(Number(day));
  return month ? MONTHS[Number(month) - 1] : period;
};

/** Second label line: the year under January, the month under day 1. */
export const periodContext = (period: string, isFirst: boolean) => {
  const [year, month, day] = period.split("-");
  if (!month) return null;
  if (day) return isFirst || day === "01" ? MONTHS[Number(month) - 1] : null;
  return isFirst || month === "01" ? year : null;
};

/** "2026-05" -> "mayo 2026"; "2026-05-07" -> "7 may 2026"; "2025" -> "2025 (meses anteriores)". */
export const longPeriod = (period: string) => {
  const [year, month, day] = period.split("-");
  if (!month) return `${year} (meses anteriores)`;
  const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day ?? 1)));
  return date.toLocaleDateString("es-VE", {
    ...(day ? { day: "numeric", month: "short" } : { month: "long" }),
    year: "numeric",
    timeZone: "UTC",
  });
};

/** "2026-11-02" -> "2 nov 2026" */
export const formatDay = (day: string) => longPeriod(day);

export const formatDateTime = (iso: string) =>
  new Date(iso).toLocaleString("es-VE", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
