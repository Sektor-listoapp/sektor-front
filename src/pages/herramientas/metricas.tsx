import React, { useEffect, useState } from "react";
import { useQuery } from "@apollo/client";
import { useRouter } from "next/router";
import { useShallow } from "zustand/shallow";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRotateRight } from "@fortawesome/free-solid-svg-icons";
import withAuth from "@/components/shared/with-auth";
import HerramientasHeader from "@/components/herramientas/header";
import ChannelSection, { CHANNEL_INFO } from "@/components/herramientas/metricas/channel-section";
import { formatDateTime, formatDay, formatMetric } from "@/components/herramientas/metricas/format";
import DateRangeFilter, { DateRangeValue } from "@/components/herramientas/metricas/date-range-filter";
import Spinner from "@/components/ui/spinner";
import { useAuthStore } from "@/store/auth";
import { UserGroups } from "@/lib/sektor-api/__generated__/types";
import { ROUTES } from "@/constants/router";
import {
  ADMIN_METRICS_QUERY,
  AdminMetricsQuery,
  ChannelMetrics,
} from "@/lib/sektor-api/queries";

const kpi = (channel: ChannelMetrics | undefined, key: string) =>
  channel?.available ? channel.kpis.find((k) => k.key === key)?.value : undefined;

const MetricasPage = () => {
  const { push } = useRouter();
  const userGroup = useAuthStore(useShallow((state) => state.user?.group));
  const isAdmin = userGroup === UserGroups.Admin;
  const [refreshing, setRefreshing] = useState(false);
  const [preset, setPreset] = useState("all");
  const [range, setRange] = useState<DateRangeValue>({ from: null, to: null });

  useEffect(() => {
    if (userGroup && !isAdmin) push(ROUTES.HOME);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userGroup]);

  const { data, loading, error, refetch } = useQuery<AdminMetricsQuery>(ADMIN_METRICS_QUERY, {
    variables: { from: range.from, to: range.to, refresh: false },
    fetchPolicy: "network-only",
    skip: !isAdmin,
    notifyOnNetworkStatusChange: true,
  });

  if (!isAdmin) return null;

  const metrics = data?.adminMetrics;
  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await refetch({ from: range.from, to: range.to, refresh: true });
    } finally {
      setRefreshing(false);
    }
  };

  // Headline: one number per channel, each with the meaning its store gives it.
  const headline = metrics
    ? [
        { channel: metrics.ios, value: kpi(metrics.ios, "downloads"), label: "descargas" },
        { channel: metrics.android, value: kpi(metrics.android, "userInstalls"), label: "descargas" },
        { channel: metrics.web, value: kpi(metrics.web, "users"), label: "usuarios" },
        { channel: metrics.platform, value: kpi(metrics.platform, "signups"), label: "registros" },
      ]
    : [];

  return (
    <div className="min-h-svh bg-white w-full flex flex-col">
      <HerramientasHeader />

      <main className="flex-1 text-blue-500 w-11/12 max-w-screen-xl mx-auto py-8 !font-century-gothic pb-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">Métricas</h1>
            <p className="mt-1 text-sm text-gray-600">
              Descargas y uso de Sektor en iOS, Android y web.
              {metrics && ` Consultado ${formatDateTime(metrics.generatedAt)}.`}
            </p>
          </div>
          <button
            type="button"
            onClick={handleRefresh}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 h-10 rounded-full border border-blue-500 text-sm font-bold hover:bg-blue-50 disabled:opacity-50"
          >
            <FontAwesomeIcon icon={faRotateRight} className={refreshing ? "animate-spin w-3.5" : "w-3.5"} />
            Actualizar datos
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
          <DateRangeFilter
            preset={preset}
            value={range}
            disabled={loading}
            onChange={(nextPreset, nextRange) => {
              setPreset(nextPreset);
              setRange(nextRange);
            }}
          />
          {metrics && (
            <span className="text-sm text-gray-600">
              {metrics.from ? `Del ${formatDay(metrics.from)}` : "Desde el inicio"} al {formatDay(metrics.to)}
              {metrics.granularity === "day" ? " · por día" : " · por mes"}
            </span>
          )}
        </div>

        {loading && (!metrics || !refreshing) && (
          <div className="flex flex-col items-center gap-3 py-24 text-sm text-gray-600">
            <Spinner />
            Consultando App Store, Google Play y Google Analytics… puede tardar unos segundos.
          </div>
        )}

        {error && !metrics && (
          <div className="mt-8 rounded-2xl bg-red-50 border border-red-200 p-4 text-sm text-red-800">
            No se pudieron cargar las métricas: {error.message}
          </div>
        )}

        {metrics && !(loading && !refreshing) && (
          <>
            {refreshing && (
              <p className="mt-4 text-sm text-gray-600">
                Actualizando desde las tiendas y Analytics…
              </p>
            )}

            <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3">
              {headline.map(({ channel, value, label }) => {
                const info = CHANNEL_INFO[channel.channel];
                return (
                  <a
                    key={channel.channel}
                    href={`#metrics-${channel.channel}`}
                    className="rounded-2xl bg-blue-500 text-white p-5 hover:bg-blue-600 transition-colors"
                  >
                    <div className="flex items-center gap-2 text-sm text-blue-200">
                      <FontAwesomeIcon icon={info.icon} className="w-4 h-4" />
                      {info.title}
                    </div>
                    <div className="mt-2 text-3xl md:text-4xl font-bold tabular-nums">
                      {value !== undefined ? formatMetric(value, "number") : "—"}
                    </div>
                    <div className="text-xs text-blue-200">
                      {value !== undefined ? label : "sin datos todavía"}
                    </div>
                  </a>
                );
              })}
            </div>

            <ChannelSection data={metrics.ios} />
            <ChannelSection data={metrics.android} />
            <ChannelSection data={metrics.web} />
            <ChannelSection data={metrics.platform} />
          </>
        )}
      </main>
    </div>
  );
};

export default withAuth(MetricasPage);
