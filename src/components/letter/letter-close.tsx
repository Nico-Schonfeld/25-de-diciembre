"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/letter/reveal";
import { CLOSING_PHOTOS } from "@/lib/letter-content";

export function LetterClose() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="pt-14 pb-8">
      <Reveal>
        <div className="mb-8 flex items-center gap-3">
          <span className="h-px flex-1 bg-[#d9c4ae]" />
          <span className="text-[#8d3b45]" aria-hidden="true">
            ♥
          </span>
          <span className="h-px flex-1 bg-[#d9c4ae]" />
        </div>
      </Reveal>

      <div className="grid grid-cols-2 gap-3">
        {CLOSING_PHOTOS.map((photo, index) => (
          <Reveal key={photo.src} delay={index * 0.05}>
            <figure
              className="memory-print"
              style={{ transform: `rotate(${photo.tilt ?? 0}deg)` }}
            >
              <div
                className="relative overflow-hidden rounded-[2px] bg-[#efe4d4]"
                style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 768px) calc(50vw - 1.6rem), 17rem"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </figure>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-12 text-center">
        {reduceMotion ? (
          <p className="text-3xl text-[#8d3b45]" aria-hidden="true">
            ♥
          </p>
        ) : (
          <motion.p
            className="text-3xl text-[#8d3b45]"
            aria-hidden="true"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            ♥
          </motion.p>
        )}
        <p className="letter-hand mt-4 text-[1.7rem] text-[#8a4b4b]">
          Y esto recién empieza...
        </p>
      </Reveal>

      <Reveal className="mt-8">
        <p className="text-center font-[family-name:var(--font-serif)] text-[1.55rem] leading-snug text-[#5c2a32] italic sm:text-[1.8rem]">
          Te elijo hoy, te voy a seguir eligiendo mañana y quiero seguir
          eligiéndote todos los días que nos queden por delante.
        </p>
      </Reveal>

      <Reveal className="mt-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] text-center">
        <p className="letter-hand text-[1.85rem] leading-tight text-[#8d3b45]">
          Feliz Navidad y feliz primer mes mi amor.
        </p>
      </Reveal>
    </section>
  );
}
