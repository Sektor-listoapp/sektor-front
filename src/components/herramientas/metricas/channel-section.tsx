import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { faApple, faAndroid } from "@fortawesome/free-brands-svg-icons";
import { faGlobe, faUsers, faTriangleExclamation } from "@fortawesome/free-solid-svg-icons";
import type { ChannelMetrics, MetricBreakdown } from "@/lib/sektor-api/queries";
import { formatDateTime, formatMetric } from "./format";
import MonthlyChart from "./monthly-chart";

export const CHANNEL_INFO: Record<
  ChannelMetrics["channel"],
  { title: string; source: string; icon: IconDefinition }
> = {
  ios: { title: "iOS", source: "App Store Connect", icon: faApple },
  android: { title: "Android", source: "Google Play Console", icon: faAndroid },
  web: { title: "Web", source: "Google Analytics", icon: faGlobe },
  platform: { title: "Sektor", source: "Base de datos de Sektor", icon: faUsers },
};

const formatShare = (value: number, total: number) => {
  if (!total) return "";
  const pct = (value / total) * 100;
  return `${pct < 1 && pct > 0 ? "<1" : Math.round(pct)} %`;
};

const BreakdownBars = ({ breakdown }: { breakdown: MetricBreakdown }) => {
  const max = Math.max(1, ...breakdown.items.map((i) => i.value));
  const total = breakdown.items.reduce((sum, i) => sum + i.value, 0);
  return (
    <div className="rounded-2xl border border-gray-200 p-4 md:p-5">
      <h4 className="text-sm font-bold mb-3">{breakdown.label}</h4>
      {breakdown.items.length === 0 ? (
        <p className="text-sm text-gray-500">Sin datos todavía.</p>
      ) : (
        <ul className="space-y-2">
          {breakdown.items.map((item) => (
            <li
              key={item.label}
              className="text-sm"
              title={`${item.label}: ${formatMetric(item.value, "number")} (${Math.round((item.value / Math.max(1, total)) * 100)} %)`}
            >
              <div className="flex justify-between gap-3">
                <span className="truncate">{item.label}</span>
                <span className="tabular-nums text-gray-600 shrink-0">
                  {formatMetric(item.value, "number")}
                  <span className="inline-block w-12 text-right text-gray-400">
                    {formatShare(item.value, total)}
                  </span>
                </span>
              </div>
              <div className="mt-1 h-2 rounded-full bg-gray-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-blue-400"
                  style={{ width: `${(item.value / max) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const ChannelSection = ({ data }: { data: ChannelMetrics }) => {
  const info = CHANNEL_INFO[data.channel];
  return (
    <section aria-labelledby={`metrics-${data.channel}`} className="mt-12">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
        <h2 id={`metrics-${data.channel}`} className="flex items-center gap-3 text-2xl font-bold">
          <FontAwesomeIcon icon={info.icon} className="w-6 h-6" />
          {info.title}
        </h2>
        <span className="text-xs text-gray-500">
          {info.source}
          {data.available && ` · actualizado ${formatDateTime(data.updatedAt)}`}
        </span>
      </div>

      {!data.available ? (
        <div className="flex items-start gap-3 rounded-2xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-900">
          <FontAwesomeIcon icon={faTriangleExclamation} className="w-4 h-4 mt-0.5 shrink-0" />
          <span>
            <strong>Sin datos.</strong> {data.error}
          </span>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {data.kpis.map((kpi) => (
              <div key={kpi.key} className="rounded-2xl bg-gray-50 p-4">
                <div className="text-xs text-gray-600">{kpi.label}</div>
                <div className="mt-1 text-2xl md:text-3xl font-bold tabular-nums">
                  {formatMetric(kpi.value, kpi.format)}
                </div>
                {kpi.hint && <div className="mt-1 text-[11px] text-gray-500">{kpi.hint}</div>}
              </div>
            ))}
          </div>

          {data.series.length > 0 && (
            <div className="mt-4">
              <MonthlyChart series={data.series} />
            </div>
          )}

          {data.breakdowns.length > 0 && (
            <div className="mt-4 grid md:grid-cols-2 gap-4">
              {data.breakdowns.map((b) => (
                <BreakdownBars key={b.key} breakdown={b} />
              ))}
            </div>
          )}

          {data.notes.length > 0 && (
            <ul className="mt-3 space-y-1 text-xs text-gray-500">
              {data.notes.map((note) =>
                // A part of the source that failed (e.g. Play installs) is a warning.
                note.includes("no disponible") ? (
                  <li
                    key={note}
                    className="flex items-start gap-2 rounded-xl bg-amber-50 border border-amber-200 p-3 text-amber-900"
                  >
                    <FontAwesomeIcon icon={faTriangleExclamation} className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    {note}
                  </li>
                ) : (
                  <li key={note}>{note}</li>
                )
              )}
            </ul>
          )}
        </>
      )}
    </section>
  );
};

export default ChannelSection;
