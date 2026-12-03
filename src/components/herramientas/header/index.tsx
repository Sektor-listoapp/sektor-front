import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import SektorFullHorizontalLogo from "@/components/icons/sektor-full-horizontal-logo";
import { ROUTES } from "@/constants/router";
import { cn } from "@/utils/class-name";
import { useAuthStore } from "@/store/auth";
import { useShallow } from "zustand/shallow";
import { UserGroups } from "@/lib/sektor-api/__generated__/types";

const HerramientasHeader = () => {
  const router = useRouter();
  const { pathname } = router;
  const userGroup = useAuthStore(useShallow((state) => state.user?.group));
  const isAdmin = userGroup === UserGroups.Admin;

  return (
    <header className="w-full bg-white py-4 px-4 md:py-6 md:px-8">
      {/* Mobile: logo on top, links in a scrollable row below */}
      <div className="max-w-screen-xl mx-auto flex flex-col gap-3 md:flex-row md:items-center md:gap-0">
        {/* Logo */}
        <SektorFullHorizontalLogo
          width={140}
          className="text-blue-500 cursor-pointer"
          onClick={() => router.push(ROUTES.HOME)}
        />


        <nav className="w-full md:flex-1 flex items-center md:justify-center gap-5 md:gap-8 font-century-gothic text-sm overflow-x-auto whitespace-nowrap pb-1 md:pb-0 [scrollbar-width:none]">
          <Link
            href={ROUTES.HOME}
            className="text-blue-500 hover:text-blue-400 transition-colors focus:outline-none"
          >
            Inicio
          </Link>
          {isAdmin && (
            <Link
              href={ROUTES.COMPANIES}
              className={cn(
                "text-blue-500 hover:text-blue-400 transition-colors focus:outline-none",
                {
                  "underline underline-offset-4": pathname === ROUTES.COMPANIES,
                }
              )}
            >
              Empresa
            </Link>
          )}
          <Link
            href={ROUTES.ADMIN_NEWS}
            className={cn(
              "text-blue-500 hover:text-blue-400 transition-colors focus:outline-none",
              {
                "underline underline-offset-4": pathname === ROUTES.ADMIN_NEWS,
              }
            )}
          >
            Noticias
          </Link>
          {isAdmin && (
            <Link
              href={ROUTES.MODULES}
              className={cn(
                "text-blue-500 hover:text-blue-400 transition-colors focus:outline-none",
                {
                  "underline underline-offset-4": pathname === ROUTES.MODULES,
                }
              )}
            >
              Modulos
            </Link>
          )}
          {isAdmin && (
            <Link
              href={ROUTES.ADMIN_PAYMENTS}
              className={cn(
                "text-blue-500 hover:text-blue-400 transition-colors focus:outline-none",
                {
                  "underline underline-offset-4":
                    pathname === ROUTES.ADMIN_PAYMENTS,
                }
              )}
            >
              Pagos
            </Link>
          )}
          {isAdmin && (
            <Link
              href={ROUTES.ADMIN_METRICS}
              className={cn(
                "text-blue-500 hover:text-blue-400 transition-colors focus:outline-none",
                {
                  "underline underline-offset-4":
                    pathname === ROUTES.ADMIN_METRICS,
                }
              )}
            >
              Métricas
            </Link>
          )}
          {isAdmin && (
            <Link
              href={ROUTES.ADMIN_ADVERTISING}
              className={cn(
                "text-blue-500 hover:text-blue-400 transition-colors focus:outline-none",
                {
                  "underline underline-offset-4":
                    pathname === ROUTES.ADMIN_ADVERTISING,
                }
              )}
            >
              Publicidad
            </Link>
          )}
        </nav>


        <div className="hidden md:block w-[140px]" />
      </div>
    </header>
  );
};

export default HerramientasHeader;
