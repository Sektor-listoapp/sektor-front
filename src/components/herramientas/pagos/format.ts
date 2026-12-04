import dayjs from "dayjs";

export const STATUS_LABELS: Record<string, string> = {
  Pending: "Pendiente",
  Processing: "En proceso",
  Completed: "Completado",
  Failed: "Fallido",
  Expired: "Vencido",
  Refunded: "Reembolsado",
};

export const STATUS_STYLES: Record<string, string> = {
  Pending: "bg-amber-100 text-amber-900",
  Processing: "bg-amber-100 text-amber-900",
  Completed: "bg-green-100 text-green-800",
  Failed: "bg-red-100 text-red-800",
  Expired: "bg-gray-200 text-gray-700",
  Refunded: "bg-gray-200 text-gray-700",
};

export const INVOICE_STATUS: Record<string, string> = {
  Pending: "En proceso",
  Issued: "Emitida",
  Failed: "Falló la emisión",
};

export const PERIOD_LABELS: Record<string, string> = {
  Monthly: "Mensual",
  Annual: "Anual",
};

export const METHOD_OPTIONS = [
  { value: "MobilePayment", label: "Pago móvil" },
  { value: "ImmediateDebit", label: "Débito inmediato" },
  { value: "DirectDebit", label: "Domiciliación" },
];

export const date = (value?: string | null) =>
  value ? dayjs(value).format("DD/MM/YYYY") : "—";
export const dateTime = (value?: string | null) =>
  value ? dayjs(value).format("DD/MM/YYYY HH:mm") : "—";

export const usd = (value?: number | null) =>
  value === null || value === undefined
    ? "—"
    : new Intl.NumberFormat("es-VE", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 2,
      }).format(value);

export const ves = (value?: number | null) =>
  value === null || value === undefined || value === 0
    ? "—"
    : `Bs. ${new Intl.NumberFormat("es-VE", { maximumFractionDigits: 2 }).format(value)}`;

export const isToValidate = (status: string) =>
  status === "Pending" || status === "Processing";

// Why the fiscal invoice could not be issued (backend FiscalInvoiceFailureReason,
// or HKA's own code). Data problems are retried by the daily scheduler
// (reconcileFiscalInvoices) once the organization's data is fixed.
const INVOICE_FAILURES: Record<string, string> = {
  MISSING_BUYER_ID:
    "Falta el nombre o la identificación fiscal (cédula o RIF) del comprador. Complétala en el perfil de la organización (Mi cuenta) y pulsa «Reintentar factura» en el detalle del pago, o espera al reintento automático diario.",
  MISSING_FISCAL_ADDRESS:
    "Falta la dirección fiscal de la organización. Complétala en su perfil y pulsa «Reintentar factura» en el detalle del pago, o espera al reintento automático diario.",
  HKA_VALIDATION:
    "El proveedor de facturación (The Factory HKA) rechazó los datos de la factura.",
  HKA_AUTH:
    "No se pudo iniciar sesión en el proveedor de facturación (The Factory HKA). Se reintenta automáticamente.",
  UNKNOWN: "Error desconocido del proveedor de facturación.",
};

export const invoiceFailureText = (failure?: string | null) =>
  failure ? INVOICE_FAILURES[failure] ?? `Error del proveedor de facturación: ${failure}` : null;
