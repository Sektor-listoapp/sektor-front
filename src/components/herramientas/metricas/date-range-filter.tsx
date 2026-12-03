import React, { useState } from "react";
import { cn } from "@/utils/class-name";

export type DateRangeValue = { from: string | null; to: string | null };

/** YYYY-MM-DD in the viewer's local time zone. */
const localDay = (date: Date) => {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};
const daysAgo = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return localDay(date);
};

export const PRESETS: { key: string; label: string; range: () => DateRangeValue }[] = [
  { key: "7d", label: "7 días", range: () => ({ from: daysAgo(6), to: null }) },
  { key: "30d", label: "30 días", range: () => ({ from: daysAgo(29), to: null }) },
  { key: "90d", label: "90 días", range: () => ({ from: daysAgo(89), to: null }) },
  {
    key: "month",
    label: "Este mes",
    range: () => {
      const now = new Date();
      return { from: localDay(new Date(now.getFullYear(), now.getMonth(), 1)), to: null };
    },
  },
  {
    key: "year",
    label: "Este año",
    range: () => ({ from: `${new Date().getFullYear()}-01-01`, to: null }),
  },
  { key: "12m", label: "12 meses", range: () => ({ from: daysAgo(364), to: null }) },
  { key: "all", label: "Todo", range: () => ({ from: null, to: null }) },
];

interface Props {
  preset: string;
  value: DateRangeValue;
  onChange: (preset: string, value: DateRangeValue) => void;
  disabled?: boolean;
}

const DateRangeFilter = ({ preset, value, onChange, disabled }: Props) => {
  const [customFrom, setCustomFrom] = useState(value.from ?? "");
  const [customTo, setCustomTo] = useState(value.to ?? localDay(new Date()));
  const today = localDay(new Date());
  const isCustom = preset === "custom";
  const canApply = Boolean(customFrom) && Boolean(customTo) && customFrom <= customTo;

  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Periodo">
      {PRESETS.map((p) => (
        <button
          key={p.key}
          type="button"
          disabled={disabled}
          aria-pressed={preset === p.key}
          onClick={() => onChange(p.key, p.range())}
          className={cn(
            "h-9 px-3.5 rounded-full text-sm transition-colors disabled:opacity-50",
            preset === p.key
              ? "bg-blue-500 text-white font-bold"
              : "bg-gray-100 text-blue-500 hover:bg-gray-200"
          )}
        >
          {p.label}
        </button>
      ))}
      <button
        type="button"
        disabled={disabled}
        aria-pressed={isCustom}
        onClick={() => onChange("custom", { from: customFrom || null, to: customTo || null })}
        className={cn(
          "h-9 px-3.5 rounded-full text-sm transition-colors disabled:opacity-50",
          isCustom ? "bg-blue-500 text-white font-bold" : "bg-gray-100 text-blue-500 hover:bg-gray-200"
        )}
      >
        Personalizado
      </button>

      {isCustom && (
        <form
          className="flex flex-wrap items-center gap-2 text-sm"
          onSubmit={(event) => {
            event.preventDefault();
            if (canApply) onChange("custom", { from: customFrom, to: customTo });
          }}
        >
          <label className="flex items-center gap-1.5">
            Desde
            <input
              type="date"
              value={customFrom}
              max={customTo || today}
              onChange={(e) => setCustomFrom(e.target.value)}
              className="h-9 rounded-lg border-gray-300 text-sm py-0"
            />
          </label>
          <label className="flex items-center gap-1.5">
            Hasta
            <input
              type="date"
              value={customTo}
              min={customFrom || undefined}
              max={today}
              onChange={(e) => setCustomTo(e.target.value)}
              className="h-9 rounded-lg border-gray-300 text-sm py-0"
            />
          </label>
          <button
            type="submit"
            disabled={!canApply || disabled}
            className="h-9 px-4 rounded-full border border-blue-500 font-bold hover:bg-blue-50 disabled:opacity-40"
          >
            Aplicar
          </button>
        </form>
      )}
    </div>
  );
};

export default DateRangeFilter;
