import React, { useEffect, useMemo, useState } from "react";
import { useQuery } from "@apollo/client";
import { useRouter } from "next/router";
import { useShallow } from "zustand/shallow";
import { Table } from "antd";
import type { ColumnProps } from "antd/es/table";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperclip, faPlus, faSearch } from "@fortawesome/free-solid-svg-icons";
import withAuth from "@/components/shared/with-auth";
import HerramientasHeader from "@/components/herramientas/header";
import DateRangeFilter, {
  DateRangeValue,
  PRESETS,
} from "@/components/herramientas/metricas/date-range-filter";
import { formatDay } from "@/components/herramientas/metricas/format";
import PaymentDetailModal from "@/components/herramientas/pagos/payment-detail-modal";
import ManualPaymentModal, { PaymentKind } from "@/components/herramientas/pagos/manual-payment-modal";
import {
  INVOICE_STATUS,
  PERIOD_LABELS,
  invoiceFailureText,
  STATUS_LABELS,
  STATUS_STYLES,
  date,
  dateTime,
  usd,
  ves,
} from "@/components/herramientas/pagos/format";
import { PAID_PLANS, PlanBadge } from "@/components/companies/subscription/plans";
import { useAuthStore } from "@/store/auth";
import { SubscriptionPlan, UserGroups } from "@/lib/sektor-api/__generated__/types";
import { ROUTES } from "@/constants/router";
import { cn } from "@/utils/class-name";
import {
  ADMIN_PAYMENTS_QUERY,
  ADMIN_PAYMENTS_SUMMARY_QUERY,
  AdminPaymentRow,
  AdminPaymentsSummary,
} from "@/lib/sektor-api/queries";

const STATUS_FILTERS = [
  { value: "all", label: "Todos" },
  { value: "completed", label: "Completados" },
  { value: "failed", label: "Fallidos / vencidos" },
];

const TABS: { value: PaymentKind; label: string }[] = [
  { value: "Subscription", label: "Suscripciones" },
  { value: "AcademyCourse", label: "Academia (cursos)" },
];

const SummaryCard = ({
  title,
  usdValue,
  vesValue,
  hint,
  highlight,
}: {
  title: string;
  usdValue: string;
  vesValue?: string;
  hint?: string;
  highlight?: boolean;
}) => (
  <div className={cn("rounded-2xl p-5", highlight ? "bg-blue-500 text-white" : "bg-gray-50")}>
    <div className={cn("text-sm", highlight ? "text-blue-200" : "text-gray-600")}>{title}</div>
    <div className="mt-1 text-3xl font-bold tabular-nums">{usdValue}</div>
    {vesValue && vesValue !== "—" && (
      <div className={cn("text-sm tabular-nums", highlight ? "text-blue-100" : "text-gray-600")}>
        {vesValue}
      </div>
    )}
    {hint && <div className={cn("mt-1 text-xs", highlight ? "text-blue-200" : "text-gray-500")}>{hint}</div>}
  </div>
);

