// Ad art size. It MUST match the mobile app, which shows the image as-is in
// its home carousel card (sektor-app: AdCardCarousel.aspectRatio = 170 / 140,
// cropped to 1200 px wide). The web banner uses the same ratio, so one image
// looks right in both without being cut or letterboxed.
export const AD_IMAGE_ASPECT = 170 / 140;
export const AD_IMAGE_WIDTH = 1200;
export const AD_IMAGE_HEIGHT = Math.round(AD_IMAGE_WIDTH / AD_IMAGE_ASPECT); // 988

// Below this the crop is being upscaled a lot and will look blurry on phones.
export const AD_IMAGE_MIN_SOURCE_WIDTH = 800;

// App screens an ad can open (sektor-app: AdDeeplinks.routes). The web banner
// has no "Ver más" for these: they only work inside the app.
export const AD_DEEPLINKS: { value: string; label: string }[] = [
  { value: "/clinics", label: "Listado de clínicas" },
  { value: "/workshops", label: "Listado de talleres" },
  { value: "/notifications", label: "Notificaciones" },
  { value: "/news", label: "Pestaña Noticias" },
  { value: "/quote", label: "Pestaña Cotizaciones" },
  { value: "/academy", label: "Pestaña Academia" },
  { value: "/profile", label: "Pestaña Perfil" },
];

export const deeplinkLabel = (value: string) =>
  AD_DEEPLINKS.find((d) => d.value === value.trim())?.label ?? value;
