import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useMutation } from "@apollo/client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faCamera } from "@fortawesome/free-solid-svg-icons";
import { Upload } from "antd";
import withAuth from "@/components/shared/with-auth";
import HerramientasHeader from "@/components/herramientas/header";
import Button from "@/components/ui/button";
import RoleSelector, {
  restrictsOrganizationTypes,
} from "@/components/herramientas/noticias/role-selector";
import NewsDescriptionEditor from "@/components/herramientas/noticias/news-description-editor";
import { useAuthStore } from "@/store/auth";
import { useShallow } from "zustand/shallow";
import {
  UserGroups,
  NewsUploadedBy,
  NewsEntryType,
  NewsVisibility,
  OrganizationTypes,
} from "@/lib/sektor-api/__generated__/types";
import { CREATE_NEWS } from "@/lib/sektor-api/mutations";
import { ALL_NEWS_QUERY, HOME_NEWS_QUERY } from "@/lib/sektor-api/queries";
import { ROUTES } from "@/constants/router";
import { toast } from "react-toastify";
import { cn } from "@/utils/class-name";
import ImageCropModal from "@/components/ui/image-crop-modal";

const { Admin, News } = UserGroups;

const CrearNoticia = () => {
  const router = useRouter();
  const userGroup = useAuthStore(useShallow((state) => state.user?.group));
  const userName = useAuthStore(useShallow((state) => state.user?.name));
  const isAdmin = userGroup === Admin;
  const isNews = userGroup === News;

  const [checkingAccess, setCheckingAccess] = useState(true);
  const [mediaType, setMediaType] = useState<"photo" | "video">("photo");
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoToCrop, setPhotoToCrop] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [descriptionText, setDescriptionText] = useState("");
  const [allowedOrganizationTypes, setAllowedOrganizationTypes] = useState<
    OrganizationTypes[]
  >([]);

  const [createNews, { loading }] = useMutation(CREATE_NEWS);

  useEffect(() => {
    if (!userGroup) return;
    if (!isAdmin && !isNews) {
      router.push(ROUTES.HOME);
    } else {
      setCheckingAccess(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userGroup]);

  const handlePhotoChange = (info: { file: File }) => {
    const file = info.file;
    setPhoto(file);


    const reader = new FileReader();
    reader.onload = () => {
      setPhotoPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async () => {
    if (!title.trim() || !descriptionText) {
      toast.error("Por favor completa el título y la descripción");
      return;
    }

    try {
      const hasOrganizationTypes = restrictsOrganizationTypes(allowedOrganizationTypes);

      await createNews({
        variables: {
          input: {
            title,
            description,
            type: NewsEntryType.News,
            uploadedBy: NewsUploadedBy.Sektor,
            videoUrl: mediaType === "video" ? videoUrl : undefined,
            authorName: userName || undefined,
            // Like the app: empty lists (not undefined) so clearing the selection
            // also clears a previous restriction.
            allowedRoles: hasOrganizationTypes ? [UserGroups.Member] : [],
            allowedOrganizationTypes: hasOrganizationTypes
              ? allowedOrganizationTypes
              : [],
            // Org/role gating lives in allowedRoles/allowedOrganizationTypes; the backend only lists Public news
            visibility: NewsVisibility.Public,
          },
          photo: mediaType === "photo" ? photo : undefined,
        },
        refetchQueries: [{ query: ALL_NEWS_QUERY }, { query: HOME_NEWS_QUERY }],
        awaitRefetchQueries: true,
      });

      toast.success("Noticia creada correctamente");
      router.push(ROUTES.ADMIN_NEWS);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      toast.error(error?.message || "Error al crear la noticia");
    }
  };

  if (checkingAccess) {
    return null;
  }

  return (
    <div className="min-h-svh bg-white w-full flex flex-col">
      <HerramientasHeader />

      <main className="flex-1 w-11/12 max-w-screen-md mx-auto py-8 font-century-gothic">

        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={() => router.push(ROUTES.ADMIN_NEWS)}
            className="text-blue-500 hover:text-blue-400 transition-colors"
          >
            <FontAwesomeIcon icon={faArrowLeft} size="lg" />
          </button>
          <h1 className="text-lg text-blue-500">
            Sube la noticia que quieres compartir
          </h1>
        </div>

        <div className="flex flex-wrap mb-2">
          <button
            onClick={() => setMediaType("photo")}
            className={cn(
              "px-4 sm:px-5 py-2 rounded-l-full text-xs sm:text-sm font-medium transition-colors duration-300 border",
              mediaType === "photo"
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-[#D9D9D9] text-white border-[#D9D9D9]"
            )}
          >
            Subir foto
          </button>
          <button
            onClick={() => setMediaType("video")}
            className={cn(
              "px-4 sm:px-5 py-2 rounded-r-full text-xs sm:text-sm font-medium transition-colors duration-300 border",
              mediaType === "video"
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-[#D9D9D9] text-white border-[#D9D9D9]"
            )}
          >
            Subir link video
          </button>
        </div>

        <p className="text-gray-400 text-xs mb-6 flex items-center gap-1">
          <span className="text-gray-400">ℹ</span>
          Sin multimedia, el logo de sektor sera la Imagen
        </p>


        <div className="mb-10 w-full max-w-[700px]">
          <p className="text-gray-400 text-xs mb-3">
            Este es el archivo multimedia que verán junto a la noticia
          </p>

          {mediaType === "photo" ? (
            <div className="upload-full-width w-full">
              <Upload
                accept="image/*"
                showUploadList={false}
                beforeUpload={(file) => {
                  setPhotoToCrop(file);
                  return false;
                }}
              >
                <div className="w-full h-[200px] sm:h-[280px] md:h-[330px] border border-gray-200 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-gray-300 transition-colors bg-gray-100">
                  {photoPreview ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={photoPreview}
                      alt="Preview"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <>
                      <FontAwesomeIcon
                        icon={faCamera}
                        className="text-4xl text-gray-400 mb-2"
                      />
                      <span className="text-blue-500 text-sm underline">Subir foto</span>
                    </>
                  )}
                </div>
              </Upload>
              <ImageCropModal
                file={photoToCrop}
                aspect={16 / 9}
                title="Ajustar foto de la noticia"
                onConfirm={({ file }) => {
                  handlePhotoChange({ file });
                  setPhotoToCrop(null);
                }}
                onCancel={() => setPhotoToCrop(null)}
              />
            </div>
          ) : (
            <input
              type="text"
              placeholder="URL del video (YouTube, Vimeo, etc.)"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              className="w-full px-3 py-2 focus:outline-none text-gray-700 bg-gray-100 rounded-lg text-sm"
            />
          )}
        </div>


        <div className="mb-10">
          <div className="flex items-center gap-1 mb-3">
            <span className="text-blue-500 text-sm">Titulo de la noticia</span>
          </div>
          <input
            type="text"
            placeholder=""
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full sm:max-w-sm px-3 py-2 focus:outline-none text-gray-700 bg-gray-100 rounded-lg text-sm"
          />
        </div>

        <div className="mb-10">
          <p className="text-blue-500 text-sm mb-3">Desarrolla la noticia</p>
          <NewsDescriptionEditor
            onChange={(value, text) => {
              setDescription(value);
              setDescriptionText(text);
            }}
          />
        </div>


        <div className="mb-10">
          <p className="text-blue-500 text-sm mb-4">¿Quién puede ver tu noticia?</p>
          <RoleSelector
            selectedRoles={allowedOrganizationTypes}
            onChange={setAllowedOrganizationTypes}
          />
        </div>


        <div className="flex justify-end mt-8">
          <Button
            variant="solid-blue"
            onClick={handleSubmit}
            loading={loading}
            className="!px-8 !rounded-full"
          >
            Publicar noticia
          </Button>
        </div>
      </main>
    </div>
  );
};

export default withAuth(CrearNoticia);
