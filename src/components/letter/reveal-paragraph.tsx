"use client";

import { Reveal } from "@/components/letter/reveal";

type RevealParagraphProps = {
  text: string;
};

export function RevealParagraph({ text }: RevealParagraphProps) {
  return (
    <Reveal>
      <p className="letter-body">{text}</p>
    </Reveal>
  );
}
