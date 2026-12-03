import React, { useEffect, useState } from "react";
import { useMutation, useQuery } from "@apollo/client";
import { useRouter } from "next/router";
import { useShallow } from "zustand/shallow";
import { Modal } from "antd";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPen, faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import withAuth from "@/components/shared/with-auth";
import HerramientasHeader from "@/components/herramientas/header";
import AdvertisementFormModal from "@/components/herramientas/publicidad/advertisement-form-modal";
import {
  AD_IMAGE_HEIGHT,
  AD_IMAGE_WIDTH,
  deeplinkLabel,
} from "@/components/herramientas/publicidad/constants";
import Spinner from "@/components/ui/spinner";
import { useAuthStore } from "@/store/auth";
import { UserGroups } from "@/lib/sektor-api/__generated__/types";
import { ROUTES } from "@/constants/router";
import {
  ADMIN_ADVERTISEMENTS_QUERY,
  AdminAdvertisement,
  AdminAdvertisementsQuery,
  DELETE_ADVERTISEMENT_MUTATION,
} from "@/lib/sektor-api/queries";
import { cn } from "@/utils/class-name";

const Badge = ({ label, className }: { label: string; className: string }) => (
  <span className={cn("px-2 py-0.5 rounded-full text-xs font-bold", className)}>{label}</span>
);

const isOutOfSchedule = (ad: AdminAdvertisement) => {
  const now = dayjs();
  return (
    (ad.startDate && now.isBefore(dayjs(ad.startDate))) ||
    (ad.endDate && now.isAfter(dayjs(ad.endDate)))
  );
};

const formatDate = (value?: string | null) => (value ? dayjs(value).format("DD/MM/YYYY") : "…");

