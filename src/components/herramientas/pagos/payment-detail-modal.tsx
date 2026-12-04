import React, { useEffect, useState } from "react";
import { Modal } from "antd";
import { useMutation } from "@apollo/client";
import { toast } from "react-toastify";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import {
  ADMIN_APPROVE_PAYMENT_MUTATION,
  ADMIN_ATTACH_PAYMENT_EVIDENCE_MUTATION,
  ADMIN_REJECT_PAYMENT_MUTATION,
  ADMIN_RETRY_FISCAL_INVOICE_MUTATION,
  AdminPaymentRow,
} from "@/lib/sektor-api/queries";
import { SubscriptionPlan } from "@/lib/sektor-api/__generated__/types";
import { PlanBadge } from "@/components/companies/subscription/plans";
import InvoiceBuyerDataModal from "./invoice-buyer-data-modal";
import { cn } from "@/utils/class-name";
import {
  INVOICE_STATUS,
  PERIOD_LABELS,
  STATUS_LABELS,
  STATUS_STYLES,
  date,
  dateTime,
  invoiceFailureText,
  isToValidate,
  usd,
  ves,
} from "./format";

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="flex justify-between gap-4 py-1.5 border-b border-gray-100 text-sm">
    <span className="text-gray-500 shrink-0">{label}</span>
    <span className="text-right font-medium break-all">{children}</span>
  </div>
);

const isImageUrl = (url: string) => /\.(png|jpe?g|webp|heic)(\?|$)/i.test(url);

interface Props {
  payment: AdminPaymentRow | null;
  onClose: () => void;
  onChanged: (payment: AdminPaymentRow) => void;
}

