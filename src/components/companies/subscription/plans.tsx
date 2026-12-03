import React from "react";
import { SubscriptionPlan } from "@/lib/sektor-api/__generated__/types";
import { cn } from "@/utils/class-name";

export const PLAN_LABELS: Record<SubscriptionPlan, string> = {
  [SubscriptionPlan.None]: "Ninguno",
  [SubscriptionPlan.Free]: "Gratis",
  [SubscriptionPlan.Bronze]: "Bronce",
  [SubscriptionPlan.Gold]: "Oro",
  [SubscriptionPlan.Diamond]: "Diamante",
};

const PLAN_STYLES: Record<SubscriptionPlan, string> = {
  [SubscriptionPlan.None]: "bg-gray-100 text-gray-600",
  [SubscriptionPlan.Free]: "bg-gray-200 text-gray-700",
  [SubscriptionPlan.Bronze]: "bg-[#E8C6A4] text-[#5C3A1A]",
  [SubscriptionPlan.Gold]: "bg-[#F2D477] text-[#5A4300]",
  [SubscriptionPlan.Diamond]: "bg-[#CDE7F5] text-[#16405C]",
};

/** Plans that need an end date when assigned by hand. */
export const PAID_PLANS = new Set<SubscriptionPlan>([
  SubscriptionPlan.Bronze,
  SubscriptionPlan.Gold,
  SubscriptionPlan.Diamond,
]);

export const PLAN_FILTER_OPTIONS = [
  { label: "Todos los planes", value: "" },
  ...[
    SubscriptionPlan.Free,
    SubscriptionPlan.Bronze,
    SubscriptionPlan.Gold,
    SubscriptionPlan.Diamond,
  ].map((plan) => ({ label: PLAN_LABELS[plan], value: plan })),
];

export const PlanBadge = ({
  plan,
  className,
}: {
  plan?: SubscriptionPlan | null;
  className?: string;
}) => {
  const value = plan ?? SubscriptionPlan.Free;
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold whitespace-nowrap",
        PLAN_STYLES[value],
        className
      )}
    >
      {PLAN_LABELS[value]}
    </span>
  );
};
