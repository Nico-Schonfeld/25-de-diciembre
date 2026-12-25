"use client";

import Image from "next/image";
import { Reveal } from "@/components/letter/reveal";
import type { PhotoMemory } from "@/lib/letter-content";

type MemoryPhotoProps = {
  photo: PhotoMemory;
  priority?: boolean;
  sizes?: string;
};

export function MemoryPhoto({
  photo,
  priority = false,
  sizes = "(max-width: 768px) calc(100vw - 2.5rem), 36rem",
}: MemoryPhotoProps) {
  return (
    <Reveal className="my-8">
      <figure
        className="memory-print mx-auto"
        style={{ transform: `rotate(${photo.tilt ?? 0}deg)` }}
      >
        <div
          className="relative overflow-hidden rounded-[2px] bg-[#efe4d4]"
          style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
        >
          <Image
            src={encodeURI(photo.src)}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes={sizes}
            preload={priority}
            loading={priority ? "eager" : "lazy"}
            className={`h-full w-full ${photo.fit === "contain" ? "object-contain" : "object-cover"}`}
            style={{ objectPosition: photo.objectPosition ?? "center" }}
          />
        </div>
        {photo.caption ? (
          <figcaption className="letter-hand mt-3 text-center text-[1.35rem] leading-none text-[#8a4b4b]">
            {photo.caption}
          </figcaption>
        ) : null}
      </figure>
    </Reveal>
  );
}

type MemoryPairProps = {
  photos: [PhotoMemory, PhotoMemory];
  caption?: string;
};

export function MemoryPair({ photos, caption }: MemoryPairProps) {
  return (
    <Reveal className="my-8">
      <div className="grid grid-cols-2 items-start gap-3">
        {photos.map((photo) => (
          <figure
            key={photo.src}
            className="memory-print"
            style={{ transform: `rotate(${photo.tilt ?? 0}deg)` }}
          >
            <div
              className="relative overflow-hidden rounded-[2px] bg-[#efe4d4]"
              style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
            >
              <Image
                src={encodeURI(photo.src)}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 768px) calc(50vw - 1.6rem), 17rem"
                loading="lazy"
                className={`h-full w-full ${photo.fit === "contain" ? "object-contain" : "object-cover"}`}
                style={{ objectPosition: photo.objectPosition ?? "center" }}
              />
            </div>
          </figure>
        ))}
      </div>
      {caption ? (
        <p className="letter-hand mt-4 text-center text-[1.35rem] leading-none text-[#8a4b4b]">
          {caption}
        </p>
      ) : null}
    </Reveal>
  );
}

type MemoryGalleryProps = {
  photos: PhotoMemory[];
};

export function MemoryGallery({ photos }: MemoryGalleryProps) {
  return (
    <Reveal className="my-8">
      <div className="grid grid-cols-2 items-start gap-3">
        {photos.map((photo) => (
          <figure
            key={photo.src}
            className="memory-print"
            style={{ transform: `rotate(${photo.tilt ?? 0}deg)` }}
          >
            <div
              className="relative overflow-hidden rounded-[2px] bg-[#efe4d4]"
              style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
            >
              <Image
                src={encodeURI(photo.src)}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 768px) calc(50vw - 1.6rem), 17rem"
                loading="lazy"
                className={`h-full w-full ${photo.fit === "contain" ? "object-contain" : "object-cover"}`}
                style={{ objectPosition: photo.objectPosition ?? "center" }}
              />
            </div>
          </figure>
        ))}
      </div>
    </Reveal>
  );
}
