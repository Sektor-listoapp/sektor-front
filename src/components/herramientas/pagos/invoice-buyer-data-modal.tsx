import React, { useEffect, useState } from "react";
import { Modal } from "antd";

// Asked when the invoice failed for lacking the buyer's data: the admin types
// it, it is saved on the payer's organization and the invoice is retried.

interface Props {
  open: boolean;
  payerName?: string | null;
  /** Error from the last attempt, shown above the form. */
  error?: string | null;
  loading: boolean;
  onCancel: () => void;
  onSubmit: (data: { identification: string; name: string | null }) => void;
}

const inputClass = "h-10 rounded-lg border-gray-300 text-sm";
const DIGITS = /^\d{5,10}$/;

const InvoiceBuyerDataModal = ({ open, payerName, error, loading, onCancel, onSubmit }: Props) => {
  const [type, setType] = useState("V-");
  const [number, setNumber] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    if (!open) return;
    setType("V-");
    setNumber("");
    setName("");
  }, [open]);

  const valid = DIGITS.test(number);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!valid) return;
    onSubmit({ identification: `${type}${number}`, name: name.trim() || null });
  };

  return (
    <Modal
      open={open}
      onCancel={() => !loading && onCancel()}
      footer={null}
      width={520}
      title={<span className="text-blue-500">Datos para la factura</span>}
      destroyOnClose
    >
      <form onSubmit={handleSubmit} className="text-blue-500 font-century-gothic flex flex-col gap-3 text-sm">
        <p className="text-gray-600">
          La factura no se pudo emitir porque a{" "}
          <strong>{payerName || "esta organización"}</strong> le falta la cédula o RIF. Se guardará
          en su perfil (también servirá para sus próximas facturas) y se reintentará la factura.
        </p>

        {error && (
          <p className="rounded-lg bg-red-50 border border-red-200 p-2 text-red-800">{error}</p>
        )}

        <label className="flex flex-col gap-1">
          Cédula o RIF
          <span className="flex gap-2">
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className={`${inputClass} w-20`}
              aria-label="Tipo de documento"
            >
              <option value="V-">V-</option>
              <option value="J-">J-</option>
            </select>
            <input
              required
              autoFocus
              inputMode="numeric"
              value={number}
              onChange={(e) => setNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
              placeholder="12345678"
              className={`${inputClass} flex-1`}
            />
          </span>
          {number && !valid && (
            <span className="text-xs text-red-600">Entre 5 y 10 dígitos.</span>
          )}
        </label>

        <label className="flex flex-col gap-1">
          Nombre o razón social (opcional)
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={payerName || ""}
            className={inputClass}
          />
          <span className="text-xs text-gray-500">
            Solo se usa si la organización no tiene nombre cargado; si ya lo tiene, no se cambia.
          </span>
        </label>

        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="h-10 px-4 rounded-full border border-blue-500 font-bold"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={!valid || loading}
            className="h-10 px-5 rounded-full bg-blue-500 text-white font-bold disabled:opacity-40"
          >
            {loading ? "Guardando…" : "Guardar y reintentar factura"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default InvoiceBuyerDataModal;