const RetryInvoiceButton = ({
  loading,
  disabled,
  onClick,
}: {
  loading: boolean;
  disabled: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className="mt-1 h-8 px-3 rounded-full border border-blue-500 text-xs font-bold hover:bg-blue-50 disabled:opacity-50"
  >
    {loading ? "Reintentando…" : "Reintentar factura"}
  </button>
);

const PaymentDetailModal = ({ payment, onClose, onChanged }: Props) => {
  const [current, setCurrent] = useState<AdminPaymentRow | null>(payment);
  const [reference, setReference] = useState("");
  const [note, setNote] = useState("");
  const [receipt, setReceipt] = useState<File | null>(null);
  // Asks the admin for the buyer's cédula/RIF when the invoice lacks it.
  const [buyerModalOpen, setBuyerModalOpen] = useState(false);
  const [buyerModalError, setBuyerModalError] = useState<string | null>(null);

  useEffect(() => {
    setCurrent(payment);
    setReference("");
    setNote("");
    setReceipt(null);
  }, [payment]);

  const [approve, { loading: approving }] = useMutation<{ adminApprovePayment: AdminPaymentRow }>(
    ADMIN_APPROVE_PAYMENT_MUTATION
  );
  const [reject, { loading: rejecting }] = useMutation<{ adminRejectPayment: AdminPaymentRow }>(
    ADMIN_REJECT_PAYMENT_MUTATION
  );
  const [attach, { loading: attaching }] = useMutation<{
    adminAttachPaymentEvidence: AdminPaymentRow;
  }>(ADMIN_ATTACH_PAYMENT_EVIDENCE_MUTATION);
  const [retryInvoice, { loading: retryingInvoice }] = useMutation<{
    adminRetryFiscalInvoice: AdminPaymentRow;
  }>(ADMIN_RETRY_FISCAL_INVOICE_MUTATION);
  const busy = approving || rejecting || attaching || retryingInvoice;

  if (!current) return null;
  const isCourse = current.purpose === "AcademyCourse";
  const completed = current.status === "Completed";

  const apply = (updated?: AdminPaymentRow, message?: string) => {
    if (!updated) return;
    setCurrent(updated);
    onChanged(updated);
    if (message) toast.success(message);
  };
  const fail = (error: unknown) =>
    toast.error((error as Error)?.message || "No se pudo completar la acción.");

  const handleApprove = async () => {
    try {
      // A receipt picked but not saved yet goes with the approval.
      if (receipt) {
        await attach({ variables: { id: current.id, reference: reference || null, receipt } });
        setReceipt(null);
      }
      const { data } = await approve({
        variables: { id: current.id, reference: reference || null, note: note || null },
      });
      apply(
        data?.adminApprovePayment,
        completed
          ? "Pago marcado como verificado."
          : isCourse
            ? "Pago aprobado: el curso quedó activo y se solicitó la factura."
            : "Pago aprobado: el plan quedó activo y se solicitó la factura."
      );
    } catch (error) {
      fail(error);
    }
  };

  // Re-reads the organization's data, so it works once the cédula/RIF is
  // there, without waiting for the daily retry. When it is missing, the admin
  // types it in a modal and it is saved before retrying.
  const handleRetryInvoice = async (buyer?: { identification: string; name: string | null }) => {
    if (!buyer && current.invoice?.failure === "MISSING_BUYER_ID") {
      setBuyerModalError(null);
      setBuyerModalOpen(true);
      return;
    }
    try {
      const { data } = await retryInvoice({
        variables: {
          id: current.id,
          identification: buyer?.identification ?? null,
          name: buyer?.name ?? null,
        },
      });
      const updated = data?.adminRetryFiscalInvoice;
      if (!updated) return;
      setCurrent(updated);
      onChanged(updated);
      const status = updated.invoice?.status;
      const failure = updated.invoice?.failure;
      if (status === "Failed" && failure === "MISSING_BUYER_ID") {
        setBuyerModalError(
          buyer ? "Sigue faltando el nombre de la organización; escríbelo abajo." : null
        );
        setBuyerModalOpen(true);
        return;
      }
      setBuyerModalOpen(false);
      if (status === "Issued") {
        toast.success(`Factura emitida${updated.invoice?.number ? ` (N.º ${updated.invoice.number})` : ""}.`);
      } else if (status === "Failed") {
        toast.error(invoiceFailureText(failure) ?? "La factura volvió a fallar.");
      } else {
        toast.info("Factura solicitada; el proveedor la está procesando.");
      }
    } catch (error) {
      if (buyer) setBuyerModalError((error as Error)?.message || "No se pudo guardar.");
      else fail(error);
    }
  };

  const handleReject = async () => {
    try {
      const { data } = await reject({ variables: { id: current.id, note: note || null } });
      apply(data?.adminRejectPayment, "Pago rechazado.");
    } catch (error) {
      fail(error);
    }
  };

  const handleAttach = async () => {
    try {
      const { data } = await attach({
        variables: { id: current.id, reference: reference || null, receipt },
      });
      apply(data?.adminAttachPaymentEvidence, "Comprobante guardado.");
      setReceipt(null);
    } catch (error) {
      fail(error);
    }
  };

  return (
    <>
    <Modal
      open={Boolean(payment)}
      onCancel={onClose}
      footer={null}
      width={760}
      title={
        <span className="text-blue-500">
          {isCourse ? "Pago de curso" : "Pago de suscripción"} · {current.payer?.name ?? "—"}
        </span>
      }
      destroyOnClose
    >
      <div className="text-blue-500 font-century-gothic flex flex-col gap-6">
        <section>
          <h3 className="font-bold mb-2">Quién paga</h3>
          <Row label="Nombre">{current.payer?.name ?? "—"}</Row>
          <Row label="Correo">{current.payer?.email ?? "—"}</Row>
          <Row label="Tipo de usuario">{current.payer?.typeLabel ?? "—"}</Row>
          {!isCourse && (
            <>
              <Row label="Plan vigente">
                {current.payer?.plan ? (
                  <PlanBadge plan={current.payer.plan as SubscriptionPlan} />
                ) : (
                  "—"
                )}
              </Row>
              <Row label="Fecha de vencimiento">{date(current.payer?.planEndDate)}</Row>
            </>
          )}
        </section>

        <section>
          <h3 className="font-bold mb-2">Pago</h3>
          <Row label="Estado">
            <span className={cn("px-2 py-0.5 rounded-full text-xs", STATUS_STYLES[current.status])}>
              {STATUS_LABELS[current.status] ?? current.status}
            </span>
          </Row>
          <Row label={isCourse ? "Curso" : "Plan pagado"}>
            {isCourse ? (
              current.courseTitle ?? "—"
            ) : current.plan && current.plan !== "None" ? (
              <span className="inline-flex items-center gap-2">
                <PlanBadge plan={current.plan as SubscriptionPlan} />
                {current.period && (PERIOD_LABELS[current.period] ?? current.period)}
              </span>
            ) : (
              "—"
            )}
          </Row>
          <Row label="Monto">
            {usd(current.amountUsd)}
            {current.amountVes ? ` · ${ves(current.amountVes)}` : ""}
            {current.exchangeRate ? ` (tasa ${current.exchangeRate})` : ""}
          </Row>
          <Row label="Método de pago">{current.method}</Row>
          <Row label="Referencia">{current.reference ?? "—"}</Row>
          <Row label="Fecha de pago">{dateTime(current.paidAt)}</Row>
          <Row label="Registrado">
            {dateTime(current.createdAt)}
            {current.manual && " · manual (admin)"}
          </Row>
          {current.details.map((f) => (
            <Row key={f.label} label={f.label}>
              {f.value}
            </Row>
          ))}
          <Row label="Factura">
            {current.invoice ? (
              <span className="flex flex-col items-end gap-1">
                <span>
                  {current.invoice.number ?? "Sin número"} ·{" "}
                  {INVOICE_STATUS[current.invoice.status] ?? current.invoice.status}
                  {current.invoice.issuedAt && ` · ${date(current.invoice.issuedAt)}`}
                </span>
                {current.invoice.url ? (
                  <a
                    href={current.invoice.url}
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
                {current.invoice.failure && (
                  <span className="max-w-xs text-right text-xs text-red-700">
                    {invoiceFailureText(current.invoice.failure)}
                  </span>
                )}
                {completed && current.invoice.status === "Failed" && (
                  <RetryInvoiceButton loading={retryingInvoice} disabled={busy} onClick={() => handleRetryInvoice()} />
                )}
              </span>
            ) : completed ? (
              <span className="flex flex-col items-end gap-1">
                Sin factura
                <RetryInvoiceButton loading={retryingInvoice} disabled={busy} onClick={() => handleRetryInvoice()} />
              </span>
            ) : (
              "Sin factura"
            )}
          </Row>
          {current.review && (
            <Row label="Validación">
              {current.review.status === "Approved" ? "Aprobado" : "Rechazado"}
              {current.review.reviewedBy && ` por ${current.review.reviewedBy}`} ·{" "}
              {dateTime(current.review.reviewedAt)}
              {current.review.note && (
                <span className="block text-xs text-gray-500">{current.review.note}</span>
              )}
            </Row>
          )}
        </section>

        <section>
          <h3 className="font-bold mb-2">Comprobante</h3>
          {current.receiptUrl ? (
            isImageUrl(current.receiptUrl) ? (
              <a href={current.receiptUrl} target="_blank" rel="noopener noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={current.receiptUrl}
                  alt="Comprobante de pago"
                  className="max-h-80 rounded-xl border border-gray-200"
                />
              </a>
            ) : (
              <a
                href={current.receiptUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-sm"
              >
                Abrir comprobante
              </a>
            )
          ) : (
            <p className="text-sm text-gray-500">Sin comprobante adjunto.</p>
          )}
        </section>

        <section className="rounded-2xl bg-gray-50 p-4 flex flex-col gap-3 text-sm">
          <h3 className="font-bold">Validar</h3>
          <div className="grid md:grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              Número de referencia
              <input
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                placeholder={current.reference ?? "Ej. 004512"}
                className="h-10 rounded-lg border-gray-300 text-sm"
              />
            </label>
            <label className="flex flex-col gap-1">
              Comprobante (captura o PDF)
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,application/pdf"
                onChange={(e) => setReceipt(e.target.files?.[0] ?? null)}
                className="text-sm"
              />
            </label>
          </div>
          <label className="flex flex-col gap-1">
            Nota (opcional)
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ej. verificado en el estado de cuenta"
              className="h-10 rounded-lg border-gray-300 text-sm"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleAttach}
              disabled={busy || (!receipt && !reference.trim())}
              className="h-10 px-4 rounded-full border border-blue-500 font-bold disabled:opacity-40"
            >
              Guardar comprobante / referencia
            </button>
            <button
              type="button"
              onClick={handleApprove}
              disabled={busy}
              className="h-10 px-4 rounded-full bg-green-700 text-white font-bold disabled:opacity-40"
            >
              {completed ? "Marcar como verificado" : "Aprobar pago"}
            </button>
            <button
              type="button"
              onClick={handleReject}
              disabled={busy}
              className="h-10 px-4 rounded-full bg-red-700 text-white font-bold disabled:opacity-40"
            >
              Rechazar
            </button>
          </div>
          <p className="text-xs text-gray-500">
            {isToValidate(current.status) || !completed
              ? `Aprobar completa el pago, ${isCourse ? "activa el curso" : "activa el plan desde hoy según el periodo pagado"} y solicita la factura fiscal.`
              : "El pago ya está completado: aprobar solo lo marca como verificado; rechazar no quita el plan (cámbialo desde Empresa → engranaje si hace falta)."}
          </p>
        </section>
      </div>
    </Modal>
    <InvoiceBuyerDataModal
      open={buyerModalOpen}
      payerName={current.payer?.name}
      error={buyerModalError}
      loading={retryingInvoice}
      onCancel={() => setBuyerModalOpen(false)}
      onSubmit={(buyer) => handleRetryInvoice(buyer)}
    />
    </>
  );
};

export default PaymentDetailModal;
