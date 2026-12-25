"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AccessScreen } from "@/components/letter/access-screen";
import { LetterExperience } from "@/components/letter/letter-experience";

const STORAGE_KEY = "ceci-letter-unlocked";

export function LetterApp() {
  const reduceMotion = useReducedMotion();
  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem(STORAGE_KEY) === "1",
  );

  function handleUnlock() {
    sessionStorage.setItem(STORAGE_KEY, "1");
    setUnlocked(true);
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  return (
    <AnimatePresence mode="wait">
      {unlocked ? (
        <motion.div
          key="letter"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <LetterExperience />
        </motion.div>
      ) : (
        <motion.div
          key="access"
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <AccessScreen onUnlock={handleUnlock} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
