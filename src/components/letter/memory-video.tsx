"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/letter/reveal";

export function MemoryVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "180px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (shouldLoad) {
      videoRef.current?.load();
    }
  }, [shouldLoad]);

  return (
    <Reveal className="my-8">
      <figure className="memory-print mx-auto" ref={wrapRef}>
        <div className="overflow-hidden rounded-[2px] bg-[#1d1412]">
          <video
            ref={videoRef}
            className="aspect-[480/848] h-auto w-full bg-[#1d1412] object-contain"
            controls
            playsInline
            preload="none"
            poster="/assets/memories/recuerdo-poster.jpeg"
            controlsList="nodownload"
          >
            {shouldLoad ? (
              <source src="/assets/memories/recuerdo.mp4" type="video/mp4" />
            ) : null}
            Tu navegador no puede reproducir este video.
          </video>
        </div>
        <figcaption className="letter-hand mt-3 text-center text-[1.35rem] leading-none text-[#8a4b4b]">
          un pedacito de nosotros
        </figcaption>
      </figure>
    </Reveal>
  );
}
