import { useEffect } from "react";
import { useAuthStore } from "@/store/auth";
import { useOrganizationData } from "@/hooks/use-organization-data";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

// Same codes the backend uses for "users by type" (admin metrics panel).
const getUserType = (
  isAuthenticated: boolean,
  group?: string | null,
  type?: string | null,
  serviceType?: string | null
) => {
  if (!isAuthenticated) return "Visitante";
  if (group !== "Member") return group ?? "(not set)";
  if (type === "Supplier") return `Supplier:${serviceType || "Otro"}`;
  return type ?? "Member";
};

/**
 * Tells Google Analytics what kind of user is browsing (broker, agent,
 * clinic...) as the user property `user_type`, so the admin panel can split
 * web traffic by type. Renders nothing.
 */
const AnalyticsUserType = () => {
  const isAuthenticated = useAuthStore((state) => state.getIsAuthenticated)();
  const { organizationData, userGroup, loading } = useOrganizationData();
  const type = organizationData?.type as string | undefined;
  const serviceType = (organizationData as { serviceType?: string } | undefined)
    ?.serviceType;

  useEffect(() => {
    // Members: wait for their organization so the type is not sent as "Member".
    if (isAuthenticated && userGroup === "Member" && loading && !type) return;
    const userType = getUserType(isAuthenticated, userGroup, type, serviceType);
    window.dataLayer = window.dataLayer || [];
    // gtag() pushes its `arguments` object; a queued call works before gtag.js loads.
    // eslint-disable-next-line prefer-rest-params
    (function gtag(..._args: unknown[]) { window.dataLayer!.push(arguments); })(
      "set",
      "user_properties",
      { user_type: userType }
    );
  }, [isAuthenticated, userGroup, type, serviceType, loading]);

  return null;
};

export default AnalyticsUserType;
