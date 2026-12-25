"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LETTER_CHAPTERS } from "@/lib/letter-content";

export function ReadingProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const [chapterLabel, setChapterLabel] = useState(
    `${LETTER_CHAPTERS[0].number}  ·  ${LETTER_CHAPTERS[0].title}`,
  );

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    gsap.registerPlugin(ScrollTrigger);
    gsap.set(bar, { scaleX: 0, transformOrigin: "left center" });

    const tween = gsap.to(bar, {
      scaleX: 1,
      ease: "none",
      duration: reduceMotion ? 0 : undefined,
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: reduceMotion ? true : 0.25,
        onUpdate: () => updateChapter(),
      },
    });

    let frame = 0;

    const updateChapter = () => {
      frame = 0;
      const marker = window.scrollY + 140;
      let current = LETTER_CHAPTERS[0];

      for (const chapter of LETTER_CHAPTERS) {
        const section = document.getElementById(chapter.id);
        if (
          section &&
          section.getBoundingClientRect().top + window.scrollY <= marker
        ) {
          current = chapter;
        }
      }

      setChapterLabel(`${current.number}  ·  ${current.title}`);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateChapter);
    };

    updateChapter();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-40 bg-[#f4eadc] pb-2">
      <div
        className="h-[env(safe-area-inset-top)] bg-[#f4eadc]"
        aria-hidden="true"
      />
      <div className="h-[2px] bg-[#e4d3c0]">
        <div ref={barRef} className="h-full origin-left bg-[#8d3b45]" />
      </div>
      <p className="px-5 pt-2 text-center font-[family-name:var(--font-serif)] text-[0.72rem] tracking-[0.18em] text-[#8a6a58] uppercase">
        {chapterLabel}
      </p>
    </div>
  );
}
