"use client";

import {
  MemoryGallery,
  MemoryPair,
  MemoryPhoto,
} from "@/components/letter/memory-photo";
import { MemoryVideo } from "@/components/letter/memory-video";
import { Reveal } from "@/components/letter/reveal";
import { RevealParagraph } from "@/components/letter/reveal-paragraph";
import type { LetterChapter as LetterChapterData } from "@/lib/letter-content";

type LetterChapterProps = {
  chapter: LetterChapterData;
  isFirst?: boolean;
};

export function LetterChapter({ chapter, isFirst = false }: LetterChapterProps) {
  return (
    <section id={chapter.id} className="scroll-mt-16 pt-10">
      <Reveal>
        <div className="mb-7 flex items-center gap-3">
          <span className="h-px flex-1 bg-[#d9c4ae]" />
          <p className="font-[family-name:var(--font-serif)] text-[0.78rem] tracking-[0.22em] text-[#8d3b45] uppercase">
            {chapter.number} — {chapter.title}
          </p>
          <span className="h-px flex-1 bg-[#d9c4ae]" />
        </div>
      </Reveal>

      <div className="space-y-6">
        {chapter.blocks.map((block, index) => {
          if (block.type === "paragraph") {
            return <RevealParagraph key={`${chapter.id}-p-${index}`} text={block.text} />;
          }

          if (block.type === "photo") {
            return (
              <MemoryPhoto
                key={block.photo.src}
                photo={block.photo}
                priority={isFirst && index < 3}
              />
            );
          }

          if (block.type === "pair") {
            return (
              <MemoryPair
                key={`${chapter.id}-pair-${index}`}
                photos={block.photos}
                caption={block.caption}
              />
            );
          }

          if (block.type === "gallery") {
            return (
              <MemoryGallery
                key={`${chapter.id}-gallery-${index}`}
                photos={block.photos}
              />
            );
          }

          return <MemoryVideo key={`${chapter.id}-video`} />;
        })}
      </div>
    </section>
  );
}
