import React, { useEffect, useRef, useState } from "react";
import { useQuery } from "@apollo/client";
import { ACTIVE_ADVERTISEMENTS_QUERY } from "@/lib/sektor-api/queries";
import { cn } from "@/utils/class-name";

// Only the fields activeAdvertisements returns today. Ads have no description
// or contact data, so those parts of the design are simply not rendered.
type Advertisement = {
  id: string;
  title: string;
  sponsorName: string;
  url?: string | null;
  imageUrl?: string | null;
};

type ActiveAdvertisementsQuery = {
  activeAdvertisements: Advertisement[];
};

const ROTATION_MS = 6000;
const SWIPE_THRESHOLD_PX = 40;

const getInitials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");

const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
};

const SponsoredPill = ({ className }: { className?: string }) => (
  <span
    className={cn(
      "inline-flex items-center px-2.5 py-1 rounded-full bg-[#F2C32E] text-[#1C2B46] text-xs font-arial-rounded font-bold",
      className
    )}
  >
    Patrocinado
  </span>
);

// Small square logo for the tabs: the ad image, or the sponsor's initials.
const SponsorAvatar = ({ ad, className }: { ad: Advertisement; className?: string }) => {
  const [failed, setFailed] = useState(false);
  if (ad.imageUrl && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={ad.imageUrl}
        alt=""
        aria-hidden="true"
        onError={() => setFailed(true)}
        className={cn("shrink-0 object-cover bg-white", className)}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className={cn(
        "shrink-0 flex items-center justify-center bg-[#1C2B46] text-white font-arial-rounded font-bold text-xs",
        className
      )}
    >
      {getInitials(ad.sponsorName)}
    </span>
  );
};

