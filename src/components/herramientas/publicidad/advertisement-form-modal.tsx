import React, { useEffect, useRef, useState } from "react";
import { Modal } from "antd";
import { useMutation } from "@apollo/client";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faImage } from "@fortawesome/free-solid-svg-icons";
import ImageCropModal from "@/components/ui/image-crop-modal";
import { getImageValidationError } from "@/lib/cropImage";
import {
  AdminAdvertisement,
  CREATE_ADVERTISEMENT_MUTATION,
  UPDATE_ADVERTISEMENT_MUTATION,
} from "@/lib/sektor-api/queries";
import {
  AD_DEEPLINKS,
  AD_IMAGE_ASPECT,
  AD_IMAGE_HEIGHT,
  AD_IMAGE_MIN_SOURCE_WIDTH,
  AD_IMAGE_WIDTH,
} from "./constants";

interface Props {
  open: boolean;
  /** Ad to edit; null creates a new one. */
  advertisement: AdminAdvertisement | null;
  onClose: () => void;
  onSaved: () => void;
}

type ActionType = "Url" | "Deeplink";

const inputClass = "h-10 rounded-lg border-gray-300 text-sm";
const MAX_FILE_SIZE = 10 * 1024 * 1024;

const toDateInput = (value?: string | null) =>
  value ? dayjs(value).format("YYYY-MM-DD") : "";

