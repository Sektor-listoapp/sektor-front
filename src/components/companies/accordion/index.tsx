import React from "react";
import {
  OrganizationPlans,
  StateType,
} from "@/lib/sektor-api/__generated__/types";
import { Collapse } from "antd";
import styles from "./index.module.css";
import { cn } from "@/utils/class-name";
import {
  faChevronDown,
  faEye,
  faPen,
  faTrashCan,
  faUserTie,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Switch from "@/components/ui/switch";
import { ADMIN_USER_TYPE_SELECT_OPTIONS } from "@/constants/forms";
import dayjs from "dayjs";
import Link from "next/link";
import { PlanBadge } from "../subscription/plans";
import { AdminCompanyListItem, DeleteCompanyTarget } from "../types";

const { Panel } = Collapse;

interface CompaniesAccordionProps {
  data: AdminCompanyListItem[];
  disabled: boolean;
  countryStates: StateType[];
  changeOrgVisibility: (id: string, isACtive: boolean) => void;
  changeOrgPlan: (id: string, plan: OrganizationPlans) => void;
  setOpenDeleteModal: React.Dispatch<
    React.SetStateAction<DeleteCompanyTarget | null>
  >;
  onConvertToBroker?: (item: AdminCompanyListItem) => void;
  onEditAcademy?: (item: AdminCompanyListItem) => void;
  onOpenSubscription?: (item: AdminCompanyListItem) => void;
}

const { Premium, Standard } = OrganizationPlans;

const CompaniesAccordion = ({
  data,
  disabled,
  countryStates,
  changeOrgPlan,
  changeOrgVisibility,
  setOpenDeleteModal,
  onConvertToBroker,
  onEditAcademy,
  onOpenSubscription,
}: CompaniesAccordionProps) => {
  return (
    <Collapse
      expandIconPosition="right"
      accordion
      className={cn("w-full max-w-xl xl:hidden", styles.accordion)}
      ghost
      expandIcon={({ isActive }) => (
        <FontAwesomeIcon
          icon={faChevronDown}
          size="2xl"
          className={cn(
            "text-blue-500",
            isActive ? "transform rotate-180" : "transform rotate-0"
          )}
        />
      )}
    >
      {data?.map(
        (
          item,
          index
        ) => {
          const {
            id,
            coverageStates,
            createdAt,
            isActive,
            name,
            plan,
            type,
            clicks,
            email,
            isCustomer,
            isAcademy,
          } = item;
          const hideOrgFields = isCustomer || isAcademy;
          const label = ADMIN_USER_TYPE_SELECT_OPTIONS?.find(
            (option) => option.value === type
          )?.label;
          const isPremium = plan === Premium;
          const newPlan = isPremium ? Standard : Premium;
          const state = countryStates?.find(
            (state) => state?.id === coverageStates?.[0]
          )?.name;

          const listItems = [
            { title: "Tipo de usuario:", value: label ?? "No disponible" },
            ...(isAcademy && item.instructor?.headline
              ? [{ title: "Especialidad:", value: item.instructor.headline }]
              : []),
            {
              title: "Fecha de creación:",
              value: createdAt
                ? dayjs(createdAt)?.format("DD/MM/YYYY")
                : "No disponible",
            },
            { title: "Email:", value: email ?? "No disponible" },
            {
              title: "Ubicaciòn:",
              value: hideOrgFields ? "—" : (state ?? "No disponible"),
            },
            {
              title: "Clicks:",
              value: hideOrgFields ? "—" : clicks ? clicks : 0,
            },
          ];

          return (
            <Panel header={name} key={`${id}-${index}`}>
              <section className="w-full flex flex-col items-center justify-center gap-4 bg-gray-300 rounded-xl p-5 text-blue-500 text-sm sm:text-base">
                <ul className="w-full flex flex-col items-start justify-start gap-3">
                  {listItems?.map(({ title, value }, index) => (
                    <li
                      key={index}
                      className="w-full flex items-start justify-start gap-1"
                    >
                      <span className="font-bold">{title}</span>
                      <span>{value}</span>
                    </li>
                  ))}
                </ul>

                <footer className="w-full flex items-center gap-1 justify-evenly font-bold">
                  {!hideOrgFields && (
                    <>
                      <button
                        className="w-fit flex flex-col items-center justify-center gap-3"
                        onClick={() => changeOrgVisibility(id, !isActive)}
                        disabled={disabled}
                      >
                        <span className="text-xs">Activo</span>
                        <Switch checked={isActive} />
                      </button>

                      <button
                        className="w-fit flex flex-col items-center justify-center gap-3"
                        onClick={() => changeOrgPlan(id, newPlan)}
                        disabled={disabled}
                      >
                        <span className="text-xs">Premiun</span>
                        <Switch checked={isPremium} />
                      </button>

                      {onOpenSubscription && (
                        <button
                          className="w-fit flex flex-col items-center justify-center gap-3"
                          onClick={() => onOpenSubscription(item)}
                          disabled={disabled}
                          aria-label={`Suscripción y pagos de ${name}`}
                        >
                          <span className="text-xs">Plan</span>
                          <PlanBadge plan={item.subscriptionPlan} />
                        </button>
                      )}
                    </>
                  )}

                  {isCustomer && onConvertToBroker && (
                    <button
                      className="w-fit flex flex-col items-center justify-center gap-3"
                      onClick={() => onConvertToBroker(item)}
                      disabled={disabled}
                    >
                      <span className="text-xs">Hacer corredor</span>
                      <FontAwesomeIcon
                        icon={faUserTie}
                        size="xl"
                        className="text-blue-500"
                      />
                    </button>
                  )}

                  {isAcademy ? (
                    <button
                      className="w-fit flex flex-col items-center justify-center gap-3"
                      onClick={() => onEditAcademy?.(item)}
                      disabled={disabled}
                    >
                      <span className="text-xs">Editar</span>
                      <FontAwesomeIcon
                        icon={faPen}
                        size="xl"
                        className="text-blue-500"
                      />
                    </button>
                  ) : (
                    <Link
                      href={`/account/${id}`}
                      className="cursor-pointer hover:text-blue-700 transition-all hover:scale-105"
                    >
                      <span className="text-xs">Detalles</span>
                      <FontAwesomeIcon
                        icon={faEye}
                        size="xl"
                        className="text-blue-500"
                      />
                    </Link>
                  )}

                  <button
                    className="w-fit flex flex-col items-center justify-center gap-3"
                    onClick={() =>
                      setOpenDeleteModal({ id, isCustomer, isAcademy })
                    }
                  >
                    <span className="text-xs">Eliminar</span>
                    <FontAwesomeIcon
                      icon={faTrashCan}
                      size="xl"
                      className="text-blue-500"
                    />
                  </button>
                </footer>
              </section>
            </Panel>
          );
        }
      )}
    </Collapse>
  );
};

export default CompaniesAccordion;
