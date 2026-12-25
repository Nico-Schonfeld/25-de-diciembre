"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import Image from "next/image";
import type { PhotoMemory } from "@/lib/letter-content";

type PhotoLightboxContextValue = {
  openPhoto: (photo: PhotoMemory) => void;
};

const PhotoLightboxContext = createContext<PhotoLightboxContextValue | null>(
  null,
);

export function usePhotoLightbox() {
  const context = useContext(PhotoLightboxContext);
  if (!context) {
    throw new Error("usePhotoLightbox must be used within PhotoLightboxProvider");
  }
  return context;
}

export function PhotoLightboxProvider({ children }: { children: ReactNode }) {
  const [photo, setPhoto] = useState<PhotoMemory | null>(null);

  const openPhoto = useCallback((nextPhoto: PhotoMemory) => {
    setPhoto(nextPhoto);
  }, []);

  const closePhoto = useCallback(() => {
    setPhoto(null);
  }, []);

  useEffect(() => {
    if (!photo) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closePhoto();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [photo, closePhoto]);

  const value = useMemo(() => ({ openPhoto }), [openPhoto]);

  return (
    <PhotoLightboxContext.Provider value={value}>
      {children}
      {photo ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#120c0b] px-3 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]"
          role="dialog"
          aria-modal="true"
          aria-label={photo.alt}
          onClick={closePhoto}
        >
          <button
            type="button"
            onClick={closePhoto}
            className="absolute top-[max(0.85rem,env(safe-area-inset-top))] right-4 rounded-full bg-[#fffaf3]/12 px-3 py-1.5 text-[0.92rem] text-[#fff8f2]"
          >
            Cerrar
          </button>
          <figure
            className="flex max-h-full w-full max-w-[56rem] flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative flex max-h-[calc(100dvh-4.5rem)] w-full items-center justify-center">
              <Image
                src={encodeURI(photo.src)}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="100vw"
                className="max-h-[calc(100dvh-4.5rem)] w-auto max-w-full object-contain"
                preload
              />
            </div>
            {photo.caption ? (
              <figcaption className="letter-hand mt-3 text-center text-[1.45rem] text-[#f3d7d2]">
                {photo.caption}
              </figcaption>
            ) : null}
          </figure>
        </div>
      ) : null}
    </PhotoLightboxContext.Provider>
  );
}