const AdvertisementBanner = ({ className }: { className?: string }) => {
  // imageUrl is a presigned S3 URL that expires after 1h, so never reuse cached results
  const { data } = useQuery<ActiveAdvertisementsQuery>(
    ACTIVE_ADVERTISEMENTS_QUERY,
    { fetchPolicy: "network-only" }
  );
  const ads = (data?.activeAdvertisements ?? []).filter(
    (ad) => ad?.title && ad?.sponsorName
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const count = ads.length;
  const hasMultipleAds = count > 1;
  const autoRotate = hasMultipleAds && !reducedMotion;
  const isPaused = isHovered || isTouching;

  if (!count) return null;

  const safeIndex = activeIndex % count;
  const ad = ads[safeIndex];
  const hasImage = Boolean(ad.imageUrl) && !failedImages[ad.id];
  const href = ad.url || null;

  const goTo = (index: number) => setActiveIndex(((index % count) + count) % count);
  const next = () => goTo(safeIndex + 1);

  // The progress bar's CSS animation drives the rotation: when it ends, the next
  // ad is shown. Re-keying it on every change restarts the 6 s count.
  const progressStyle: React.CSSProperties = {
    animation: `ad-progress ${ROTATION_MS}ms linear forwards`,
    animationPlayState: isPaused ? "paused" : "running",
  };
  const progressKey = `${ad.id}-${safeIndex}`;

  const handleTouchStart = (event: React.TouchEvent) => {
    setIsTouching(true);
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };
  const handleTouchEnd = (event: React.TouchEvent) => {
    setIsTouching(false);
    const startX = touchStartX.current;
    touchStartX.current = null;
    const endX = event.changedTouches[0]?.clientX;
    if (!hasMultipleAds || startX === null || endX === undefined) return;
    const deltaX = endX - startX;
    if (Math.abs(deltaX) >= SWIPE_THRESHOLD_PX) {
      goTo(deltaX < 0 ? safeIndex + 1 : safeIndex - 1);
    }
  };

  const ctaClass =
    "inline-flex items-center justify-center gap-2 h-12 md:h-10 px-6 rounded-full bg-[#F2C32E] text-[#1C2B46] font-arial-rounded font-bold text-sm transition-colors hover:bg-[#F6D35F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2C32E]";

  return (
    <section
      aria-roledescription="carrusel"
      aria-label="Publicidad"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn("w-full font-century-gothic text-[#1C2B46]", className)}
    >
      <h2 className="font-arial-rounded font-extrabold text-[28px] md:text-[36px] leading-tight mb-4 md:mb-6">
        Publicidad
      </h2>

      {/* Card */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => setIsTouching(false)}
      >
        <article
          key={ad.id + safeIndex}
          id="ad-panel"
          role={hasMultipleAds ? "tabpanel" : undefined}
          aria-label={`${ad.sponsorName}: ${ad.title}`}
          className={cn(
            "motion-safe:animate-ad-in overflow-hidden bg-[#1C2B46] text-white",
            "rounded-[20px] md:rounded-[28px] flex flex-col md:flex-row",
            hasImage && "md:h-[170px] lg:h-[200px]"
          )}
        >
          {hasImage && (
            // Same 170:140 box as the app card (see AD_IMAGE_ASPECT), so the
            // art uploaded from Herramientas > Publicidad fills it exactly:
            // full width on mobile, 206×170 / 243×200 on desktop.
            <div className="relative order-first md:order-last w-full aspect-[170/140] md:aspect-auto md:h-full md:w-[206px] lg:w-[243px] shrink-0 bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ad.imageUrl!}
                alt={`Publicidad de ${ad.sponsorName}`}
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, [ad.id]: true }))
                }
                // The box matches the art ratio; contain keeps older uploads
                // with another ratio whole instead of cutting them.
                className="w-full h-full object-contain"
              />
              <SponsoredPill className="absolute top-3 left-3 md:hidden" />
            </div>
          )}

          <div className="flex-1 min-w-0 flex flex-col justify-center gap-3 md:gap-2.5 p-5 md:px-10 md:py-5">
            <div className="flex items-center gap-3 min-w-0">
              <SponsoredPill className={cn(hasImage && "hidden md:inline-flex")} />
              <span className="text-sm text-[#C9D2E0] truncate">{ad.sponsorName}</span>
            </div>
            <h3 className="font-arial-rounded font-extrabold text-[28px] md:text-[24px] lg:text-[30px] leading-[1.08] line-clamp-3 md:line-clamp-2">
              {ad.title}
            </h3>
            {href && (
              <div className="flex gap-3 mt-1 md:mt-0.5">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className={cn(ctaClass, "flex-1 md:flex-none")}
                >
                  Ver más
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            )}
          </div>
        </article>

        {/* Mobile progress bar */}
        {autoRotate && (
          <div className="md:hidden mt-2 h-1 rounded-full bg-[#E3E7EE] overflow-hidden" aria-hidden="true">
            <div
              key={progressKey}
              className="h-full bg-[#F2C32E]"
              style={progressStyle}
              onAnimationEnd={next}
            />
          </div>
        )}
      </div>

      {hasMultipleAds && (
        <>
          {/* Tabs: cards on desktop, pills on mobile */}
          <div
            role="tablist"
            aria-label="Anuncios"
            className="mt-4 flex gap-2 md:gap-3 overflow-x-auto pb-1 [scrollbar-width:thin]"
          >
            {ads.map((item, index) => {
              const selected = index === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="ad-panel"
                  onClick={() => goTo(index)}
                  className={cn(
                    "relative shrink-0 flex items-center gap-2 md:gap-3 text-left border transition-colors overflow-hidden",
                    "min-h-12 rounded-full pl-1.5 pr-4 md:pr-4 md:pl-3 md:py-3 md:rounded-2xl md:flex-1 md:min-w-[220px]",
                    selected
                      ? "bg-white border-[#1C2B46]"
                      : "bg-[#F4F5F7] border-transparent hover:border-[#B9C2D0]"
                  )}
                >
                  <SponsorAvatar
                    ad={item}
                    className="w-9 h-9 rounded-full md:w-10 md:h-10 md:rounded-lg"
                  />
                  <span className="min-w-0 flex flex-col">
                    <span className="text-sm md:text-xs font-bold md:font-normal md:text-[#4A5A73] truncate">
                      {item.sponsorName}
                    </span>
                    <span className="hidden md:block text-sm font-arial-rounded font-bold truncate">
                      {item.title}
                    </span>
                  </span>
                  {/* Desktop progress bar, filled while this ad is on screen */}
                  {autoRotate && (
                    <span
                      aria-hidden="true"
                      className="hidden md:block absolute left-0 right-0 bottom-0 h-1 bg-[#E3E7EE]"
                    >
                      {selected && (
                        <span
                          key={progressKey}
                          className="block h-full bg-[#F2C32E]"
                          style={progressStyle}
                          onAnimationEnd={next}
                        />
                      )}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile pagination dots */}
          <div className="md:hidden mt-3 flex justify-center items-center gap-1.5">
            {ads.map((item, index) => {
              const selected = index === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Ver anuncio ${index + 1} de ${count}: ${item.sponsorName}`}
                  aria-current={selected}
                  onClick={() => goTo(index)}
                  // 24 px tall hit area around the 8 px dot
                  className="h-6 flex items-center"
                >
                  <span
                    className={cn(
                      "block h-2 rounded-full transition-all duration-300",
                      selected ? "w-6 bg-[#1C2B46]" : "w-2 bg-[#B9C2D0]"
                    )}
                  />
                </button>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
};

export default AdvertisementBanner;
