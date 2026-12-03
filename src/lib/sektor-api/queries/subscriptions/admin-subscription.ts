import { gql } from "@apollo/client";

const ADMIN_SUBSCRIPTION_DETAIL_FIELDS = `
  organizationId
  name
  plan
  storedPlan
  period
  startDate
  endDate
  nextBillingDate
  autoRenew
  isPaid
  isGracePeriod
  gracePeriodEndDate
  preferredPaymentMethod
  details {
    label
    value
  }
  payments {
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
  }
`;

export const ADMIN_SUBSCRIPTION_DETAIL_QUERY = gql`
  query adminSubscriptionDetail($organizationId: String!) {
    adminSubscriptionDetail(organizationId: $organizationId) {
      ${ADMIN_SUBSCRIPTION_DETAIL_FIELDS}
    }
  }
`;

export const ADMIN_SET_SUBSCRIPTION_MUTATION = gql`
  mutation adminSetSubscription($input: AdminSetSubscriptionInput!) {
    adminSetSubscription(input: $input) {
      ${ADMIN_SUBSCRIPTION_DETAIL_FIELDS}
    }
  }
`;
