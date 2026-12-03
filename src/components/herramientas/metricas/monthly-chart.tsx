import React, { useEffect, useState } from "react";
import type { MetricSeries } from "@/lib/sektor-api/queries";
import { cn } from "@/utils/class-name";
import { formatMetric, longPeriod, periodContext, shortPeriod } from "./format";

const CHART_HEIGHT = 180;

// One series at a time (picked with the tabs): a single hue, no legend needed.
const MonthlyChart = ({ series }: { series: MetricSeries[] }) => {
  const [selectedKey, setSelectedKey] = useState(series[0]?.key);
  const [hovered, setHovered] = useState<number | null>(null);
  const [showTable, setShowTable] = useState(false);
  const [isNarrow, setIsNarrow] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setIsNarrow(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const current = series.find((s) => s.key === selectedKey) ?? series[0];
  if (!current || current.points.length === 0) return null;

  const max = Math.max(1, ...current.points.map((p) => p.value));
  const hoveredPoint = hovered !== null ? current.points[hovered] : null;

  return (
    <div className="rounded-2xl border border-gray-200 p-4 md:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div role="tablist" aria-label="Métrica" className="flex flex-wrap gap-1.5">
          {series.map((s) => (
            <button
              key={s.key}
              type="button"
              role="tab"
              aria-selected={s.key === current.key}
              onClick={() => setSelectedKey(s.key)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-bold transition-colors",
                s.key === current.key
                  ? "bg-blue-500 text-white"
                  : "bg-gray-100 text-blue-500 hover:bg-gray-200"
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setShowTable((v) => !v)}
          className="text-xs text-blue-400 underline underline-offset-2"
        >
          {showTable ? "Ver gráfica" : "Ver tabla"}
        </button>
      </div>

      {showTable ? (
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500">
              <th className="font-normal py-1">Periodo</th>
              <th className="font-normal py-1 text-right">{current.label}</th>
            </tr>
          </thead>
          <tbody>
            {current.points.map((p) => (
              <tr key={p.period} className="border-t border-gray-100">
                <td className="py-1.5 capitalize">{longPeriod(p.period)}</td>
                <td className="py-1.5 text-right tabular-nums">{formatMetric(p.value, "number")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="relative">
          {/* Tooltip */}
          <div className="h-6 text-sm text-blue-500" aria-live="polite">
            {hoveredPoint && (
              <span>
                <span className="capitalize">{longPeriod(hoveredPoint.period)}</span>:{" "}
                <strong className="tabular-nums">{formatMetric(hoveredPoint.value, "number")}</strong>
              </span>
            )}
          </div>
          <div
            className="flex items-end gap-px border-b border-gray-300"
            style={{ height: CHART_HEIGHT }}
            onMouseLeave={() => setHovered(null)}
          >
            {current.points.map((p, i) => {
              const height = p.value > 0 ? Math.max(2, (p.value / max) * CHART_HEIGHT) : 0;
              const isMax = p.value === max && p.value > 0;
              return (
                <div
                  key={p.period}
                  className="relative flex-1 h-full flex items-end justify-center cursor-default"
                  onMouseEnter={() => setHovered(i)}
                  onFocus={() => setHovered(i)}
                  onBlur={() => setHovered(null)}
                  tabIndex={0}
                  aria-label={`${longPeriod(p.period)}: ${formatMetric(p.value, "number")}`}
                >
                  {/* Direct label only on the peak, never on every bar */}
                  {isMax && hovered === null && (
                    <span
                      className="absolute text-[11px] font-bold text-blue-500 tabular-nums"
                      style={{ bottom: height + 4 }}
                    >
                      {formatMetric(p.value, "number")}
                    </span>
                  )}
                  <div
                    className={cn(
                      "w-full max-w-[36px] rounded-t-[4px] transition-colors",
                      hovered === i ? "bg-blue-500" : "bg-blue-400"
                    )}
                    style={{ height }}
                  />
                </div>
              );
            })}
          </div>
          <div className="flex gap-px mt-1.5">
            {current.points.map((p, i) => {
              // Many bars: label only every few (fewer on phones).
              const step = Math.ceil(current.points.length / (isNarrow ? 8 : 31));
              const context = periodContext(p.period, i === 0);
              const show = i % step === 0 || context !== null;
              return (
                // Labels may spill over the (unlabelled) neighbouring slots.
                <div key={p.period} className="flex-1 min-w-0 flex flex-col items-center text-[10px] leading-tight text-gray-500">
                  {show && <span className="whitespace-nowrap">{shortPeriod(p.period)}</span>}
                  {context && show && <span className="whitespace-nowrap text-gray-400">{context}</span>}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default MonthlyChart;