const PublicidadPage = () => {
  const { push } = useRouter();
  const userGroup = useAuthStore(useShallow((state) => state.user?.group));
  const isAdmin = userGroup === UserGroups.Admin;
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<AdminAdvertisement | null>(null);
  const [toDelete, setToDelete] = useState<AdminAdvertisement | null>(null);

  // Admin only: everyone else goes back home (the API also requires Admin).
  useEffect(() => {
    if (userGroup && !isAdmin) push(ROUTES.HOME);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userGroup]);

  // imageUrl is a presigned S3 URL that expires, so never reuse the cache.
  const { data, loading, error, refetch } = useQuery<AdminAdvertisementsQuery>(
    ADMIN_ADVERTISEMENTS_QUERY,
    { fetchPolicy: "network-only", skip: !isAdmin }
  );
  const [deleteAd, { loading: deleting }] = useMutation(DELETE_ADVERTISEMENT_MUTATION);

  if (!isAdmin) return null;

  const ads = [...(data?.advertisements ?? [])].sort((a, b) => a.priority - b.priority);
  const stats = new Map((data?.advertisementStats ?? []).map((s) => [s.adId, s]));

  const openForm = (ad: AdminAdvertisement | null) => {
    setEditing(ad);
    setFormOpen(true);
  };

  const handleDelete = async () => {
    if (!toDelete) return;
    try {
      await deleteAd({ variables: { id: toDelete.id } });
      toast.success("Publicidad eliminada.");
      setToDelete(null);
      refetch();
    } catch (err) {
      toast.error((err as Error)?.message || "No se pudo eliminar la publicidad.");
    }
  };

  return (
    <div className="min-h-svh bg-white w-full flex flex-col">
      <HerramientasHeader />

      <main className="flex-1 text-blue-500 w-11/12 max-w-screen-xl mx-auto py-8 !font-century-gothic pb-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h1 className="text-3xl md:text-4xl font-bold">Publicidad</h1>
            <p className="mt-1 text-sm text-gray-600">
              Anuncios de la sección Publicidad del inicio, en la app y en la web. Se ordenan por
              prioridad; solo se muestran los activos y dentro de fechas. Arte: {AD_IMAGE_WIDTH}×
              {AD_IMAGE_HEIGHT} px.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openForm(null)}
            className="inline-flex items-center gap-2 px-5 h-10 rounded-full bg-blue-500 text-white text-sm font-bold hover:bg-blue-600"
          >
            <FontAwesomeIcon icon={faPlus} className="w-3.5" />
            Nueva publicidad
          </button>
        </div>

        {loading && !data && (
          <div className="flex justify-center py-24">
            <Spinner />
          </div>
        )}

        {error && !data && (
          <div className="mt-8 rounded-2xl bg-red-50 border border-red-200 p-4 text-sm text-red-800">
            No se pudieron cargar las publicidades: {error.message}
          </div>
        )}

        {data && ads.length === 0 && (
          <p className="mt-12 text-center text-gray-600">Aún no hay publicidades cargadas.</p>
        )}

        {ads.length > 0 && (
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ads.map((ad) => {
              const stat = stats.get(ad.id);
              const ctr = stat && stat.impressions ? (stat.clicks / stat.impressions) * 100 : 0;
              return (
                <li
                  key={ad.id}
                  className="rounded-2xl border border-gray-200 overflow-hidden flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => openForm(ad)}
                    className="block bg-gray-100"
                    style={{ aspectRatio: `${AD_IMAGE_WIDTH} / ${AD_IMAGE_HEIGHT}` }}
                    aria-label={`Editar ${ad.title}`}
                  >
                    {ad.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={ad.imageUrl}
                        alt={`Publicidad de ${ad.sponsorName}`}
                        className="w-full h-full object-contain bg-white"
                      />
                    ) : (
                      <span className="text-sm text-gray-500">Sin arte</span>
                    )}
                  </button>
                  <div className="p-4 flex flex-col gap-1.5 flex-1 text-sm">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-gray-600 truncate max-w-full">{ad.sponsorName}</span>
                      <Badge
                        label={ad.active ? "Activa" : "Inactiva"}
                        className={ad.active ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-700"}
                      />
                      {ad.featured && (
                        <Badge label="Destacada" className="bg-yellow-100 text-yellow-800" />
                      )}
                      {isOutOfSchedule(ad) && (
                        <Badge label="Fuera de fecha" className="bg-red-100 text-red-800" />
                      )}
                    </div>
                    <strong className="line-clamp-2">{ad.title}</strong>
                    <span className="text-xs text-gray-600 truncate">
                      {ad.actionType === "Deeplink"
                        ? `Abre en la app: ${deeplinkLabel(ad.actionValue)}`
                        : ad.actionValue}{" "}
                      · Prioridad {ad.priority}
                    </span>
                    {(ad.startDate || ad.endDate) && (
                      <span className="text-xs text-gray-600">
                        Vigencia: {formatDate(ad.startDate)} – {formatDate(ad.endDate)}
                      </span>
                    )}
                    <span className="text-xs font-bold">
                      {stat
                        ? `${stat.impressions} impresiones · ${stat.clicks} clics · CTR ${ctr.toFixed(1)}%`
                        : "Sin impresiones aún"}
                    </span>
                    <div className="mt-auto pt-2 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openForm(ad)}
                        className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-blue-500 font-bold"
                      >
                        <FontAwesomeIcon icon={faPen} className="w-3" />
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => setToDelete(ad)}
                        className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-red-500 text-red-600 font-bold"
                      >
                        <FontAwesomeIcon icon={faTrash} className="w-3" />
                        Eliminar
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </main>

      <AdvertisementFormModal
        open={formOpen}
        advertisement={editing}
        onClose={() => setFormOpen(false)}
        onSaved={() => refetch()}
      />

      <Modal
        open={Boolean(toDelete)}
        onCancel={() => !deleting && setToDelete(null)}
        onOk={handleDelete}
        okText="Eliminar"
        cancelText="Cancelar"
        okButtonProps={{ danger: true, loading: deleting }}
        title="Eliminar publicidad"
      >
        ¿Seguro que deseas eliminar &quot;{toDelete?.title}&quot;? Dejará de mostrarse en la app y
        en la web.
      </Modal>
    </div>
  );
};

export default withAuth(PublicidadPage);
