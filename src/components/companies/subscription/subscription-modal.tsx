import React, { useEffect, useState } from "react";
import { Modal } from "antd";
import { useMutation, useQuery } from "@apollo/client";
import dayjs from "dayjs";
import { toast } from "react-toastify";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import {
  SubscriptionPeriod,
  SubscriptionPlan,
} from "@/lib/sektor-api/__generated__/types";
import {
  ADMIN_SET_SUBSCRIPTION_MUTATION,
  ADMIN_SUBSCRIPTION_DETAIL_QUERY,
} from "@/lib/sektor-api/queries";
import Spinner from "@/components/ui/spinner";
import { cn } from "@/utils/class-name";
import { PAID_PLANS, PLAN_LABELS, PlanBadge } from "./plans";
import { invoiceFailureText } from "@/components/herramientas/pagos/format";

type DetailField = { label: string; value: string };

type AdminPayment = {
  id: string;
  status: string;
  method: string;
  provider: string;
  purpose?: string | null;
  plan?: string | null;
  period?: string | null;
  amountUsd?: number | null;
  amountVes?: number | null;
  exchangeRate?: number | null;
  reference?: string | null;
  createdAt: string;
  paidAt?: string | null;
  details: DetailField[];
  invoice?: {
    number?: string | null;
    status: string;
    issuedAt?: string | null;
    url?: string | null;
    failure?: string | null;
  } | null;
};

type AdminSubscriptionDetail = {
  organizationId: string;
  name: string;
  plan: SubscriptionPlan;
  storedPlan: SubscriptionPlan;
  period?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  nextBillingDate?: string | null;
  autoRenew: boolean;
  isPaid: boolean;
  isGracePeriod: boolean;
  gracePeriodEndDate?: string | null;
  preferredPaymentMethod?: string | null;
  details: DetailField[];
  payments: AdminPayment[];
};

const STATUS_LABELS: Record<string, string> = {
  Pending: "Pendiente",
  Processing: "En proceso",
  Completed: "Completado",
  Failed: "Fallido",
  Expired: "Vencido",
  Refunded: "Reembolsado",
};
const INVOICE_STATUS: Record<string, string> = {
  Pending: "En proceso",
  Issued: "Emitida",
  Failed: "Falló la emisión",
};
const PERIOD_LABELS: Record<string, string> = { Monthly: "Mensual", Annual: "Anual" };
const METHOD_LABELS: Record<string, string> = {
  MobilePayment: "Pago móvil",
  ImmediateDebit: "Débito inmediato",
  DirectDebit: "Domiciliación",
  AppleInAppPurchase: "Apple (dentro de la app)",
};

const date = (value?: string | null) => (value ? dayjs(value).format("DD/MM/YYYY") : "—");
const dateTime = (value?: string | null) =>
  value ? dayjs(value).format("DD/MM/YYYY HH:mm") : "—";
const money = (value?: number | null, currency = "USD") =>
  value === null || value === undefined
    ? "—"
    : new Intl.NumberFormat("es-VE", {
        style: "currency",
        currency,
        maximumFractionDigits: 2,
      }).format(value);

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="flex justify-between gap-4 py-1.5 border-b border-gray-100 text-sm">
    <span className="text-gray-500">{label}</span>
    <span className="text-right font-medium break-all">{children}</span>
  </div>
);

interface Props {
  organization: { id: string; name: string } | null;
  onClose: () => void;
  /** Called after the plan changed, so the list can refresh. */
  onChanged: () => void;
}