const PagosPage = () => {
  const { push } = useRouter();
  const userGroup = useAuthStore(useShallow((state) => state.user?.group));
  const isAdmin = userGroup === UserGroups.Admin;

  useEffect(() => {
    if (userGroup && !isAdmin) push(ROUTES.HOME);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userGroup]);

  const [preset, setPreset] = useState("all");
  const [range, setRange] = useState<DateRangeValue>(
    () => PRESETS.find((p) => p.key === "all")!.range()
  );
  const [kind, setKind] = useState<PaymentKind>("Subscription");
  const [status, setStatus] = useState("all");
  // Payments with an issued fiscal invoice are real ones; tests have none.
  const [withInvoice, setWithInvoice] = useState(true);
  // Subscriptions: whether the payer's plan is still in force today.
  const [planState, setPlanState] = useState<"all" | "active" | "expired">("all");
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<AdminPaymentRow | null>(null);
  const [creating, setCreating] = useState(false);
  const [mobileVisible, setMobileVisible] = useState(20);
  useEffect(() => setMobileVisible(20), [kind, status, search, range, withInvoice, planState]);

  // Search as you type, without a request per keystroke.
  useEffect(() => {
    const timer = setTimeout(() => setSearch(searchInput.trim()), 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const summaryQuery = useQuery<{ adminPaymentsSummary: AdminPaymentsSummary }>(
    ADMIN_PAYMENTS_SUMMARY_QUERY,
    {
      variables: { from: range.from, to: range.to, withInvoice },
      skip: !isAdmin,
      fetchPolicy: "network-only",
    }
  );
  const listQuery = useQuery<{ adminPayments: AdminPaymentRow[] }>(ADMIN_PAYMENTS_QUERY, {
    variables: {
      filter: { kind, status, search: search || null, from: range.from, to: range.to, withInvoice },
    },
    skip: !isAdmin,
    fetchPolicy: "network-only",
  });

  const summary = summaryQuery.data?.adminPaymentsSummary;
  const rows = useMemo(() => {
    const all = listQuery.data?.adminPayments ?? [];
    if (kind !== "Subscription" || planState === "all") return all;
    const now = Date.now();
    return all.filter((row) => {
      const plan = row.payer?.plan;
      const active = Boolean(plan && PAID_PLANS.has(plan as SubscriptionPlan));
      const ended = row.payer?.planEndDate ? new Date(row.payer.planEndDate).getTime() <= now : false;
      return planState === "active" ? active : !active && ended;
    });
  }, [listQuery.data, kind, planState]);
  const revenue = (purpose: string) => summary?.byPurpose.find((r) => r.purpose === purpose);
  const subs = revenue("Subscription");
  const courses = revenue("AcademyCourse");

  const refresh = () => {
    summaryQuery.refetch();
    listQuery.refetch();
  };

  if (!isAdmin) return null;

  const isCourse = kind === "AcademyCourse";
  const columns: ColumnProps<AdminPaymentRow>[] = [
    {
      title: "Fecha",
      key: "date",
      width: 110,
      render: (_, row) => (
        <span className="text-xs">{dateTime(row.paidAt ?? row.createdAt)}</span>
      ),
    },
    {
      title: "Quién paga",
      key: "payer",
      width: 220,
      render: (_, row) => (
        <div className="leading-tight">
          <div className="font-bold">{row.payer?.name ?? "—"}</div>
          <div className="text-xs text-gray-500 truncate max-w-[200px]" title={row.payer?.email ?? ""}>
            {row.payer?.email}
          </div>
          <div className="text-xs text-gray-500">{row.payer?.typeLabel}</div>
        </div>
      ),
    },
    {
      title: isCourse ? "Curso" : "Plan",
      key: "item",
      width: 170,
      render: (_, row) =>
        isCourse ? (
          <span className="text-sm">{row.courseTitle ?? "—"}</span>
        ) : row.plan && row.plan !== "None" ? (
          <span className="flex flex-col items-start gap-1">
            <PlanBadge plan={row.plan as SubscriptionPlan} />
            {row.period && <span className="text-xs text-gray-500">{PERIOD_LABELS[row.period] ?? row.period}</span>}
          </span>
        ) : (
          "—"
        ),
    },
    {
      title: "Monto",
      key: "amount",
      width: 130,
      align: "right",
      render: (_, row) => (
        <div className="tabular-nums leading-tight">
          <div className="font-bold">{usd(row.amountUsd)}</div>
          <div className="text-xs text-gray-500">{ves(row.amountVes)}</div>
        </div>
      ),
    },
    { title: "Método", dataIndex: "method", key: "method", width: 130 },
    {
      title: "Referencia",
      key: "reference",
      width: 130,
      render: (_, row) => (
        <span className="flex items-center gap-1.5 text-sm">
          {row.reference ?? "—"}
          {row.receiptUrl && (
            <FontAwesomeIcon icon={faPaperclip} className="w-3 text-gray-500" title="Con comprobante" />
          )}
        </span>
      ),
    },
    {
      title: "Estado",
      key: "status",
      width: 140,
      render: (_, row) => (
        <span className="flex flex-col items-start gap-1">
          <span className={cn("px-2 py-0.5 rounded-full text-xs", STATUS_STYLES[row.status])}>
            {STATUS_LABELS[row.status] ?? row.status}
          </span>
          {row.review && (
            <span className="text-[11px] text-gray-500">
              {row.review.status === "Approved" ? "✓ Verificado" : "✗ Rechazado"}
            </span>
          )}
          {row.manual && <span className="text-[11px] text-gray-500">Manual</span>}
        </span>
      ),
    },
    {
      title: "Factura",
      key: "invoice",
      width: 130,
      render: (_, row) =>
        row.invoice ? (
          <span className="flex flex-col text-xs leading-tight">
            <span title={invoiceFailureText(row.invoice.failure) ?? undefined}>
              {row.invoice.number ?? INVOICE_STATUS[row.invoice.status] ?? row.invoice.status}
            </span>
            {!row.invoice.number && row.invoice.failure === "MISSING_BUYER_ID" && (
              <span className="text-red-700">Falta cédula/RIF</span>
            )}
            {!row.invoice.number && row.invoice.failure === "MISSING_FISCAL_ADDRESS" && (
              <span className="text-red-700">Falta dirección fiscal</span>
            )}
            {row.invoice.url && (
              <a href={row.invoice.url} target="_blank" rel="noopener noreferrer" className="underline">
                PDF
              </a>
            )}
          </span>
        ) : (
          <span className="text-xs text-gray-400">—</span>
        ),
    },
    ...(!isCourse
      ? [
          {
            title: "Vence",
            key: "expiry",
            width: 100,
            render: (_: unknown, row: AdminPaymentRow) => (
              <span className="text-xs">{date(row.payer?.planEndDate)}</span>
            ),
          },
        ]
      : []),
    {
      title: "",
      key: "action",
      width: 90,
      align: "center",
      render: (_, row) => (
        <button
          type="button"
          onClick={() => setSelected(row)}
          className="h-8 px-3 rounded-full border border-blue-500 text-xs font-bold hover:bg-blue-50"
        >
          Ver
        </button>
      ),
    },
  ];

  return (
    <div className="min-h-svh bg-white w-full flex flex-col">
      <HerramientasHeader />
      <main className="flex-1 text-blue-500 w-11/12 max-w-screen-xl mx-auto py-8 !font-century-gothic pb-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">Pagos</h1>
            <p className="mt-1 text-sm text-gray-600">
              Quién paga, qué paga, comprobantes y validación manual.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCreating(true)}
            className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-blue-500 text-white text-sm font-bold"
          >
            <FontAwesomeIcon icon={faPlus} className="w-3" />
            Registrar pago
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
          <DateRangeFilter
            preset={preset}
            value={range}
            onChange={(nextPreset, nextRange) => {
              setPreset(nextPreset);
              setRange(nextRange);
            }}
          />
          <span className="text-sm text-gray-600">
            {range.from ? `Del ${formatDay(range.from)}` : "Desde el inicio"}
            {range.to ? ` al ${formatDay(range.to)}` : " hasta hoy"}
          </span>
        </div>

        {/* Revenue */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <SummaryCard
            highlight
            title="Total recaudado"
            usdValue={summary ? usd(summary.totalUsd) : "…"}
            vesValue={summary ? ves(summary.totalVes) : undefined}
            hint={
              summary
                ? `${summary.count} pagos completados${withInvoice ? " con factura" : ""}`
                : undefined
            }
          />
          <SummaryCard
            title="Suscripciones"
            usdValue={subs ? usd(subs.totalUsd) : "…"}
            vesValue={subs ? ves(subs.totalVes) : undefined}
            hint={subs ? `${subs.count} pagos` : undefined}
          />
          <SummaryCard
            title="Academia"
            usdValue={courses ? usd(courses.totalUsd) : "…"}
            vesValue={courses ? ves(courses.totalVes) : undefined}
            hint={courses ? `${courses.count} pagos` : undefined}
          />
        </div>

        {/* Section tabs */}
        <div role="tablist" className="mt-10 flex gap-6 border-b border-gray-200">
          {TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={kind === tab.value}
              onClick={() => setKind(tab.value)}
              className={cn(
                "pb-3 -mb-px text-lg flex items-center gap-2 border-b-2",
                kind === tab.value ? "border-blue-500 font-bold" : "border-transparent text-gray-500"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={status === f.value}
              onClick={() => setStatus(f.value)}
              className={cn(
                "h-9 px-3.5 rounded-full text-sm",
                status === f.value ? "bg-blue-500 text-white font-bold" : "bg-gray-100 hover:bg-gray-200"
              )}
            >
              {f.label}
            </button>
          ))}
          {kind === "Subscription" && (
            <span className="ml-2 inline-flex items-center gap-1.5" role="group" aria-label="Estado del plan">
              <span className="text-sm text-gray-500">Plan:</span>
              {(
                [
                  ["all", "Todos"],
                  ["active", "Activos"],
                  ["expired", "Vencidos"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={planState === value}
                  onClick={() => setPlanState(value)}
                  className={cn(
                    "h-9 px-3.5 rounded-full text-sm",
                    planState === value ? "bg-blue-500 text-white font-bold" : "bg-gray-100 hover:bg-gray-200"
                  )}
                >
                  {label}
                </button>
              ))}
            </span>
          )}
          <label className="ml-2 inline-flex items-center gap-2 text-sm cursor-pointer select-none">
            <input
              type="checkbox"
              checked={withInvoice}
              onChange={(e) => setWithInvoice(e.target.checked)}
              className="rounded"
            />
            Solo con factura emitida
          </label>
          <label className="relative w-full md:w-auto md:ml-auto">
            <span className="sr-only">Buscar</span>
            <input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Nombre, correo, referencia…"
              className="h-9 pl-3 pr-9 rounded-full border-gray-300 text-sm w-full md:w-64"
            />
            <FontAwesomeIcon icon={faSearch} className="absolute right-3 top-2.5 w-3.5 text-gray-400" />
          </label>
        </div>

        <div className="mt-4">
          {listQuery.error && (
            <p className="text-sm text-red-700">No se pudieron cargar los pagos: {listQuery.error.message}</p>
          )}
          {/* Mobile: one card per payment */}
          <ul className="md:hidden flex flex-col gap-3">
            {listQuery.loading && <li className="text-sm text-gray-500 py-6 text-center">Cargando…</li>}
            {!listQuery.loading && rows.length === 0 && (
              <li className="text-sm text-gray-500 py-6 text-center">No hay pagos con estos filtros.</li>
            )}
            {rows.slice(0, mobileVisible).map((row) => (
              <li key={row.id}>
                <button
                  type="button"
                  onClick={() => setSelected(row)}
                  className={cn(
                    "w-full text-left rounded-2xl border border-gray-200 p-4 flex flex-col gap-2",
                    (row.status === "Pending" || row.status === "Processing") && "bg-amber-50"
                  )}
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="min-w-0">
                      <span className="block font-bold truncate">{row.payer?.name ?? "—"}</span>
                      <span className="block text-xs text-gray-500 truncate">
                        {row.payer?.typeLabel} · {dateTime(row.paidAt ?? row.createdAt)}
                      </span>
                    </span>
                    <span className="text-right shrink-0 tabular-nums">
                      <span className="block font-bold">{usd(row.amountUsd)}</span>
                      <span className="block text-xs text-gray-500">{ves(row.amountVes)}</span>
                    </span>
                  </span>
                  <span className="flex flex-wrap items-center gap-2 text-xs">
                    {isCourse ? (
                      <span className="truncate max-w-full">{row.courseTitle ?? "—"}</span>
                    ) : (
                      row.plan &&
                      row.plan !== "None" && <PlanBadge plan={row.plan as SubscriptionPlan} />
                    )}
                    <span className={cn("px-2 py-0.5 rounded-full", STATUS_STYLES[row.status])}>
                      {STATUS_LABELS[row.status] ?? row.status}
                    </span>
                    <span className="text-gray-500">{row.method}</span>
                    {row.invoice?.number && <span className="text-gray-500">Fact. {row.invoice.number}</span>}
                    {!isCourse && row.payer?.planEndDate && (
                      <span className="text-gray-500">Vence {date(row.payer.planEndDate)}</span>
                    )}
                  </span>
                </button>
              </li>
            ))}
            {rows.length > mobileVisible && (
              <li>
                <button
                  type="button"
                  onClick={() => setMobileVisible((n) => n + 20)}
                  className="w-full h-10 rounded-full border border-blue-500 text-sm font-bold"
                >
                  Ver más ({rows.length - mobileVisible})
                </button>
              </li>
            )}
          </ul>

          <Table
            className="hidden md:block"
            rowKey="id"
            dataSource={rows}
            columns={columns}
            loading={listQuery.loading}
            scroll={{ x: 1250 }}
            locale={{ emptyText: "No hay pagos con estos filtros." }}
            onRow={(row) => ({
              className: row.status === "Pending" || row.status === "Processing" ? "bg-amber-50" : "",
            })}
            pagination={{
              defaultPageSize: 20,
              pageSizeOptions: [20, 50, 100],
              showSizeChanger: true,
              position: ["bottomCenter"],
            }}
          />
          {rows.length >= 300 && (
            <p className="text-xs text-gray-500">Se muestran los 300 más recientes. Acota las fechas para ver otros.</p>
          )}
        </div>
      </main>

      <PaymentDetailModal
        payment={selected}
        onClose={() => setSelected(null)}
        onChanged={() => refresh()}
      />
      <ManualPaymentModal
        open={creating}
        kind={kind}
        onClose={() => setCreating(false)}
        onCreated={(payment) => {
          refresh();
          setSelected(payment);
        }}
      />
    </div>
  );
};

export default withAuth(PagosPage);
