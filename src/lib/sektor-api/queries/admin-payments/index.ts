import { gql } from "@apollo/client";

const ROW_FIELDS = `
  id
  status
  method
  provider
  purpose
  plan
  period
  amountUsd
  amountVes
  exchangeRate
  reference
  createdAt
  paidAt
  courseTitle
  manual
  receiptUrl
  review {
    status
    note
    reviewedAt
    reviewedBy
  }
  details {
    label
    value
  }
  invoice {
    number
    status
    issuedAt
    url
    failure
  }
  payer {
    id
    name
    email
    typeLabel
    plan
    planEndDate
  }
`;

export const ADMIN_PAYMENTS_QUERY = gql`
  query adminPayments($filter: AdminPaymentsFilter!) {
    adminPayments(filter: $filter) {
      ${ROW_FIELDS}
    }
  }
`;

export const ADMIN_PAYMENTS_SUMMARY_QUERY = gql`
  query adminPaymentsSummary($from: String, $to: String, $withInvoice: Boolean) {
    adminPaymentsSummary(from: $from, to: $to, withInvoice: $withInvoice) {
      from
      to
      totalUsd
      totalVes
      count
      byPurpose {
        purpose
        count
        totalUsd
        totalVes
      }
      toValidateSubscriptions
      toValidateCourses
    }
  }
`;

export const ADMIN_APPROVE_PAYMENT_MUTATION = gql`
  mutation adminApprovePayment($id: String!, $reference: String, $note: String) {
    adminApprovePayment(id: $id, reference: $reference, note: $note) {
      ${ROW_FIELDS}
    }
  }
`;

export const ADMIN_RETRY_FISCAL_INVOICE_MUTATION = gql`
  mutation adminRetryFiscalInvoice($id: String!, $identification: String, $name: String) {
    adminRetryFiscalInvoice(id: $id, identification: $identification, name: $name) {
      ${ROW_FIELDS}
    }
  }
`;

export const ADMIN_REJECT_PAYMENT_MUTATION = gql`
  mutation adminRejectPayment($id: String!, $note: String) {
    adminRejectPayment(id: $id, note: $note) {
      ${ROW_FIELDS}
    }
  }
`;

export const ADMIN_ATTACH_PAYMENT_EVIDENCE_MUTATION = gql`
  mutation adminAttachPaymentEvidence($id: String!, $reference: String, $receipt: File) {
    adminAttachPaymentEvidence(id: $id, reference: $reference, receipt: $receipt) {
      ${ROW_FIELDS}
    }
  }
`;

export const ADMIN_CREATE_MANUAL_PAYMENT_MUTATION = gql`
  mutation adminCreateManualPayment($input: AdminManualPaymentInput!, $receipt: File) {
    adminCreateManualPayment(input: $input, receipt: $receipt) {
      ${ROW_FIELDS}
    }
  }
`;

export type AdminPaymentRow = {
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
  courseTitle?: string | null;
  manual: boolean;
  receiptUrl?: string | null;
  review?: { status: string; note?: string | null; reviewedAt: string; reviewedBy?: string | null } | null;
  details: { label: string; value: string }[];
  invoice?: {
    number?: string | null;
    status: string;
    issuedAt?: string | null;
    url?: string | null;
    failure?: string | null;
  } | null;
  payer?: {
    id: string;
    name: string;
    email?: string | null;
    typeLabel: string;
    plan?: string | null;
    planEndDate?: string | null;
  } | null;
};

export type AdminPaymentsSummary = {
  from?: string | null;
  to?: string | null;
  totalUsd: number;
  totalVes: number;
  count: number;
  byPurpose: { purpose: string; count: number; totalUsd: number; totalVes: number }[];
  toValidateSubscriptions: number;
  toValidateCourses: number;
};
