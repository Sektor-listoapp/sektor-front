import React, { useState } from "react";
import { Modal } from "antd";
import { useMutation, useQuery } from "@apollo/client";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import {
  ACADEMY_COURSES_QUERY,
  ADMIN_CREATE_MANUAL_PAYMENT_MUTATION,
  AdminPaymentRow,
} from "@/lib/sektor-api/queries";
import { SubscriptionPlan } from "@/lib/sektor-api/__generated__/types";
import { PLAN_LABELS } from "@/components/companies/subscription/plans";
import { METHOD_OPTIONS } from "./format";

export type PaymentKind = "Subscription" | "AcademyCourse";

interface Props {
  open: boolean;
  kind: PaymentKind;
  onClose: () => void;
  onCreated: (payment: AdminPaymentRow) => void;
}

const PAID_PLANS = [SubscriptionPlan.Bronze, SubscriptionPlan.Gold, SubscriptionPlan.Diamond];
const inputClass = "h-10 rounded-lg border-gray-300 text-sm";

const ManualPaymentModal = ({ open, kind, onClose, onCreated }: Props) => {
  const isCourse = kind === "AcademyCourse";
  const [email, setEmail] = useState("");
  const [plan, setPlan] = useState<SubscriptionPlan>(SubscriptionPlan.Bronze);
  const [period, setPeriod] = useState("Monthly");
  const [courseId, setCourseId] = useState("");
  const [amountUsd, setAmountUsd] = useState("");
  const [amountVes, setAmountVes] = useState("");
  const [method, setMethod] = useState(METHOD_OPTIONS[0].value);
  const [reference, setReference] = useState("");
  const [paidAt, setPaidAt] = useState(dayjs().format("YYYY-MM-DD"));
  const [notes, setNotes] = useState("");
  const [receipt, setReceipt] = useState<File | null>(null);
  const [approve, setApprove] = useState(false);

  const { data: coursesData } = useQuery<{
    academyCourses: { id: string; title: string; priceUsd?: number | null }[];
  }>(ACADEMY_COURSES_QUERY, { skip: !open || !isCourse });
  const courses = coursesData?.academyCourses ?? [];

  const [create, { loading }] = useMutation<{ adminCreateManualPayment: AdminPaymentRow }>(
    ADMIN_CREATE_MANUAL_PAYMENT_MUTATION
  );

  const usd = Number(amountUsd.replace(",", "."));
  const vesAmount = amountVes ? Number(amountVes.replace(",", ".")) : undefined;
  const valid =
    email.includes("@") &&
    amountUsd !== "" &&
    usd >= 0 &&
    (!isCourse || courseId) &&
    (reference.trim() || receipt);

  const reset = () => {
    setEmail("");
    setCourseId("");
    setAmountUsd("");
    setAmountVes("");
    setReference("");
    setNotes("");
    setReceipt(null);
    setApprove(false);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!valid) return;
    try {
      const { data } = await create({
        variables: {
          receipt,
          input: {
            email: email.trim(),
            kind,
            plan: isCourse ? null : plan,
            period: isCourse ? null : period,
            courseId: isCourse ? courseId : null,
            amountUsd: usd,
            amountVes: vesAmount ?? null,
            exchangeRate: vesAmount && usd ? Math.round((vesAmount / usd) * 100) / 100 : null,
            method,
            reference: reference.trim() || null,
            // Noon in Venezuela, so the day never shifts with time zones.
            paidAt: paidAt ? `${paidAt}T12:00:00-04:00` : null,
            notes: notes.trim() || null,
            approve,
          },
        },
      });
      if (data) {
        toast.success(
          approve
            ? `Pago registrado y aprobado: ${isCourse ? "curso activo" : "plan activo"}.`
            : "Pago registrado. Queda pendiente de validar."
        );
        onCreated(data.adminCreateManualPayment);
        reset();
        onClose();
      }
    } catch (error) {
      toast.error((error as Error)?.message || "No se pudo registrar el pago.");
    }
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={640}
      title={
        <span className="text-blue-500">
          Registrar pago de {isCourse ? "curso" : "suscripción"}
        </span>
      }
      destroyOnClose
    >
      <form
        onSubmit={handleSubmit}
        className="text-blue-500 font-century-gothic grid md:grid-cols-2 gap-3 text-sm"
      >
        <label className="flex flex-col gap-1 md:col-span-2">
          Correo del usuario que pagó
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="usuario@correo.com"
            className={inputClass}
          />
        </label>

        {isCourse ? (
          <label className="flex flex-col gap-1 md:col-span-2">
            Curso
            <select
              required
              value={courseId}
              onChange={(e) => {
                setCourseId(e.target.value);
                const course = courses.find((c) => c.id === e.target.value);
                if (course?.priceUsd != null && !amountUsd) setAmountUsd(String(course.priceUsd));
              }}
              className={inputClass}
            >
              <option value="" disabled>
                Selecciona un curso
              </option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <>
            <label className="flex flex-col gap-1">
              Plan
              <select
                value={plan}
                onChange={(e) => setPlan(e.target.value as SubscriptionPlan)}
                className={inputClass}
              >
                {PAID_PLANS.map((p) => (
                  <option key={p} value={p}>
                    {PLAN_LABELS[p]}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1">
              Periodo
              <select value={period} onChange={(e) => setPeriod(e.target.value)} className={inputClass}>
                <option value="Monthly">Mensual</option>
                <option value="Annual">Anual</option>
              </select>
            </label>
          </>
        )}

        <label className="flex flex-col gap-1">
          Monto (USD)
          <input
            required
            inputMode="decimal"
            value={amountUsd}
            onChange={(e) => setAmountUsd(e.target.value)}
            placeholder="0.00"
            className={inputClass}
          />
        </label>
        <label className="flex flex-col gap-1">
          Monto (Bs.) — opcional
          <input
            inputMode="decimal"
            value={amountVes}
            onChange={(e) => setAmountVes(e.target.value)}
            placeholder="0.00"
            className={inputClass}
          />
        </label>
        <label className="flex flex-col gap-1">
          Método de pago
          <select value={method} onChange={(e) => setMethod(e.target.value)} className={inputClass}>
            {METHOD_OPTIONS.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1">
          Fecha del pago
          <input
            type="date"
            value={paidAt}
            max={dayjs().format("YYYY-MM-DD")}
            onChange={(e) => setPaidAt(e.target.value)}
            className={inputClass}
          />
        </label>
        <label className="flex flex-col gap-1">
          Número de referencia
          <input
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="Ej. 004512"
            className={inputClass}
          />
        </label>
        <label className="flex flex-col gap-1">
          Comprobante (captura o PDF)
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,application/pdf"
            onChange={(e) => setReceipt(e.target.files?.[0] ?? null)}
            className="text-sm pt-2"
          />
        </label>
        <label className="flex flex-col gap-1 md:col-span-2">
          Notas (opcional)
          <input value={notes} onChange={(e) => setNotes(e.target.value)} className={inputClass} />
        </label>

        <label className="md:col-span-2 flex items-start gap-2 rounded-xl bg-gray-50 p-3">
          <input
            type="checkbox"
            checked={approve}
            onChange={(e) => setApprove(e.target.checked)}
            className="mt-0.5 rounded"
          />
          <span>
            <strong>Aprobar ahora.</strong>{" "}
            {isCourse
              ? "Da acceso al curso y solicita la factura fiscal."
              : "Activa el plan desde hoy según el periodo y solicita la factura fiscal."}{" "}
            Si no lo marcas, queda pendiente de validar.
          </span>
        </label>

        <p className="md:col-span-2 text-xs text-gray-500">
          Hace falta el número de referencia o el comprobante.
        </p>

        <div className="md:col-span-2 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="h-10 px-4 rounded-full border border-blue-500 font-bold">
            Cancelar
          </button>
          <button
            type="submit"
            disabled={!valid || loading}
            className="h-10 px-5 rounded-full bg-blue-500 text-white font-bold disabled:opacity-40"
          >
            {loading ? "Guardando…" : "Registrar pago"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default ManualPaymentModal;