const SubscriptionModal = ({ organization, onClose, onChanged }: Props) => {
  const { data, loading, error } = useQuery<{
    adminSubscriptionDetail: AdminSubscriptionDetail;
  }>(ADMIN_SUBSCRIPTION_DETAIL_QUERY, {
    variables: { organizationId: organization?.id },
    skip: !organization,
    fetchPolicy: "network-only",
  });
  const [setSubscription, { loading: saving }] = useMutation<{
    adminSetSubscription: AdminSubscriptionDetail;
  }>(ADMIN_SET_SUBSCRIPTION_MUTATION);

  const [detail, setDetail] = useState<AdminSubscriptionDetail | null>(null);
  const [plan, setPlan] = useState<SubscriptionPlan>(SubscriptionPlan.Free);
  const [endDate, setEndDate] = useState("");
  const [period, setPeriod] = useState<SubscriptionPeriod>(SubscriptionPeriod.Monthly);

  useEffect(() => {
    const loaded = data?.adminSubscriptionDetail;
    setDetail(loaded ?? null);
    if (loaded) {
      setPlan(loaded.plan);
      setEndDate(loaded.endDate ? dayjs(loaded.endDate).format("YYYY-MM-DD") : "");
      setPeriod((loaded.period as SubscriptionPeriod) ?? SubscriptionPeriod.Monthly);
    }
  }, [data]);

  useEffect(() => {
    if (!organization) setDetail(null);
  }, [organization]);

  const needsEndDate = PAID_PLANS.has(plan);
  const tomorrow = dayjs().add(1, "day").format("YYYY-MM-DD");
  const canSave = !saving && (!needsEndDate || (endDate && endDate >= tomorrow));

  const handleSave = async () => {
    if (!organization || !canSave) return;
    try {
      const result = await setSubscription({
        variables: {
          input: {
            organizationId: organization.id,
            plan,
            // End of the chosen day in Venezuela (UTC-4).
            endDate: needsEndDate ? `${endDate}T23:59:59-04:00` : null,
            period: needsEndDate ? period : null,
          },
        },
      });
      if (result.data) setDetail(result.data.adminSetSubscription);
      toast.success(
        needsEndDate
          ? `Plan cambiado a ${PLAN_LABELS[plan]} hasta el ${dayjs(endDate).format("DD/MM/YYYY")}.`
          : `Plan cambiado a ${PLAN_LABELS[plan]}.`
      );
      onChanged();
    } catch (err) {
      toast.error((err as Error)?.message || "No se pudo cambiar el plan.");
    }
  };

  return (
    <Modal
      open={Boolean(organization)}
      onCancel={onClose}
      footer={null}
      width={760}
      title={<span className="text-blue-500">Suscripción · {organization?.name}</span>}
      destroyOnClose
    >
      <div className="text-blue-500 font-century-gothic">
        {loading && (
          <div className="flex justify-center py-12">
            <Spinner />
          </div>
        )}
        {error && !loading && (
          <p className="text-red-700 text-sm">No se pudo cargar la suscripción: {error.message}</p>
        )}

        {detail && (
          <div className="flex flex-col gap-6">
            {/* Plan */}
            <section>
              <h3 className="font-bold mb-2">Plan</h3>
              <Row label="Plan actual">
                <PlanBadge plan={detail.plan} />
                {detail.storedPlan !== detail.plan &&
                  detail.storedPlan !== SubscriptionPlan.None && (
                    <span className="block text-xs text-gray-500 mt-1">
                      Tenía {PLAN_LABELS[detail.storedPlan]} (vencido)
                    </span>
                  )}
              </Row>
              <Row label="Fecha de vencimiento">
                <span className={cn(detail.endDate && dayjs(detail.endDate).isBefore(dayjs()) && "text-red-700")}>
                  {date(detail.endDate)}
                </span>
              </Row>
              <Row label="Inicio">{date(detail.startDate)}</Row>
              <Row label="Periodo">{detail.period ? PERIOD_LABELS[detail.period] ?? detail.period : "—"}</Row>
              <Row label="Renovación automática">{detail.autoRenew ? "Sí" : "No"}</Row>
              {detail.isGracePeriod && (
                <Row label="Periodo de gracia hasta">{date(detail.gracePeriodEndDate)}</Row>
              )}
              <Row label="Método de pago preferido">
                {detail.preferredPaymentMethod
                  ? METHOD_LABELS[detail.preferredPaymentMethod] ?? detail.preferredPaymentMethod
                  : "—"}
              </Row>
              {detail.details.map((f) => (
                <Row key={f.label} label={f.label}>
                  {f.value}
                </Row>
              ))}
            </section>

            {/* Change plan */}
            <section className="rounded-2xl bg-gray-50 p-4">
              <h3 className="font-bold mb-3">Cambiar plan</h3>
              <div className="flex flex-wrap items-end gap-3 text-sm">
                <label className="flex flex-col gap-1">
                  Plan
                  <select
                    value={plan}
                    onChange={(e) => setPlan(e.target.value as SubscriptionPlan)}
                    className="h-10 rounded-lg border-gray-300 text-sm"
                  >
                    {[SubscriptionPlan.Free, SubscriptionPlan.Bronze, SubscriptionPlan.Gold, SubscriptionPlan.Diamond].map(
                      (p) => (
                        <option key={p} value={p}>
                          {PLAN_LABELS[p]}
                        </option>
                      )
                    )}
                  </select>
                </label>
                {needsEndDate && (
                  <>
                    <label className="flex flex-col gap-1">
                      Vence el
                      <input
                        type="date"
                        value={endDate}
                        min={tomorrow}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="h-10 rounded-lg border-gray-300 text-sm"
                        required
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      Periodo
                      <select
                        value={period}
                        onChange={(e) => setPeriod(e.target.value as SubscriptionPeriod)}
                        className="h-10 rounded-lg border-gray-300 text-sm"
                      >
                        <option value={SubscriptionPeriod.Monthly}>Mensual</option>
                        <option value={SubscriptionPeriod.Annual}>Anual</option>
                      </select>
                    </label>
                  </>
                )}
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={!canSave}
                  className="h-10 px-5 rounded-full bg-blue-500 text-white font-bold disabled:opacity-40"
                >
                  {saving ? "Guardando…" : "Guardar"}
                </button>
              </div>
              <p className="mt-2 text-xs text-gray-500">
                {needsEndDate
                  ? "Al llegar la fecha de fin el plan pasa a Gratis automáticamente. No se cobra nada."
                  : "Gratis no tiene fecha de fin."}
                {plan === SubscriptionPlan.Bronze &&
                  " Bronce: el perfil muestra los datos de contacto pero no recibe solicitudes de cotización."}
              </p>
            </section>

            {/* Payments */}
            <section>
              <h3 className="font-bold mb-2">Pagos ({detail.payments.length})</h3>
              {detail.payments.length === 0 && (
                <p className="text-sm text-gray-500">Este usuario no tiene pagos registrados.</p>
              )}
              <div className="flex flex-col gap-3">
                {detail.payments.map((payment) => (
                  <details key={payment.id} className="rounded-xl border border-gray-200 p-3" open={detail.payments.length === 1}>
                    <summary className="cursor-pointer flex flex-wrap items-center justify-between gap-2 text-sm">
                      <span className="font-bold">
                        {dateTime(payment.paidAt ?? payment.createdAt)} · {payment.method}
                      </span>
                      <span className="flex items-center gap-2">
                        {payment.plan && PLAN_LABELS[payment.plan as SubscriptionPlan] && (
                          <PlanBadge plan={payment.plan as SubscriptionPlan} />
                        )}
                        <span>{money(payment.amountUsd)}</span>
                        <span
                          className={cn(
                            "px-2 py-0.5 rounded-full text-xs",
                            payment.status === "Completed" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-700"
                          )}
                        >
                          {STATUS_LABELS[payment.status] ?? payment.status}
                        </span>
                      </span>
                    </summary>
                    <div className="mt-3">
                      <Row label="Método de pago">{payment.method}</Row>
                      <Row label="Referencia">{payment.reference ?? "—"}</Row>
                      <Row label="Monto">
                        {money(payment.amountUsd)}
                        {payment.amountVes ? ` · ${money(payment.amountVes, "VES")}` : ""}
                        {payment.exchangeRate ? ` (tasa ${payment.exchangeRate})` : ""}
                      </Row>
                      {payment.period && (
                        <Row label="Periodo pagado">{PERIOD_LABELS[payment.period] ?? payment.period}</Row>
                      )}
                      <Row label="Creado">{dateTime(payment.createdAt)}</Row>
                      {payment.details.map((f) => (
                        <Row key={f.label} label={f.label}>
                          {f.value}
                        </Row>
                      ))}
                      <Row label="Factura">
                        {payment.invoice ? (
                          <span className="flex flex-col items-end gap-1">
                            <span>
                              {payment.invoice.number ?? "Sin número"} ·{" "}
                              {INVOICE_STATUS[payment.invoice.status] ?? payment.invoice.status}
                              {payment.invoice.issuedAt && ` · ${date(payment.invoice.issuedAt)}`}
                            </span>
                            {payment.invoice.url ? (
                              <a
                                href={payment.invoice.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 underline"
                              >
                                Ver / descargar PDF
                                <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-3" />
                              </a>
                            ) : (
                              <span className="text-xs text-gray-500">PDF no disponible</span>
                            )}
                            {payment.invoice.failure && (
                              <span className="text-xs text-red-700">{invoiceFailureText(payment.invoice.failure)}</span>
                            )}
                          </span>
                        ) : (
                          "Sin factura"
                        )}
                      </Row>
                    </div>
                  </details>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default SubscriptionModal;
