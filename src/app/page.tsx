"use client";

import dynamic from "next/dynamic";

const LetterApp = dynamic(
  () =>
    import("@/components/letter/letter-app").then((mod) => mod.LetterApp),
  {
    ssr: false,
    loading: () => <div className="letter-paper min-h-dvh" />,
  },
);

export default function Home() {
  return <LetterApp />;
}
