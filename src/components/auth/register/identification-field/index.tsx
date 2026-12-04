import React, { useState } from "react";
import { faAddressCard } from "@fortawesome/free-solid-svg-icons";
import SelectWithTextInput from "@/components/ui/select-with-text-input";
import { IDENTIFICATION_TYPE_OPTIONS } from "@/constants/forms/options";
import { INPUT_ERROR_MESSAGES } from "@/constants/validations";

// Cédula o RIF: required to issue the fiscal invoice of any payment, so every
// registration asks for it. Same "V-12345678" / "J-123456789" format as
// Mi cuenta and the app; the API normalizes and validates it again.

const DIGITS = /^\d{5,10}$/;

const checkNumber = (value: string): string[] => {
  if (!value) return [INPUT_ERROR_MESSAGES.GENERAL.REQUIRED];
  if (!DIGITS.test(value)) return ["Ingresa solo números, entre 5 y 10 dígitos"];
  return [];
};

export const useRegisterIdentification = () => {
  const [type, setType] = useState(IDENTIFICATION_TYPE_OPTIONS[0].value);
  const [number, setNumber] = useState("");
  const [errors, setErrors] = useState<string[]>([]);

  return {
    /** "V-12345678", ready for the register mutation. */
    value: `${type}${number}`,
    /** Shows the field errors; true when valid. */
    validate: () => {
      const next = checkNumber(number);
      setErrors(next);
      return next.length === 0;
    },
    fieldProps: {
      type,
      number,
      errors,
      onTypeChange: setType,
      onNumberChange: (value: string) => {
        // Allow pasting "12.345.678" or "V-12345678": keep the digits.
        const digits = value.replace(/\D/g, "");
        setNumber(digits);
        if (errors.length) setErrors(checkNumber(digits));
      },
    },
  };
};

type Props = ReturnType<typeof useRegisterIdentification>["fieldProps"] & {
  disabled?: boolean;
};

const RegisterIdentificationField = ({
  type,
  number,
  errors,
  onTypeChange,
  onNumberChange,
  disabled,
}: Props) => (
  <SelectWithTextInput
    errors={errors}
    selectProps={{
      name: "identificationType",
      icon: faAddressCard,
      value: type,
      wrapperClassName: "w-36",
      className: "border-r-0",
      options: IDENTIFICATION_TYPE_OPTIONS,
      disabled,
      onChange: (e) => onTypeChange(e.currentTarget.value),
    }}
    textInputProps={{
      name: "identification",
      placeholder: "Cédula o RIF",
      inputMode: "numeric",
      maxLength: 12,
      error: Boolean(errors.length),
      disabled,
      value: number,
      onChange: (e) => onNumberChange(e.currentTarget.value),
    }}
    popoverProps={{
      content: (
        <p className="text-xs max-w-xs text-white font-century-gothic">
          Tu cédula (<b>V-12345678</b>) o RIF (<b>J-123456789</b>). Es necesario para emitir
          la factura de tus pagos.
        </p>
      ),
    }}
  />
);

export default RegisterIdentificationField;