const AdvertisementFormModal = ({ open, advertisement, onClose, onSaved }: Props) => {
  const isEdit = Boolean(advertisement);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [sponsorName, setSponsorName] = useState("");
  const [title, setTitle] = useState("");
  const [actionType, setActionType] = useState<ActionType>("Url");
  const [url, setUrl] = useState("");
  const [deeplink, setDeeplink] = useState("");
  const [priority, setPriority] = useState("0");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [featured, setFeatured] = useState(false);
  const [active, setActive] = useState(true);
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [lowResolution, setLowResolution] = useState(false);
  const [fileToCrop, setFileToCrop] = useState<File | null>(null);

  useEffect(() => {
    if (!open) return;
    const ad = advertisement;
    setSponsorName(ad?.sponsorName ?? "");
    setTitle(ad?.title ?? "");
    setActionType(ad?.actionType ?? "Url");
    setUrl(ad?.actionType === "Url" ? ad.actionValue : "");
    setDeeplink(ad?.actionType === "Deeplink" ? ad.actionValue : "");
    setPriority(String(ad?.priority ?? 0));
    setStartDate(toDateInput(ad?.startDate));
    setEndDate(toDateInput(ad?.endDate));
    setFeatured(ad?.featured ?? false);
    setActive(ad?.active ?? true);
    setImage(null);
    setPreview(ad?.imageUrl ?? null);
    setLowResolution(false);
  }, [open, advertisement]);

  const [createAd, { loading: creating }] = useMutation(CREATE_ADVERTISEMENT_MUTATION);
  const [updateAd, { loading: updating }] = useMutation(UPDATE_ADVERTISEMENT_MUTATION);
  const saving = creating || updating;

  const actionValue = actionType === "Url" ? url.trim() : deeplink;
  const urlValid = actionType !== "Url" || /^https?:\/\/[^\s/]+\.[^\s]+/i.test(url.trim());
  const datesValid = !startDate || !endDate || startDate <= endDate;
  const valid =
    sponsorName.trim() &&
    title.trim() &&
    actionValue &&
    urlValid &&
    datesValid &&
    /^-?\d+$/.test(priority.trim()) &&
    (isEdit || image);

  const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const error = getImageValidationError(file, MAX_FILE_SIZE);
    if (error) {
      toast.error(error);
      return;
    }
    // Always through the crop modal: zoom/move inside a fixed 170:140 frame.
    setFileToCrop(file);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!valid) return;
    const input = {
      title: title.trim(),
      sponsorName: sponsorName.trim(),
      active,
      featured,
      actionType,
      actionValue,
      priority: Number(priority.trim()),
      // Same as the app: start at 00:00 and end at 23:59:59 local time.
      startDate: startDate ? dayjs(startDate).startOf("day").toISOString() : null,
      endDate: endDate ? dayjs(endDate).endOf("day").toISOString() : null,
    };
    try {
      if (advertisement) {
        await updateAd({ variables: { id: advertisement.id, input, image } });
        toast.success("Publicidad actualizada.");
      } else {
        await createAd({ variables: { input, image } });
        toast.success("Publicidad creada.");
      }
      onSaved();
      onClose();
    } catch (error) {
      toast.error((error as Error)?.message || "No se pudo guardar la publicidad.");
    }
  };

  return (
    <>
      <Modal
        open={open}
        onCancel={() => !saving && onClose()}
        footer={null}
        width={720}
        title={
          <span className="text-blue-500">
            {isEdit ? "Editar publicidad" : "Nueva publicidad"}
          </span>
        }
        destroyOnClose
      >
        <form
          onSubmit={handleSubmit}
          className="text-blue-500 font-century-gothic grid md:grid-cols-2 gap-3 text-sm"
        >
          {/* Art */}
          <div className="md:col-span-2 flex flex-col sm:flex-row gap-4">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="relative w-full sm:w-[243px] shrink-0 rounded-xl overflow-hidden bg-gray-100 border border-dashed border-gray-300 hover:border-blue-500 transition-colors"
              style={{ aspectRatio: `${AD_IMAGE_WIDTH} / ${AD_IMAGE_HEIGHT}` }}
              aria-label={preview ? "Cambiar arte" : "Subir arte"}
            >
              {preview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={preview} alt="Arte del anuncio" className="w-full h-full object-cover" />
              ) : (
                <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-gray-500">
                  <FontAwesomeIcon icon={faImage} className="w-8 h-8" />
                  Subir arte
                </span>
              )}
            </button>
            <div className="flex flex-col gap-2">
              <strong>Arte del anuncio</strong>
              <p className="text-gray-600">
                Imagen completa de la marca, ya diseñada. Se usa igual en la app (carrusel del
                inicio) y en la web (banner de Publicidad).
              </p>
              <ul className="text-gray-600 list-disc pl-4 space-y-0.5">
                <li>
                  Se guarda a <strong>{AD_IMAGE_WIDTH}×{AD_IMAGE_HEIGHT} px</strong> (proporción
                  170:140). Al subirla podrás moverla y hacer zoom para encuadrarla.
                </li>
                <li>
                  Sube una imagen de al menos {AD_IMAGE_WIDTH} px de ancho para que se vea nítida.
                </li>
                <li>Deja el logo y los textos lejos de los bordes.</li>
              </ul>
              {lowResolution && (
                <p className="rounded-lg bg-amber-50 border border-amber-200 p-2 text-amber-800">
                  La zona elegida es pequeña y la imagen puede verse borrosa en los teléfonos.
                  Usa una imagen de más resolución o reduce el zoom.
                </p>
              )}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="self-start underline"
              >
                {preview ? "Cambiar arte" : "Subir arte"}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleFile}
                className="hidden"
              />
            </div>
          </div>

          <label className="flex flex-col gap-1">
            Nombre del anunciante
            <input
              required
              value={sponsorName}
              onChange={(e) => setSponsorName(e.target.value)}
              className={inputClass}
            />
          </label>
          <label className="flex flex-col gap-1">
            Prioridad
            <input
              required
              inputMode="numeric"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className={inputClass}
            />
            <span className="text-xs text-gray-500">El número más bajo se muestra primero.</span>
          </label>

          <label className="flex flex-col gap-1 md:col-span-2">
            Descripción del anuncio
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={inputClass}
            />
            <span className="text-xs text-gray-500">
              En la web es el titular del banner. En la app no se muestra sobre la imagen: se usa
              en lectores de pantalla y reportes.
            </span>
          </label>

          <div className="md:col-span-2 flex flex-col gap-2">
            Al tocar el anuncio
            <div className="inline-flex self-start rounded-full border border-blue-500 overflow-hidden">
              {(
                [
                  ["Url", "Link externo"],
                  ["Deeplink", "Pantalla de la app"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setActionType(value)}
                  className={
                    actionType === value
                      ? "px-4 h-9 bg-blue-500 text-white font-bold"
                      : "px-4 h-9 hover:bg-blue-50"
                  }
                >
                  {label}
                </button>
              ))}
            </div>
            {actionType === "Url" ? (
              <label className="flex flex-col gap-1">
                <input
                  type="url"
                  required
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://..."
                  className={inputClass}
                />
                <span className="text-xs text-gray-500">
                  Página del anunciante. En la web es el botón &quot;Ver más&quot;.
                </span>
              </label>
            ) : (
              <label className="flex flex-col gap-1">
                <select
                  required
                  value={deeplink}
                  onChange={(e) => setDeeplink(e.target.value)}
                  className={inputClass}
                >
                  <option value="" disabled>
                    Selecciona una pantalla
                  </option>
                  {AD_DEEPLINKS.map((d) => (
                    <option key={d.value} value={d.value}>
                      {d.label}
                    </option>
                  ))}
                </select>
                <span className="text-xs text-gray-500">
                  Solo funciona en la app; en la web el banner se muestra sin botón.
                </span>
              </label>
            )}
          </div>

          <label className="flex flex-col gap-1">
            Desde (opcional)
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className={inputClass}
            />
          </label>
          <label className="flex flex-col gap-1">
            Hasta (opcional)
            <input
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(e) => setEndDate(e.target.value)}
              className={inputClass}
            />
          </label>
          {!datesValid && (
            <p className="md:col-span-2 text-xs text-red-600">
              La fecha de fin no puede ser anterior a la de inicio.
            </p>
          )}

          <label className="flex items-start gap-2 rounded-xl bg-gray-50 p-3">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="mt-0.5 rounded"
            />
            <span>
              <strong>Destacada.</strong> Va primero en el banner. Si ninguna está destacada, va la
              de mayor prioridad.
            </span>
          </label>
          <label className="flex items-start gap-2 rounded-xl bg-gray-50 p-3">
            <input
              type="checkbox"
              checked={active}
              onChange={(e) => setActive(e.target.checked)}
              className="mt-0.5 rounded"
            />
            <span>
              <strong>Activa.</strong> Solo las activas y dentro de fechas se muestran en la app y
              la web.
            </span>
          </label>

          {!isEdit && !image && (
            <p className="md:col-span-2 text-xs text-gray-500">Falta subir el arte del anuncio.</p>
          )}

          <div className="md:col-span-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="h-10 px-4 rounded-full border border-blue-500 font-bold"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={!valid || saving}
              className="h-10 px-5 rounded-full bg-blue-500 text-white font-bold disabled:opacity-40"
            >
              {saving ? "Guardando…" : "Guardar"}
            </button>
          </div>
        </form>
      </Modal>

      <ImageCropModal
        file={fileToCrop}
        aspect={AD_IMAGE_ASPECT}
        outputSize={{ width: AD_IMAGE_WIDTH, height: AD_IMAGE_HEIGHT }}
        allowZoomOut
        title="Ajustar arte del anuncio"
        hint={
          <p className="mt-1 text-xs text-gray-500">
            Lo que queda dentro del marco es exactamente lo que se verá en la app y en la web
            ({AD_IMAGE_WIDTH}×{AD_IMAGE_HEIGHT} px).
          </p>
        }
        onConfirm={({ file, url: croppedUrl, sourceWidth }) => {
          setImage(file);
          setPreview(croppedUrl);
          setLowResolution(sourceWidth < AD_IMAGE_MIN_SOURCE_WIDTH);
          setFileToCrop(null);
        }}
        onCancel={() => setFileToCrop(null)}
      />
    </>
  );
};

export default AdvertisementFormModal;
