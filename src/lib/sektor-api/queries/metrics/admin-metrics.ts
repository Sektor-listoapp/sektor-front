import { gql } from "@apollo/client";

export const ADMIN_METRICS_QUERY = gql`
  fragment ChannelMetricsFields on ChannelMetrics {
    channel
    available
    error
    updatedAt
    kpis {
      key
      label
      value
      format
      hint
    }
    series {
      key
      label
      points {
        period
        value
      }
    }
    breakdowns {
      key
      label
      items {
        label
        value
      }
    }
    notes
  }

  query adminMetrics($from: String, $to: String, $refresh: Boolean) {
    adminMetrics(from: $from, to: $to, refresh: $refresh) {
      generatedAt
      from
      to
      granularity
      ios {
        ...ChannelMetricsFields
      }
      android {
        ...ChannelMetricsFields
      }
      web {
        ...ChannelMetricsFields
      }
      platform {
        ...ChannelMetricsFields
      }
    }
  }
`;

export type MetricFormat = "number" | "percent" | "duration" | "currency";

export interface MetricKpi {
  key: string;
  label: string;
  value: number;
  format: MetricFormat | string;
  hint?: string | null;
}

export interface MetricSeries {
  key: string;
  label: string;
  points: { period: string; value: number }[];
}

export interface MetricBreakdown {
  key: string;
  label: string;
  items: { label: string; value: number }[];
}

export interface ChannelMetrics {
  channel: "ios" | "android" | "web" | "platform";
  available: boolean;
  error?: string | null;
  updatedAt: string;
  kpis: MetricKpi[];
  series: MetricSeries[];
  breakdowns: MetricBreakdown[];
  notes: string[];
}

export interface AdminMetricsQuery {
  adminMetrics: {
    generatedAt: string;
    from: string | null;
    to: string;
    granularity: "day" | "month";
    ios: ChannelMetrics;
    android: ChannelMetrics;
    web: ChannelMetrics;
    platform: ChannelMetrics;
  };
}
