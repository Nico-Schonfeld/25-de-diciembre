"use client";

import { LetterChapter } from "@/components/letter/letter-chapter";
import { LetterClose } from "@/components/letter/letter-close";
import { PhotoLightboxProvider } from "@/components/letter/photo-lightbox";
import { ReadingProgress } from "@/components/letter/reading-progress";
import { Reveal } from "@/components/letter/reveal";
import { LETTER_CHAPTERS } from "@/lib/letter-content";

export function LetterExperience() {
  return (
    <PhotoLightboxProvider>
      <div className="letter-paper min-h-dvh">
        <ReadingProgress />
        <article className="mx-auto w-full max-w-[40rem] px-5 pt-[calc(4.1rem+env(safe-area-inset-top))] pb-6">
          <Reveal>
            <header className="pt-6 pb-4 text-center">
              <h1 className="mt-3 font-[family-name:var(--font-serif)] text-[2.15rem] leading-tight text-[#4a2c2c] sm:text-[2.6rem]">
                Esta es una carta para el amor de mi vida
              </h1>
              <p className="mt-3 font-[family-name:var(--font-serif)] text-[0.92rem] tracking-[0.14em] text-[#8a6a58] uppercase">
                25 de diciembre
              </p>
              <p className="mt-1 font-[family-name:var(--font-serif)] text-[0.92rem] tracking-[0.14em] text-[#8a6a58] uppercase">
                nuestro primer mes
              </p>
              <div className="mx-auto mt-6 h-px w-16 bg-[#c9a36a]" />
            </header>
          </Reveal>

          {LETTER_CHAPTERS.map((chapter, index) => (
            <LetterChapter
              key={chapter.id}
              chapter={chapter}
              isFirst={index === 0}
            />
          ))}

          <LetterClose />
        </article>
      </div>
    </PhotoLightboxProvider>
  );
}
